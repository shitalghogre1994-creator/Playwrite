import TestContext from "../../../state/TestContext";
import {EmailService} from "./EmailService";
import {expect} from "@playwright/test";
import axios, {AxiosResponse} from "axios";
import {CESService} from "../ces/CESService";
import Ces from "../../model/Ces";
import Email from "../../model/Email";
import { DataTable } from "@cucumber/cucumber";
import OutlookUINavigation from "./OutlookUINavigation";

interface GetTokenParams {
    tenantId: string;
    clientId: string;
    clientSecret: string;
    username: string;
    password: string;
    callId: string;
}

export class ApiEmailService extends EmailService {

    constructor(protected world: TestContext) {
        super(world);
    }

    async getAccessToken(): Promise<void> {
        console.log("[LOG] Getting access token... in the API EMAIL SERVICE");
        const token = await this.getToken(this.world.parameters);
        this.world.setToken(token);
        expect(this.world.getToken()).toBeDefined();
        return;
    }

    async getToken(params: GetTokenParams): Promise<string> {
        console.log("[LOG] Starting authentication via ROPC...");
        const url = `https://login.microsoftonline.com/${params.tenantId}/oauth2/v2.0/token`;
        const data = new URLSearchParams({
            'grant_type': 'password',
            'client_id': params.clientId,
            'client_secret': params.clientSecret,
            'username': params.username,
            'password': params.password,
            'scope': 'https://graph.microsoft.com/.default'
        });

        try {
            console.log("[LOG] Sending token request to Microsoft Identity platform...");
            const response: AxiosResponse<{ access_token: string }> = await axios.post(url, data, {
                headers: {
                    'Content-Type': 'application/x-www-form-urlencoded'
                }
            });
            console.log("[LOG] Access token acquired successfully.");
            return response.data.access_token;
        } catch (error) {
            console.error("[LOG] ERROR getting token:", error.response ? error.response.data : error.message);
            throw new Error('Failed to get access token');
        }
    }

    async searchTargetEmail(): Promise<void> {
        // Get the subject from the context
        const subjectText = this.world.getEmailSubject();
        console.log("Subject line found: " + subjectText);

        const {targetMailbox}: { targetMailbox: string; } = this.world.parameters;

        // Poll for email with 12-minute timeout
        const timeoutMs = 12 * 60 * 1000;
        const pollIntervalMs = 15000;
        const startTime = Date.now();
        let emailReceived = false;
        let messages = [];

        console.log("Starting email polling for up to 12 minutes...");

        while ((Date.now() - startTime) < timeoutMs) {
            console.log(`Checking for email... (${Math.round((Date.now() - startTime) / 1000)}s elapsed)`);

            messages = await this.searchEmail({
                token: this.world.getToken(),
                delegatedUser: targetMailbox,
                subjectFilter: subjectText
            });

            if (messages && messages.length > 0) {
                emailReceived = true;
                console.log("Email found!");
                break;
            }

            // Wait before next poll (only if we haven't found the email and haven't timed out)
            if ((Date.now() - startTime + pollIntervalMs) < timeoutMs) {
                await new Promise(resolve => setTimeout(resolve, pollIntervalMs));
            }
        }

        this.world.messages = messages;

        if (!emailReceived) {
            const elapsedMinutes = Math.round((Date.now() - startTime) / 60000);
            console.log(`Email was not received within 12 minutes timeout period (${elapsedMinutes} minutes elapsed)`);
            throw new Error(`Test failed: Email was not received within the 12-minute timeout period. Elapsed time: ${elapsedMinutes} minutes`);
        }
        return;
    }

    private async searchEmail({token, delegatedUser, subjectFilter}: {
        token: string;
        delegatedUser: string;
        subjectFilter?: string
    }): Promise<any[]> {
        console.log(`[LOG] Preparing to search messages in: ${delegatedUser}`);
        const headers = {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json'
        };
        
        let url = `https://graph.microsoft.com/v1.0/users/${encodeURIComponent(delegatedUser)}/messages?$top=10`;
        if (subjectFilter) {
            console.log(`[LOG] Applying subject filter: ${subjectFilter}`);
            // Properly encode the subject filter for URL
            const encodedSubject = encodeURIComponent(subjectFilter);
            url += `&$filter=startswith(subject,'${encodedSubject}')`;
        }

        // Retry logic for transient errors
        const maxRetries = 3;
        let lastError;
        
        for (let attempt = 1; attempt <= maxRetries; attempt++) {
            try {
                console.log(`[LOG] Sending request (attempt ${attempt}/${maxRetries}) to: ${url}`);
                const response: AxiosResponse<{ value: any[] }> = await axios.get(url, {
                    headers,
                    timeout: 30000
                });
                const messages = response.data.value || [];
                console.log(`[LOG] Retrieved ${messages.length} messages.`);
                return messages;
            } catch (error) {
                lastError = error;
                const errorDetails = error.response ? error.response.data : error.message;
                console.error(`[LOG] ERROR searching email (attempt ${attempt}/${maxRetries}):`, errorDetails);
                
                if (error.response) {
                    const status = error.response.status;
                    const errorCode = error.response.data?.error?.code;
                    
                    if (status === 401 || status === 403 || status === 400) {
                        console.error(`[LOG] Non-retryable error (${status}): ${errorCode}`);
                        break;
                    }
                    
                    if (status >= 500 || status === 429) {
                        if (attempt < maxRetries) {
                            const delay = Math.pow(2, attempt) * 1000;
                            console.log(`[LOG] Retrying in ${delay}ms...`);
                            await new Promise(resolve => setTimeout(resolve, delay));
                            continue;
                        }
                    }
                }
                
                if (attempt === maxRetries) {
                    break;
                }
            }
        }
        
        const errorMessage = lastError?.response?.data?.error ? 
            `Graph API Error: ${lastError.response.data.error.code} - ${lastError.response.data.error.message}` :
            `Failed to search for email: ${lastError?.message || 'Unknown error'}`;
            
        throw new Error(errorMessage);
    }

    private async searchEmailInFolder({token, delegatedUser, folderName, subjectFilter}: {
        token: string;
        delegatedUser: string;
        folderName: string;
        subjectFilter?: string
    }): Promise<any[]> {
        console.log(`[LOG] Searching for email in folder: ${folderName} for user: ${delegatedUser}`);
        const headers = {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json'
        };

        try {
            // First, get all mail folders to find the folder ID
            const foldersUrl = `https://graph.microsoft.com/v1.0/users/${delegatedUser}/mailFolders`;
            console.log(`[LOG] Fetching mail folders from: ${foldersUrl}`);
            const foldersResponse: AxiosResponse<{ value: any[] }> = await axios.get(foldersUrl, {headers});
            const folders = foldersResponse.data.value || [];

            // Find the folder by name (case-insensitive)
            const targetFolder = folders.find(folder =>
                folder.displayName.toLowerCase() === folderName.toLowerCase()
            );

            if (!targetFolder) {
                console.log(`[LOG] Folder "${folderName}" not found. Available folders:`, folders.map(f => f.displayName));
                throw new Error(`Folder "${folderName}" not found in mailbox`);
            }

            console.log(`[LOG] Found folder "${folderName}" with ID: ${targetFolder.id}`);

            // Search for messages in the specific folder
            let messagesUrl = `https://graph.microsoft.com/v1.0/users/${delegatedUser}/mailFolders/${targetFolder.id}/messages?$top=10`;
            if (subjectFilter) {
                console.log(`[LOG] Applying subject filter: ${subjectFilter}`);
                messagesUrl += `&$filter=startswith(subject,'${subjectFilter}')`;
            }

            console.log(`[LOG] Searching messages in folder: ${messagesUrl}`);
            const messagesResponse: AxiosResponse<{ value: any[] }> = await axios.get(messagesUrl, {headers});
            const messages = messagesResponse.data.value || [];
            console.log(`[LOG] Retrieved ${messages.length} messages from "${folderName}" folder.`);
            return messages;

        } catch (error) {
            console.error("[LOG] ERROR searching email in folder:", error.response ? error.response.data : error.message);
            throw new Error(`Failed to search for email in folder "${folderName}"`);
        }
    }

    async validateEmailBodyContents(): Promise<void> {

        //Validating Outlook email contents with the email content in the UI Notification section

        // API-based email body validation placeholder
        const outlookMessageBody = this.world.messages[0].body.content;
        console.log("Message Body of the email content is: " + outlookMessageBody);

        // Parse the email content
        const extractedData = await this.parseSpecificEmailContent(outlookMessageBody);

        // Validate email content for invalid placeholder text
        console.log("=== VALIDATING EMAIL CONTENT ===");

        // Remove [EXTERNAL EMAIL] from the message for validation (this is allowed)
        const messageForValidation = outlookMessageBody.replace(/\[EXTERNAL EMAIL\]/gi, '');

        // Check for square brackets with any content
        const squareBracketMatches = messageForValidation.match(/\[[^\]]*\]/g);
        if (squareBracketMatches) {
            throw new Error(`Email contains invalid placeholder text with square brackets: ${squareBracketMatches.join(', ')}`);
        } else {
            console.log("✓ No invalid square bracket content found");
        }

        // Check for curly braces with any content
        const curlyBraceMatches = messageForValidation.match(/\{[^}]*\}/g);
        if (curlyBraceMatches) {
            throw new Error(`Email contains invalid placeholder text with curly braces: ${curlyBraceMatches.join(', ')}`);
        } else {
            console.log("✓ No invalid curly brace content found");
        }

        const doubleCurlyBraceMatches = messageForValidation.match(/\{\{[^}]*\}\}/g);
        if (doubleCurlyBraceMatches) {
            throw new Error(`Email contains invalid placeholder text with curly braces: ${curlyBraceMatches.join(', ')}`);
        } else {
            console.log("✓ No invalid curly brace content found");
        }

        // Check for exclamation mark patterns specifically like [!any text] or {!any text}
        const exclamationPatterns = messageForValidation.match(/[\[\{]![^\]\}]*[\]\}]/g);
        if (exclamationPatterns) {
            throw new Error(`Email contains invalid exclamation mark patterns: ${exclamationPatterns.join(', ')}`);
        } else {
            console.log("✓ No invalid exclamation mark patterns found");
        }

        console.log("✓ Email content validation passed - no invalid placeholder text found");

        // Store extracted email data in the data map for potential future use
        if (!this.world.getDataMap()) {
            this.world.setDataMap(new Map<string, string>());
        }

        const dataMap = this.world.getDataMap();
        dataMap.set('outlookEmailSource', extractedData.source.trim());
        dataMap.set('outlookEmailCustomerName', extractedData.customerName.trim());
        dataMap.set('outlookEmailAddress', extractedData.address.trim());
        dataMap.set('outlookEmailContactPhone', extractedData.contactPhone.trim());
        dataMap.set('outlookEmailEmailAddress', extractedData.emailAddress.trim());
        dataMap.set('outlookEmailServiceRequested', extractedData.serviceRequested.trim());
        dataMap.set('outlookEmailZipCode', extractedData.zipCode.trim());
        dataMap.set('outlookDescription', extractedData.description.trim());

        const outlookEmailSource = dataMap.get('outlookEmailSource');
        const outlookEmailCustomerName = dataMap.get('outlookEmailCustomerName');
        const outlookEmailAddress = dataMap.get('outlookEmailAddress');
        const outlookEmailContactPhone = dataMap.get('outlookEmailContactPhone');
        const outlookEmailEmailAddress = dataMap.get('outlookEmailEmailAddress');
        const outlookEmailServiceRequested = dataMap.get('outlookEmailServiceRequested');
        const outlookEmailZipCode = dataMap.get('outlookEmailZipCode');
        const outlookDescription = dataMap.get('outlookDescription');

        // Get UI values stored by WebCommonService for comparison
        const uiSourceValue = dataMap.get('emailsourceValue');
        const uiFullCustomerName = dataMap.get('emailfullCustomerName');
        const uiAddressValue = dataMap.get('emailaddressValue');
        const uiCleanedPhone = dataMap.get('emailcleanedPhone');
        const uiEmailValue = dataMap.get('emailValue');
        const uiServiceValue = dataMap.get('emailserviceValue');
        const uiZipCodeValue = dataMap.get('emailzipcodeValue');
        const uiDescriptionValue = dataMap.get('emaildescriptionValue');

        // Perform assertions to ensure email values match UI values
        if (extractedData.source && uiSourceValue) {
            expect(outlookEmailSource).toBe(uiSourceValue);
            console.log("✓ Source values match");
        } else {
            console.log("⚠ Skipping source assertion - one or both values are empty");
        }

        if (extractedData.customerName && uiFullCustomerName) {
            expect(outlookEmailCustomerName).toBe(uiFullCustomerName.trim());
            console.log("✓ Customer name values match");
        } else {
            console.log("⚠ Skipping customer name assertion - one or both values are empty");
        }

        if (extractedData.address && uiAddressValue) {
            // Normalize both strings to handle invisible characters
            const normalizeString = (str: string): string => {
                return str
                    .replace(/\u00A0/g, ' ')  // Non-breaking spaces
                    .replace(/\s+/g, ' ')     // Multiple spaces to single
                    .trim();
            };

            const expectedNormalized = normalizeString(uiAddressValue);
            const actualNormalized = normalizeString(extractedData.address);

            expect(actualNormalized).toBe(expectedNormalized);
            console.log("✓ Address values match");
        } else {
            console.log("⚠ Skipping address assertion - one or both values are empty");
        }

        if (extractedData.contactPhone && uiCleanedPhone) {
            expect(outlookEmailContactPhone).toBe(uiCleanedPhone);
            console.log("✓ Phone values match");
        } else {
            console.log("⚠ Skipping phone assertion - one or both values are empty");
        }

        if (extractedData.emailAddress && uiEmailValue) {
            expect(outlookEmailEmailAddress).toBe(uiEmailValue);
            console.log("✓ Email address values match");
        } else {
            console.log("⚠ Skipping email address assertion - one or both values are empty");
        }

        if (extractedData.serviceRequested && uiServiceValue) {
            expect(outlookEmailServiceRequested).toBe(uiServiceValue);
            console.log("✓ Service requested values match");
        } else {
            console.log("⚠ Skipping service assertion - one or both values are empty");
        }

        if (extractedData.zipCode && uiZipCodeValue) {
            expect(outlookEmailServiceRequested).toBe(uiServiceValue);
            console.log("✓ ZipCode values match");
        } else {
            console.log("⚠ Skipping zipCode assertion - one or both values are empty");
        }

        if (extractedData.description && uiDescriptionValue) {
            expect(outlookDescription).toBe(uiDescriptionValue);
            console.log("✓ Description values match");
        } else {
            console.log("⚠ Skipping description assertion - one or both values are empty");
        }

        return;
    }

    async validateEmailBodyContentsNew(context, emailValidation, emailData): Promise<void> {

        //Validating Outlook email contents with the email content in the UI Notification section

        // API-based email body validation placeholder
        const outlookMessageBody = context.messages[0].body.content;
        console.log("Message Body of the email content is: " + outlookMessageBody);

        // Parse the email content
        const extractedData = await this.parseSpecificEmailContent(outlookMessageBody);

        // Validate email content for invalid placeholder text
        console.log("=== VALIDATING EMAIL CONTENT ===");

        // Remove [EXTERNAL EMAIL] from the message for validation (this is allowed)
        const messageForValidation = outlookMessageBody.replace(/\[EXTERNAL EMAIL\]/gi, '');

        // Check for square brackets with any content
        const squareBracketMatches = messageForValidation.match(/\[[^\]]*\]/g);
        if (squareBracketMatches) {
            throw new Error(`Email contains invalid placeholder text with square brackets: ${squareBracketMatches.join(', ')}`);
        } else {
            console.log("✓ No invalid square bracket content found");
        }

        // Check for curly braces with any content
        const curlyBraceMatches = messageForValidation.match(/\{[^}]*\}/g);
        if (curlyBraceMatches) {
            throw new Error(`Email contains invalid placeholder text with curly braces: ${curlyBraceMatches.join(', ')}`);
        } else {
            console.log("✓ No invalid curly brace content found");
        }

        const doubleCurlyBraceMatches = messageForValidation.match(/\{\{[^}]*\}\}/g);
        if (doubleCurlyBraceMatches) {
            throw new Error(`Email contains invalid placeholder text with curly braces: ${curlyBraceMatches.join(', ')}`);
        } else {
            console.log("✓ No invalid curly brace content found");
        }

        // Check for exclamation mark patterns specifically like [!any text] or {!any text}
        const exclamationPatterns = messageForValidation.match(/[\[\{]![^\]\}]*[\]\}]/g);
        if (exclamationPatterns) {
            throw new Error(`Email contains invalid exclamation mark patterns: ${exclamationPatterns.join(', ')}`);
        } else {
            console.log("✓ No invalid exclamation mark patterns found");
        }

        console.log("✓ Email content validation passed - no invalid placeholder text found");

        const outlookEmailSource = extractedData.source.trim();
        const outlookEmailCustomerName = extractedData.customerName.trim();
        const outlookEmailAddress = extractedData.address.trim();
        const outlookEmailContactPhone = extractedData.contactPhone.trim();
        const outlookEmailEmailAddress = extractedData.emailAddress.trim();
        const outlookEmailServiceRequested = extractedData.serviceRequested.trim();
        const outlookEmailZipCode = extractedData.zipCode.trim();
        const outlookDescription = extractedData.description.trim();

        // Get UI values stored by WebCommonService for comparison
        const uiSourceValue = emailData.emailData.uiSourceValue;
        const uiFullCustomerName = emailData.emailData.uiFullCustomerName;
        const uiAddressValue = emailData.emailData.uiAddressValue;
        const uiCleanedPhone = emailData.emailData.uiCleanedPhone;
        const uiEmailValue = emailData.emailData.uiEmailValue;
        const uiServiceValue = emailData.emailData.uiServiceValue;
        const uiZipCodeValue = emailData.emailData.uiZipCodeValue;
        const uiDescriptionValue = emailData.emailData.uiDescriptionValue;

        // Perform assertions to ensure email values match UI values
        if (extractedData.source && uiSourceValue) {
            expect(outlookEmailSource).toBe(uiSourceValue);
            console.log("✓ Source values match");
        } else {
            console.log("⚠ Skipping source assertion - one or both values are empty");
        }

        if (extractedData.customerName && uiFullCustomerName) {
            expect(uiFullCustomerName.trim()).toContain(outlookEmailCustomerName);
            console.log("✓ Customer name values match");
        } else {
            console.log("⚠ Skipping customer name assertion - one or both values are empty");
        }

        if (extractedData.address && uiAddressValue) {
            // Normalize both strings to handle invisible characters
            const normalizeString = (str: string): string => {
                return str
                    .replace(/\u00A0/g, ' ')  // Non-breaking spaces
                    .replace(/\s+/g, ' ')     // Multiple spaces to single
                    .trim();
            };

            const expectedNormalized = normalizeString(uiAddressValue);
            const actualNormalized = normalizeString(extractedData.address);

            expect(actualNormalized).toContain(expectedNormalized);
            console.log("✓ Address values match");
        } else {
            console.log("⚠ Skipping address assertion - one or both values are empty");
        }

        if (extractedData.contactPhone && uiCleanedPhone) {
            expect(uiCleanedPhone.trim()).toBe(outlookEmailContactPhone.trim());
            console.log("✓ Phone values match");
        } else {
            console.log("⚠ Skipping phone assertion - one or both values are empty");
        }

        if (extractedData.emailAddress && uiEmailValue) {
            expect(outlookEmailEmailAddress).toBe(uiEmailValue);
            console.log("✓ Email address values match");
        } else {
            console.log("⚠ Skipping email address assertion - one or both values are empty");
        }

        if (extractedData.serviceRequested && uiServiceValue) {
            expect(outlookEmailServiceRequested).toBe(uiServiceValue);
            console.log("✓ Service requested values match");
        } else {
            console.log("⚠ Skipping service assertion - one or both values are empty");
        }

        if (extractedData.zipCode && uiZipCodeValue) {
            expect(outlookEmailServiceRequested).toBe(uiServiceValue);
            console.log("✓ ZipCode values match");
        } else {
            console.log("⚠ Skipping zipCode assertion - one or both values are empty");
        }

        if (extractedData.description && uiDescriptionValue) {
            expect(outlookDescription).toBe(uiDescriptionValue);
            console.log("✓ Description values match");
        } else {
            console.log("⚠ Skipping description assertion - one or both values are empty");
        }

        return;
    }

    async parseSpecificEmailContent(htmlContent: string) {
        console.log("=== DEBUGGING HTML PARSING ===");
        console.log("HTML Content length:", htmlContent.length);
        console.log("HTML Content preview:", htmlContent.substring(0, 1000));

        // Decode HTML entities first
        const decodedHtml = htmlContent
            .replace(/&nbsp;/g, ' ')
            .replace(/&amp;/g, '&')
            .replace(/&lt;/g, '<')
            .replace(/&gt;/g, '>');

        console.log("Decoded HTML preview:", decodedHtml.substring(0, 1000));

        const data = {
            source: '',
            customerName: '',
            address: '',
            contactPhone: '',
            emailAddress: '',
            serviceRequested: '',
            zipCode: '',
            description: ''
        };

        let sourceMatch = decodedHtml.match(/<strong>Source:\s*<\/strong>\s*<\/span>\s*<span[^>]*>\s*([^<]+)/i);
        if (!sourceMatch) {
            sourceMatch = decodedHtml.match(/<strong>Source:\s*<\/strong>\s*<span[^>]*>([^<]+)<\/span>/i);
        }
        if (!sourceMatch) {
            sourceMatch = decodedHtml.match(/<strong>Source:\s*<\/strong>[^<]*<span[^>]*>([^<]+)/i);
        }
        console.log("Source regex match:", sourceMatch);
        data.source = sourceMatch ? sourceMatch[1].trim() : '';

        // Customer Name
        let customerMatch = decodedHtml.match(/<strong>Customer Name:\s*<\/strong>\s*<\/span>\s*<span[^>]*>\s*([^<]+)/i);
        if (!customerMatch) {
            customerMatch = decodedHtml.match(/<strong>Customer Name:\s*<\/strong>\s*<span[^>]*>([^<]+)<\/span>\s*<span[^>]*>([^<]+)<br/i);
        }
        if (!customerMatch) {
            customerMatch = decodedHtml.match(/<strong>Customer Name:\s*<\/strong>[^<]*<span[^>]*>([^<]+)<\/span>[^<]*<span[^>]*>([^<]+)/i);
        }
        if (!customerMatch) {
            customerMatch = decodedHtml.match(/<strong>Customer Name:[^<]*<\/strong>(.*?)(?=<strong>|$)/is);
            if (customerMatch) {
                const nameText = customerMatch[1].replace(/<[^>]*>/g, '').trim();
                const nameParts = nameText.split(/\s+/).filter(part => part.length > 0);
                data.customerName = nameParts.join(' ');
            }
        } else {
            data.customerName = customerMatch[1].trim();
        }
        console.log("Customer Name regex match:", customerMatch);

        // Address
        let addressMatch = decodedHtml.match(/<strong>Address:\s*<\/strong>\s*<\/span>\s*<span[^>]*>\s*([^<]+)/i);
        if (!addressMatch) {
            addressMatch = decodedHtml.match(/<strong>Address:\s*<\/strong>(.*?)(?=<strong>|<br><br>|$)/is);
        }
        if (addressMatch) {
            data.address = addressMatch[1]
                .replace(/<[^>]*>/g, '')
                .replace(/\s+/g, ' ')
                .trim();
        }
        console.log("Address regex match:", addressMatch);

        // Contact Phone
        let phoneMatch = decodedHtml.match(/<strong>Contact Phone Number:\s*<\/strong>\s*<\/span>\s*<span[^>]*>\s*([^<]+)/i);
        if (!phoneMatch) {
            phoneMatch = decodedHtml.match(/<strong>Contact Phone Number:\s*<\/strong>\s*<span[^>]*>([^<]+)<\/span>/i);
        }
        if (!phoneMatch) {
            phoneMatch = decodedHtml.match(/<strong>Contact Phone Number:[^<]*<\/strong>[^<]*<span[^>]*>([^<]+)/i);
        }
        console.log("Phone regex match:", phoneMatch);
        data.contactPhone = phoneMatch ? phoneMatch[1].trim() : '';

        // Email Address
        let emailMatch = decodedHtml.match(/<strong>Email Address:\s*<\/strong>\s*<\/span>\s*<span[^>]*>\s*([^<]+)/i);
        if (!emailMatch) {
            emailMatch = decodedHtml.match(/<strong>Email Address:\s*<\/strong>\s*<span[^>]*>([^<]+)(?:<br|<\/span)/i);
        }
        if (!emailMatch) {
            emailMatch = decodedHtml.match(/<strong>Email Address:[^<]*<\/strong>[^<]*<span[^>]*>([^<]+)/i);
        }
        console.log("Email regex match:", emailMatch);
        data.emailAddress = emailMatch ? emailMatch[1].trim() : '';

        //Zip Code
        let zipCodeMatch = decodedHtml.match(/<strong>Zip Code:\s*<\/strong>\s*<span[^>]*>([^<]+)(?:<br|<\/span)/i);
        if (!zipCodeMatch) {
            zipCodeMatch = decodedHtml.match(/<strong>Zip Code:[^<]*<\/strong>[^<]*<span[^>]*>([^<]+)/i);
        }
        console.log("ZipCode regex match:", zipCodeMatch);
        data.zipCode = zipCodeMatch ? zipCodeMatch[1].trim() : '';

        // Detailed Description
        let descriptionMatch = decodedHtml.match(/<strong>Detailed Description:\s*<\/strong>\s*<\/span>\s*<span[^>]*>\s*([^<]+)/i);
        if (!descriptionMatch) {
            descriptionMatch = decodedHtml.match(/<strong>Detailed Description:\s*<\/strong>\s*<span[^>]*>([^<]+)(?:<br|<\/span)/i);
        }
        if (!descriptionMatch) {
            descriptionMatch = decodedHtml.match(/<strong>Detailed Description:[^<]*<\/strong>[^<]*<span[^>]*>([^<]+)/i);
        }
        console.log("description regex match:", descriptionMatch);
        data.description = descriptionMatch ? descriptionMatch[1].trim() : '';


        // Service Requested
        let serviceMatch = decodedHtml.match(/<strong>Service Requested:\s*<\/strong>\s*<\/span>\s*<span[^>]*>\s*([^<]+)/i);
        if (!serviceMatch) {
            serviceMatch = decodedHtml.match(/<strong>Service Requested:\s*<\/strong>\s*<span[^>]*>([^<]+)<\/span>/i);
        }
        if (!serviceMatch) {
            serviceMatch = decodedHtml.match(/<strong>Service Requested:[^<]*<\/strong>[^<]*<span[^>]*>([^<]+)/i);
        }
        console.log("Service regex match:", serviceMatch);
        data.serviceRequested = serviceMatch ? serviceMatch[1].trim() : '';

        console.log("=== PARSED DATA ===");
        console.log("Source:", data.source);
        console.log("Customer Name:", data.customerName);
        console.log("Address:", data.address);
        console.log("Contact Phone:", data.contactPhone);
        console.log("Email Address:", data.emailAddress);
        console.log("Service Requested:", data.serviceRequested);

        return data;
    }

    validateEmailSubjectContents() {
        // API-based email subject validation placeholder
        return;
    }

    findTargetEmail(): Promise<void> {
        expect(this.world.messages.length).toBeGreaterThan(0);
        return;
    }

    async validateNoEmailInNotificationSection(): Promise<void> {
        //Retrieve callId from the context's data store
        const callId = this.world.getCallId();
        //const callId = this.world.getDataMap().get('callid');
        const urlViewPath = this.world.parameters.urlViewPath;
        const myUrl = urlViewPath + callId;
        await this.getNotificationText(this.world, myUrl);
    }

    private async getNotificationText(world: any, url: string) {
        await world.page.goto(url, { waitUntil: 'networkidle' });
        await expect(world.page.locator('//h6[normalize-space(.)="No notifications found"]')).toBeVisible({ timeout: 20000 });
    }

    async getSubjectLine(): Promise<string> {

        // Use the callid parameter passed to the function
        const callId = this.world.getCallId();
        const urlViewPath = this.world.parameters.urlViewPath;
        const myUrl = urlViewPath + callId;

        //Navigate to the URL
        await this.world.page.goto(myUrl);

        const maxRetries = 8;
        let attempt = 0;
        let subjectText = '';
        let elementFound = false;

        while (attempt < maxRetries && !elementFound) {
            try {
                attempt++;
                console.log(`Attempt ${attempt}/${maxRetries} to find subject line element`);

                // Different strategies for different attempts
                if (attempt === 1) {
                    // First attempt: Just wait for network idle
                    await this.world.page.waitForLoadState('networkidle', {timeout: 15000});
                } else if (attempt <= 3) {
                    // Attempts 2-3: Reload and wait
                    await this.world.page.reload({waitUntil: 'networkidle', timeout: 15000});
                    await this.world.page.waitForTimeout(2000);
                } else if (attempt <= 6) {
                    // Attempts 4-6: Force navigate to URL again
                    await this.world.page.goto(myUrl, {waitUntil: 'networkidle', timeout: 15000});
                    await this.world.page.waitForTimeout(3000);
                } else {
                    // Final attempts: Hard refresh
                    await this.world.page.reload({waitUntil: 'load', timeout: 15000});
                    await this.world.page.waitForTimeout(5000);
                }

                // Try to find the element
                const subjectLine = this.world.page.locator('.MuiTypography-root.MuiTypography-caption.css-z59fme').first();

                // Wait for element to be present and visible
                await subjectLine.waitFor({state: 'visible', timeout: 8000});

                subjectText = await subjectLine.textContent() || '';

                if (subjectText.trim()) {
                    elementFound = true;
                    console.log(`Subject line found on attempt ${attempt}: "${subjectText}"`);
                } else {
                    throw new Error('Element visible but no text content');
                }

            } catch (error) {
                console.log(`Attempt ${attempt} failed: ${error.message}`);

                if (attempt === maxRetries) {
                    // Take screenshot on final failure
                    await this.world.page.screenshot({
                        path: `final-attempt-failure-${Date.now()}.png`, fullPage: true
                    });
                }
            }
        }

        if (!elementFound) {
            throw new Error(`Subject line element could not be found after ${maxRetries} attempts with various strategies`);
        }

        subjectText = subjectText.trim();

        // Store in the test context for later use
        this.world.setEmailSubject(subjectText);

        console.log("Subject line found:" + subjectText);

        return subjectText;
    }

    async getCallID(context: TestContext) {
        const cesService = new CESService(context);
        return await cesService.getCallID(context);
    }

    async generateSubjectLineAndValidateNoEmailPresent(): Promise<void> {
        // Use the callid parameter passed to the function
        const callId = this.world.getCallId();
        const urlViewPath = this.world.parameters.urlViewPath;
        const myUrl = urlViewPath + callId;

        //Navigate to the URL
        await this.world.page.goto(myUrl);
        console.log("URL View Path:", myUrl);

        //Get the customer firstName
        const customerFirstNameValue = await this.world.page.locator('h6:has-text("Customer First Name :") + *').textContent();
        console.log("First name is" +customerFirstNameValue);

        //Get the customer LastName
        const customerLastNameValue = await this.world.page.locator('h6:has-text("Customer Last Name :") + *').textContent();
        console.log("Last name is" +customerLastNameValue);

        //Construct the Email Subject Line
        const emailSubjectLine = "Scheduled Service - " + customerFirstNameValue + "" + customerLastNameValue;
        console.log("Email Subject Line is " +emailSubjectLine);

        //Subject line with a space in between first name and last name
        const emailSubjectLineWithSpace = "Scheduled Service - " + customerFirstNameValue + " " + customerLastNameValue;
        console.log("Email Subject Line with a space is " +emailSubjectLineWithSpace);

        //Assert that the emailSubjectLine text is not present in the web page
        await expect(this.world.page.locator(`text=${emailSubjectLine}`)).not.toBeVisible();

        //Assert that the emailSubjectLine text, which has a space is not present in the web page
        await expect(this.world.page.locator(`text=${emailSubjectLineWithSpace}`)).not.toBeVisible();

        this.world.setGeneratedSubjectLine(emailSubjectLine);
    }

    async validateEmailNotFound(): Promise<void> {

        // Validate Email Not found
        const generatedSubjectLine = this.world.getGeneratedSubjectLine();
        console.log("Subject line: " + generatedSubjectLine);

        const {targetMailbox}: { targetMailbox: string; } = this.world.parameters;

        let emailReceived = false;
        let messages = [];

        messages = await this.searchEmail({
            token: this.world.getToken(),
            delegatedUser: targetMailbox,
            subjectFilter: generatedSubjectLine
        });

        // Assert that messages array is empty or doesn't exist, meaning that email is not present/found
        expect(messages && messages.length).toBe(0);

    }

    /**
     * Consolidated method to validate email presence or absence in target mailbox based on EmailValidation column
     * This method combines all the email validation steps:
     * 1. Get access token
     * 2. Get subject line
     * 3. Search target email using contact email
     * 4. Validate email presence or absence based on EmailValidation column from DataTable
     * 5. Validate email body content for expected keywords (if EmailValidation is Success)
     */
    async validateEmailInTargetMailbox(dataTable: DataTable) {
        console.log("Starting email validation in target mailbox...");

        // Extract EmailValidation value from DataTable
        const data = dataTable.hashes()[0];
        const emailValidation = data['EmailValidation'];
        const subjectLine = this.world.getEmail().getEmailSubject();
        const targetMailbox = this.world.parameters.targetMailbox;
        console.log(`EmailValidation from DataTable: ${emailValidation}`);

        try {
            // Step 1: Get access token
            console.log("Getting access token...");
            await this.getAccessToken();
            console.log("Access token obtained successfully");

            // Step 2: Get subject line
            console.log(`Subject line generated: ${subjectLine}`);

            // Step 3: Search target email using contact email
            console.log("Searching for target email...");

            // Set timeout based on EmailValidation expectation
            const timeoutMinutes = emailValidation === 'Fail' ? 7 : 12;
            const timeoutMs = timeoutMinutes * 60 * 1000;
            const pollIntervalMs = 20000;
            const startTime = Date.now();
            let emailReceived = false;
            let messages = [];
            console.log(`Starting email polling for up to ${timeoutMinutes} minutes...`);

            while ((Date.now() - startTime) < timeoutMs) {
                console.log(`Checking for email... (${Math.round((Date.now() - startTime) / 1000)}s elapsed)`);

                messages = await this.searchEmail({
                    token: this.world.getToken(),
                    delegatedUser: targetMailbox,
                    subjectFilter: subjectLine
                });

                if (messages && messages.length > 0) {
                    emailReceived = true;
                    break;
                }

                // Wait before next poll (only if we haven't found the email and haven't timed out)
                if ((Date.now() - startTime + pollIntervalMs) < timeoutMs) {
                    await new Promise(resolve => setTimeout(resolve, pollIntervalMs));
                }
            }

            // Step 4: Validate email presence or absence based on EmailValidation column
            console.log(`Step 4: Validating email based on EmailValidation: ${emailValidation}`);

            if (emailValidation === 'Success') {
                // Email should be present - validate email
                console.log("EmailValidation is 'Success' - expecting email to be present...");
                expect(emailReceived).toBe(true);
                console.log(`Email found successfully. Found ${messages.length} message(s)`);

                // Step 5: Validate email body content for expected keywords
                console.log("Step 5: Validating email body content...");
                this.world.messages = messages; // Store messages for body validation
                await this.validateEmailBodyContents();
                console.log("Email body content validation completed successfully");

            } else if (emailValidation === 'Fail') {
                // Email should NOT be present
                console.log("EmailValidation is 'Fail' - expecting no email to be present...");
                expect(emailReceived).toBe(false);
                console.log("Email validation successful - no email found as expected");
            } else {
                throw new Error(`Invalid EmailValidation value: ${emailValidation}. Expected 'Success' or 'Fail'`);
            }

            console.log("Consolidated email validation completed successfully");

        } catch (error) {
            console.error("Error during consolidated email validation:", error);
            throw error;
        }
    }

    async validateEmailInTargetMailboxNew(context: any, dataTable: DataTable, emailData) {
        console.log("Starting email validation in target mailbox...");

        // Extract EmailValidation value from DataTable
        const data = dataTable.hashes()[0];
        const emailValidation = data['EmailValidation'];
        const subjectLine = context.getEmail().getEmailSubject();
        const targetMailbox = context.parameters.targetMailbox;
        console.log(`EmailValidation from DataTable: ${emailValidation}`);

        try {
            // Step 1: Get access token
            console.log("Getting access token...");
            await context.getToken();
            console.log("Access token obtained successfully");

            // Step 2: Get subject line
            console.log(`Subject line generated: ${subjectLine}`);

            // Step 3: Search target email using contact email
            console.log("Searching for target email...");

            // Set timeout based on EmailValidation expectation
            const timeoutMinutes = emailValidation === 'Fail' ? 7 : 12;
            const timeoutMs = timeoutMinutes * 60 * 1000;
            const pollIntervalMs = 20000;
            const startTime = Date.now();
            let emailReceived = false;
            let messages = [];
            console.log(`Starting email polling for up to ${timeoutMinutes} minutes...`);

            while ((Date.now() - startTime) < timeoutMs) {
                console.log(`Checking for email... (${Math.round((Date.now() - startTime) / 1000)}s elapsed)`);

                messages = await this.searchEmail({
                    token: context.getToken(),
                    delegatedUser: targetMailbox,
                    subjectFilter: subjectLine
                });

                if (messages && messages.length > 0) {
                    emailReceived = true;
                    break;
                }

                // Wait before next poll (only if we haven't found the email and haven't timed out)
                if ((Date.now() - startTime + pollIntervalMs) < timeoutMs) {
                    await new Promise(resolve => setTimeout(resolve, pollIntervalMs));
                }
            }

            // Step 4: Validate email presence or absence based on EmailValidation column
            console.log(`Step 4: Validating email based on EmailValidation: ${emailValidation}`);

            if (emailValidation === 'Success') {
                // Email should be present - validate email
                console.log("EmailValidation is 'Success' - expecting email to be present...");
                expect(emailReceived).toBe(true);
                console.log(`Email found successfully. Found ${messages.length} message(s)`);

                // Step 5: Validate email body content for expected keywords
                console.log("Step 5: Validating email body content...");
                context.messages = messages; // Store messages for body validation
                await this.validateEmailBodyContentsNew(context, emailValidation, emailData);
                console.log("Email body content validation completed successfully");
            } else if (emailValidation === 'Fail') {
                // Email should NOT be present
                console.log("EmailValidation is 'Fail' - expecting no email to be present...");
                expect(emailReceived).toBe(false);
                console.log("Email validation successful - no email found as expected");
            } else {
                throw new Error(`Invalid EmailValidation value: ${emailValidation}. Expected 'Success' or 'Fail'`);
            }

            console.log("Consolidated email validation completed successfully");

        } catch (error) {
            console.error("Error during consolidated email validation:", error);
            throw error;
        }
    }


    async sendEmailWithRandomSubject(
        senderEmail: string,
        recipientEmail: string,
        subject: string,
        bodyContent: string,
        bodyType: 'Text' | 'HTML' = 'Text',
        uniqueName?: string
    ): Promise<string> {
        // Add random number to make subject unique
        const randomNumber = Math.floor(Math.random() * 10000);
        const uniqueSubject = subject + randomNumber;

        // Generate a unique name if not provided
        const nameToUse = uniqueName ;

        // Replace placeholders in the body
        let updatedBody = bodyContent;
        updatedBody = updatedBody.replace(/<timestamp>/g, Date.now().toString());
        updatedBody = updatedBody.replace(/<unique_name>/g, nameToUse);

        // Store the unique subject in context for later verification
        this.world.setEmailSubject(uniqueSubject);

        await this.composeAndSendEmail(senderEmail, recipientEmail, uniqueSubject, updatedBody, bodyType);


        return uniqueSubject;
    }

    async composeAndSendEmail(
        senderEmail: string,
        recipientEmail: string,
        subject: string,
        bodyContent: string,
        bodyType: 'Text' | 'HTML' = 'HTML'
    ): Promise<void> {

        const token = this.world.getToken();
        if (!token) {
            throw new Error('Access token is not available. Please call getAccessToken() first.');
        }

        const headers = {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json'
        };

        const emailMessage = {
            message: {
                subject: subject,
                body: {
                    contentType: bodyType,
                    content: bodyContent
                },
                toRecipients: [
                    {
                        emailAddress: {
                            address: recipientEmail
                        }
                    }
                ]
            },
            saveToSentItems: true
        };

        const url = `https://graph.microsoft.com/v1.0/users/${senderEmail}/sendMail`;

        try {
            const response: AxiosResponse = await axios.post(url, emailMessage, { headers });

            if (response.status === 202) {
                console.log(" Email sent successfully!");
            } else {
                console.log(`Email sent with status: ${response.status}`);
            }
        } catch (error) {
            console.error("ERROR sending email:", error.response ? error.response.data : error.message);
        }
    }


}

import {Then} from '@cucumber/cucumber';
import TestContext from "../../main/state/TestContext";
import {DataTable} from '@cucumber/cucumber';
import {expect} from "@playwright/test";
import axios, {AxiosResponse} from "axios";
import fs from "fs";
import {ApiEmailService} from "../../main/domain/service/email/ApiEmailService";
import {CommonService} from "../../main/domain/service/common/CommonService";
import Reporting from "../../main/reporting/logger/reporting";
import {LogType} from "../../main/reporting/logger/LogType";

const emailValidationQueue = require('../../utils/emailValidationQueue');

interface GetTokenParams {
    tenantId: string;
    clientId: string;
    clientSecret: string;
    username: string;
    password: string;
    callId: string;
}

/**
 * New step definition for queueing email validation instead of performing it immediately
 * This step collects the necessary data and queues it for bulk processing at test run end
 */
Then('Queue email validation for bulk processing', async function (this: TestContext, dataTable: DataTable) {
    const data = dataTable.hashes()[0];
    const scenarioName = this.getTestCaseName();
    const dataMap = this.getDataMap();
    // Collect all necessary data for email validation
    const emailValidationData = {
        scenarioName: scenarioName,
        expectedValidation: data['EmailValidation'],
        subjectLine: this.getEmail().getEmailSubject(),
        targetMailbox: this.parameters.targetMailbox,
        accessToken: await getAccessToken(this),
        callId: (this as any).callId || '',
        tags: this.getTagList(),
        // Store any additional email-related data collected during the scenario
        emailData: {
            uiSourceValue: dataMap.get('emailsourceValue'),
            uiFullCustomerName: dataMap.get('emailfullCustomerName'),
            uiAddressValue: dataMap.get('emailaddressValue'),
            uiCleanedPhone: dataMap.get('emailcleanedPhone'),
            uiEmailValue: dataMap.get('emailValue'),
            uiServiceValue: dataMap.get('emailserviceValue'),
            uiZipCodeValue: dataMap.get('emailzipcodeValue'),
            uiDescriptionValue: dataMap.get('emaildescriptionValue'),
            // brandInfo: (this as any).brandInfo || {},
            // appointmentDetails: (this as any).appointmentDetails || {},
            // notificationDetails: (this as any).notificationDetails || {}
        }
    };

    // Queue the email validation data
    emailValidationQueue.addEmailValidation(emailValidationData);

    console.log(`✓ Email validation queued for bulk processing at test run end`);
    console.log(`  Scenario: ${scenarioName}`);
    console.log(`  Expected: ${data.EmailValidation}`);
});

Then('perform bulk email validation', {timeout: 60 * 60 * 1000}, async function (this: TestContext) {
    console.log("[LOG] Performing bulk email validation for queued emails...");
    await performBulkEmailValidation(this);
    console.log("[LOG] Bulk email validation processing completed.");
});

async function getAccessToken(testContext: TestContext): Promise<string> {
    console.log("[LOG] Getting access token... in the API EMAIL SERVICE");
    const token = await getToken(testContext);
    testContext.setToken(token);
    expect(testContext.getToken()).toBeDefined();
    return token;
}

async function getToken(testContext: TestContext): Promise<string> {
    console.log("[LOG] Starting authentication via ROPC...");
    const url = `https://login.microsoftonline.com/${testContext.parameters.tenantId}/oauth2/v2.0/token`;
    const data = new URLSearchParams({
        'grant_type': 'password',
        'client_id': testContext.parameters.clientId,
        'client_secret': testContext.parameters.clientSecret,
        'username': testContext.parameters.username,
        'password': testContext.parameters.password,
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

async function performBulkEmailValidation(testContext: TestContext) {
    console.log("Starting bulk email validation...");

    const emailValidationData = emailValidationQueue.getQueue();

    if (emailValidationData.length === 0) {
        console.log("No email validations to perform");
        return;
    }

    let validationResults = {
        total: emailValidationData.length,
        passed: 0,
        failed: 0,
        errors: []
    };

    console.log(`Found ${emailValidationData.length} email validations to process`);

    for (const emailData of emailValidationData) {
        try {
            console.log(`Validating email for scenario: ${emailData.scenarioName}`);

            // Perform actual email validation here
            const isValid = await validateSingleEmail(emailData);

            if (isValid) {
                validationResults.passed++;
                await logToDashboard(testContext, "Email Verification PASSED for : ", emailData.scenarioName);
                console.log(`✓ Email validation passed for: ${emailData.scenarioName}`);
            } else {
                validationResults.failed++;
                validationResults.errors.push({
                    scenario: emailData.scenarioName,
                    error: 'Email validation failed'
                });
                await logToDashboard(testContext, "Email Verification FAILED for : ", emailData.scenarioName);
                console.log(`✗ Email validation failed for: ${emailData.scenarioName}`);
            }
        } catch (error) {
            validationResults.failed++;
            validationResults.errors.push({
                scenario: emailData.scenarioName,
                error: error.message
            });
            await logToDashboard(testContext,"Email Verification FAILED for : ", emailData.scenarioName);
            console.error(`Error validating email for ${emailData.scenarioName}: ${error.message}`);
        }
    }

    // Log summary
    console.log(`
Email Validation Summary:
========================
Total: ${validationResults.total}
Passed: ${validationResults.passed}
Failed: ${validationResults.failed}
        `);

    if (validationResults.errors.length > 0) {
        console.log("Errors:");
        validationResults.errors.forEach(error => {
            console.log(`  - ${error.scenario}: ${error.error}`);
        });
    }

    // Save results to file
    fs.writeFileSync('email-validation-results.json', JSON.stringify(validationResults, null, 2));

    // Clean up queue
    emailValidationQueue.clearQueue();
}

async function validateSingleEmail(emailData) {
    try {
        // Try to import and use the existing email service
        const {ApiEmailService} = require('../../main/domain/service/email/ApiEmailService');

        // Create a mock email service context to reuse existing validation logic
        const mockContext = {
            getToken: () => emailData.accessToken,
            getEmail: () => ({getEmailSubject: () => emailData.subjectLine}),
            parameters: {targetMailbox: emailData.targetMailbox},
            messages: null,
            getNblySession: () => ({
                getToken: () => emailData.accessToken
            })
        };

        const emailService = new ApiEmailService(mockContext);

        // Create a mock DataTable for the validation
        const mockDataTable = {
            hashes: () => [{EmailValidation: emailData.expectedValidation}]
        };

        // Perform the validation using existing logic
        await emailService.validateEmailInTargetMailboxNew(mockContext, mockDataTable, emailData);
        return true;
    } catch (importError) {
        console.warn(`Error caught in validating email: ${importError.message}, trace: ${importError.stack}`);
        return false;
    }
}

async function logToDashboard(testContext: TestContext, description: string, content: string): Promise<void> {
    if (testContext.getLiveReport()) {
        const scenarioName: string = testContext.getTestCaseName();
        Reporting.getLogger(scenarioName)
            .log(LogType.INFO, scenarioName, description, "", content);
    } else {
        console.log("Will not log to dashboard report as live reporting is OFF");
    }
}


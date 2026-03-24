import TestContext from "../../../state/TestContext";
import { DataTable } from "@cucumber/cucumber";
import { expect, request } from "@playwright/test";
import Email from "../../model/Email";

export abstract class CommonService {

    constructor(protected world: TestContext) {
        // Constructor
    }

    sleep(millis) {
        return new Promise(resolve => setTimeout(resolve, millis));
    }

    async fetchdata(url: string, method: string, accessToken: string, data?: object) {
        const apiRequest = await request.newContext();
        console.log(`📡 Sending ${method} request to: ${url}`);
        const response = await apiRequest[method.toLowerCase()](url, {
            headers: { Authorization: `bearer ${accessToken}`, 'Content-Type': 'application/json' },
            data,
        });
        console.log(`Response: ${await response.json()}`);
        if (!response.ok()) throw new Error(`${method} request failed: ${await response.text()}`);
        const statusCode = response.status();
        const responseBody = await response.json();
        return { statusCode, responseBody };
    }

    abstract selectBrand(dataTable: DataTable): Promise<void>;

    abstract userSelectsBrandForOutboundCall(dataTable: DataTable): Promise<void>;

    abstract workNavigation(workType: string): void;

    abstract clickOnLeftPanel(menuItem: string): void;

    abstract createOutboundCall(brand: string): void;

    abstract createCallQueue(brand: string, dataTable: DataTable): void;

    abstract takeCallFromCallQueue(): void;

    abstract generateUniqueAlphabeticString(): Promise<string>;

    abstract getCallIdFromURL(): void;

    abstract verifyReport(dataTable: DataTable): void;

    abstract compareCallerAndNotificationDetails(): void;

    abstract selectDispositionAndSubmit(): void;

    abstract selectDispositionForEndCall(dataTable: DataTable): void;

    abstract enterNoEmailConfiguredZipCode(): void;

    async verifyNotificationDetails(dataTable: DataTable) {
        await this.world.page.waitForTimeout(6000);
        let customerName = "";
        if (this.world.getCustomer().getCustomerFN() && this.world.getCustomer().getCustomerLN()) {
            customerName = `${this.world.getCustomer().getCustomerFN()} ${this.world.getCustomer().getCustomerLN()}`;
        } else {
            customerName = "";
        }
        const phoneNumber = this.world.getCustomer().getPhoneNumber().replace(/\D+/g, '');
        const email = this.world.getCustomer().getCustomerEmail();
        const address = this.world.getCustomer().getAddress();
        const service = this.world.getLead().getServiceType();
        const pos = this.world.getLead().getPos();
        const zipCode = this.world.getLead().getZipCode();
        const desc = this.world.getLead().getDescription();

        const data = dataTable.hashes()[0];
        const bookingType = data['BookingType'];
        const verifyTotalCost = data['VerifyTotalCost'];
        await this.world.page.getByTestId('FilterAltIcon').click({ timeout: 10000 });
        if (customerName.length > 0) {
            await this.world.page.getByRole('textbox', { name: 'Customer Name' }).click();
            await this.world.page.getByRole('textbox', { name: 'Customer Name' }).fill(customerName);
        }
        await this.world.page.getByRole('textbox', { name: 'Caller' }).click();
        await this.world.page.getByRole('textbox', { name: 'Caller' }).fill(phoneNumber);
        await this.world.page.getByRole('button', { name: 'Search' }).click();
        await this.world.page.waitForTimeout(2000);
        if (customerName.length > 0) {
            await expect(this.world.page.getByText(customerName).first()).toBeVisible({ timeout: 20000 });
        }
        await this.world.page.getByTestId('VisibilityIcon').first().click();
        await this.world.page.waitForTimeout(3000);
        await this.world.page.waitForLoadState('networkidle');
        await this.world.page.waitForLoadState('domcontentloaded');

        // Initialize DataMap if not exists
        if (!this.world.getDataMap()) {
            this.world.setDataMap(new Map<string, string>());
            this.world.getDataMap().set('bookingType', bookingType);
        }

        let emailSubjectLine = '';
        if (!this.world.getEmail()) {
            let email = new Email();
            this.world.setEmail(email);
        }

        if (this.world.getDataMap().get('contactFlag') === 'false' || pos === 'SmartWare') {
            await this.world.page.waitForTimeout(2000);
            await expect(this.world.page.locator('.MuiTypography-root.MuiTypography-subtitle2').getByText('No notifications found')).toBeVisible({ timeout: 20000 });
            emailSubjectLine = `${this.world.getDataMap().get('bookingType')} Service - ${customerName}`;
            this.world.getEmail().setEmailSubject(emailSubjectLine);
        }
        else {
            if (this.world.getDataMap().get('emailFlag') === 'false') {
                await this.world.page.waitForTimeout(2000);
                await expect(this.world.page.locator('.MuiTypography-root.MuiTypography-subtitle2').getByText('No notifications found')).toBeVisible({ timeout: 20000 });
                emailSubjectLine = `${this.world.getDataMap().get('bookingType')} Service - ${customerName}`;
                this.world.getEmail().setEmailSubject(emailSubjectLine);
            }
            else {
                await this.world.page.waitForTimeout(2000);
                console.log(`Contact Email: ${this.world.getCes().getContactEmail()}`);
                await this.world.page.reload({ waitUntil: 'networkidle' });
                //await this.world.page.locator('.MuiCardContent-root').getByText(this.world.getCes().getContactEmail()).click();
                await this.world.page.locator('.MuiCardContent-root').nth(5).click();
                emailSubjectLine = await this.world.page.locator('.MuiTypography-root.MuiTypography-caption').first().textContent();
                console.log('subject ',emailSubjectLine);
                this.world.getEmail().setEmailSubject(emailSubjectLine.trim());
                // Extract all notification details using robust helper methods
                let customerFullName = "";
                let addressValue = ""
                let phoneValue = "";
                let emailValue = "";
                let serviceValue = "";
                let zipCodeValue = "";
                let detailedDescriptionValue = "";
                let emailsourceText = "";

                if (bookingType.toLowerCase() === "unscheduled" || bookingType.toLowerCase() === "scheduled") {

                  //  const emailsourceText = await this.world.page.locator('//strong[contains(text(), \'Source:\')]/following-sibling::span').textContent();
                  //  console.log("Source text is :", emailsourceText);
                    let emailsourceText;

                    const locator1 = this.world.page.locator("//strong[contains(text(), 'Source:')]/following-sibling::span");

                    if (await locator1.count() > 0) {
                        emailsourceText = await locator1.textContent();
                    } else {
                        const locator2 = this.world.page.locator('p:has-text("Source:") span').nth(1);
                        emailsourceText = await locator2.textContent();
                    }

                    console.log("Source text is :", emailsourceText?.trim());


                } //else if (bookingType.toLowerCase() === "scheduled") {
                   // const emailsourceText = await this.world.page.locator('//strong[contains(text(), \'Source:\')]/parent::span/following-sibling::span').textContent();
                   // console.log("Source text is :", emailsourceText);
               // }


                switch (bookingType.toLowerCase()) {
                    case "unscheduled":
                    case "scheduled":
                    case "emergency":
                        const customerFirstName = await this.world.page.locator('//strong[contains(text(), \'Customer Name:\')]/following-sibling::span[position() <= 2]').nth(0);
                        const customerSecondName = await this.world.page.locator('//strong[contains(text(), \'Customer Name:\')]/following-sibling::span[position() <= 2]').nth(1);
                        const customerFirstNameText = await customerFirstName.textContent();
                        const customerSecondNameText = await customerSecondName.textContent();
                        customerFullName = customerFirstNameText?.trim() + " " + customerSecondNameText?.trim();
                        addressValue = await this.world.page.locator('//strong[contains(text(), "Address:")]/following-sibling::span[1]').nth(0).textContent();
                        phoneValue = await this.world.page.locator('//strong[contains(text(), "Contact Phone Number:")]/following-sibling::span[1]').nth(0).textContent();
                        emailValue = await this.world.page.locator('//strong[contains(text(), "Email Address:")]/following-sibling::span[1]').nth(0).textContent();
                        serviceValue = await this.world.page.locator('//strong[contains(text(), "Service Requested:")]/following-sibling::span[1]').nth(0).textContent();
                        break;
                    //case "emergency":
                      //  customerFullName = await this.world.page.locator('p:has(strong:text("Customer Name:")) span').nth(1).textContent();
                        //addressValue = await this.world.page.locator('p:has(strong:text("Address:")) span').nth(1).textContent();
                        //phoneValue = await this.world.page.locator('p:has(strong:text("Contact Phone Number:")) span').nth(1).textContent();
                        //emailValue = await this.world.page.locator('p:has(strong:text("Email Address:")) span').nth(1).textContent();
                        //serviceValue = await this.world.page.locator('p:has(strong:text("Service Requested:")) span').nth(1).textContent();
                        //break;
                    case "followup":
                        console.log("Inside followup block, these are UI email extracted values");
                        // const firstName = await this.world.page.locator('//strong[normalize-space()=\'Customer Name:\']/parent::span/following-sibling::span[1]');
                        // const secondName = await this.world.page.locator('//strong[normalize-space()=\'Customer Name:\']/parent::span/following-sibling::span[2]');
                        // const firstNameText = await firstName.textContent();
                        // const secondNameText = await secondName.textContent();
                        // customerFullName = firstNameText?.trim() + " " + secondNameText?.trim();
                        // phoneValue = await this.world.page.locator('//p[.//strong[contains(normalize-space(), \'Contact Phone Number:\')]]//b').textContent();
                        // zipCodeValue = await this.world.page.locator('//p[.//strong[contains(normalize-space(), \'Zip Code:\')]]//b').textContent();
                        // detailedDescriptionValue = await this.world.page.locator('//p[.//strong[contains(normalize-space(), \'Detailed Description:\')]]//span[2]').textContent();
                        // Detect structure 1 (direct sibling)
                        const directSiblingCheck = this.world.page.locator(
                            "//strong[contains(normalize-space(), 'Customer Name:')]/following-sibling::span[1]"
                        );

                        // Detect structure 2 (parent span wrapper)
                        const parentSpanCheck = this.world.page.locator(
                            "//strong[normalize-space()='Customer Name:']/parent::span/following-sibling::span[1]"
                        );

                        let firstNameText = "";
                        let secondNameText = "";

                        if (await directSiblingCheck.count() > 0) {
                            // ✅ Structure 1 (Direct sibling)

                            const firstName = this.world.page.locator(
                                "//strong[contains(normalize-space(), 'Customer Name:')]/following-sibling::span[1]"
                            );
                            const secondName = this.world.page.locator(
                                "//strong[contains(normalize-space(), 'Customer Name:')]/following-sibling::span[2]"
                            );

                            firstNameText = (await firstName.textContent())?.trim() || "";
                            secondNameText = (await secondName.textContent())?.trim() || "";

                            phoneValue = (await this.world.page.locator(
                                "//strong[contains(normalize-space(), 'Contact Phone Number:')]/following-sibling::span[1]"
                            ).textContent())?.trim();

                            zipCodeValue = (await this.world.page.locator(
                                "//strong[contains(normalize-space(), 'Zip Code:')]/following-sibling::span[1]"
                            ).textContent())?.trim();

                            detailedDescriptionValue = (await this.world.page.locator(
                                "//strong[contains(normalize-space(), 'Detailed Description:')]/following-sibling::span[1]"
                            ).textContent())?.trim();

                        } else if (await parentSpanCheck.count() > 0) {
                            // ✅ Structure 2 (Strong inside span)

                            const firstName = this.world.page.locator(
                                "//strong[normalize-space()='Customer Name:']/parent::span/following-sibling::span[1]"
                            );
                            const secondName = this.world.page.locator(
                                "//strong[normalize-space()='Customer Name:']/parent::span/following-sibling::span[2]"
                            );

                            firstNameText = (await firstName.textContent())?.trim() || "";
                            secondNameText = (await secondName.textContent())?.trim() || "";

                            phoneValue = (await this.world.page.locator(
                                "//p[.//strong[contains(normalize-space(), 'Contact Phone Number:')]]//b"
                            ).textContent())?.trim();

                            zipCodeValue = (await this.world.page.locator(
                                "//p[.//strong[contains(normalize-space(), 'Zip Code:')]]//b"
                            ).textContent())?.trim();

                            detailedDescriptionValue = (await this.world.page.locator(
                                "//p[.//strong[contains(normalize-space(), 'Detailed Description:')]]//span[2]"
                            ).textContent())?.trim();
                        }

                        customerFullName = `${firstNameText} ${secondNameText}`.trim();

                        break;

                }
                console.log("****EXTRACTED NOTIFICATION DETAILS****");
                console.log("Extracted Customer Name: " + customerFullName);
                console.log("Extracted Address: " + addressValue);
                console.log("Extracted Phone: " + phoneValue);
                console.log("Extracted Email: " + emailValue);
                console.log("Extracted Service: " + serviceValue);
                console.log("Extracted zipCode: " + zipCodeValue);
                console.log("========================================");
                console.log("****EXPECTED DETAILS****");
                console.log("Expected Customer Name: " + customerName);
                console.log("Expected Address: " + address);
                console.log("Expected Phone: " + phoneNumber);
                console.log("Expected Email: " + email);
                console.log("Expected Service: " + service);
                console.log("========================================");

                if (!this.world.getDataMap()) {
                    this.world.setDataMap(new Map<string, string>());
                }

                const dataMap = this.world.getDataMap();

                // Store UI notification values (email section) in dataMap for access in other step definition files

                if (bookingType.toLowerCase() === "unscheduled" || bookingType.toLowerCase() === "scheduled" || bookingType.toLowerCase() === "emergency" ) {

                    dataMap.set('emailsourceValue', emailsourceText?.trim() || '');
                    dataMap.set('emailfullCustomerName', customerFullName);
                    dataMap.set('emailaddressValue', addressValue?.trim() || '');
                    dataMap.set('emailcleanedPhone', phoneValue);
                    dataMap.set('emailValue', emailValue?.trim() || '');
                    dataMap.set('emailserviceValue', serviceValue?.trim() || '');
                } else {
                    dataMap.set('emailfullCustomerName', customerFullName);
                    dataMap.set('emailaddressValue', addressValue?.trim() || '');
                    dataMap.set('emailcleanedPhone', phoneValue);
                    dataMap.set('emailValue', emailValue?.trim() || '');
                    dataMap.set('emailserviceValue', serviceValue?.trim() || '');
                }

                if (bookingType.toLowerCase() === "followup") {
                    const description = this.world.getLead().getDescription();
                    if (zipCode && zipCodeValue) {
                        expect(zipCodeValue?.trim()).toContain(zipCode?.trim());
                    }

                    if (description && detailedDescriptionValue) {
                        expect(detailedDescriptionValue?.trim()).toContain(description?.trim());
                    }

                    if(phoneValue && phoneNumber) {
                        expect(phoneValue?.trim()).toContain(phoneNumber?.trim());
                    }

                    if(customerFullName && customerName) {
                        expect(customerFullName?.trim()).toContain(customerName?.trim());
                    }

                } else {

                    //expect(customerFullName?.trim()).toContain(customerName?.trim());

                    if(customerFullName && customerName) {
                        expect(customerFullName?.trim()).toContain(customerName?.trim());
                    }
                    // Direct partial search for address confirmation (case-insensitive)
                    if (address && addressValue) {
                        const expectedAddr = address.split(',')[0].trim().toLowerCase();
                        const actualAddr = addressValue.split(',')[0].trim().toLowerCase();

                        console.log("Normalized expected (lowercase): '" + expectedAddr + "'");
                        console.log("Normalized actual (lowercase): '" + actualAddr + "'");

                        // Perform case-insensitive partial search
                        const isPartialMatch = expectedAddr.includes(actualAddr);
                        console.log("Partial search result:", isPartialMatch);

                        if (isPartialMatch) {
                            console.log("✅ Address validation PASSED - partial search found match");
                        } else {
                            console.log("❌ Address validation FAILED - partial search found no match");
                            console.log("Falling back to original assertion...");
                            expect(addressValue?.trim()).toContain(address?.trim());
                        }
                    } else {
                        console.log("⚠️ Address validation skipped - missing data");
                        if (!address) console.log("Expected address is null/empty");
                        if (!addressValue) console.log("Actual address is null/empty");
                    }

                    if ( phoneValue && phoneNumber) {
                        expect(phoneValue?.trim()).toContain(phoneNumber?.trim());
                    }

                    if(email && emailValue) {
                        expect(emailValue?.trim()).toContain(email?.trim());
                    }

                    if(service && serviceValue) {
                        expect(serviceValue?.trim()).toContain(service?.trim());
                    }

                }

            }
        }

        //Verify if the text 250, which is the total estimate of the item cost is present in the UI

        if (verifyTotalCost !== undefined) {
            // Wait for elements and validate with timeout
            await this.world.page.waitForSelector('.MuiTypography-root.MuiTypography-body1.MuiTypography-alignCenter');
            await expect(this.world.page.locator('.MuiTypography-root.MuiTypography-body1.MuiTypography-alignCenter').nth(0))
                .toContainText('$250.00 - $275.00', { timeout: 10000 });
        }
    }

    async navigateToURLAndVerifyDetails() {
        await this.world.page.goto('https://shr-can.nblytest.com/static/can-web/release/can/call/view/62a1d203-cd37-435d-b096-a8730620ffd1');

        await this.world.page.locator('.MuiCardContent-root').getByText('pburdine@mosquitojoe.com').click();

        const emailSubjectLine = await this.world.page.locator('.MuiTypography-root.MuiTypography-caption').first().textContent();
        console.log("Email Subject Line is: " + emailSubjectLine?.trim());

        // Extract customer name using the robust helper method
        let customerNameText;
        try {
            const customerFirstName = await this.world.page.locator('//strong[contains(text(), \'Customer Name:\')]/following-sibling::span[position() <= 2]').nth(0);
            const customerSecondName = await this.world.page.locator('//strong[contains(text(), \'Customer Name:\')]/following-sibling::span[position() <= 2]').nth(1);
            const customerFirstNameText = await customerFirstName.textContent();
            const customerSecondNameText = await customerSecondName.textContent();
            customerNameText = customerFirstNameText + " " + customerSecondNameText;
        } catch (error) {
            customerNameText = await this.world.page.locator('p:has(strong:text("Customer Name:")) span').nth(1).textContent();
        }
        console.log("Customer Name text :", customerNameText);

        // Clean up the customer name by removing line breaks and extra whitespace
        const emailfullCustomerName = customerNameText?.replace(/<br\s*\/?>/gi, ' ').replace(/\s+/g, ' ').replace(/\u00A0/g, ' ').trim() || '';
        console.log("Customer Name value is:", emailfullCustomerName);

        const emailfullAddressContainer = await this.world.page.locator('//strong[contains(text(), "Address:")]/parent::*').first();
        const fullText = await emailfullAddressContainer.textContent();

        // Remove everything before "Address:" and everything after address ends
        let addressOnly = fullText?.split('Address:')[1] || '';
        addressOnly = addressOnly.split('Contact Phone Number:')[0];
        addressOnly = addressOnly.split('Email Address:')[0];
        addressOnly = addressOnly.split('Service Requested:')[0];
        addressOnly = addressOnly.trim();

        console.log("Address value is: " + addressOnly);

        // Get the parent element containing the phone number text
        const contactPhoneNumberElement = await this.world.page.locator('//strong[contains(text(), "Contact Phone Number:")]/parent::*');
        const phoneText = await contactPhoneNumberElement.textContent();

        // Extract phone number from the full text
        const phoneMatch = phoneText?.match(/Contact Phone Number:\s*([0-9\s\-\(\)\.]+)/);
        const emailPhoneValue = phoneMatch ? phoneMatch[1].replace(/\u00A0/g, ' ').trim() : '';
        console.log("Phone Value:", emailPhoneValue); // "Dwyer Call Center"

        const emailcleanedPhone = emailPhoneValue?.replace(/\D/g, '') || '';
        console.log("Cleaned phone value is: " + emailcleanedPhone);

        const emailSpan = await this.world.page.locator('//strong[contains(text(), "Email Address:")]/following-sibling::span[1]');
        const emailValue = await emailSpan.textContent();
        console.log("Email value is: " + emailValue);

        const serviceSpan = await this.world.page.locator('//strong[contains(text(), "Service Requested:")]/following-sibling::span[1]');
        const emailserviceValue = await serviceSpan.textContent();
        console.log("Service value is: " + emailserviceValue);
    }

    async verifySubjectLineWithUpdatedTemplate (dataTable: DataTable) {

        await this.world.page.waitForTimeout(6000);
        let customerName = "";
        if (this.world.getCustomer().getCustomerFN() && this.world.getCustomer().getCustomerLN()) {
            customerName = `${this.world.getCustomer().getCustomerFN()} ${this.world.getCustomer().getCustomerLN()}`;
        } else {
            customerName = "";
        }
        const phoneNumber = this.world.getCustomer().getPhoneNumber().replace(/\D+/g, '');

        const data = dataTable.hashes()[0];
        const bookingType = data['BookingType'];
        await this.world.page.getByTestId('FilterAltIcon').click({timeout: 10000});
        if (customerName.length > 0) {
            await this.world.page.getByRole('textbox', {name: 'Customer Name'}).click();
            await this.world.page.getByRole('textbox', {name: 'Customer Name'}).fill(customerName);
        }
        await this.world.page.getByRole('textbox', {name: 'Caller'}).click();
        await this.world.page.getByRole('textbox', {name: 'Caller'}).fill(phoneNumber);
        await this.world.page.getByRole('button', {name: 'Search'}).click();
        await this.world.page.waitForTimeout(2000);
        if (customerName.length > 0) {
            await expect(this.world.page.getByText(customerName).first()).toBeVisible({timeout: 20000});
        }
        await this.world.page.getByTestId('VisibilityIcon').first().click();
        await this.world.page.waitForTimeout(3000);
        await this.world.page.waitForLoadState('networkidle');
        await this.world.page.waitForLoadState('domcontentloaded');

        // Initialize DataMap if not exists
        if (!this.world.getDataMap()) {
            this.world.setDataMap(new Map<string, string>());
            this.world.getDataMap().set('bookingType', bookingType);
        }

        let emailSubjectLine = '';
        if (!this.world.getEmail()) {
            let email = new Email();
            this.world.setEmail(email);
        }

        await this.world.page.waitForTimeout(2000);
        console.log(`Contact Email: ${this.world.getCes().getContactEmail()}`);
        await this.world.page.locator('.MuiCardContent-root').getByText(this.world.getCes().getContactEmail()).click();
        emailSubjectLine = await this.world.page.locator('.MuiTypography-root.MuiTypography-caption').first().textContent();
        this.world.getEmail().setEmailSubject(emailSubjectLine.trim());
        console.log("Email Subject Line is: " + emailSubjectLine?.trim());

        expect(this.world.getEmail().getEmailSubject()).toContain("Updated Template");

    }

    async enterFirstNameAndLastName () {

        const FirstName = "LeadFlowAutoCaN";
        const LastName = await this.world.getNblySession().getCommonService(this.world).generateUniqueAlphabeticString();
        const customerName = `${FirstName} ${LastName}`;
        console.log(`👉  Created customer name: ${customerName}`);
        await expect(this.world.page.getByTestId('text-box-customerFirstName')).toBeVisible({timeout: 3000});
        const firstName = this.world.page.getByTestId('text-box-customerFirstName');
        const lastName = this.world.page.getByTestId('text-box-customerLastName');
        this.world.getCustomer().setCustomerName(customerName);
        // Initialize customer object if it doesn't exist

        //if (!this.world.getCustomer()) {
          //  const customer = new Customer();
            //this.world.setCustomer(customer);
        //}

        if (!this.world.getCustomer().getCustomerFN()) {
            await firstName.fill(FirstName);
            this.world.getCustomer().setCustomerFN(FirstName);
        }
        if (!this.world.getCustomer().getCustomerLN()) {
            await lastName.fill(LastName);
            this.world.getCustomer().setCustomerLN(LastName);
        }

    }

    async userSubmitsLead () {

        //Summary button
        //await this.world.page.locator('button:has-text("Summary")').click();

        //Click on the Closing button
        await this.world.page.locator('button:has-text("Closing")').click();

        // Click the dropdown to open options
        await this.world.page.locator('//div[@id="mui-component-select-reasonForDisposition"]').click();

        // Click the "Appointment Date" option
        await this.world.page.locator('//li[@role="option" and normalize-space(.)="Appointment Date / Time Not Available"]').click();

        //Click on submit call
        await this.world.page.locator('button:has-text("Submit")').click();

    }

}


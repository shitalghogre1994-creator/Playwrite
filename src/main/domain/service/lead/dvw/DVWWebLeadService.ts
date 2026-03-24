import TestContext from "../../../../state/TestContext";
import { LeadService } from '../LeadService';

import { expect } from "@playwright/test";
import { DataTable, world } from "@cucumber/cucumber";
import Customer from "../../../model/Customer";
import Lead from "../../../model/Lead";
import { lead_selectors } from "../../../../../test/page_objects/lead.page";
import console from "node:console";

export default class DVWWebLeadService extends LeadService {
    navigateToServiceMinderHostedPage(): void {
        throw new Error("Method not implemented.");
    }
    verifyIsRequiredMessageVisibility(): void {
        throw new Error("Method not implemented.");
    }

    constructor(protected world: TestContext) {
        super(world);
    }

    async enterUserInfo(notes: string, serviceType: string) {
        console.log(`in DVWweblead enteruserinfo`);
        await this.world.page.waitForSelector('textarea[name="notes"]', { timeout: 30000 });
        await this.world.page.locator('textarea[name="notes"]').click();
        await this.world.page.locator('textarea[name="notes"]').fill(notes);
        /** Temporary to address script change */

        //FirstName and Last Name shifted to zipCode page hence commenting
        /*const FirstName = "LeadFlowAutoCaN";
         const LastName = await this.world.getNblySession().getCommonService(this.world).generateUniqueAlphabeticString();
         const customerName = `${FirstName} ${LastName}`;
         console.log(`👉  Created customer name: ${customerName}`);
         const firstName = this.world.page.getByTestId('text-box-customerFirstName');
         const lastName = this.world.page.getByTestId('text-box-customerLastName');
         // Initialize customer object if it doesn't exist
         if (!this.world.getCustomer()) {
             const customer = new Customer();
             this.world.setCustomer(customer);
         }
         if (await firstName.isVisible()) {
             await firstName.fill(FirstName);
             this.world.getCustomer().setCustomerFN(FirstName);
         }
         if (await lastName.isVisible()) {
             await lastName.fill(LastName);
             this.world.getCustomer().setCustomerLN(LastName);
         }

        /** End of fix */
        await this.world.page.getByRole('combobox', { name: 'Select an option' }).click();
        await this.world.page.waitForTimeout(10000)

        await expect(this.world.page.getByRole('option', { name: serviceType })).toBeVisible({ timeout: 10000 });
        await this.world.page.getByRole('option', { name: serviceType }).click();
        await this.world.page.waitForTimeout(10000)



        switch (serviceType) {
            case 'New Service':
                const newServiceButton = this.world.page.getByRole('button', { name: 'New Service Request' });
                if (await newServiceButton.count()>0) {
                    console.log("clicking the new service request");
                    await this.world.page.getByRole('button', { name: 'New Service Request' }).waitFor({ state: 'visible' });
                    await expect(this.world.page.getByRole('button', { name: 'New Service Request' })).toBeVisible({ timeout: 40000 });
                    await this.world.page.getByRole('button', { name: 'New Service Request' }).click();

                }

                else {
                    await this.world.page.getByTestId("intro-next-button").click();
                }

                break;
            case 'Cancel Service':
                await expect(this.world.page.getByRole('button', { name: 'Cancel Service Request' })).toBeVisible({ timeout: 20000 });
                await this.world.page.getByRole('button', { name: 'Cancel Service Request' }).click();
                break;
            case 'Reschedule Service':
                await expect(this.world.page.getByRole('button', { name: 'Reschedule Service Request' })).toBeVisible({ timeout: 20000 });
                await this.world.page.getByRole('button', { name: 'Reschedule Service Request' }).click();
                break;
            case 'Office Follow Up':
                await expect(this.world.page.getByRole('button', { name: 'Office Follow Up Request' })).toBeVisible({ timeout: 20000 });
                await this.world.page.getByRole('button', { name: 'Office Follow Up Request' }).click();
                break;
        }
        if (!this.world.getLead()) {
            let leadData = new Lead();
            this.world.setLead(leadData);
        }
        this.world.getLead().setDescription(notes);
    }

    async enterNameInfo(dataTable: DataTable) {
        const page = this.world.page;
        const { FirstName, LastName } = dataTable.rowsHash();
        const firstNameInput = page.locator('input[name="customerFirstName"]');
        const lastNameInput = page.locator('input[name="customerLastName"]');
        await firstNameInput.waitFor({ state: 'visible', timeout: 10000 });
        await lastNameInput.waitFor({ state: 'visible', timeout: 10000 });
        await firstNameInput.fill(FirstName);
        await lastNameInput.fill(LastName);
        console.log(`✅ Customer name: ${FirstName} ${LastName} entered and submitted successfully.`);
        if (!this.world.getCustomer()) {
            let customerData = new Customer();
            this.world.setCustomer(customerData);
        }
        this.world.getCustomer().setCustomerFN(FirstName);
        this.world.getCustomer().setCustomerLN(LastName);
    }

    async verifyZipCode() {
        const dvw_ZipCode = this.world.parameters.dvw_ZipCode;
        await expect(this.world.page.getByText('We provide service in your area')).toBeVisible({ timeout: 60000 });
        await expect(this.world.page.getByText(dvw_ZipCode).first()).toBeVisible({ timeout: 60000 });
        console.log('ZipCode is already visible and verified');
    }

    async enterZipCode() {
        const dvw_ZipCode = this.world.parameters.dvw_ZipCode;
        await this.world.page.getByPlaceholder('Zipcode').click()
        await this.world.page.getByPlaceholder('Zipcode').fill(dvw_ZipCode);
        await expect(this.world.page.getByText('We provide service in your area')).toBeVisible({ timeout: 60000 });
        console.log('Entered ZipCode : ', dvw_ZipCode);
        if (!this.world.getLead()) {
            let leadData = new Lead();
            this.world.setLead(leadData);
        }
        this.world.getLead().setZipCode(dvw_ZipCode);
    }

    async enterServiceInfo(serviceDetails: DataTable) {
        const data = serviceDetails.hashes();
        let saveCustomerType: string;
        for (const row of data) {
            const primaryLeadSource: string = row["PrimaryLeadSource"];
            const customerType: string = row["CustomerType"];
            const additonalServiceType: string = row["AdditonalServiceType"];
            // const Address: string = row["Address"];
            const brand = row["Brand"];
            const email: string = row["Email"];
            // if (brand === 'MRE' || brand === 'MRR' || brand === 'ASV' || brand === 'RBW' || brand === 'HMS') {
            //     await this.world.page.getByRole('combobox', { name: 'Address' }).click();
            //     await this.world.page.getByRole('combobox', { name: 'Address' }).fill(`${Address}`);
            //     await this.world.page.waitForTimeout(200)
            // } else if (brand === 'MRA') {
            //     await this.world.page.getByRole('combobox', { name: 'Address Line1' }).click();
            //     await this.world.page.getByRole('combobox', { name: 'Address Line1' }).fill(`${Address}`);
            //     await this.world.page.waitForTimeout(200)
            // } else {
            //     await this.world.page.getByRole('combobox', { name: 'Address Line' }).click();
            //     await this.world.page.getByRole('combobox', { name: 'Address Line' }).fill(`${Address}`);
            //     await this.world.page.waitForTimeout(200)
            // }
            // await this.world.page.getByRole('option', { name: `${Address}` }).first().click();
            // await this.world.page.getByRole('textbox', { name: 'City' }).click();
            // const emailField = this.world.page.getByLabel('Email *');
            // if(await emailField.isVisible()) {
            //     await emailField.click();
            //     await emailField.fill(email);
            //     console.log('✅ Email entered successfully! ', email);
            //     this.world.getCustomer().setCustomerEmail(email);
            // } else {
            //     console.log('🗙 Email field is not available to enter email');
            //     this.world.getCustomer().setCustomerEmail('');
            // }
            switch (customerType) {
                case 'Residential':
                    saveCustomerType = 'Yes, personal residence';
                    break;
                case 'Commercial':
                    saveCustomerType = 'No, business';
                    break;
            }
            await this.world.page.locator('[id="mui-component-select-leadSourceId"]').click();
            await this.world.page.getByRole('option', { name: primaryLeadSource }).click({ timeout: 60000 });
            await this.world.page.getByLabel('Customer Type *').first().click({ timeout: 60000 });
            await this.world.page.getByRole('option', { name: 'Yes, personal residence' }).click({ timeout: 60000 });
            await this.world.page.getByLabel('Service Types *').click({ timeout: 60000 });
            await this.world.page.getByRole('option', {name: additonalServiceType}).first().click({timeout: 60000});
            /*const option = this.world.page.getByRole('option', { name: additonalServiceType });
            if (await option.isVisible()) {
                await option.click({ timeout: 60000 });
            } else {
                await this.world.page.getByRole('option').last().click({ timeout: 60000 });
            }*/
            await this.world.page.locator('textarea[name="notes"]').first().click();
            await this.world.page.locator('textarea[name="notes"]').first().fill("test");
            if (!this.world.getLead()) {
                let lead: Lead = new Lead();
                this.world.setLead(lead);
                console.log("🔧 Lead object was not initialized, created new Lead object");
            }
            this.world.getLead().setServiceType(additonalServiceType);
            await this.world.page.waitForTimeout(2000);
            const quoteBuilder = this.world.page.getByRole('button', { name: 'Quote Builder' });
            let isVisible = await quoteBuilder.isVisible();
            if (isVisible) {
                await quoteBuilder.click();
                await expect(this.world.page.getByRole('combobox').first()).toBeVisible({ timeout: 20000 });
            }
            await this.world.page.waitForTimeout(5000);
            await this.verifyFees();
            await this.world.page.getByRole('button', { name: 'Appointment' }).click();
        }
    }

    async enterLeadServiceInfo(serviceDetails: DataTable) {
        const customerData: Customer = this.world.getCustomer();
        const data = serviceDetails.hashes();
        let saveCustomerType: string;
        for (const row of data) {
            const primaryLeadSource: string = row["PrimaryLeadSource"];
            const secondaryLeadSource: string = row["SecondaryLeadSource"]
            const customerType: string = row["CustomerType"];
            const additonalServiceType: string = row["AdditonalServiceType"];
            switch (customerType) {
                case 'Residential':
                    saveCustomerType = 'Yes, personal residence';
                    break;
                case 'Commercial':
                    saveCustomerType = 'No, business';
                    break;
            }
            await this.world.page.locator('[id="mui-component-select-leadSourceId"]').click();
            await this.world.page.getByRole('option', { name: primaryLeadSource }).click({ timeout: 60000 });
            await this.world.page.getByLabel('Customer Type *').first().click({ timeout: 60000 });
            await this.world.page.getByRole('option', { name: 'Yes, personal residence' }).click({ timeout: 60000 });
            // Click to open the dropdown
            await this.world.page.click('[data-testid="autocomplete-input-serviceSkuId"]');
            // Select the option
            await this.world.page.click('text=Booster Fan Installation');
            //const option = this.world.page.getByRole('option', { name: additonalServiceType }).first();
            //if (await option.isVisible()) {
            //  await option.click({ timeout: 60000 });
            //} else {
            //  await this.world.page.getByRole('option').last().click({ timeout: 60000 });
            //}
            await this.world.page.locator('textarea[name="notes"]').first().click();
            await this.world.page.locator('textarea[name="notes"]').first().fill("test");
            await this.world.page.waitForTimeout(5000);
            await this.world.page.getByRole('button', { name: 'Fees' }).click({ timeout: 20000 });
            await this.world.page.getByRole('button', { name: 'Appointment' }).click();
            await this.world.page.getByRole('button', { name: 'Summary' }).click();
            await this.world.page.getByRole('button', { name: 'Closing' }).click();
            await this.world.page.getByRole('combobox', { name: 'Dispositions Select an option' }).click();
            await this.world.page.getByRole('option', { name: 'Appointment Date / Time Not Available' }).click();
            await this.world.page.getByRole('button', { name: 'Submit Call', exact: true }).click();
            await this.world.page.waitForTimeout(5000);
        }
    }

    async cancelSchedule() {
        await this.world.page.getByRole('button', {
            name: lead_selectors.selectButton,
            exact: true
        }).first().click({ timeout: 20000 });//appointment selection
        await this.world.page.locator(lead_selectors.cancellationNotes).fill('schedule cancellation');
        await this.world.page.getByRole('button', { name: lead_selectors.closingButton }).click()
        await this.world.page.getByRole('combobox', { name: lead_selectors.dispositionsSelect }).click();
        await this.world.page.getByRole('option', { name: lead_selectors.cancelButton }).click();
        await this.world.page.getByRole('button', { name: lead_selectors.callSubmit, exact: true }).click();
        await this.world.page.waitForTimeout(1000);
        await expect(this.world.page.getByText(lead_selectors.cancelScheduleSuccessMessage)).toBeVisible({ timeout: 60000 })
    }

    async rescheduleAppointment() {
        await this.world.page.getByRole('button', {
            name: lead_selectors.selectButton,
            exact: true
        }).first().click({ timeout: 10000 });//appointment selection
        await this.world.page.getByRole('button', { name: lead_selectors.rescheduleButton }).click()

        for (let i = 0; i < 5; i++) {
            try {
                const availableSlots = await this.world.page.locator(lead_selectors.rescheduledateSelection).count();
                if (availableSlots > 0) {
                    const slotIndex = availableSlots >= 2 ? 1 : 0;
                    const dateSelection = this.world.page.locator(lead_selectors.rescheduledateSelection).nth(slotIndex);
                    await dateSelection.waitFor({ state: 'visible', timeout: 5000 });
                    await dateSelection.click({ force: true });
                    await this.world.page.getByRole('dialog').getByRole('button', { name: lead_selectors.selectButton }).waitFor({
                        state: 'visible',
                        timeout: 3000
                    });
                    break;
                } else {
                    await this.world.page.getByRole('button', { name: lead_selectors.weekNavigatorButton }).click();
                    await this.world.page.waitForTimeout(2000);
                }
            } catch (error) {
                console.log(`Attempt ${i + 1} failed retrying..`);
            }
            await this.world.page.waitForTimeout(1000);
        }

        const selectButton = await this.world.page.locator(lead_selectors.slotSelectButton);
        await selectButton.click();
        await this.world.page.getByRole('button', { name: lead_selectors.summaryButton }).click();
        await this.world.page.getByRole('button', { name: lead_selectors.closingButton }).click()
        await this.world.page.getByRole('combobox', { name: lead_selectors.dispositionsSelect }).click();
        await this.world.page.getByRole('option', { name: lead_selectors.rescheduleButton }).click();
        await this.world.page.getByRole('button', { name: lead_selectors.callSubmit, exact: true }).click();
        await expect(this.world.page.getByText(lead_selectors.rescheduleSuccessMessage)).toBeVisible({ timeout: 60000 })
    }

    async submitLead(dataTable: DataTable) {
        const data = dataTable.hashes()[0];
        const dispositions: string = data["Dispositions"];
        const pos = data["PoS"];
        await this.world.page.getByRole('button', { name: 'Summary' }).click();
        await this.world.page.getByRole('button', { name: 'Closing' }).click();
        await this.world.page.getByRole('combobox', { name: 'Dispositions Select an option' }).click();
        await this.world.page.getByRole('option', { name: dispositions }).click();
        await this.world.page.getByRole('button', { name: 'Submit Call', exact: true }).click();
        const zipCode = this.world.getLead().getZipCode();
        if (zipCode === this.world.parameters.dvw_Nocontact_ZipCode) {
            try {
                await (async () => {
                    // Wait for the specific API response
                    const apiResponse = await this.world.page.waitForResponse(response =>
                        response.url().includes('/public/UnifiedSyncPlatform/Booking') && response.status() === 400
                    );
                    // Parse and log the JSON response
                    const responseBody = await apiResponse.json();
                    console.log('API Response:', responseBody)
                    await expect(responseBody.Message).toContain('No data found in FranchiseWebLocationFranchiseProfileContact');
                    console.log('Lead creation failed due to No Contact found!');
                    await this.world.page.waitForTimeout(2000);
                    await this.world.page.getByRole('button', { name: 'Leave' }).click();
                })();
            } catch (Error) {
                throw Error('Error while submitting lead ' + Error);
            }
        } else {
            try {
                await (async () => {
                    // Wait for the specific API response
                    const apiResponse = await this.world.page.waitForResponse(response =>
                        response.url().includes('/public/UnifiedSyncPlatform/Booking') && response.status() === 200
                    );
                    // Parse and log the JSON response
                    const responseBody = await apiResponse.json();
                    console.log('API Response:', responseBody);
                    const leadId = responseBody.secondaryWorkOrderId.trim();
                    console.log('Created Lead ID:', leadId);
                    const conceptLeadId = responseBody.conceptLeadId;
                    console.log('Concept Lead Id:' + conceptLeadId);
                    const posName = responseBody.posName.trim();
                    console.log('PoS Name:' + posName);
                    expect(leadId).not.toBe(null);
                    expect(posName).toEqual(pos);
                    if (!this.world.getLead()) {
                        let lead: Lead = new Lead();
                        this.world.setLead(lead);
                        console.log("🔧 Lead object was not initialized, created new Lead object");
                    }
                    this.world.getLead().setLeadNumber(leadId);
                    this.world.getLead().setPos(pos);
                    await this.world.page.waitForLoadState('domcontentloaded');
                    await expect(this.world.page.getByText('Booking lead successful')).toBeVisible({ timeout: 60000 });
                })();
            } catch (Error) {
                console.log('Unable to create Lead from CaN.');
                expect('Lead is not created').toEqual('Lead is created successfully!');
            }
        }
    }

    generateQuotes(): void {
        console.log('Quote Generation is not applicable for this brand');
    }

    enterFeeInfo(dataTable: DataTable): void {
    }

    zipCode(zipCode: string): void {
    }

    async outlookEmailSend() {
        const newTab = await this.world.page.context().newPage();
        await newTab.goto('https://outlook.office.com/mail/', { waitUntil: 'domcontentloaded' });

        const email = 'JunkKingtestleads@dwyergroup.com';
        const password = 'S#i59x.9M@g)R&^r5xAP5S,B&Ne8pz8axq7Tc*5C';

        // Login
        await newTab.waitForTimeout(10000)
        await newTab.getByRole('textbox').click()
        await newTab.getByRole('textbox').first().fill(email);
        await newTab.getByRole('button', { name: /next/i }).click();
        await newTab.waitForTimeout(1000);
        await newTab.getByPlaceholder('Password').fill(password);
        await newTab.getByRole('button', { name: /sign in/i }).click();

        // Optional: handle "Stay signed in"
        try {
            await newTab.getByRole('button', { name: /yes/i }).click({ timeout: 5000 });
        } catch {
            console.log('No "Stay signed in" prompt.');
        }

        // Wait for Outlook to load
        await newTab.waitForTimeout(10000)
        await newTab.waitForSelector('[aria-label="New mail"]', { timeout: 30000 });
        await newTab.getByRole('button', { name: /new mail/i }).first().click();
        await newTab.waitForSelector('div[id*="TO"] div[contenteditable="true"]', { timeout: 30000 });

        // Compose email
        const emailBody = `
        Scorpion - Building A Better Way

        New Lead

        Hi Five Star Painting of Pinellas County,

        You have a new lead!

        Lead Information

        Message: Looking for a quote for (I believe we have 12 units total) our Delmar Villas townhouse community - exterior is stucco. In addition to paint, making repairs on any cracks in the stucco prior. I am reaching out to get a quote for this work on behalf of the HOA.

        Sub Project ID: 20947
        Schedule Day Name: Wednesday
        Schedule Day Of Week: Apr. 16, 2025
        Schedule Time: 11:00 AM - 12:30 PM
        Schedule ID: eyJDb25jZXB0SWQiOjQsIkdvb2dsZUNhbGVuZGFyRXZlbnRJZCI6Il82cDBqOGdobDY0cjMwYjlvODkxNGFiOWs4Z3JqNGI5bzZkMTNlYmE0NjUxM2djMWw4ZDI0NGRxNjg0XzIwMjUwNDE2VDE1MDAwMFoiLCJHb29nbGVDYWxlbmRhckVtYWlsIjoiY29keS5jb3VnaGxpbkBmaXZlc3RhcnBhaW50aW5nLmNvbSIsIkpvYlByb21pc2VkRGF0ZSI6IjIwMjUtMDQtMTZUMTE6MDA6MDAiLCJJc0F2YWlsYWJsZSI6dHJ1ZSwiSXNGcmFuY2hpc2VJblBPUyI6dHJ1ZSwiRGlzcGxheVRleHQiOiIxMTowMCBBTSAtIDEyOjMwIFBNIiwiVGVjaG5pY2lhbkV4dGVybmFsSWQiOm51bGwsIk9wYWxTY2hlZHVsZUlkIjpudWxsLCJGc21TbG90Q29kZSI6bnVsbCwiRnJhbmNoaXNlSWQiOm51bGwsIkpvYlByb21pc2VkRW5kRGF0ZSI6bnVsbCwiU3RhcnRNaW51dGVzIjpudWxsLCJFbmRNaW51dGVzIjpudWxsLCJGcmFuY2hpc2VXZWJMb2NhdGlvbkNhbGVuZGFySWQiOm51bGwsIlRlY2huaWNpYW5OYW1lIjpudWxsLCJCdXNpbmVzc0Fzc2V0SWQiOm51bGwsIkR1cmF0aW9uIjpudWxsLCJKb2JQcm9taXNlZFN0YXJ0RGF0ZVVUQyI6IjIwMjUtMDQtMTZUMTU6MDA6MDBaIiwiSm9iUHJvbWlzZWRFbmREYXRlVVRDIjoiMjAyNS0wNC0xNlQxNjozMDowMFoiLCJTdGFydERhdGUiOm51bGx9

        Address: 724 4th Ave S
        City: St Petersburg
        State: FL
        Zip Code: 33701
        First Name: Phani
        Last Name: Reddy
        Email Address: pelzx003@gmail.com
        Phone: (888) 693-9648
        Franchise Web Location ID: 10389
        Franchise Web Location Marketing ID: FSP30002
        License Number: FSP30002
        Newsletter: false

        Tell Us About This Lead

        Please login to your Scorpion dashboard here to view the lead details.

        View Lead Dashboard

        Lead Details

        Referring Site: www.google.com
        Where was this form filled out? what/
        Campaign: Branding - Pinellas County (130468)
        Have they visited your site before? No
        Geo Details
        IP Address: 47.206.154.61
        Nearest City: Sarasota

        Important Note: The location data above is estimated by shared IP databases, and as IP addresses change often, not all locations will be 100% accurate.

        Have Questions?

        Marae Narvaez
        Account Manager
        Marae.Narvaez@scorpion.co
        (661) 857-7310

        Scorpion - Building A Better Way

        California: 27750 Entertainment Drive, Valencia, CA 91355
        Texas: 5040 Addison Circle, Suite 300, Addison, TX 75001
        New York: 1 Computer Associates Plaza, Suite 105, Islandia, NY 11749
        `;

        await newTab.locator('div[id*="TO"] div[contenteditable="true"]').fill('fivestarpaintingtestleads@nbly.com');
        await newTab.locator('[placeholder="Add a subject"]').fill('Test Email');
        await newTab.getByRole('textbox', { name: 'Message body' }).fill(emailBody);
        await newTab.getByRole('button', { name: /send/i }).first().click();
        await newTab.waitForTimeout(5000)
        await newTab.close();
    }
    enterCustomerDetails(dataTable: DataTable) {
    }

    verifyServiceMinderIframeVisibility() {
    }

    async enterBlackoutZipCode() {
        const dvw_second_ZipCode = this.world.parameters.dvw_Blackout_ZipCode;
        await this.world.page.getByPlaceholder('Zipcode').click()
        await this.world.page.getByPlaceholder('Zipcode').fill(dvw_second_ZipCode);
        await expect(this.world.page.getByText('We provide service in your area')).toBeVisible({ timeout: 60000 });
        console.log('Entered ZipCode : ', dvw_second_ZipCode);
    }

    async enterNoContactsZipCode() {
        const dvw_nocontact_ZipCode = this.world.parameters.dvw_Nocontact_ZipCode;
        await this.world.page.getByPlaceholder('Zipcode').click()
        await this.world.page.getByPlaceholder('Zipcode').fill(dvw_nocontact_ZipCode);
        await expect(this.world.page.getByText('We provide service in your area')).toBeVisible({ timeout: 60000 });
        console.log('Entered ZipCode : ', dvw_nocontact_ZipCode);
        if (!this.world.getLead()) {
            let lead: Lead = new Lead();
            this.world.setLead(lead);
            console.log("🔧 Lead object was not initialized, created new Lead object");
        }
        this.world.getLead().setZipCode(dvw_nocontact_ZipCode);
    }

    verifyNotRequiredMessageVisibility() {
    }
    cardLast4Digit() {
    }
    enterServiceMinderCreditCardDetails(dataTable: DataTable) {
    }
    submittingTheCall(dataTable: DataTable) {

    }
    skipCreditCardDetailsWarningMessage() {
    }
    skipCreditCardDetails() {
    }
    skipCreditCardDetailsForNotRequired() {
    }

    enterInformationForACampaignCall(dataTable: DataTable) {
    }

    submitLeadWithoutCustomer(dataTable: DataTable) {
    }

    enterDetailsAndSubmitAppointment(dataTable: DataTable) {
    }
    serviceMinderCreditCardInvalidErrorMessage(dataTable: DataTable): void {
    }
    errorMessageForExpiryDate(): void {
    }
    errorMessageForCVV(): void {
    }
    errorMessageForCreditCardNumber(): void {
    }
    verifyHostedPaymentPageVisibility() {
    }
    async enterZipCodeandName() {
        const zipCode = this.world.parameters.zipCode;
        await this.world.page.getByPlaceholder('Zipcode').fill(zipCode);
        await expect(this.world.page.getByText('We provide service in your area')).toBeVisible({ timeout: 60000 });
        console.log('Entered ZipCode : ', zipCode);
        if (!this.world.getLead()) {
            let leadData = new Lead();
            this.world.setLead(leadData);
        }
        this.world.getLead().setZipCode(zipCode);
        const FirstName = "LeadFlowAutoCaN";
        const LastName = await this.world.getNblySession().getCommonService(this.world).generateUniqueAlphabeticString();
        const customerName = `${FirstName} ${LastName}`;
        console.log(`👉  Created customer name: ${customerName}`);
        await expect(this.world.page.getByTestId('text-box-customerFirstName')).toBeVisible({ timeout: 3000 });
        const firstName = this.world.page.getByTestId('text-box-customerFirstName');
        const lastName = this.world.page.getByTestId('text-box-customerLastName');
        this.world.getCustomer().setCustomerName(customerName);
        // Initialize customer object if it doesn't exist
        if (!this.world.getCustomer()) {
            const customer = new Customer();
            this.world.setCustomer(customer);
        }
        if (!this.world.getCustomer().getCustomerFN()) {
            await firstName.fill(FirstName);
            this.world.getCustomer().setCustomerFN(FirstName);
        }
        if (!this.world.getCustomer().getCustomerLN()) {
            await lastName.fill(LastName);
            this.world.getCustomer().setCustomerLN(LastName);
        }
    }

    async enterUserInfoProd(notes: string, serviceType: string, customerInfo?: DataTable) {
        const data = customerInfo?.hashes()[0];
        await this.world.page.waitForSelector('textarea[name="notes"]', { timeout: 30000 });
        await this.world.page.locator('textarea[name="notes"]').click();
        await this.world.page.locator('textarea[name="notes"]').fill(notes);
        await this.world.page.getByLabel('Select an option').click();
        await this.world.page.getByRole('option', { name: serviceType }).click();

        console.log("data", data);
        const { Address, Email } = data;
        const brand = this.world.getBrand();
        console.log("brand", brand);
        const FirstName = "LeadFlowAutoCaN";
        const LastName = await this.world.getNblySession().getCommonService(this.world).generateUniqueAlphabeticString();
        const customerName = `${FirstName} ${LastName}`;
        console.log(`👉  Created customer name: ${customerName}`);
        const firstName = this.world.page.getByTestId('text-box-customerFirstName');
        const lastName = this.world.page.getByTestId('text-box-customerLastName');
        // Initialize customer object if it doesn't exist
        if (!this.world.getCustomer()) {
            const customer = new Customer();
            this.world.setCustomer(customer);
        }
        if (!this.world.getCustomer().getCustomerFN()) {
            await firstName.fill(FirstName);
            this.world.getCustomer().setCustomerFN(FirstName);
        }
        if (!this.world.getCustomer().getCustomerLN()) {
            await lastName.fill(LastName);
            this.world.getCustomer().setCustomerLN(LastName);
        }
        await this.world.page.waitForTimeout(3000);

        // Wait for the button to be present and stable
        const button = this.world.page.getByTestId('intro-next-button');

        // await expect(this.world.page.getByRole('button', { name: 'New Service Request' })).toBeVisible({ timeout: 20000 });
        // await expect(this.world.page.getByRole('button', { name: 'New Service Request' })).toBeEnabled({ timeout: 20000 });

        await button.scrollIntoViewIfNeeded();

        await this.world.page.waitForTimeout(1000);
        await this.world.page.locator('button[data-testid="intro-next-button"]').click({ timeout: 10000 });

        console.log('Button click successful!');

    }
    enterInformationDetails(dataTable: DataTable): void {
    }
    enterZipcodeAndUserName(dataTable: DataTable): void {
    }
    enterNotesAndCallType(dataTable: DataTable): void {
    }
    verifyHouseCallProIframeVisibility() {
    }
    addCreditCardDetails(dataTable: DataTable): void{
    }
}
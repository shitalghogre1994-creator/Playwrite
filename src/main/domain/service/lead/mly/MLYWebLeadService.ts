import TestContext from "../../../../state/TestContext";
import { LeadService } from '../LeadService';

import {expect} from "@playwright/test";
import {DataTable, world} from "@cucumber/cucumber";
import Customer from "../../../model/Customer";
import Lead from "../../../model/Lead";
import {lead_selectors} from "../../../../../test/page_objects/lead.page";
import console from "node:console";


export default class MLYWebLeadService extends LeadService {
    navigateToServiceMinderHostedPage(): void {
        throw new Error("Method not implemented.");
    }
    verifyIsRequiredMessageVisibility(): void {
        throw new Error("Method not implemented.");
    }

    constructor(protected world: TestContext) {
        super(world);
    }

    async enterUserInfo(notes: string, serviceType: string) {6
        await this.world.page.waitForSelector('textarea[name="notes"]', {timeout: 30000});
        await this.world.page.locator('textarea[name="notes"]').click();
        await this.world.page.locator('textarea[name="notes"]').fill(notes);
        await this.world.page.getByLabel('Select an option').click();
        await this.world.page.getByRole('option', { name: serviceType }).click();

        switch (serviceType) {
            case 'New Service':
                await expect(this.world.page.getByRole('button', {name: 'New Service Request'})).toBeVisible({timeout: 20000});
                await this.world.page.getByRole('button', { name: 'New Service Request' }).click();
                break;
            case 'Cancel Service':
                await expect(this.world.page.getByRole('button', { name: 'Cancel Service Request' })).toBeVisible({timeout: 20000});
                await this.world.page.getByRole('button', { name: 'Cancel Service Request' }).click();
                break;
            case 'Reschedule Service':
                await expect(this.world.page.getByRole('button', { name: 'Reschedule Service Request' })).toBeVisible({timeout: 20000});
                await this.world.page.getByRole('button', { name: 'Reschedule Service Request' }).click();
                break;
            case 'Office Follow Up':
                await expect(this.world.page.getByRole('button', {name: 'Office Follow Up Request'})).toBeVisible({timeout: 20000});
                await this.world.page.getByRole('button', {name: 'Office Follow Up Request'}).click();
                break;
        }
    }

    async verifyZipCode() {
        const zipCode = this.world.parameters.zipCode;
        await expect(this.world.page.getByText('We provide service in your area')).toBeVisible({timeout: 60000});
        await expect(this.world.page.getByText(zipCode).first()).toBeVisible({timeout: 60000});
        console.log('verified ZipCode');
    }

    async enterZipCode() {
        const zipCode = this.world.parameters.zipCode;
        await this.world.page.getByPlaceholder('Zipcode').fill(zipCode);
        await expect(this.world.page.getByText('We provide service in your area')).toBeVisible({timeout: 60000});
        console.log('Entered ZipCode : ',zipCode);
        if (!this.world.getLead()) {
            let leadData = new Lead();
            this.world.setLead(leadData);
        }
        this.world.getLead().setZipCode(zipCode);
    }

    async enterZipCodeandName() {
        const zipCode = this.world.parameters.moj_ZipCode;
        await this.world.page.getByPlaceholder('Zipcode').fill(zipCode);
        await expect(this.world.page.getByText('We provide service in your area')).toBeVisible({timeout: 60000});
        console.log('Entered ZipCode : ',zipCode);
        if (!this.world.getLead()) {
            let leadData = new Lead();
            this.world.setLead(leadData);
        }
        this.world.getLead().setZipCode(zipCode);
        const FirstName = "LeadFlowAutoCaN";
        const LastName = await this.world.getNblySession().getCommonService(this.world).generateUniqueAlphabeticString();
        const customerName = `${FirstName} ${LastName}`;
        console.log(`👉  Created customer name: ${customerName}`);
        await expect(this.world.page.getByTestId('text-box-customerFirstName')).toBeVisible({timeout: 3000});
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
    }

    async enterServiceInfo(serviceDetails: DataTable) {
        const data = serviceDetails.hashes();
        for (const row of data) {
            const primaryLeadSource: string = row["PrimaryLeadSource"];
            const customerType: string = row["CustomerType"];
            const additonalServiceType: string = row["AdditonalServiceType"];
            await this.world.page.locator(' //*[@id="mui-component-select-leadSourceId"]').click({timeout: 60000});
            await this.world.page.getByRole('option', { name: primaryLeadSource }).click({timeout: 60000});
            await this.world.page.getByLabel('Customer Type *').first().click({timeout: 60000});
            await this.world.page.getByRole('option', { name: customerType }).click({timeout: 60000});
            await this.world.page.getByLabel('Service Types *').click({timeout: 60000});
            await this.world.page.getByRole('option', { name: additonalServiceType }).first().click({timeout: 60000});
            if (!this.world.getLead()) {
                let lead: Lead = new Lead();
                this.world.setLead(lead);
                console.log("🔧 Lead object was not initialized, created new Lead object");
            }
            this.world.getLead().setServiceType(additonalServiceType);
            // Try to locate the first button
            const fees = this.world.page.getByTestId('next-step-Fees');

            if (await fees.isVisible()) {
                await fees.click();
                console.log('Clicked: fees button');
            } else {
                // Fallback option
                await this.world.page.getByTestId('next-step-Quote').click();
                console.log('Clicked: quote button');
            }
        }
    }

    async submitLead(dataTable: DataTable) {
        const data = dataTable.hashes()[0];
        const dispositions: string = data["Dispositions"];
        const pos = data["PoS"];
        await this.world.page.getByRole('button', { name: 'Summary' }).click();
        await this.world.page.getByRole('button', { name: 'Closing' }).click();
        await this.world.page.getByRole('combobox', {name: 'Dispositions Select an option'}).click();
        await this.world.page.getByRole('option', {name: dispositions}).click();
        await this.world.page.getByRole('button', {name: 'Submit Call', exact: true}).click();

        // try {
        //     await (async () => {
        //         // Wait for the specific API response
        //         const apiResponse = await this.world.page.waitForResponse(response =>
        //             response.url().includes('UnifiedSyncPlatform/C4Calls') && response.status() === 200
        //         );
        //         // Parse and log the JSON response
        //         const responseBody = await apiResponse.json();
        //         console.log('API Response:', responseBody);
        //         const leadId = responseBody.leadId.trim();
        //         console.log('Created Lead ID:', leadId);
        //         expect(leadId).not.toBe(null);
        //         if (!this.world.getLead()) {
        //             let lead: Lead = new Lead();
        //             this.world.setLead(lead);
        //             console.log("🔧 Lead object was not initialized, created new Lead object");
        //         }
        //         this.world.getLead().setLeadNumber(leadId);
        //     })();
        // } catch (Error) {
        //     console.log('Unable to create Lead from CaN.')
        // }
        await this.world.page.waitForLoadState('domcontentloaded');
        if (!this.world.getLead()) {
            let lead: Lead = new Lead();
            this.world.setLead(lead);
            console.log("🔧 Lead object was not initialized, created new Lead object");
        }
        this.world.getLead().setPos(pos);
        // await expect(this.world.page.getByText('Booking lead successful')).toBeVisible({timeout: 60000});
    }


    async generateQuotes() {
       /* await this.world.page.getByRole('spinbutton', { name: 'Square Footage (approx.)' }).click();
        await this.world.page.getByRole('spinbutton', { name: 'Square Footage (approx.)' }).fill('100');
        await this.world.page.getByRole('spinbutton', { name: 'Number of Bedrooms' }).click();
        await this.world.page.getByRole('spinbutton', { name: 'Number of Bedrooms' }).fill('2');
        await this.world.page.getByRole('spinbutton', { name: 'Number of Bathrooms' }).click();
        await this.world.page.getByRole('spinbutton', { name: 'Number of Bathrooms' }).fill('3');
        await this.world.page.getByRole('combobox', { name: 'Type of Cleaning' }).click();
        await this.world.page.getByText('One Time', { exact: true }).click();
        await this.world.page.getByRole('checkbox').first().check();
        await this.world.page.getByRole('button', { name: 'Calculate' }).click();
        await this.world.page.getByRole('button', { name: 'Price Adjustment' }).click();
        await this.world.page.getByRole('combobox', { name: '​' }).click();
        await this.world.page.getByRole('option', { name: 'Flat Amount' }).click();
        await this.world.page.locator('input.MuiInputBase-input[type="number"]').last().click()
        await this.world.page.locator('input.MuiInputBase-input[type="number"]').last().fill('100');
        await this.world.page.getByRole('textbox').fill('amount adjustments');
        await this.world.page.getByRole('button', { name: 'Apply Discount' }).click();
        await this.world.page.getByRole('button', { name: 'Generate Quote' }).click();*/
        await this.world.page.getByRole('spinbutton').nth(0).click();
        await this.world.page.getByRole('spinbutton').nth(0).fill('100');
        await this.world.page.getByRole('spinbutton').nth(1).click();
        await this.world.page.getByRole('spinbutton').nth(1).fill('2');
        await this.world.page.getByRole('spinbutton').nth(2).click();
        await this.world.page.getByRole('spinbutton').nth(2).fill('3');
        // await expect(this.world.page.getByText('Quote generated successfully !')).toBeVisible();
        await this.world.page.getByRole('button', { name: 'Appointment' }).click();
    }

    async cancelSchedule(){
        await this.world.page.getByRole('button', { name: lead_selectors.selectButton, exact: true }).first().click({timeout: 10000});//appointment selection
        await this.world.page.locator(lead_selectors.cancellationNotes).fill('schedule cancellation');
        await this.world.page.getByRole('button',{name: lead_selectors.closingButton}).click()
        await this.world.page.getByRole('combobox', { name: lead_selectors.dispositionsSelect }).click();
        await this.world.page.getByRole('option', { name: lead_selectors.cancelButton }).click();
        await this.world.page.getByRole('button', { name: lead_selectors.callSubmit, exact: true }).click();
        await expect(this.world.page.getByText(lead_selectors.cancelScheduleSuccessMessage)).toBeVisible({timeout: 60000})
    }

    async rescheduleAppointment(){
        await this.world.page.getByRole('button', { name: lead_selectors.selectButton, exact: true }).first().click({timeout: 10000});//appointment selection
        await this.world.page.getByRole('button',{name: lead_selectors.rescheduleButton}).click()

        for (let i = 0; i < 5; i++) {
            try {
                const availableSlots = await this.world.page.locator(lead_selectors.rescheduledateSelection).count();
                if (availableSlots > 0) {
                    const slotIndex = availableSlots >= 2 ? 1 : 0;
                    const dateSelection = this.world.page.locator(lead_selectors.rescheduledateSelection).nth(slotIndex);
                    await dateSelection.waitFor({ state: 'visible', timeout: 5000 });
                    await dateSelection.click({ force: true });
                    await this.world.page.getByRole('dialog').getByRole('button', { name: lead_selectors.selectButton }).waitFor({ state: 'visible', timeout: 3000 });
                    break;
                } else {
                    await this.world.page.getByRole('button', { name: lead_selectors.weekNavigatorButton }).click();
                    await this.world.page.waitForTimeout(2000);
                }
            }
            catch (error) {
                console.log(`Attempt ${i + 1} failed retrying..`);
            }
            await this.world.page.waitForTimeout(1000);
        }

        const selectButton = await this.world.page.locator(lead_selectors.slotSelectButton);
        await selectButton.click();
        await this.world.page.getByRole('button', { name: lead_selectors.summaryButton }).click();
        await this.world.page.getByRole('button',{name: lead_selectors.closingButton}).click()
        await this.world.page.getByRole('combobox', { name: lead_selectors.dispositionsSelect }).click();
        await this.world.page.getByRole('option', { name: lead_selectors.rescheduleButton }).click();
        await this.world.page.getByRole('button', { name: lead_selectors.callSubmit, exact: true }).click();
        await expect(this.world.page.getByText(lead_selectors.rescheduleSuccessMessage)).toBeVisible({timeout: 60000})
    }

    setRuleEngineFlag(flag: string) {
    }

    async enterNameInfo(dataTable: DataTable): Promise<void> {
        const page = this.world.page;
        await page.waitForTimeout(5000)
        const { FirstName, LastName } = dataTable.rowsHash();
        const firstNameInput = page.locator('input[name="customerFirstName"]');
        const lastNameInput = page.locator('input[name="customerLastName"]');
        await firstNameInput.waitFor({ state: 'visible', timeout: 10000 });
        await lastNameInput.waitFor({ state: 'visible', timeout: 10000 });
        await firstNameInput.fill(FirstName);
        await lastNameInput.fill(LastName);
        console.log(`✅ Customer name: ${FirstName} ${LastName} entered and submitted successfully.`);
        // Ensure Customer object exists and set FN/LN
        if (!this.world.getCustomer()) {
            let customerData = new Customer();
            this.world.setCustomer(customerData);
        }
        this.world.getCustomer().setCustomerFN(FirstName);
        this.world.getCustomer().setCustomerLN(LastName);
    }

    enterFeeInfo(dataTable: DataTable): void {
    }

    zipCode(zipCode: string): void {
    }

    outlookEmailSend(): void {
    }
    enterCustomerDetails(dataTable: DataTable) {
    }

    verifyServiceMinderIframeVisibility() {
    }

    enterBlackoutZipCode() {
    }

    enterLeadServiceInfo() {
    }

    enterNoContactsZipCode() {
    }

    verifyNotRequiredMessageVisibility() {
    }

    enterInformationForACampaignCall(dataTable: DataTable) {

    }
    cardLast4Digit() {
    }
    enterServiceMinderCreditCardDetails(dataTable: DataTable) {
    }
    submittingTheCall(dataTable: DataTable){
        
    }
    skipCreditCardDetailsWarningMessage() {
    }
    skipCreditCardDetails() {
    }
    skipCreditCardDetailsForNotRequired() {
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

//     async submitFollowUpRequest(dataTable: DataTable){
//             const page = this.world.page;
//             const data = dataTable.hashes();
//             const dispositions = data[0].Dispositions;
//             const pos = data[0].PoS;
//             try {
//                 //newly added code
//                 await expect(page.locator('[aria-labelledby="dropdownCall Types mui-component-select-callType"]').first()).toBeVisible();
//                 await page.locator('[aria-labelledby="dropdownCall Types mui-component-select-callType"]').first().click();
//                 console.log("✅ Call Type clicked successfully.");
//                 await page.waitForTimeout(2000);
//                 await page.locator('li.MuiMenuItem-root', { hasText: `${dispositions}`}).click();
//                 console.log("✅ Disposition clicked successfully.");
//                 await page.waitForTimeout(5000);
                
//                 const OfficeFollowUpRequestButton = page.locator('[data-testid="intro-next-button"]').first();
//                 await OfficeFollowUpRequestButton.click();
//                 console.log("✅ Office Follow Up Request button clicked successfully.");
//                 await page.waitForTimeout(5000);
//                 await page.getByRole('button', { name: 'Closing' }).click();
//                 console.log("✅ Closing button clicked successfully.");
//                 await page.waitForTimeout(5000);
//                 const dispositionsdropdownButton = page.locator('#menu-appbar')
//                     .or(page.locator('[role="combobox"][aria-labelledby="dropdownDispositions mui-component-select-reasonForDisposition"]'))
//                     .or(page.locator('//div[@id="menu-appbar"]'))
//                     console.log("✅ Disposition dropdown button clicked successfully.");
//                 await page.waitForTimeout(2000);
//                 await expect(page.getByRole('button', { name: 'Submit Call', exact: true })).toBeVisible();
//                 await page.waitForTimeout(2000);
//                 await page.getByRole('button', { name: 'Submit Call', exact: true }).click();
//                 console.log("✅ Submit Call button clicked successfully.");
//             } catch (error) {
//                 throw new Error(`Failed to submit follow up request: ${error}`);
//             }
//             if (!this.world.getLead()) {
//                 let leadData = new Lead();
//                 this.world.setLead(leadData);
//             }
//             this.world.getLead().setPos(pos);
//         }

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

    
    async enterInformationDetails(datatable: DataTable): Promise<void> {
        const data = datatable.hashes()[0];
        const primaryLeadSource: string = data["PrimaryLeadSource"];
        const serviceType: string = data["ServiceType"];
        const customerType: string = data["CustomerType"];
        const waterAndElectricity: string = data["WaterAndElectricity"];
        
        await this.world.page.getByRole('combobox', { name: 'Select an option', exact: true }).click();
        //await this.world.page.locator(`//label[normalize-space(text())="Primary Lead Source"]//..//input`).click();
        await this.world.page.getByTestId(primaryLeadSource).click();
        await this.world.page.getByTestId('next-step-Quote / Appointment').click();
        //await this.world.page.locator(`//label[normalize-space(text())="Customer Type"]//..//input`).click();
        await this.world.page.getByRole('combobox', { name: 'Customer Type Select an option' }).first().click();
        await this.world.page.getByTestId(customerType).click();
        //await this.world.page.locator(`//label[normalize-space(text())="Service Types"]//..//input`).click();
        await this.world.page.getByTestId('autocomplete-input-serviceSkuId').click();
        await this.world.page.getByText(serviceType).click();
        //await this.world.page.locator(`//label[normalize-space(text())="Water and Electricity"]//..//input`).click();
        //quote is available for MoveIn/MoveOut or Occasional cleaning
        await this.world.page.locator('text=Enter Property Details').waitFor({ state: 'visible', timeout: 60000 });
        const isVisible = await this.world.page.locator('text=Enter Property Details').isVisible();
        console.log(isVisible);
        if(isVisible){
            await this.world.page.locator('input[type="number"]').nth(0).fill('4000');
            await this.world.page.locator('input[type="number"]').nth(1).fill('3');
            await this.world.page.locator('input[type="number"]').nth(2).fill('3');
        }
        await this.world.page.locator('div').filter({ hasText: /^Select an optionWater and Electricity$/ }).getByLabel('Customer Type *').click();
        await this.world.page.getByTestId('Yes - Water and Electricity').click();
        await this.world.page.getByText('Select an option', { exact: true }).last().click();
        await this.world.page.locator('ul[role="listbox"]').waitFor();
        await this.world.page.locator('ul[role="listbox"] li').nth(2).click();
        await this.world.page.getByTestId('next-step-Credit Card Collection').click({ timeout: 10000 });
    }

    
    async enterZipcodeAndUserName(datatable: DataTable): Promise<void> {
        const data = datatable.hashes()[0];
        const zipCode: string = data["ZipCode"];

        const page = this.world.page;

        await page.getByTestId('text-box-customerFirstName').click();
        await page.getByTestId('text-box-customerFirstName').fill('Lead');
        await page.getByTestId('text-box-customerLastName').click();
        await page.getByTestId('text-box-customerLastName').fill('Automation');
        await page.getByTestId('input-zipcode').click();
        await page.getByTestId('input-zipcode').fill(zipCode);
        
    }

    
    async enterNotesAndCallType(datatable: DataTable): Promise<void> {
        const data = datatable.hashes()[0];
        const notes: string = data["Notes"];
        const callType: string = data["CallType"];

        const page = this.world.page;

        await page.locator('textarea[name="notes"]').click();
        await page.locator('textarea[name="notes"]').fill(notes);
        await page.getByRole('combobox', { name: 'Select an option' }).click({delay: 2000});
        //await page.getByTestId(callType).click({delay: 2000});
        await page.getByTestId('New Service').click({delay: 2000});
        await page.waitForTimeout(4000);
        await page.locator(`//button[contains(text(),'New Service Request')]`).click({delay: 3000});
    }

     async verifyHouseCallProIframeVisibility() {
       // await this.world.page.waitForSelector('//iframe[@title="Payment Gateway"]', { state: 'visible' });
       // await expect(this.world.page.locator('//iframe[@title="Payment Gateway"]')).toBeVisible({ timeout: 1000 });
         const frame = this.world.page.frameLocator('iframe');
         await frame.getByText('Add card').waitFor({ state: 'visible' });
    }
    async addCreditCardDetails(datatable: DataTable){
        const data = datatable.hashes()[0];
        const cardHolderName: string = data["cardHolderName"];
        const cardNumber: string = data["cardNumber"];
        const cardExpiry: string = data["cardExpiry"];
        const cvc: string = data["cvc"];
        const email: string = data["email"];
        const Zipcode: string = data["Zipcode"];

        await this.world.page.getByTestId('stripe-cardholder-name').fill(cardHolderName);
        const cardFrame = this.world.page.frameLocator('iframe[name*="__privateStripeFrame"]');
        await cardFrame.locator('[data-elements-stable-field-name="cardNumber"]').waitFor({ state: 'visible' });
        await cardFrame.locator('[data-elements-stable-field-name="cardNumber"]').fill(cardNumber);
        await cardFrame.locator('[data-elements-stable-field-name="cardExpiry"]').fill(cardExpiry);
        const cvcFrame = this.world.page.frameLocator('iframe[title="Secure CVC input frame"]');
        const cvcInput = cvcFrame.locator('input');
        await cvcInput.waitFor({ state: 'visible' });
        await cvcInput.fill(cvc);
        await this.world.page.getByTestId('address-zip').fill(Zipcode);
        await this.world.page.locator('#email').fill(email);
        const addCard = this.world.page.getByText('Add Card');
        // Wait until visible
        await expect(addCard).toBeVisible({ timeout: 15000 });
        // Click the element
        await addCard.click();
        const cardElement = this.world.page.getByText('Visa •••• 4242');
        // Wait until visible
        await expect(cardElement).toBeVisible({ timeout: 60000 });
        // Validate text
        await expect(cardElement).toHaveText('Visa •••• 4242');
        await this.world.page.locator('button[data-testid="next-step-Summary"]').waitFor({ state: 'visible', timeout: 10000 });
        await this.world.page.locator('button[data-testid="next-step-Summary"]').click();
    }
}

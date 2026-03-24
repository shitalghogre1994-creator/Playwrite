import TestContext from "../../../../state/TestContext";
import { LeadService } from '../LeadService';

import { expect } from "@playwright/test";
import { DataTable } from "@cucumber/cucumber";
import Lead from "../../../model/Lead";
import { lead_selectors } from "../../../../../test/page_objects/lead.page";
import Customer from "../../../model/Customer";

export default class WDGWebLeadService extends LeadService {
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
        await this.world.page.waitForSelector('textarea[name="notes"]', { timeout: 30000 });
        await this.world.page.locator('textarea[name="notes"]').click();
        await this.world.page.locator('textarea[name="notes"]').fill(notes);
        /** Temporary to address script change */
        const FirstName = "LeadFlowAutoCaN";
        const LastName = await this.world.getNblySession().getCommonService(this.world).generateUniqueAlphabeticString();
        const customerName = FirstName + LastName;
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
        let customerType = this.world.page.getByRole('combobox', { name: 'Customer Type Select an option' });
        let isVisible = await customerType.isVisible();
        if (isVisible) {
            await customerType.click({ timeout: 60000 });
            await this.world.page.getByRole('option').nth(1).click({ timeout: 60000 });
        }
        /** End of fix */
        await this.world.page.getByLabel('Select an option').click();
        await this.world.page.getByRole('option', { name: serviceType }).click();
        switch (serviceType) {
            case 'New Service':
                await expect(this.world.page.getByRole('button', { name: 'New Service Request' })).toBeVisible({ timeout: 20000 });
                await this.world.page.getByRole('button', { name: 'New Service Request' }).click();
                break;
            case 'Cancel Service':
                await expect(this.world.page.getByRole('button', { name: 'Cancel Service Request' })).toBeVisible({ timeout: 20000 });
                await this.world.page.getByRole('button', { name: 'Cancel Service Request' }).click();
                // await this.world.page.locator('//*[@name="cancellationNotes_Email"]').fill('Cancelling Lead')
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
    }

    async verifyZipCode() {
        const wdg_ZipCode = this.world.parameters.wdg_ZipCode;
        await expect(this.world.page.getByText('We provide service in your area')).toBeVisible({ timeout: 60000 });
        await expect(this.world.page.getByText(wdg_ZipCode).first()).toBeVisible({ timeout: 60000 });
        console.log('ZipCode is already visible and verified');
    }


    async enterZipCode() {
        const wdg_ZipCode = this.world.parameters.wdg_ZipCode;
        await this.world.page.getByPlaceholder('Zipcode').click()
        await this.world.page.getByPlaceholder('Zipcode').fill(wdg_ZipCode);
        await expect(this.world.page.getByText('We provide service in your area')).toBeVisible({ timeout: 60000 });
        console.log('Entered ZipCode : ', wdg_ZipCode);
        if (!this.world.getLead()) {
            let leadData = new Lead();
            this.world.setLead(leadData);
            console.log("🔧 Lead object was not initialized, created new Lead object");
        }
        this.world.getLead().setZipCode(wdg_ZipCode);
    }

    async enterServiceInfo(serviceDetails: DataTable) {
        const data = serviceDetails.hashes();
        let saveCustomerType: string;
        for (const row of data) {
            const primaryLeadSource: string = row["PrimaryLeadSource"];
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
            await this.world.page.locator('textarea[name="notes"]').click();
            await this.world.page.locator('textarea[name="notes"]').fill("test");
            await this.world.page.locator('[id="mui-component-select-leadSourceId"]').click();
            await this.world.page.getByRole('option', { name: primaryLeadSource }).click({ timeout: 60000 });
            await this.world.page.getByLabel('Customer Type *').first().click({ timeout: 60000 });
            await this.world.page.getByRole('option', { name: 'Residential' }).click({ timeout: 60000 });
            await this.world.page.getByLabel('Service Types *').click({ timeout: 60000 });
            await this.world.page.getByRole('option', { name: additonalServiceType }).first().click({ timeout: 60000 });
            await this.world.page.waitForTimeout(5000);
            if (!this.world.getLead()) {
                let lead: Lead = new Lead();
                this.world.setLead(lead);
                console.log("🔧 Lead object was not initialized, created new Lead object");
            }
            this.world.getLead().setServiceType(additonalServiceType);
        }
    }

    async cancelSchedule() {
        await this.world.page.getByRole('button', {
            name: lead_selectors.selectButton,
            exact: true
        }).first().click({ timeout: 10000 });//appointment selection
        await this.world.page.locator(lead_selectors.cancellationNotes).fill('schedule cancellation');
        await this.world.page.getByRole('button', { name: lead_selectors.closingButton }).click()
        await this.world.page.getByRole('combobox', { name: lead_selectors.dispositionsSelect }).click();
        await this.world.page.getByRole('option', { name: lead_selectors.cancelButton }).click();
        await this.world.page.getByRole('button', { name: lead_selectors.callSubmit, exact: true }).click();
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
        //await this.world.page.getByRole('button', { name: 'Summary' }).click();
        await this.world.page.getByRole('button', { name: 'Closing' }).click();
        await this.world.page.getByRole('combobox', { name: 'Dispositions Select an option' }).click();
        await this.world.page.getByRole('option', { name: dispositions }).click();
        await this.world.page.getByRole('button', { name: 'Submit Call', exact: true }).click();
        await this.world.page.waitForLoadState('domcontentloaded');
        // await expect(this.world.page.getByText('Booking lead successful')).toBeVisible({timeout: 60000});
        if (!this.world.getLead()) {
            let lead: Lead = new Lead();
            this.world.setLead(lead);
            console.log("🔧 Lead object was not initialized, created new Lead object");
        }
        this.world.getLead().setPos(pos);
    }

    async generateQuotes() {
        const page = this.world.page;
        await page.getByRole('button', { name: 'Quote' }).click({ timeout: 20000 });
        // Wait for specific condition
        await page.waitForSelector('[role="combobox"]', { state: 'attached', timeout: 60000 });
        // Scroll into view before clicking
        const combobox = page.getByRole('combobox').filter({ hasText: 'Select Category' });
        await combobox.scrollIntoViewIfNeeded();
        // await combobox.click();
        await page.getByRole('combobox').filter({ hasText: 'Select Category' }).click({ force: true });
        await page.getByText('Gutter Cleaning', { exact: true }).first().click();
        await page.getByRole('combobox').filter({ hasText: 'Select Sub Category' }).click();
        await page.locator(`p:has-text("Gutter Cleaning")`).nth(1).first().click();
        await page.getByRole('row').nth(1).first().getByRole('cell').nth(2).first().click();
        //await page.getByRole('row', { name: 'Gutter Screens $' }).getByRole('checkbox').check();
        /** Temporary to address script change 
        await page.getByTestId('EditIcon').click();
        await page.locator('.MuiInputBase-input.MuiInput-input').fill('5');
        */
        //Change in functionality
       // await page.locator('[role="cell"][data-field="count"]').dblclick();
        //await page.locator('[role="cell"][data-field="count"] input').fill('5');
       // await page.getByRole('document').click();
        //New Quote functionality
        await expect(page.locator('input[type="number"][aria-invalid="false"]')).toBeVisible({ timeout: 20000 });
        await page.locator('input[type="number"][aria-invalid="false"]').click();
        await page.locator('input[type="number"][aria-invalid="false"]').fill('500');
        await expect(page.getByRole('button', { name: 'Price Adjustment' })).toBeVisible({ timeout: 20000 });
        await page.getByRole('button', { name: 'Price Adjustment' }).click();
        await expect(page.getByRole('radio', { name: 'Entire Quote' })).toBeVisible({ timeout: 20000 });
        await page.getByRole('radio', { name: 'Entire Quote' }).check();
        await page.getByRole('combobox', { name: 'None' }).click();
        await page.getByRole('option', { name: 'Flat Amount' }).click();
        console.log("flat amount filled ");
        await page.getByText('Amount Adjusted').locator('..').locator('input[type="number"]').fill('10');
        await page.getByText('Reason').locator('..').locator('textarea:not([aria-hidden="true"])').fill('test');
        await expect(page.getByRole('button', { name: 'Apply Discount' })).toBeVisible({ timeout: 20000 });
        await page.getByRole('button', { name: 'Apply Discount' }).click();
        await expect(page.getByTestId('next-step-Appointment')).toBeVisible({ timeout: 20000 });

        /** As per of latest enhancement in CaN
        await expect(page.getByRole('button', { name: 'Generate Quote' })).toBeVisible({ timeout: 20000 });
        await page.waitForTimeout(3000);
        await page.getByRole('button', { name: 'Generate Quote' }).click();
        console.log('🔍 Waiting for quote generation success alert...');

        try {
            // Use Promise.race to catch whichever selector finds the message first
            await Promise.race([
                // Method 1: Exact match without space
                page.waitForSelector('text="Quote generated successfully!"', { timeout: 10000 }),
                // Method 2: Exact match with space
                page.waitForSelector('text="Quote generated successfully !"', { timeout: 10000 }),
                // Method 3: Partial text match (most reliable for alerts)
                page.waitForSelector('text*="Quote generated successfully"', { timeout: 10000 }),
                // Method 4: Toast/alert container with text
                page.waitForSelector('.MuiAlert-message:has-text("Quote generated successfully")', { timeout: 10000 }),
                // Method 5: Snackbar message
                page.waitForSelector('.MuiSnackbarContent-message:has-text("Quote generated successfully")', { timeout: 10000 })
            ]);

            console.log('✅ Quote generation success alert detected!');

        } catch (error) {
            console.log('⚠️ Quote success alert not detected, checking for alternative success indicators...');
            const appointmentButton = page.getByRole('button', { name: 'Appointment' });
            if (await appointmentButton.isVisible({ timeout: 5000 })) {
                console.log('✅ Quote generation successful (confirmed by appointment button presence)');
            } else {
                await page.waitForTimeout(2000);
                console.log('⚠️ Quote generation status unclear, proceeding with assumption of success');
            }
        }*/
        let attempt = 0;
        while (attempt < 3) {
            try {
                await page.getByRole('button', { name: 'Appointment' }).click();
                await page.waitForTimeout(2000);
                await expect(page.getByRole('button', { name: 'Appointment' })).not.toBeVisible({ timeout: 20000 });
                break;
            } catch (error) {
                console.log(`Attempt ${attempt + 1} failed retrying..`);
                attempt++;
            }
        }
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
    enterZipCodeandName(){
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
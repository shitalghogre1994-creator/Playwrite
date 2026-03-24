import TestContext from "../../../../state/TestContext";
import { LeadService } from '../LeadService';

import { expect } from "@playwright/test";
import { DataTable, world } from "@cucumber/cucumber";
import Customer from "../../../model/Customer";
import Lead from "../../../model/Lead";
import { lead_selectors } from "../../../../../test/page_objects/lead.page";


export default class MRRWebLeadService extends LeadService {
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
                break;
            case 'Reschedule Service':
                await expect(this.world.page.getByRole('button', { name: 'Reschedule Service Request' })).toBeVisible({ timeout: 20000 });
                await this.world.page.getByRole('button', { name: 'Reschedule Service Request' }).click();
                break;
            case 'Office Follow Up':
                await expect(this.world.page.getByRole('button', { name: 'Office Follow Up Request' })).toBeVisible({ timeout: 20000 });
                await this.world.page.getByRole('button', { name: 'Office Follow Up Request' }).click();
                break;

            case 'Emergency':
                await expect(this.world.page.getByRole('button', { name: 'Emergency Request' })).toBeVisible({ timeout: 20000 });
                await this.world.page.getByRole('button', { name: 'Emergency Request' }).click();
                break;
        }
    }

    async verifyZipCode() {
        const mrr_ZipCode = this.world.parameters.mrr_ZipCode;
        await expect(this.world.page.getByText('We provide service in your area')).toBeVisible({ timeout: 60000 });
        await expect(this.world.page.getByText(mrr_ZipCode).first()).toBeVisible({ timeout: 60000 });
        console.log('verified ZipCode');
    }

    async enterZipCode() {
        const mrr_ZipCode = this.world.parameters.mrr_ZipCode;
        await this.world.page.getByPlaceholder('Zipcode').fill(mrr_ZipCode);
        await expect(this.world.page.getByText('We provide service in your area')).toBeVisible({ timeout: 60000 });
        console.log('Entered ZipCode : ', mrr_ZipCode);
        if (!this.world.getLead()) {
            let leadData = new Lead();
            this.world.setLead(leadData);
        }
        this.world.getLead().setZipCode(mrr_ZipCode);
    }

    async enterServiceInfo(serviceDetails: DataTable) {
        const customer: Customer = this.world.getCustomer();
        const data = serviceDetails.hashes();
        for (const row of data) {
            const primaryLeadSource: string = row["PrimaryLeadSource"];
            const customerType: string = row["CustomerType"];
            const additonalServiceType: string = row["AdditonalServiceType"];
            // const brand = row["Brand"];
            const Address = row["Address"];
            const Email = row["Email"];


            // if (brand === 'MRE' || brand === 'MRR' || brand === 'ASV' || brand === 'RBW' || brand === 'HMS') {
            await this.world.page.getByTestId('input-autocomplete-customerStreet1').click();
            await this.world.page.getByTestId('input-autocomplete-customerStreet1').fill(`${Address}`);
            await this.world.page.waitForTimeout(200)

            // }

            // else if (brand === 'MRA') {
            //     await this.world.page.getByRole('combobox', { name: 'Address Line1' }).click();
            //     await this.world.page.getByRole('combobox', { name: 'Address Line1' }).fill(`${Address}`);
            //     await this.world.page.waitForTimeout(200)
            // } else {
            //     await this.world.page.getByRole('combobox', { name: 'Address Line' }).click();
            //     await this.world.page.getByRole('combobox', { name: 'Address Line' }).fill(`${Address}`);
            //     await this.world.page.waitForTimeout(200)
            // }
            await this.world.page.getByRole('option', { name: `${Address}` }).first().click();
            await this.world.page.getByRole('textbox', { name: 'City' }).click();

            // if (brand === 'ASV') {
            //     await this.world.page.getByRole('combobox', { name: 'Customer Type Select an option' }).nth(1).click();
            //     await this.world.page.getByRole('option', { name: '0-4 years' }).click();
            //     await this.world.page.getByRole('checkbox', { name: 'Warranty' }).check();
            // }

            const email = this.world.page.getByLabel('Email *');
            if (await email.isVisible()) {
                await this.world.page.getByLabel('Email *').click();
                await this.world.page.getByLabel('Email *').fill(Email);
                console.log('✅ Email entered successfully! ', Email);
                this.world.getCustomer().setCustomerEmail(Email);
            } else {
                console.log('🗙 Email field is not available to enter email');
                this.world.getCustomer().setCustomerEmail('');
            }
            await this.world.page.locator(' //*[@id="mui-component-select-leadSourceId"]').click();
            await this.world.page.getByRole('option', { name: primaryLeadSource }).click();
            const customerTypeDropdown = this.world.page.getByLabel('Customer Type *');

            if (await customerTypeDropdown.isVisible()) {
                await customerTypeDropdown.click({ timeout: 60000 });
                await this.world.page.getByRole('option', { name: customerType }).click({ timeout: 60000 });
            }
            await this.world.page.getByLabel('Service Types *').click({ timeout: 60000 });
            await this.world.page.getByRole('option', { name: additonalServiceType }).first().click();
            await this.world.page.locator('textarea[name="notes"]').click();
            await this.world.page.locator('textarea[name="notes"]').fill("test");
            await this.world.page.waitForTimeout(5000);
            if (!this.world.getLead()) {
                let lead: Lead = new Lead();
                this.world.setLead(lead);
                console.log("🔧 Lead object was not initialized, created new Lead object");
            }
            this.world.getLead().setServiceType(additonalServiceType);
            await this.verifyFees();
        }
        await this.world.page.getByRole('button', { name: 'Appointment' }).click();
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
        await this.world.page.waitForLoadState('domcontentloaded');
        if (!this.world.getLead()) {
            let lead: Lead = new Lead();
            this.world.setLead(lead);
            console.log("🔧 Lead object was not initialized, created new Lead object");
        }
        this.world.getLead().setPos(pos);
        // await expect(this.world.page.getByText('Booking lead successful')).toBeVisible({timeout: 60000});
    }

    setRuleEngineFlag(flag: string) {
    }

    generateQuotes(): void {
        console.log('Quote Generation is not applicable for this brand');
    }

    async cancelSchedule() {
        await this.world.page.getByRole('button', { name: lead_selectors.selectButton, exact: true }).first().click({ timeout: 10000 });//appointment selection
        await this.world.page.locator(lead_selectors.cancellationNotes).fill('schedule cancellation');
        await this.world.page.getByRole('button', { name: lead_selectors.closingButton }).click()
        await this.world.page.getByRole('combobox', { name: lead_selectors.dispositionsSelect }).click();
        await this.world.page.getByRole('option', { name: lead_selectors.cancelButton }).click();
        await this.world.page.getByRole('button', { name: lead_selectors.callSubmit, exact: true }).click();
        await expect(this.world.page.getByText(lead_selectors.cancelScheduleSuccessMessage)).toBeVisible({ timeout: 60000 })
    }

    async rescheduleAppointment() {

        await this.world.page.getByRole('button', { name: lead_selectors.selectButton, exact: true }).first().click({ timeout: 10000 });//appointment selection
        await this.world.page.getByRole('button', { name: lead_selectors.rescheduleButton }).click()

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
        await this.world.page.getByRole('button', { name: lead_selectors.closingButton }).click()
        await this.world.page.getByRole('combobox', { name: lead_selectors.dispositionsSelect }).click();
        await this.world.page.getByRole('option', { name: lead_selectors.rescheduleButton }).click();
        await this.world.page.getByRole('button', { name: lead_selectors.callSubmit, exact: true }).click();
        await expect(this.world.page.getByText(lead_selectors.rescheduleSuccessMessage)).toBeVisible({ timeout: 60000 })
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
    submittingTheCall(dataTable: DataTable) {

    }
    skipCreditCardDetailsWarningMessage() {
    }
    skipCreditCardDetails() {
    }
    skipCreditCardDetailsForNotRequired() {
    }

    submitLeadWithoutCustomer(dataTable: DataTable) {
    }

    async enterDetailsAndSubmitAppointment(dataTable: DataTable) {
        const customer: Customer = this.world.getCustomer();
        const data = dataTable.hashes();
        for (const row of data) {
            const primaryLeadSource: string = row["PrimaryLeadSource"];
            const customerType: string = row["CustomerType"];
            const additonalServiceType: string = row["AdditonalServiceType"];
            const disposition: string = row["Disposition"];
            const pos: string = row["PoS"];
            const serviceType: string = row["ServiceType"];
            await this.world.page.locator(' //*[@id="mui-component-select-leadSourceId"]').click({ timeout: 60000 });
            await this.world.page.getByRole('option', { name: primaryLeadSource }).click({ timeout: 60000 });
            if (await this.world.page.getByLabel('Customer Type *').first().isVisible()) {
                await this.world.page.getByLabel('Customer Type *').first().click({ timeout: 60000 });
                await this.world.page.getByRole('option', { name: customerType }).click({ timeout: 60000 });
            }
            await this.world.page.getByLabel('Service Types *').click({ timeout: 60000 });
            await this.world.page.getByRole('option', { name: serviceType }).first().click({ timeout: 60000 });

            this.world.getLead().setServiceType(serviceType);
            console.log('entered Service Type : ', serviceType);

            //Fees
            if (await this.world.page.getByRole('button', { name: 'Fees' }).isVisible()) {
                try {
                    await this.world.page.getByRole('button', { name: 'Fees' }).click({ timeout: 20000 });
                    if (this.world.page.getByRole('button', { name: 'Calendar' }).isVisible()) {
                        await this.world.page.getByRole('button', { name: 'Calendar' }).click({ timeout: 20000 });
                    }

                } catch (e) {
                    await this.world.page.getByRole('button', { name: 'Fees' }).click({ timeout: 20000 });
                }
            }
        }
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
    enterZipCodeandName() {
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

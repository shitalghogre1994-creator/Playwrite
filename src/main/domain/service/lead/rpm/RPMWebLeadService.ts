import TestContext from "../../../../state/TestContext";
import {LeadService} from '../LeadService';

import {expect} from "@playwright/test";
import {DataTable, world} from "@cucumber/cucumber";
import Customer from "../../../model/Customer";
import Lead from "../../../model/Lead";
import {faker} from "@faker-js/faker";
import {lead_selectors} from "../../../../../test/page_objects/lead.page";

export default class RPMWebLeadService extends LeadService {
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
        await this.world.page.waitForSelector('textarea[name="notes"]', {timeout: 30000});
        await this.world.page.locator('textarea[name="notes"]').click();
        await this.world.page.locator('textarea[name="notes"]').fill(notes);
        await this.world.page.getByLabel('Select an option').click();
        await this.world.page.getByRole('option', {name: serviceType}).click();
        switch (serviceType) {
            case 'New Service':
                await expect(this.world.page.getByRole('button', {name: 'New Service Request'})).toBeVisible({timeout: 20000});
                await this.world.page.getByRole('button', {name: 'New Service Request'}).click();
                break;
            case 'Cancel Service':
                await expect(this.world.page.getByRole('button', {name: 'Cancel Service Request'})).toBeVisible({timeout: 20000});
                await this.world.page.getByRole('button', {name: 'Cancel Service Request'}).click();
                // await this.world.page.locator('//*[@name="cancellationNotes_Email"]').fill('Cancelling Lead')
                break;
            case 'Reschedule Service':
                await expect(this.world.page.getByRole('button', {name: 'Reschedule Service Request'})).toBeVisible({timeout: 20000});
                await this.world.page.getByRole('button', {name: 'Reschedule Service Request'}).click();
                break;
            case 'Office Follow Up':
                await expect(this.world.page.getByRole('button', {name: 'Office Follow Up Request'})).toBeVisible({timeout: 20000});
                await this.world.page.getByRole('button', {name: 'Office Follow Up Request'}).click();
                break;
        }
    }

    async verifyZipCode() {
        const rpm_ZipCode = this.world.parameters.rpm_ZipCode;
        await expect(this.world.page.getByText('We provide service in your area')).toBeVisible({timeout: 60000});
        await expect(this.world.page.getByText(rpm_ZipCode).first()).toBeVisible({timeout: 60000});
        console.log('ZipCode is already visible and verified');
    }


    async enterZipCode() {
        const rpm_ZipCode = this.world.parameters.rpm_ZipCode;
        await this.world.page.getByPlaceholder('Zipcode').click()
        await this.world.page.getByPlaceholder('Zipcode').fill(rpm_ZipCode);
        await expect(this.world.page.getByText('We provide service in your area')).toBeVisible({timeout: 60000});
        console.log('Entered ZipCode : ', rpm_ZipCode);
        if (!this.world.getLead()) {
            let leadData = new Lead();
            this.world.setLead(leadData);
            console.log("🔧 Lead object was not initialized, created new Lead object");
        }
        this.world.getLead().setZipCode(rpm_ZipCode);
    }

    async enterServiceInfo(serviceDetails: DataTable) {
        const customerData: Customer = this.world.getCustomer();
        const callerNumber = this.world.getCustomer().getPhoneNumber();
        const data = serviceDetails.hashes();
        let saveCustomerType: string;
        for (const row of data) {
            const primaryLeadSource: string = row["PrimaryLeadSource"];
            const secondaryLeadSource: string = row["SecondaryLeadSource"]
            const customerType: string = row["CustomerType"];
            const additonalServiceType: string = row["AdditonalServiceType"];
            switch (customerType) {
                case 'Residential' :
                    saveCustomerType = 'Yes, personal residence';
                    break;
                case 'Commercial' :
                    saveCustomerType = 'No, business';
                    break;
            }
            await this.world.page.locator('textarea[name="notes"]').click();
            await this.world.page.locator('textarea[name="notes"]').fill("test");
            await this.world.page.locator('[id="mui-component-select-leadSourceId"]').click();
            await this.world.page.getByRole('option', {name: primaryLeadSource}).click({timeout: 60000});
            await this.world.page.getByLabel('Customer Type *').first().click({timeout: 60000});
            await this.world.page.getByRole('option', {name: customerType}).click({timeout: 60000});
            await this.world.page.getByLabel('Service Types *').click({timeout: 60000});
            await this.world.page.getByRole('option', {name: additonalServiceType}).first().click({timeout: 60000});
            await this.world.page.getByText('Select an option').click();
            await this.world.page.getByRole('option', {name: 'A Current Client'}).first().click({timeout: 60000});
            await this.world.page.getByRole('textbox', { name: 'dayTimePhoneNumber' }).click();
            await this.world.page.getByRole('textbox', { name: 'dayTimePhoneNumber' }).fill(callerNumber);
            await this.world.page.waitForTimeout(5000);
            await this.verifyFees();
            if (!this.world.getLead()) {
                let lead: Lead = new Lead();
                this.world.setLead(lead);
                console.log("🔧 Lead object was not initialized, created new Lead object");
            }
            this.world.getLead().setServiceType(additonalServiceType);
        }
        await this.world.page.getByRole('button', {name: 'Appointment'}).click();
    }

    async cancelSchedule() {
        await this.world.page.getByRole('button', {
            name: lead_selectors.selectButton,
            exact: true
        }).first().click({timeout: 10000});//appointment selection
        await this.world.page.locator(lead_selectors.cancellationNotes).fill('schedule cancellation');
        await this.world.page.getByRole('button', {name: lead_selectors.closingButton}).click()
        await this.world.page.getByRole('combobox', {name: lead_selectors.dispositionsSelect}).click();
        await this.world.page.getByRole('option', {name: lead_selectors.cancelButton}).click();
        await this.world.page.getByRole('button', {name: lead_selectors.callSubmit, exact: true}).click();
        await expect(this.world.page.getByText(lead_selectors.cancelScheduleSuccessMessage)).toBeVisible({timeout: 60000})
    }

    async rescheduleAppointment() {
        await this.world.page.getByRole('button', {
            name: lead_selectors.selectButton,
            exact: true
        }).first().click({timeout: 10000});//appointment selection
        await this.world.page.getByRole('button', {name: lead_selectors.rescheduleButton}).click()

        for (let i = 0; i < 5; i++) {
            try {
                const availableSlots = await this.world.page.locator(lead_selectors.rescheduledateSelection).count();
                if (availableSlots > 0) {
                    const slotIndex = availableSlots >= 2 ? 1 : 0;
                    const dateSelection = this.world.page.locator(lead_selectors.rescheduledateSelection).nth(slotIndex);
                    await dateSelection.waitFor({state: 'visible', timeout: 5000});
                    await dateSelection.click({force: true});
                    await this.world.page.getByRole('dialog').getByRole('button', {name: lead_selectors.selectButton}).waitFor({
                        state: 'visible',
                        timeout: 3000
                    });
                    break;
                } else {
                    await this.world.page.getByRole('button', {name: lead_selectors.weekNavigatorButton}).click();
                    await this.world.page.waitForTimeout(2000);
                }
            } catch (error) {
                console.log(`Attempt ${i + 1} failed retrying..`);
            }
            await this.world.page.waitForTimeout(1000);
        }

        const selectButton = await this.world.page.locator(lead_selectors.slotSelectButton);
        await selectButton.click();
        await this.world.page.getByRole('button', {name: lead_selectors.summaryButton}).click();
        await this.world.page.getByRole('button', {name: lead_selectors.closingButton}).click()
        await this.world.page.getByRole('combobox', {name: lead_selectors.dispositionsSelect}).click();
        await this.world.page.getByRole('option', {name: lead_selectors.rescheduleButton}).click();
        await this.world.page.getByRole('button', {name: lead_selectors.callSubmit, exact: true}).click();
        await expect(this.world.page.getByText(lead_selectors.rescheduleSuccessMessage)).toBeVisible({timeout: 60000})
    }

    async submitLead(dataTable:DataTable) {
        const data = dataTable.hashes()[0];
        const dispositions: string = data["Dispositions"];
        const pos = data["PoS"];
        await this.world.page.getByRole('button', { name: 'Summary' }).click();
        await this.world.page.getByRole('button', { name: 'Closing' }).click();
        await this.world.page.getByRole('combobox', {name: 'Dispositions Select an option'}).click();
        await this.world.page.getByRole('option', {name: dispositions}).click();
        await this.world.page.getByRole('button', {name: 'Submit Call', exact: true}).click();
        await this.world.page.waitForLoadState('domcontentloaded');
        // await expect(this.world.page.getByText('Booking lead successful')).toBeVisible({timeout: 60000});
        if (!this.world.getLead()) {
            let lead: Lead = new Lead();
            this.world.setLead(lead);
            console.log("🔧 Lead object was not initialized, created new Lead object");
        }
        this.world.getLead().setPos(pos);
    }

    generateQuotes(): void {
        console.log('Quote Generation is not applicable for this brand');
    }

    setRuleEngineFlag(flag: string): void {
    }

    async enterNameInfo(dataTable: DataTable): Promise<void> {
        const page = this.world.page;
        const { FirstName, LastName } = dataTable.rowsHash();
        const firstNameInput = page.locator('input[name="customerFirstName"]');
        const lastNameInput = page.locator('input[name="customerLastName"]');
        await firstNameInput.waitFor({ state: 'visible', timeout: 10000 });
        await lastNameInput.waitFor({ state: 'visible', timeout: 10000 });
        await firstNameInput.fill(FirstName);
        await lastNameInput.fill(LastName);
        console.log(`✅ Customer name "${FirstName} ${LastName}" entered and submitted successfully.`);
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
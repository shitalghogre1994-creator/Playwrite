import TestContext from "../../../../state/TestContext";
import { LeadService } from '../LeadService';
import {expect} from "@playwright/test";
import {DataTable, world} from "@cucumber/cucumber";
import Customer from "../../../model/Customer";
import {faker} from "@faker-js/faker";
import Lead from "../../../model/Lead";

export default class LAPWebLeadService extends LeadService {
    navigateToServiceMinderHostedPage(): void {
        throw new Error("Method not implemented.");
    }
    verifyIsRequiredMessageVisibility(): void {
        throw new Error("Method not implemented.");
    }

    constructor(protected world: TestContext) {
        super(world);
    }

    cancelSchedule(): void {
    }

    async enterCustomerInfo(customerInfo: DataTable) {
        const data = customerInfo.hashes()[0];
        const {
            Address,
            Email
        } = data;

        const FirstName = faker.string.alpha({length: 5, casing: 'mixed'});
        const LastName = faker.string.alpha({length: 5, casing: 'mixed'});

        await this.world.page.getByRole('textbox', {name: 'First Name'}).click();
        await this.world.page.getByRole('textbox', {name: 'First Name'}).fill(FirstName);
        await this.world.page.getByRole('textbox', {name: 'Last Name'}).click();
        await this.world.page.getByRole('textbox', {name: 'Last Name'}).fill(LastName);
        await this.world.page.getByRole('combobox', {name: 'Address Line'}).click();
        await this.world.page.getByRole('combobox', {name: 'Address Line'}).fill(`${Address}`);
        await this.world.page.getByRole('option', {name: `${Address}`}).first().click();
        await this.world.page.getByRole('textbox', {name: 'City'}).click();
        await this.world.page.getByLabel('Email *').click();
        await this.world.page.getByLabel('Email *').fill(`${Email}`);
    }


    async enterServiceInfo(serviceDetails: DataTable) {
        const customerData: Customer = this.world.getCustomer();
        const data = serviceDetails.hashes();
        let saveCustomerType: string;
        for (const row of data) {
            const primaryLeadSource: string = row["PrimaryLeadSource"];
            // const secondaryLeadSource: string = row["SecondaryLeadSource"]
            const customerType: string = row["CustomerType"];
            const serviceType: string = row["AdditonalServiceType"];
            const acreage: string = row["Acreage"];
            await this.world.page.locator('[id="mui-component-select-leadSourceId"]').click();
            await this.world.page.getByRole('option', {name: primaryLeadSource}).click({timeout: 60000});
            await this.world.page.getByRole('combobox', {name: 'Customer Type Select an option'}).click();
            await this.world.page.getByRole('option', {name: `${customerType}`}).click({timeout: 60000});
            await this.world.page.getByLabel('Service Types *').click({timeout: 60000});
            await this.world.page.getByRole('option', {name: `${serviceType}`}).first().click({timeout: 60000});
            await this.world.page.locator('textarea[name="notes"]').click();
            await this.world.page.locator('textarea[name="notes"]').fill("test");
            if (!this.world.getLead()) {
                let lead: Lead = new Lead();
                this.world.setLead(lead);
                console.log("🔧 Lead object was not initialized, created new Lead object");
            }
            this.world.getLead().setServiceType(serviceType);
            await this.verifyFees();
        }
        await this.world.page.getByRole('button', {name: 'Appointment'}).click();
    }

    async enterUserInfo(notes: string, serviceType: string) {
        await this.world.page.waitForSelector('textarea[name="notes"]', {timeout: 30000});
        await this.world.page.locator('textarea[name="notes"]').click();
        await this.world.page.locator('textarea[name="notes"]').fill(notes);
        await this.world.page.getByLabel('Select an option').click();
        await this.world.page.getByRole('option', {name: serviceType}).click();
        switch (serviceType) {
            case 'New Service':
                await expect(this.world.page.getByRole('button', {name: 'New Service Request'})).toBeVisible({ timeout: 20000 });
                await this.world.page.getByRole('button', {name: 'New Service Request'}).click();
                break;
            case 'Cancel Service':
                await expect(this.world.page.getByRole('button', {name: 'Cancel Service Request'})).toBeVisible({ timeout: 20000 });
                await this.world.page.getByRole('button', {name: 'Cancel Service Request'}).click();
                // await this.world.page.locator('//*[@name="cancellationNotes_Email"]').fill('Cancelling Lead')
                break;
            case 'Reschedule Service':
                await expect(this.world.page.getByRole('button', {name: 'Reschedule Service Request'})).toBeVisible({ timeout: 20000 });
                await this.world.page.getByRole('button', {name: 'Reschedule Service Request'}).click();
                break;
            case 'Office Follow Up':
                await expect(this.world.page.getByRole('button', {name: 'Office Follow Up Request'})).toBeVisible({ timeout: 20000 });
                await this.world.page.getByRole('button', {name: 'Office Follow Up Request'}).click();
                break;
        }
    }

    async verifyZipCode() {
        const lap_ZipCode = this.world.parameters.lap_ZipCode;
        await expect(this.world.page.getByText('We provide service in your area')).toBeVisible({ timeout: 60000 });
        await expect(this.world.page.getByText(lap_ZipCode).first()).toBeVisible({ timeout: 60000 });
        console.log('ZipCode is already visible and verified');
    }

    async enterZipCode() {
        const lap_ZipCode = this.world.parameters.lap_ZipCode;
        await this.world.page.getByPlaceholder('Zipcode').click()
        await this.world.page.getByPlaceholder('Zipcode').fill(lap_ZipCode);
        await expect(this.world.page.getByText('We provide service in your area')).toBeVisible({timeout: 60000});
        console.log('Entered ZipCode : ', lap_ZipCode);
        if (!this.world.getLead()) {
            let leadData = new Lead();
            this.world.setLead(leadData);
        }
        this.world.getLead().setZipCode(lap_ZipCode);
    }

    generateQuotes(): void {
        console.log('Quote Generation is not applicable for this brand');
    }

    rescheduleAppointment(): void {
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
        try {
            await (async () => {
                // Wait for the specific API response
                const apiResponse = await this.world.page.waitForResponse(response =>
                    response.url().includes('/public/UnifiedSyncPlatform/Booking') && response.status() === 200
                );
                // Parse and log the JSON response
                const responseBody = await apiResponse.json();
                console.log('API Response:', responseBody);
                //const leadId = responseBody.workOrderId.trim();
                //console.log('Created Lead ID:', leadId);
                const conceptLeadId = responseBody.conceptLeadId;
                console.log('Concept Lead Id:' + conceptLeadId);
                const posName = responseBody.posName.trim();
                console.log('PoS Name:' + posName);
                expect(conceptLeadId).not.toBe(null);
                expect(posName).toEqual(pos);
                if (!this.world.getLead()) {
                    let lead: Lead = new Lead();
                    this.world.setLead(lead);
                    console.log("🔧 Lead object was not initialized, created new Lead object");
                }
                this.world.getLead().setLeadNumber(conceptLeadId);
                this.world.getLead().setPos(pos);
                
            })();
        } catch (Error) {
            console.log('Unable to create Lead from CaN.')
            expect('Lead is not created').toEqual('Lead is created successfully!');
        }
        await this.world.page.waitForLoadState('domcontentloaded');
        await expect(this.world.page.getByText('Booking lead successful')).toBeVisible({timeout: 20000});
    }

    setRuleEngineFlag(flag: string): void {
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
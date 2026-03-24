import TestContext from "../../../../state/TestContext";
import {LeadService} from '../LeadService';

import {expect} from "@playwright/test";
import {DataTable, world} from "@cucumber/cucumber";
import Customer from "../../../model/Customer";
import Lead from "../../../model/Lead";
import {faker} from "@faker-js/faker";
import {lead_selectors} from "../../../../../test/page_objects/lead.page";

export default class GUYWebLeadService extends LeadService {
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
        /** Temporary to address script change */
        /*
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
                const firstNameEnabled = await firstName.isVisible();
                if(firstNameEnabled) {
                    await firstName.fill(FirstName);
                    this.world.getCustomer().setCustomerFN(FirstName);
                }
                const lastNameEnabled = await lastName.isVisible();
                if(lastNameEnabled) {
                    await lastName.fill(LastName);
                    this.world.getCustomer().setCustomerLN(LastName);
                }*/
        /** End of fix */
        //await this.world.page.getByLabel('Select an option').click();
        await this.world.page.getByRole('combobox', {name: 'Select an option'}).click();
        await this.world.page.getByRole('option', {name: serviceType}).click();
        await this.world.page.waitForTimeout(5000)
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
        const zipCode = this.world.parameters.zipCode;
        await expect(this.world.page.getByText('We provide service in your area')).toBeVisible({timeout: 60000});
        await expect(this.world.page.getByText(zipCode).first()).toBeVisible({timeout: 60000});
        console.log('ZipCode is already visible and verified');
    }

    async enterZipCode() {
        const zipCode = this.world.parameters.guy_ZipCode;
        await this.world.page.getByPlaceholder('Zipcode').click()
        await this.world.page.getByPlaceholder('Zipcode').fill(zipCode);
        await expect(this.world.page.getByText('We provide service in your area')).toBeVisible({timeout: 60000});
        console.log('Entered ZipCode : ', zipCode);
        if (!this.world.getLead()) {
            let leadData = new Lead();
            this.world.setLead(leadData);
        }
        this.world.getLead().setZipCode(zipCode);
    }

    async enterServiceInfo(serviceDetails: DataTable) {
        const customer: Customer = this.world.getCustomer();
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
            // await this.world.page.locator('[id="mui-component-select-leadSourceId"]').click();
            // await this.world.page.getByRole('option', {name: primaryLeadSource}).click({timeout: 60000});
            await this.world.page.getByLabel('Customer Type *').first().click({timeout: 60000});
            await this.world.page.getByRole('option', {name: customerType}).click({timeout: 60000});
            await this.world.page.getByLabel('Service Types *').click({timeout: 60000});
            await this.world.page.getByRole('option', {name: additonalServiceType}).first().click({timeout: 60000});
            await this.world.page.locator('textarea[name="notes"]').click();
            await this.world.page.locator('textarea[name="notes"]').fill("test");
            if (!this.world.getLead()) {
                let lead: Lead = new Lead();
                this.world.setLead(lead);
                console.log("🔧 Lead object was not initialized, created new Lead object");
            }
            this.world.getLead().setServiceType(additonalServiceType);
            console.log(`✅ Set service type to: ${additonalServiceType}`);
            await this.world.page.waitForTimeout(5000);
            await this.verifyFees();
        }
        await this.world.page.waitForTimeout(5000);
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

    async submitLead(dataTable: DataTable) {
        const data = dataTable.hashes()[0];
        const dispositions: string = data["Dispositions"];
        const pos = data["PoS"];
        await this.world.page.getByRole('button', {name: 'Summary'}).click();
        await this.world.page.getByRole('button', {name: 'Closing'}).click();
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
                const leadId = responseBody.workOrderId.trim();
                console.log('Created Lead ID:', leadId);
                const conceptLeadId = responseBody.conceptLeadId;
                console.log('Concept Lead Id:' + conceptLeadId);
                const posName = responseBody.posName.trim();
                console.log('PoS Name:' + posName);
                expect(leadId).not.toBe(null);
                expect(posName).toEqual(pos);
                // Update existing Lead object instead of creating new one --@Koushik 04/09/2025
                if (!this.world.getLead()) {
                    let lead: Lead = new Lead();
                    this.world.setLead(lead);
                    console.log("🔧 Lead object was not initialized, created new Lead object");
                }
                this.world.getLead().setLeadNumber(leadId);
                this.world.getLead().setPos(pos);
            })();
        } catch (Error) {
            console.log('Unable to create Lead from CaN.')
            expect('Lead is not created').toEqual('Lead is created successfully!');
        }
        await this.world.page.waitForLoadState('domcontentloaded');
        await expect(this.world.page.getByText('Booking lead successful')).toBeVisible({timeout: 20000});
    }

    setRuleEngineFlag(flag: string) {
    }

    generateQuotes(): void {
        console.log('Quote Generation is not applicable for this brand');
    }

    async enterNameInfo(dataTable: DataTable) {
        const page = this.world.page;
        await page.waitForTimeout(5000)
        const {FirstName, LastName} = dataTable.rowsHash();
        const firstNameInput = page.locator('input[name="customerFirstName"]');
        const lastNameInput = page.locator('input[name="customerLastName"]');
        await firstNameInput.waitFor({state: 'visible', timeout: 10000});
        await lastNameInput.waitFor({state: 'visible', timeout: 10000});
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

    async enterInformationForACampaignCall(serviceDetails: DataTable) {
        const customer: Customer = this.world.getCustomer();
        const data = serviceDetails.hashes();
        let saveCustomerType: string;
        for (const row of data) {
            const primaryLeadSource: string = row["PrimaryLeadSource"];
            const secondaryLeadSource: string = row["SecondaryLeadSource"]
            const customerType: string = row["CustomerType"];
            const serviceType: string = row["ServiceType"];
            switch (customerType) {
                case 'Residential' :
                    saveCustomerType = 'Yes, personal residence';
                    break;
                case 'Commercial' :
                    saveCustomerType = 'No, business';
                    break;
            }
            await this.world.page.getByLabel('Customer Type *').first().click({timeout: 60000});
            await this.world.page.getByRole('option', {name: customerType}).click({timeout: 60000});
            await this.world.page.click('input[name="serviceSkuId"]');
            await this.world.page.locator('//li[contains(., "Aquatic and Pond Management")]').first().click();
            await this.world.page.locator('textarea[name="notes"]').click();
            await this.world.page.locator('textarea[name="notes"]').fill("test");
            if (!this.world.getLead()) {
                let lead: Lead = new Lead();
                this.world.setLead(lead);
                console.log("🔧 Lead object was not initialized, created new Lead object");
            }
            this.world.getLead().setServiceType(serviceType);
            console.log(`✅ Set service type to: ${serviceType}`);
            await this.world.page.waitForTimeout(5000);
            //await this.verifyFees();
        }
        await this.world.page.waitForTimeout(5000);
        await this.world.page.getByRole('button', {name: 'Appointment'}).click();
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
        await expect(this.world.page.getByText('We provide service in your area')).toBeVisible({timeout: 60000});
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
        await expect(this.world.page.getByTestId('text-box-customerFirstName')).toBeVisible({timeout: 3000});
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
        await this.world.page.waitForSelector('textarea[name="notes"]', {timeout: 30000});
        await this.world.page.locator('textarea[name="notes"]').click();
        await this.world.page.locator('textarea[name="notes"]').fill(notes);
        await this.world.page.getByLabel('Select an option').click();
        await this.world.page.getByRole('option', {name: serviceType}).click();

        console.log("data", data);
        const {Address, Email} = data;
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
        await this.world.page.locator('button[data-testid="intro-next-button"]').click({timeout: 10000});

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

    addCreditCardDetails(dataTable: DataTable): void {
    }
}
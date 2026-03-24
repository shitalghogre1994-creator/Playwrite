import TestContext from "../../../../state/TestContext";
import { LeadService } from '../LeadService';
import { expect } from "@playwright/test";
import { DataTable } from "@cucumber/cucumber";
import Lead from "../../../model/Lead";
import Customer from "../../../model/Customer";

export default class MOJWebLeadService extends LeadService {

    constructor(protected world: TestContext) {
        super(world);
    }

    cancelSchedule(): void {
    }

    async enterServiceInfo(serviceDetails: DataTable) {
        const data = serviceDetails.hashes();
        for (const row of data) {
            const primaryLeadSource: string = row["PrimaryLeadSource"];
            const customerType: string = row["CustomerType"];
            const serviceType: string = row["AdditonalServiceType"];
            console.log(`🔧 Selecting primaryLeadSource: ${primaryLeadSource}`);
            await this.world.page.locator('textarea[name="notes"]').click();
            await this.world.page.locator('textarea[name="notes"]').fill("test");
            await this.world.page.locator('[id="mui-component-select-leadSourceId"]').click();
            let optionSelected = false;
            try {
                const dataTestIdOption = this.world.page.locator(`[data-testid="${primaryLeadSource}"]`);
                if (await dataTestIdOption.isVisible({timeout: 2000})) {
                    await dataTestIdOption.click();
                    console.log(`✅ Selected lead source using data-testid: ${primaryLeadSource}`);
                    optionSelected = true;
                }
            } catch (error) {
                throw new Error(`⚠️ Data-testid selector failed, trying text-based selector`);
            }
            await this.world.page.getByLabel('Customer Type *').first().click({timeout: 60000});
            await this.world.page.getByRole('option', {name: customerType}).click({timeout: 60000});

            const serviceTypes = this.world.page.getByLabel('Service Types *');

            if (await serviceTypes.isVisible()) {
                await serviceTypes.click(); // avoid force unless truly necessary
            } else {
                console.log('Service types  is not visible');
            }

            await this.world.page.getByLabel('Service Types *').first().click();
            // Select the service type with a short wait
            let serviceTypeSelected = false;
            try {
                const option = this.world.page.getByRole('option', {name: serviceType}).first();
                await option.waitFor({state: 'visible', timeout: 10000});
                await option.click();
                serviceTypeSelected = true;
                console.log(`✅ Selected service type: ${serviceType}`);
            } catch (error) {
                throw new Error(`⚠️ Primary selector failed for service type "${serviceType}"`);
            }
            const Acreage = this.world.page.getByRole('textbox', {name: 'Acreage'});

            if (await Acreage.isVisible()) {

            await this.world.page.getByRole('textbox', {name: 'Acreage'}).click();
            await this.world.page.getByRole('textbox', {name: 'Acreage'}).fill(`300`);
            await this.world.page.waitForTimeout(200);
            }
            // Re-validate service type did not get cleared by Acreage input
            {
                const serviceTypeInput = this.world.page.getByLabel('Service Types *');
                const value = await serviceTypeInput.inputValue().catch(() => null);
                const textContent = value ?? (await serviceTypeInput.textContent());
                if (!textContent || !textContent.toLowerCase().includes(serviceType.toLowerCase())) {
                    console.log(`⚠️ Service type appears cleared after Acreage input. Reselecting: ${serviceType}`);
                    await this.world.page.getByLabel('Service Types *').click();
                    const retryOption2 = this.world.page.getByRole('option', { name: serviceType }).first();
                    await retryOption2.waitFor({ state: 'visible', timeout: 10000 });
                    await retryOption2.click();
                    await this.world.page.waitForSelector('ul[role="listbox"]', { state: 'hidden', timeout: 5000 }).catch(() => { });
                }
            }

            const quotebutton = this.world.page.getByTestId('next-step-Quote');
            if(await quotebutton.isVisible()){
                await this.world.page.getByTestId('next-step-Quote').click();
            }else{
                await this.world.page.getByRole('button', { name: 'Quote Builder' }).click();
            }
            if (!this.world.getLead()) {
                let lead: Lead = new Lead();
                this.world.setLead(lead);
                console.log("🔧 Lead object was not initialized, created new Lead object");
            }
            this.world.getLead().setServiceType(serviceType);
            await expect(this.world.page.getByRole('button', { name: 'Quote Builder' })).not.toBeVisible({ timeout: 20000 });
        }
    }

    async enterUserInfo(notes: string, serviceType: string) {
        await this.world.page.waitForSelector('textarea[name="notes"]', { timeout: 30000 });
        await this.world.page.locator('textarea[name="notes"]').click();
        await this.world.page.locator('textarea[name="notes"]').fill(notes);
        await this.world.page.waitForTimeout(3000);
        await this.world.page.getByLabel('Select an option').click();
        await expect(this.world.page.getByRole('option', { name: serviceType })).toBeVisible({ timeout: 10000 });
        await this.world.page.getByRole('option', { name: serviceType }).click();

        switch (serviceType) {
            case 'New Service':
                await this.world.page.getByRole('button', { name: 'New Service Request' }).waitFor({ state: 'visible' });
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
        }
    }

    async enterZipCode() {
        const zipCode = this.world.parameters.moj_ZipCode;
        await this.world.page.getByPlaceholder('Zipcode').fill(zipCode);
        await expect(this.world.page.getByText('We provide service in your area')).toBeVisible({ timeout: 60000 });
        console.log('Entered ZipCode : ', zipCode);
        if (!this.world.getLead()) {
            let leadData = new Lead();
            this.world.setLead(leadData);
        }
        this.world.getLead().setZipCode(zipCode);
    }

    rescheduleAppointment(): void {
    }

    async submitLead(dataTable: DataTable) {
        const data = dataTable.hashes()[0];
        const dispositions: string = data["Dispositions"];
        const pos = data["PoS"];
        //await this.world.page.getByRole('button', { name: 'Summary' }).click();
        const summaryButton = this.world.page.getByRole('button', { name: 'Summary' });
        if (await summaryButton.isVisible()) {
            await summaryButton.click();
        }
        await this.world.page.getByRole('button', { name: 'Closing' }).click();
        await this.world.page.getByRole('combobox', { name: 'Dispositions Select an option' }).click();
        await this.world.page.getByRole('option', { name: dispositions }).click();
        await this.world.page.getByRole('button', { name: 'Submit Call', exact: true }).click();
        if(pos==="ServiceMinder"){
            try {
                await (async () => {
                    // Wait for the specific API response
                    const apiResponse = await this.world.page.waitForResponse(response =>
                        response.url().includes('/public/UnifiedSyncPlatform/Booking') && response.status() === 200
                    );
                    // Parse and log the JSON response
                    const responseBody = await apiResponse.json();
                    console.log('API Response:', responseBody);
                    const customerId = responseBody.customerId.trim();
                    console.log('Created Customer ID:', customerId);
                    const conceptLeadId = responseBody.conceptLeadId;
                    console.log('Concept Lead Id:' + conceptLeadId);
                    const posName = responseBody.posName.trim();
                    console.log('PoS Name:' + posName);
                    expect(customerId).not.toBe(null);
                    expect(posName).toEqual(pos);
                    if (!this.world.getCustomer()) {
                        let lead: Customer = new Customer();
                        this.world.setCustomer(customerId);
                        console.log("🔧 Lead object was not initialized, created new Customer object");
                    }
                    this.world.getCustomer().setCustomerId(customerId);
                    this.world.getCustomer().setPos(pos);
                })();
            } catch (Error) {
                console.log('Unable to create Lead from CaN.');
                expect('Lead is not created').toEqual('Lead is created successfully!');
            }

        }else {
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
                    if (!this.world.getLead()) {
                        let lead: Lead = new Lead();
                        this.world.setLead(lead);
                        console.log("🔧 Lead object was not initialized, created new Lead object");
                    }
                    this.world.getLead().setLeadNumber(leadId);
                    this.world.getLead().setPos(pos);
                })();
            } catch (Error) {
                console.log('Unable to create Lead from CaN.');
                expect('Lead is not created').toEqual('Lead is created successfully!');
            }
        }

        await this.world.page.waitForLoadState('domcontentloaded');
        //await expect(this.world.page.getByRole('alert')).toContainText('Booking lead successful');
    }

    async verifyZipCode() {
        const zipCode = this.world.parameters.moj_ZipCode;
        await expect(this.world.page.getByText('We provide service in your area')).toBeVisible({ timeout: 60000 });
        await expect(this.world.page.getByText(zipCode).first()).toBeVisible({ timeout: 60000 });
        console.log('verified ZipCode');
    }

    setRuleEngineFlag(flag: string) {
    }

    async generateQuotes() {
        const page = this.world.page;

        // Select Category using unique label association
        await page.waitForTimeout(10000);
        const categoryDropdown = page.locator('div[role="combobox"]').nth(0).first();
        await categoryDropdown.waitFor({ state: 'visible', timeout: 10000 });
        await categoryDropdown.click();
        await page.waitForTimeout(10000);
        await page.getByRole('option', { name: 'Mosquito, Flea, Tick Control' }).click();

        // Select Sub Category using second combobox
        const subCategoryDropdown = page.locator('div[role="combobox"]').nth(1).first();
        await subCategoryDropdown.waitFor({ state: 'visible', timeout: 10000 });
        await subCategoryDropdown.click();
        await page.getByRole('option', { name: 'Eco-Friendly' }).click();
        await page.waitForTimeout(2000)
        await page.getByTestId('CheckBoxOutlineBlankIcon').click({ force: true });
        await page.waitForTimeout(1000)
        await page.fill('input[type="number"].MuiInputBase-input.MuiInput-input', '5');
        //await page.locator('[role="cell"][data-field="count"]').dblclick();
        //await page.locator('[role="cell"][data-field="count"] input').fill('5');
        await page.getByRole('document').click();
        /** As part of latest enhancement in can, generate quote button is not visible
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
            const appointmentButton = page.getByRole('button', {name: 'Appointment'});
            if (await appointmentButton.isVisible({ timeout: 5000 })) {
                console.log('✅ Quote generation successful (confirmed by appointment button presence)');
            } else {
                await page.waitForTimeout(2000);
                console.log('⚠️ Quote generation status unclear, proceeding with assumption of success');
            }
        }
        */

        // Get the second occurrence (index 0) and validate it contains $ 250.00 - $ 275.00
        //const priceRange = this.world.page.locator('.MuiTypography-root MuiTypography-body1').nth(8).textContent();

        const value = await page.locator(`(//h6[normalize-space()='Cost']/following-sibling::p)[2]`).textContent();
        console.log('Price Range:', value);
       // expect(value).toContain('$ 250.00 - $ 275.00');
        expect(value).toContain('$ 250.00');
        const creditCard = await this.world.page.getByTestId(/next-step-Credit Card/i);
        if(await creditCard.isVisible()) {
            await this.world.page.getByTestId(/next-step-Credit Card/i).click({timeout: 10000});
        }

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

    async zipCode(zipCode: string) {
        await this.world.page.getByPlaceholder('Zipcode').click();
        await this.world.page.getByPlaceholder('Zipcode').fill(zipCode);
    }

    async enterFeeInfo(dataTable: DataTable) {
        const data = dataTable.hashes()[0];
        const primaryLeadSource: string = data["PrimaryLeadSource"];
        const customerType = data["CustomerType"];
        await this.world.page.locator('[id="mui-component-select-leadSourceId"]').click();
        await this.world.page.getByRole('option', { name: primaryLeadSource }).click({ timeout: 60000 });
        await this.world.page.getByRole('combobox', { name: 'Customer Type Select an option' }).click();
        await this.world.page.getByRole('option', { name: `${customerType}` }).click({ timeout: 60000 });
        //await this.world.page.getByTestId('next-step-Appointment').click();
        //await this.world.page.getByTestId('next-step-Credit Card Information').click( { timeout: 60000 });
        await this.world.page.locator(`//button[contains(text(),'credit card information')]`).click({ delay: 3000 });
    }

    outlookEmailSend(): void {
    }

    async enterCustomerDetails(dataTable: DataTable) {
        const data = dataTable.hashes()[0];
        const primaryLeadSource: string = data["PrimaryLeadSource"];
        const customerType = data["CustomerType"];
        const serviceType: any = data["AdditonalServiceType"];
        await this.world.page.locator('[id="mui-component-select-leadSourceId"]').click();
        await this.world.page.getByRole('option', { name: primaryLeadSource }).click({ timeout: 60000 });
        await this.world.page.getByRole('combobox', { name: 'Customer Type Select an option' }).click();
        await this.world.page.getByRole('option', { name: `${customerType}` }).click({ timeout: 60000 });
        await this.world.page.getByTestId('next-step-Fees').click();
        const feesButton = this.world.page.getByTestId('next-step-Appointment');
        /*if (await feesButton.isVisible()) {
            await feesButton.click();
        } else {
            await this.world.page
                .getByTestId('next-step-Appointment')
                .click();
        }*/

        await this.world.page.getByLabel('Service Types *').first().click();
        // Select the service type with a short wait
        let serviceTypeSelected = false;
        try {
            const option = this.world.page.getByRole('option', { name: serviceType }).first();
            await option.waitFor({ state: 'visible', timeout: 10000 });
            await option.click();
            serviceTypeSelected = true;
            console.log(`✅ Selected service type: ${serviceType}`);
        } catch (error) {
            throw new Error(`⚠️ Primary selector failed for service type "${serviceType}"`);
        }

        await this.world.page.getByTestId('text-box-acreage1').click();
        await this.world.page.getByTestId('text-box-acreage1').fill(`300`);
        await this.world.page.waitForTimeout(200);
        await this.world.page.getByTestId('next-step-Credit Card Information').click({ timeout: 60000 });
        //await this.world.page.locator(`//button[contains(text(),'credit card information')]`).click({delay:3000});
    }


    async verifyServiceMinderIframeVisibility() {
       // await this.world.page.waitForSelector('//iframe[@title="Payment Gateway"]', { state: 'visible' });
       // await expect(this.world.page.locator('//iframe[@title="Payment Gateway"]')).toBeVisible({ timeout: 1000 });
        const iframe = this.world.page.locator('iframe[title="Payment Gateway"]');
        await iframe.waitFor({ state: 'attached', timeout: 30000 });
        await expect(iframe).toBeVisible({ timeout: 60000 });
    }


    enterBlackoutZipCode() {
    }

    enterLeadServiceInfo() {
    }

    enterNoContactsZipCode() {
    }

    async navigateToServiceMinderHostedPage() {
        if (!(await this.world.page.getByRole('button', { name: 'Card Processed Successfully' }).isVisible({ timeout: 60000 }))) {
            await this.world.page.getByRole('button', { name: 'Edit Credit Card Information' }).click();
        }
    }

    async verifyIsRequiredMessageVisibility() {
        await this.world.page.getByRole('button', { name: 'Card Processed Successfully' }).waitFor({ state: 'visible' })
        await this.world.page.getByTestId('next-step-Appointment').click();
        await expect(this.world.page.getByText('then Proceed to Next step.')).toBeVisible();
        await expect(this.world.page.getByRole('button', { name: 'SKIP CREDIT CARD' })).toBeVisible();
        await expect(this.world.page.getByText('then Proceed to Next step.')).toBeVisible();
        await expect(this.world.page.locator(`//h3[normalize-space()="If the credit card information has been successfully saved, please confirm by clicking the 'Card Processed Successfully' button v2."]`)).toBeVisible();
    }


    async verifyNotRequiredMessageVisibility() {
        await this.world.page.getByRole('button', { name: 'Card Processed Successfully' }).waitFor({ state: 'visible' });
        await expect(this.world.page.locator(`//h3[normalize-space()="Please ensure you click 'Card Processed Successfully' after completing the credit card transaction to enable accurate tracking."]`)).toBeVisible({ timeout: 60000 });
    }

    async enterServiceMinderCreditCardDetails(dataTable: DataTable) {
        const data = dataTable.hashes()[0];
        const cardNumber = data["CardNumber"];
        const expiryDate = data["ExpiryDate"];
        const cvv = data["CVV"];
        const nameOnAccount = data["NameOnAccount"];
        const billingAddress = data["BillingAddress"];
        const address2 = data["Address2"];
        const city = data["City"];
        const state = data["State"];
        const zipCode = data["BillingZipCode"];
        await this.world.page.waitForTimeout(10000);
        const iframeLocator =  this.world.page.frameLocator(`//iframe[@title="Payment Gateway"]`);
        //await iframeLocator.locator("//label[normalize-space()='Credit Card']//..//..//input").click({ delay: 6000 });
        await iframeLocator.locator(`//input[@id="creditcard"]`).click({ delay: 2000 });
        await iframeLocator.locator(`//input[@id="creditcard"]`).fill(cardNumber);
        await iframeLocator.locator(`//input[@id="cardexpiration"]`).click({ delay: 2000 });
        await iframeLocator.locator(`//input[@id="cardexpiration"]`).fill(expiryDate);
        await this.world.page.locator('iframe[title="Payment Gateway"]').contentFrame().getByRole('textbox', { name: 'CVC' }).click();
        await this.world.page.locator('iframe[title="Payment Gateway"]').contentFrame().getByRole('textbox', { name: 'CVC' }).fill(cvv);
        await this.world.page.locator('iframe[title="Payment Gateway"]').contentFrame().getByRole('textbox', { name: 'Name On Account' }).click();
        await this.world.page.locator('iframe[title="Payment Gateway"]').contentFrame().getByRole('textbox', { name: 'Name On Account' }).fill(nameOnAccount);
        await this.world.page.locator('iframe[title="Payment Gateway"]').contentFrame().getByRole('textbox', { name: 'Billing Address' }).click();
        await this.world.page.locator('iframe[title="Payment Gateway"]').contentFrame().getByRole('textbox', { name: 'Billing Address' }).fill(billingAddress);
        await this.world.page.locator('iframe[title="Payment Gateway"]').contentFrame().getByRole('textbox', { name: 'Address 2' }).click();
        await this.world.page.locator('iframe[title="Payment Gateway"]').contentFrame().getByRole('textbox', { name: 'Address 2' }).fill(address2);
        await this.world.page.locator('iframe[title="Payment Gateway"]').contentFrame().getByRole('textbox', { name: 'City' }).click();
        await this.world.page.locator('iframe[title="Payment Gateway"]').contentFrame().getByRole('textbox', { name: 'City' }).fill(city);
        await iframeLocator.locator(`//input[@id="cardstate"]`).click({ delay: 2000 });
        await iframeLocator.locator(`//input[@id="cardstate"]`).fill(state);
        await this.world.page.locator('iframe[title="Payment Gateway"]').contentFrame().getByRole('textbox', { name: 'Zip' }).click();
        await this.world.page.locator('iframe[title="Payment Gateway"]').contentFrame().getByRole('textbox', { name: 'Zip' }).fill(zipCode);
        await this.world.page.locator('iframe[title="Payment Gateway"]').contentFrame().locator('#accept_checkbox').check();
        await this.world.page.locator('iframe[title="Payment Gateway"]').contentFrame().getByRole('button', { name: 'Save' }).click();
       // await iframeLocator.locator(`//div[@class="loading-wait"]//img`).waitFor({ state: 'visible', timeout: 60000 });
        await iframeLocator.locator("//p[normalize-space()='Your payment information has been updated.']").waitFor({ state: 'visible', timeout: 80000 });
        await this.world.page.locator(`//button[normalize-space()='Card Processed Successfully']`).click({ delay: 5000 });

    }

    async cardLast4Digit() {
        await this.world.page.waitForSelector("svg.MuiCircularProgress-svg", { timeout: 60000 });
        await expect(this.world.page.locator(`//p[text()="Last 4 digit of Saved Card: "]`)).toBeVisible({ timeout: 50000 });
        //await this.world.page.getByTestId('closing-button').click();
        await this.world.page.getByTestId('next-step-Appointment').click({ timeout: 4000 });
    }

    async submittingTheCall(dataTable: DataTable) {
        const data = dataTable.hashes()[0];
        const scheduleAppointmentMOJ: string = data["Schedule Appointment (MOJ)"];
        await this.world.page.getByRole('combobox', { name: 'Dispositions Select an option' }).click();
        await this.world.page.getByTestId(scheduleAppointmentMOJ).click();
        await this.world.page.getByTestId('submit-call-button').click();
    }

    async skipCreditCardDetails() {
        //await this.world.page.getByTestId('closing-button').click();
        await this.world.page.getByTestId('next-step-Appointment').click({ timeout: 4000 });
        await this.world.page.getByRole('button', { name: 'SKIP CREDIT CARD' }).click({ timeout: 3000 });
        //await this.world.page.getByTestId('closing-button').click({ timeout: 3000 });
        await this.world.page.getByTestId('next-step-Appointment').click({ timeout: 4000 });
    }

    async skipCreditCardDetailsWarningMessage() {
        //await this.world.page.getByTestId('closing-button').click({ timeout: 2000 });
        //await this.world.page.getByTestId('next-step-Appointment').click({ timeout: 4000 });
        await this.world.page.getByRole('button', { name: 'Card Processed Successfully' }).click();
        //await expect(this.world.page.locator(`//p[normalize-space()="Please process credit card before proceeding to the next step."]`)).toBeVisible({ timeout: 60000 });
        await expect(this.world.page.getByText('Please process credit card before proceeding to the next step.', { exact: true })).toBeVisible({ timeout: 60000 });
    }

    async skipCreditCardDetailsForNotRequired() {
        //await this.world.page.getByTestId('closing-button').click({ timeout: 4000 });
        await this.world.page.getByTestId('next-step-Appointment').click({ timeout: 4000 });
    }

    enterInformationForACampaignCall(dataTable: DataTable) {
    }


    submitLeadWithoutCustomer(dataTable: DataTable) {
    }

    enterDetailsAndSubmitAppointment(dataTable: DataTable) {
    }

    // Iterates only the Service Minder credit card DataTable rows and validates error messages per row
    async serviceMinderCreditCardInvalidErrorMessage(dataTable: DataTable) {
        const rows = dataTable.hashes();

        for (const row of rows) {
            const cardNumber = row["CardNumber"];
            const expiryDate = row["ExpiryDate"]; // format MM/YYYY
            const cvv = row["CVV"];
            const nameOnAccount = row["NameOnAccount"];
            const billingAddress = row["BillingAddress"];
            const address2 = row["Address2"];
            const city = row["City"];
            const state = row["State"];
            const zipCode = row["ZipCode"];

            await this.world.page.waitForSelector('//iframe[@title="Payment Gateway"]', { state: 'visible', timeout: 60000 });
            const iframeLocator = await this.world.page.frameLocator(`//iframe[@title="Payment Gateway"]`);

            //await iframeLocator.locator("//label[normalize-space()='Credit Card']//..//..//input").click({ delay: 6000 });
            await iframeLocator.locator(`//input[@id="creditcard"]`).click({ delay: 2000 });
            await iframeLocator.locator(`//input[@id="creditcard"]`).fill(" ");
            await iframeLocator.locator(`//input[@id="creditcard"]`).fill(cardNumber);
            await iframeLocator.locator(`//input[@id="cardexpiration"]`).click({ delay: 2000 });
            await iframeLocator.locator(`//input[@id="cardexpiration"]`).fill(" ");
            await iframeLocator.locator(`//input[@id="cardexpiration"]`).fill(expiryDate);
            await this.world.page.locator('iframe[title="Payment Gateway"]').contentFrame().getByRole('textbox', { name: 'CVC' }).click();
            await this.world.page.locator('iframe[title="Payment Gateway"]').contentFrame().getByRole('textbox', { name: 'CVC' }).fill(" ");
            await this.world.page.locator('iframe[title="Payment Gateway"]').contentFrame().getByRole('textbox', { name: 'CVC' }).fill(cvv);
            await this.world.page.locator('iframe[title="Payment Gateway"]').contentFrame().getByRole('textbox', { name: 'Name On Account' }).click();
            await this.world.page.locator('iframe[title="Payment Gateway"]').contentFrame().getByRole('textbox', { name: 'Name On Account' }).fill(" ");
            await this.world.page.locator('iframe[title="Payment Gateway"]').contentFrame().getByRole('textbox', { name: 'Name On Account' }).click();
            await this.world.page.locator('iframe[title="Payment Gateway"]').contentFrame().getByRole('textbox', { name: 'Name On Account' }).fill(" ");
            await this.world.page.locator('iframe[title="Payment Gateway"]').contentFrame().getByRole('textbox', { name: 'Name On Account' }).fill(nameOnAccount);
            await this.world.page.locator('iframe[title="Payment Gateway"]').contentFrame().getByRole('textbox', { name: 'Billing Address' }).click();
            await this.world.page.locator('iframe[title="Payment Gateway"]').contentFrame().getByRole('textbox', { name: 'Billing Address' }).fill(" ");
            await this.world.page.locator('iframe[title="Payment Gateway"]').contentFrame().getByRole('textbox', { name: 'Billing Address' }).fill(billingAddress);
            await this.world.page.locator('iframe[title="Payment Gateway"]').contentFrame().getByRole('textbox', { name: 'Address 2' }).click();
            await this.world.page.locator('iframe[title="Payment Gateway"]').contentFrame().getByRole('textbox', { name: 'Address 2' }).fill(" ");
            await this.world.page.locator('iframe[title="Payment Gateway"]').contentFrame().getByRole('textbox', { name: 'Address 2' }).fill(address2);
            await this.world.page.locator('iframe[title="Payment Gateway"]').contentFrame().getByRole('textbox', { name: 'City' }).click();
            await this.world.page.locator('iframe[title="Payment Gateway"]').contentFrame().getByRole('textbox', { name: 'City' }).fill(" ");
            await this.world.page.locator('iframe[title="Payment Gateway"]').contentFrame().getByRole('textbox', { name: 'City' }).fill(city);
            await iframeLocator.locator(`//input[@id="cardstate"]`).click({ delay: 2000 });
            await iframeLocator.locator(`//input[@id="cardstate"]`).fill(" ");
            await iframeLocator.locator(`//input[@id="cardstate"]`).fill(state);
            await this.world.page.locator('iframe[title="Payment Gateway"]').contentFrame().getByRole('textbox', { name: 'Zip' }).click();
            await this.world.page.locator('iframe[title="Payment Gateway"]').contentFrame().getByRole('textbox', { name: 'Zip' }).fill(" ");
            await this.world.page.locator('iframe[title="Payment Gateway"]').contentFrame().getByRole('textbox', { name: 'Zip' }).fill(zipCode);
            await this.world.page.locator('iframe[title="Payment Gateway"]').contentFrame().locator('#accept_checkbox').check();

            await this.world.page.locator('iframe[title="Payment Gateway"]').contentFrame().getByRole('button', { name: 'Save' }).click();

            let asserted = false;
            try {
                const [mmStr, yyyyStr] = (expiryDate || '').split('/');
                const expMonth = parseInt(mmStr, 10);
                const expYear = parseInt(yyyyStr, 10);
                const now = new Date();
                const nowMonth = now.getMonth() + 1;
                const nowYear = now.getFullYear();
                if (Number.isFinite(expMonth) && Number.isFinite(expYear) && (expYear < nowYear || (expYear === nowYear && expMonth < nowMonth))) {
                    await this.errorMessageForExpiryDate();
                    asserted = true;
                }
            } catch {
                // ignore parse issues
            }

            if (!asserted) {
                if (!cvv || String(cvv).length !== 3) {
                    await this.errorMessageForCVV();
                    asserted = true;
                }
            }

            if (!asserted) {
                await this.errorMessageForCreditCardNumber();
            }
        }
    }

    async errorMessageForExpiryDate() {
        const iframeLocator = await this.world.page.frameLocator(`//iframe[@title="Payment Gateway"]`);
        await expect(iframeLocator.locator(`//span[text()='Credit card expiration date must be in the future.']`)).toBeVisible({ timeout: 60000 });
        await iframeLocator.locator(`//button[text()=' Continue']`).click({ timeout: 60000 });
    }

    async errorMessageForCVV() {
        const iframeLocator = await this.world.page.frameLocator(`//iframe[@title="Payment Gateway"]`);
        await expect(iframeLocator.locator(`//span[text()='Credit card CVC must be 3 digits.']`)).toBeVisible({ timeout: 60000 });
        await iframeLocator.locator(`//button[text()=' Continue']`).click({ timeout: 60000 });
    }

    async errorMessageForCreditCardNumber() {
        const iframeLocator = await this.world.page.frameLocator(`//iframe[@title="Payment Gateway"]`);
        await expect(iframeLocator.locator(`//p[normalize-space()='Invalid card number']`)).toBeVisible({ timeout: 60000 });
    }

    async verifyHostedPaymentPageVisibility() {
        await expect(this.world.page.locator('iframe[title="Payment Gateway"]')).toBeVisible({ timeout: 60000 });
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
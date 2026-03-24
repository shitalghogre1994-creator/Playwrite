// Import the SettingsService abstract class if it's defined in a separate file
import TestContext from '../../../state/TestContext';
import { CustomerService } from './CustomerService';
import { expect } from "@playwright/test";
import * as console from "node:console";
import { DataTable, world } from "@cucumber/cucumber";
import Customer from "../../model/Customer";
import Lead from "../../model/Lead";
import { faker } from '@faker-js/faker';

let firstName = faker.person.firstName();
let lastName = faker.person.lastName();
let email = firstName + lastName + '@yopmail.com';

// Define FSPWebSettingsService class extending SettingsService
export class WebCustomerService extends CustomerService {

    constructor(protected world: TestContext) {
        super(world);
    }

    async selectCustomer() {
        const callerNumber = this.world.getCustomer().getPhoneNumber();
        await this.world.page.waitForTimeout(30000);
        //const callerNumber: string = this.world.parameters.callerNumber;
        await this.world.page.getByTestId('AddIcCallIcon').first().click();
        await this.world.page.getByLabel('Caller Number *').click();
        await this.world.page.getByLabel('Caller Number *').fill(callerNumber);

        await this.world.page.getByTestId('selectCustomerBtn').first().click();
        await this.world.page.getByLabel('Number Dialed *').click();
        await this.world.page.getByLabel('Number Dialed *').fill(callerNumber);

        // Wait for customer name to be visible and extract it
        const customerNameLocator = this.world.page.locator('h5.MuiTypography-root.MuiTypography-h5.css-1btsi9s');
        const customerName = (await customerNameLocator.innerText()).trim();
        console.log(customerName)
    }


    async selectNewCustomer() {
        const last_four = faker.string.numeric(4);
        const randomCallerNumber = `+1-555-01${last_four}`;
        await this.world.page.getByTestId('AddIcCallIcon').first().click();
        await this.world.page.getByLabel('Caller Number *').click();
        await this.world.page.getByLabel('Caller Number *').fill(randomCallerNumber);
        await this.world.page.locator('.MuiDrawer-root > .MuiBackdrop-root').click();
        await this.world.page.getByLabel('Number Dialed *').click();
        await this.world.page.getByLabel('Number Dialed *').fill(randomCallerNumber);
        if (!this.world.getCustomer()) {
            const customer = new Customer();
            this.world.setCustomer(customer);
        }
        this.world.getCustomer().setPhoneNumber(randomCallerNumber);
        console.log('Selected the Customer: ', this.world.getCustomer().getPhoneNumber());
    }

    async selectCampaign(campaignInfo: DataTable) {
        const data = campaignInfo.hashes()[0];
        const brand: string = data["Brand"];
        this.world.setBrand(brand);
        console.log('Brand is set to: ', this.world.getBrand());
        const dialedNumber: string = data["DialedNumber"];
        const last_four = faker.string.numeric(4);
        const randomCallerNumber = `+1-555-01${last_four}`;
        await this.world.page.getByTestId('AddIcCallIcon').first().click();
        await this.world.page.getByLabel('Caller Number *').click();
        await this.world.page.getByLabel('Caller Number *').fill(randomCallerNumber);
        await this.world.page.locator('.MuiDrawer-root > .MuiBackdrop-root').click();
        await this.world.page.getByLabel('Number Dialed *').click();
        await this.world.page.getByLabel('Number Dialed *').fill(dialedNumber);
        if (!this.world.getCustomer()) {
            const customer = new Customer();
            this.world.setCustomer(customer);
        }
        this.world.getCustomer().setPhoneNumber(randomCallerNumber);
        console.log('Selected the Campaign Customer: ', this.world.getCustomer().getPhoneNumber());
        await this.world.page.waitForSelector('#textArea', {
            state: 'visible',
            timeout: 60000
        });
        console.log('Notes area is displayed on the screen');
    }

    async verifyCustomerDetails(): Promise<void> {
        const customer = this.world.getCustomer();
        const expectedCustomerName = customer.getCustomerName();
        const [expectedFirstName, expectedLastName] = expectedCustomerName.split(' ');
        const page = this.world.page;
        const firstNameInput = page.locator('input[name="customerFirstName"]');
        const lastNameInput = page.locator('input[name="customerLastName"]');
        await firstNameInput.waitFor({ state: 'visible', timeout: 10000 });
        await lastNameInput.waitFor({ state: 'visible', timeout: 10000 });
        const actualFirstName = await firstNameInput.inputValue();
        const actualLastName = await lastNameInput.inputValue();
        const actualFullName = `${actualFirstName} ${actualLastName}`;
        expect(actualFullName).toBe(expectedCustomerName);
        await page.getByRole('button', { name: 'Closing' }).click();
        await page.locator('#mui-component-select-reasonForDisposition').click();
        await page.locator('li.MuiMenuItem-root', { hasText: 'Office Follow Up' }).click();
        await page.getByRole('button', { name: 'Submit Call' }).click();
        await expect(page.getByRole('heading', { name: 'Call History' })).toBeVisible({ timeout: 20000 });
        console.log(`✅ Customer name "${expectedCustomerName}" is visible and matched successfully on the UI.`);
        await expect(this.world.page.getByRole('heading', { name: 'Call History' })).toBeVisible({ timeout: 20000 });
    }

    async validateCustomerDetailsForCaN(): Promise<void> {
        const customer: Customer = this.world.getCustomer();
        const customerType: string = customer.getCustomerType();
        let customerName: string;
        let phoneNumber: string;
        let customerEmail: string;

        switch (customerType) {
            case 'Residential':
                customerName = this.world.parameters.canCustomerName;
                phoneNumber = this.world.parameters.canCallerNumber;
                customerEmail = this.world.parameters.canCustomerEmail;
                break;
            case 'Commercial':
                customerName = this.world.parameters.canCustomerNameCommercial;
                phoneNumber = this.world.parameters.canCallerNumberCommercial;
                customerEmail = this.world.parameters.canCustomerEmailCommercial;
                break
        }

        const zipCode = this.world.parameters.zipCodeCaNWaM;
        const customerLnFn = customerName ? customerName.split(" ") : [];
        if (customerLnFn.length > 1) {
            const customerFirstName = customerLnFn[0];
            const customerLastName = customerLnFn[1];
            customer.setCustomerEmail(customerEmail);
            customer.setCustomerFN(customerFirstName);
            customer.setCustomerLN(customerLastName);
            await expect(await this.world.page.locator('[name="customerFirstName"]').inputValue()).toBe(customerFirstName.toUpperCase());
            await expect(await this.world.page.locator('[name="customerLastName"]').inputValue()).toBe(customerLastName.toUpperCase());
            await expect(await this.world.page.locator('[name="customerPhone"]').inputValue()).toBe(phoneNumber);
            await expect(await this.world.page.locator('[name="customerEmail"]').inputValue()).toBe(customerEmail);
            await expect(await this.world.page.locator('[name="customerZipCode"]').inputValue()).toBe(zipCode);
            this.world.setCustomer(customer);
        } else {
            console.log("Provide Customer Name in this format <Customer First Name><Space><Customer Last Name>.")
            expect(false).toBeTruthy();
        }
    }

    async updateCustomerType(customerType: string): Promise<void> {
        console.log('Trying to update Customer type to :', customerType)
        await expect(this.world.page.getByTestId('primaryDetail-edit-btn').first()).toBeEditable({ timeout: 60000 });

        try {
            await (async () => {
                // Wait for the specific API response
                const apiResponse = await this.world.page.waitForResponse(response =>
                    response.url().includes('/api/Customer/') && response.status() === 200
                );
                // Parse and log the JSON response
                const responseBody = await apiResponse.json();
                console.log('API Response:', responseBody);

            })();
        } catch (error) {
            console.info('Error fetching data:', error);
        }
        await this.world.page.getByTestId('primaryDetail-edit-btn').first().click({ timeout: 10000 });
        await this.world.page.getByTestId('nbly-newEditIcon').click({ timeout: 20000 });
        switch (customerType) {
            case 'Residential':
                //await this.world.page.getByTestId('customerType
                await this.world.page.click('input[name="customerType"][value="2"]', { timeout: 20000 });
                break;
            case 'Commercial':
                await this.world.page.click('input[name="customerType"][value="1"]', { timeout: 20000 });
                break;
        }
        this.world.page.locator('input[name="companyName"]').fill('Onverity', { timeout: 20000 });
        await this.world.page.getByTestId('update-customer-info-btn').click({ timeout: 20000 });
        await this.world.page.getByTestId('saveUpdateCustomer').click({ timeout: 20000 });
        console.log('Updated Customer type to :', customerType)
    }

    async enterCustomerDetailsForCaN(): Promise<void> {
        const customer: Customer = this.world.getCustomer();
        const customerType: string = customer.getCustomerType();
        let customerName: string;
        let phoneNumber: string;
        let customerEmail: string;

        switch (customerType) {
            case 'Residential':
                customerName = this.world.parameters.canCustomerName;
                phoneNumber = this.world.parameters.canCallerNumber;
                customerEmail = this.world.parameters.canCustomerEmail;
                break;
            case 'Commercial':
                customerName = this.world.parameters.canCustomerNameCommercial;
                phoneNumber = this.world.parameters.canCallerNumberCommercial;
                customerEmail = this.world.parameters.canCustomerEmailCommercial;
                break
        }
        const zipCode = this.world.parameters.zipCodeCaNWaM;
        const customerLnFn = customerName ? customerName.split(" ") : [];
        if (customerLnFn.length > 1) {
            const customerFirstName = customerLnFn[0];
            const customerLastName = customerLnFn[1];
            customer.setCustomerEmail(customerEmail);
            customer.setCustomerFN(customerFirstName);
            customer.setCustomerLN(customerLastName);
            await this.world.page.locator('[name="customerFirstName"]').fill(customerFirstName);
            await this.world.page.locator('[name="customerLastName"]').fill(customerLastName);
            await this.world.page.locator('[name="customerPhone"]').fill(phoneNumber);
            await this.world.page.locator('[name="customerEmail"]').fill(customerEmail);
            this.world.setCustomer(customer);
        } else {
            console.log("Provide Customer Name in this format <Customer First Name><Space><Customer Last Name>.")
            expect(false).toBeTruthy();
        }
    }

    exportCustomer(): void {
    }

    applyFilterForVerification(type: string, datatable: DataTable): void {
    }

    async enterCustomerInfo(customerInfo: DataTable): Promise<void> {
        const data = customerInfo.hashes()[0];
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
        if (brand === 'MRE' || brand === 'MRR' || brand === 'ASV' || brand === 'RBW' || brand === 'HMS') {
            await this.world.page.getByRole('combobox', { name: 'Address' }).click();
            await this.world.page.getByRole('combobox', { name: 'Address' }).fill(`${Address}`);
            await this.world.page.waitForTimeout(200)
        } else if (brand === 'MRA') {
            await this.world.page.getByRole('combobox', { name: 'Address Line1' }).click();
            await this.world.page.getByRole('combobox', { name: 'Address Line1' }).fill(`${Address}`);
            await this.world.page.waitForTimeout(200)
        } 
        else if (brand === 'DVW') {
         //   await this.world.page.getByRole('button', { name: 'New Service Request' }).click();
            await this.world.page.waitForTimeout(15000);
            await this.world.page.locator('[name="customerStreet1"]').click();
            await this.world.page.locator('[name="customerStreet1"]').fill(`${Address}`);
            await this.world.page.waitForTimeout(200)
        }

        else {
            await this.world.page.getByRole('combobox', { name: 'Address Line' }).click();
            await this.world.page.getByRole('combobox', { name: 'Address Line' }).fill(`${Address}`);
            await this.world.page.waitForTimeout(200)
        }
        await this.world.page.getByRole('option', { name: `${Address}` }).first().click();
        await this.world.page.getByRole('textbox', { name: 'City' }).click();
        if (brand === 'ASV') {
            await this.world.page.getByRole('combobox', { name: 'Customer Type Select an option' }).nth(1).click();
            await this.world.page.getByRole('option', { name: '0-4 years' }).click();
            await this.world.page.getByRole('checkbox', { name: 'Warranty' }).check();
        }
        this.world.getCustomer().setAddress(`${Address}`);
        this.world.getCustomer().setCustomerName(customerName);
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
    }
      

    async enterCustomerInfoNew(customerInfo: DataTable) {
        const data = customerInfo.hashes()[0];
        const { Address, Email } = data;
        const brand = this.world.getBrand();

        await this.world.page.waitForTimeout(3000);

        if (brand === 'MRE' || brand === 'MRR' || brand === 'ASV' || brand === 'RBW' || brand === 'HMS') {
            await this.world.page.getByRole('combobox', { name: 'Address' }).click();
            await this.world.page.getByRole('combobox', { name: 'Address' }).fill(`${Address}`);
            await this.world.page.waitForTimeout(200)
        } else if (brand === 'MRA') {
            await this.world.page.getByRole('combobox', { name: 'Address Line1' }).click();
            await this.world.page.getByRole('combobox', { name: 'Address Line1' }).fill(`${Address}`);
            await this.world.page.waitForTimeout(200)
        } else {
            await this.world.page.getByRole('combobox', { name: 'Address Line' }).click();
            await this.world.page.getByRole('combobox', { name: 'Address Line' }).fill(`${Address}`);
            await this.world.page.waitForTimeout(200)
        }
        await this.world.page.getByRole('option', { name: `${Address}` }).first().click();
        await this.world.page.getByRole('textbox', { name: 'City' }).click();

        if (brand === 'ASV') {
            await this.world.page.getByRole('combobox', { name: 'Customer Type Select an option' }).nth(1).click();
            await this.world.page.getByRole('option', { name: '0-4 years' }).click();
            await this.world.page.getByRole('checkbox', { name: 'Warranty' }).check();
        }
        this.world.getCustomer().setAddress(`${Address}`);
        const email = this.world.page.getByLabel('Email *');
        if (await email.isVisible()) {
            await this.world.page.getByLabel('Email *').click();
            await this.world.page.getByLabel('Email *').fill(Email);
            await this.world.page.keyboard.press('Enter');
            console.log('✅ Email entered successfully! ', Email);
            this.world.getCustomer().setCustomerEmail(Email);
        } else {
            console.log('🗙 Email field is not available to enter email');
            this.world.getCustomer().setCustomerEmail('');
        }
    }

    async selectCampaignZipCode(campaignZipCode: DataTable) {
        const data = campaignZipCode.hashes()[0];
        const zipCode: string = data["ZipCode"];
        await this.world.page.getByPlaceholder('Zipcode').click()
        await this.world.page.getByPlaceholder('Zipcode').fill(zipCode);
        console.log('Entered ZipCode : ', zipCode);
        if (!this.world.getLead()) {
            let leadData = new Lead();
            this.world.setLead(leadData);
        }
        this.world.getLead().setZipCode(zipCode);

    }
    async selectRadiusSearchZipCode(outOfAreaZipCode: DataTable) {
        const data = outOfAreaZipCode.hashes()[0];
        const zipCode: string = data["ZipCode"];
        const brand: string = data["Brand"];
        await this.world.page.getByPlaceholder('Zipcode').click()
        await this.world.page.getByPlaceholder('Zipcode').fill(zipCode);
        await expect(this.world.page.getByText('No service available in your')).toBeVisible();
        if (brand === "MDG") {
            await this.world.page.waitForTimeout(2000);
            const selectFranchiseButtons = this.world.page.getByRole('button', { name: 'Select Franchise' });
            await selectFranchiseButtons.first().waitFor({ state: 'visible', timeout: 30000 });
            // Check that count is more than 1
            const count = await selectFranchiseButtons.count();
            console.log('count value is : ', count);
            expect(count).toBeGreaterThan(1);
            // Select the first one
            await selectFranchiseButtons.first().click();
        } else {
            console.log("Inside else block");
            await expect(this.world.page.getByRole('button', { name: 'Select Franchise' })).toBeVisible({ timeout: 20000 });
            await this.world.page.getByRole('button', { name: 'Select Franchise' }).first().click();
        }
        console.log('Entered ZipCode : ', zipCode);
        await expect(this.world.page.getByText('Your zip code is outside of')).toBeVisible({ timeout: 20000 });
        await expect(
            this.world.page.getByRole('heading', { name: /(Core|FSM - Release|ServiceTitan)/i })
        ).toBeVisible({ timeout: 90000 });

    }

    async editCustomer() {
        const page = this.world.page;
        await page.waitForTimeout(2000);
        const last_four = faker.string.numeric(4);
        const randomCallerNumber = `+1-555-01${last_four}`;
        const FirstName = "LeadFlowAutoCaN";
        const LastName = await this.world.getNblySession().getCommonService(this.world).generateUniqueAlphabeticString();
        const customerName = `${FirstName} ${LastName}`;

        await this.world.page.getByLabel('Caller Number *').click();
        await this.world.page.getByLabel('Caller Number *').fill(randomCallerNumber);
        await this.world.page.locator('.MuiDrawer-root > .MuiBackdrop-root').click();
        await this.world.page.getByLabel('Number Dialed *').click();
        await this.world.page.getByLabel('Number Dialed *').fill(randomCallerNumber);

        await page.getByRole('button', { name: 'Edit' }).click();
        await page.getByRole('textbox', { name: 'First Name' }).click();
        await page.getByRole('textbox', { name: 'First Name' }).fill(FirstName);
        await page.getByRole('textbox', { name: 'Last Name' }).click();
        await page.getByRole('textbox', { name: 'Last Name' }).fill(LastName);
        await page.locator('body').click({ position: { x: 10, y: 10 } });
        if (!this.world.getCustomer()) {
            const customer = new Customer();
            this.world.setCustomer(customer);
        }
        this.world.getCustomer().setPhoneNumber(randomCallerNumber);
        this.world.getCustomer().setCustomerFN(FirstName);
        this.world.getCustomer().setCustomerLN(LastName);
        this.world.getCustomer().setCustomerName(customerName);
        console.log(`Customer information updated successfully! Created Customer Name: ${customerName}`);
    }

    async selectExistingCustomer(dataTable: DataTable) {
        const data = dataTable.hashes()[0];
        const callerNumber = data["CallerNumber"];
        const last_four = faker.string.numeric(4);
        const randomDialedNumber = `+1-555-01${last_four}`;
        await this.world.page.getByTestId('AddIcCallIcon').first().click();
        await this.world.page.waitForTimeout(3000);
        await this.world.page.getByLabel('Caller Number *').click();
        await this.world.page.getByLabel('Caller Number *').fill(callerNumber);
        await this.world.page.waitForTimeout(3000);
        await this.world.page.getByTestId('selectCustomerBtn').first().click();
        await this.world.page.waitForTimeout(1000);
        await this.world.page.getByLabel('Number Dialed *').click();
        await this.world.page.getByLabel('Number Dialed *').fill(randomDialedNumber);
        await this.world.page.waitForTimeout(3000);
    }

    async selectOutOfAreaZipCode(campaignZipCode: DataTable) {
        const data = campaignZipCode.hashes()[0];
        const zipCode: string = data["ZipCode"];
        const campaign: string = data["Campaign"];
        await this.world.page.getByPlaceholder('Zipcode').click()
        await this.world.page.getByPlaceholder('Zipcode').fill(zipCode);

        if (campaign === 'National') {
            await expect(this.world.page.getByText('No service available in your')).toBeVisible();
            await expect(this.world.page.getByRole('button', { name: 'Select Franchise' })).toBeVisible({ timeout: 15000 });
            await this.world.page.getByRole('button', { name: 'Select Franchise' }).click();
            await expect(this.world.page.getByText('Your zip code is outside of')).toBeVisible({ timeout: 15000 });
        }

        if (!this.world.getLead()) {
            let leadData = new Lead();
            this.world.setLead(leadData);
        }
        this.world.getLead().setZipCode(zipCode);
    }

    async enterUserInfoForEndCall(campaignZipCode: DataTable) {
        const data = campaignZipCode.hashes()[0];
        const notes: string = data["Notes"];
        const callType: string = data["CallType"];

        await this.world.page.waitForSelector('textarea[name="notes"]', { timeout: 30000 });
        await this.world.page.locator('textarea[name="notes"]').click();
        await this.world.page.locator('textarea[name="notes"]').fill(notes);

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
        if (firstNameEnabled) {
            await firstName.fill(FirstName);
            this.world.getCustomer().setCustomerFN(FirstName);
        }
        const lastNameEnabled = await lastName.isVisible();
        if (lastNameEnabled) {
            await lastName.fill(LastName);
            this.world.getCustomer().setCustomerLN(LastName);
        }

        await this.world.page.getByLabel('Select an option').click();
        await this.world.page.getByRole('option', { name: callType }).click();
        await this.world.page.getByRole('button', { name: 'End Call' }).first().click();

    }


}
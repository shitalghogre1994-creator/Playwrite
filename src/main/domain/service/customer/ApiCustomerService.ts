// Import the SettingsService abstract class if it's defined in a separate file
import {CustomerService} from './CustomerService';
import TestContext from "../../../state/TestContext";
import {DataTable, world} from "@cucumber/cucumber";
import path from "path";
import fs from "fs";
import {expect} from "@playwright/test";
import {method} from "lodash";

const searchFilePath = path.join(__dirname, '../../../../test/data/payload/search.json');
const searchData = JSON.parse(fs.readFileSync(searchFilePath, 'utf-8'));

// Define DVWApiSettingsService class extending SettingsService
export class ApiCustomerService extends CustomerService {

    constructor(protected world: TestContext) {
        super(world);
        // Constructor of the subclass
    }

    async selectCustomer() {
        searchData.phone = this.world.parameters.callerNumber;
        console.log('📤 Request Payload:', JSON.stringify(searchData));

        const url = this.world.parameters.apiBaseUrl + '/MasterCustomers/Search';
        const method = 'POST';
        const token = this.world.getToken();

        await this.world.getNblySession()
            .getCommonService(this.world)
            .fetchdata(url, method, token, searchData)
            .then(({statusCode, responseBody}) => {
                console.log('🟢 Response Data:', responseBody);
                expect(statusCode).toEqual(200);
                expect(responseBody.toalRecords).toBeGreaterThan(0);
                console.log('✅ Customer selection is successful');

            }).catch(error => {
                console.error('❌ Customer selection failed:', error);

            })
    }

    createCustomer(customerData: DataTable): void {
    }

    verifyCustomerDetails(): void {

    }

    validateCustomerDetailsForCaN(): void {

    }

    updateCustomerType(customerType: string): void {

    }

    enterCustomerDetailsForCaN(): void {

    }

    exportCustomer(): void {
    }

    applyFilterForVerification(type: string, datatable: DataTable): void {
    }

    selectNewCustomer(): void {
    }

    enterCustomerInfo(datatable: DataTable): Promise<void> {
        return Promise.resolve();
    }

    selectCampaign(): void {
    }

    selectCampaignZipCode(datatable: DataTable): void {
    }

    editCustomer(): void {
    }

    selectExistingCustomer(dataTable: DataTable): void {
    }

    enterCustomerInfoNew(datatable: DataTable): void {
    }
}

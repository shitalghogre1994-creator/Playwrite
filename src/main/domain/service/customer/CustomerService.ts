import {DataTable} from "@cucumber/cucumber";
import TestContext from "../../../state/TestContext";
import Customer from "../../model/Customer";
import {expect} from "@playwright/test";
import {faker} from "@faker-js/faker";

export abstract class CustomerService {

    constructor(protected world: TestContext) {
        // Constructor
    }

    abstract selectCustomer(): void;

    abstract selectNewCustomer(): void;

    abstract enterCustomerInfo(datatable:DataTable): Promise<void>;

    abstract enterCustomerInfoNew(datatable:DataTable): void;

    abstract verifyCustomerDetails(): void;

    abstract validateCustomerDetailsForCaN(): void;

    abstract updateCustomerType(customerType: string): void;

    abstract enterCustomerDetailsForCaN(): void;

    abstract exportCustomer(type: string): void;

    abstract applyFilterForVerification(type: string, datatable: DataTable): void;

    abstract selectCampaign(datatable: DataTable): void;

    abstract selectCampaignZipCode(datatable: DataTable): void;

    abstract editCustomer(): void;

    abstract selectExistingCustomer(dataTable: DataTable): void;

    async selectRadiusSearchZipCode(dataTable: DataTable) {
    }

    async selectOutOfAreaZipCode(dataTable: DataTable) {
    }

    async enterUserInfoForEndCall(dataTable: DataTable) {
    }

}
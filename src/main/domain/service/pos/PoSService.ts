import {DataTable} from "@cucumber/cucumber";
import TestContext from "../../../state/TestContext";
import {expect} from "@playwright/test";

export abstract class PoSService {

    constructor(protected world: TestContext) {
    }

    abstract searchLead(leadNumber: String): void;

    abstract convertLeadToWorkOrder(dataTable: DataTable): void;

    abstract updateWorkOrder(dataTable: DataTable): void;

    abstract performInvoice(dataTable: DataTable): void;

    abstract fetchSyncJob(): void;

    abstract verifySyncJob() : void;

    abstract verifyCustomerSync(): void;

    abstract verifyInvoiceSync(): void;
}
import {PoSService} from "../PoSService";
import TestContext from "../../../../state/TestContext";
import {DataTable, world} from "@cucumber/cucumber";

export class DVWApiService extends PoSService{

    constructor(protected world: TestContext) {
        super(world);
    }

    searchLead(): void {
    }

    convertLeadToWorkOrder(dataTable: DataTable) {
    }

    performInvoice(dataTable: DataTable) {
    }

    updateWorkOrder(dataTable: DataTable): void {
    }

    fetchSyncJob(): void {
    }

    verifyCustomerSync(): void {
    }

    verifyInvoiceSync(): void {
    }

    verifySyncJob(): void {
    }

}
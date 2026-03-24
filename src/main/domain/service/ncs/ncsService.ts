import {DataTable} from "@cucumber/cucumber";
import TestContext from "../../../state/TestContext";


export abstract class ncsService {

    constructor(protected world: TestContext) {
    }

    abstract loginNCS(role: string): void;
    abstract verifyBillingTab(): void;
    abstract createMyFranchiseGroups(dataTable: DataTable): void;
    abstract verifydashboardMyfranchiseGroup(dataTable: DataTable):void;
    abstract selectBrandAndFranchise(dataTable: DataTable):void;

}
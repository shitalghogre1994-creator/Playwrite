import {DataTable} from "@cucumber/cucumber";
import TestContext from "../../../state/TestContext";
import {ncsService} from "./ncsService";

export default class ApiNcsService extends ncsService {

    constructor(protected world: TestContext) {
        super(world);
    }

    loginNCS(role: string):void{};
    verifyBillingTab(): void{
    };
    createMyFranchiseGroups(dataTable: DataTable): void{};
    verifydashboardMyfranchiseGroup(dataTable: DataTable):void{};
    selectBrandAndFranchise():void{};

}
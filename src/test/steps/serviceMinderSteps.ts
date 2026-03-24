import {Then} from "@cucumber/cucumber";
import TestContext from "../../main/state/TestContext";
import { expect } from "@playwright/test";
import { DataTable, world } from "@cucumber/cucumber";


Then("Verify contact created in ServiceMinder", {timeout:40000},async function (this: TestContext){
    await this.getNblySession().getSMService(this).VerifyCustomerContact();
})
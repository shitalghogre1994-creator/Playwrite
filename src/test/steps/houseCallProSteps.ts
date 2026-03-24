import {Then} from "@cucumber/cucumber";
import TestContext from "../../main/state/TestContext";
import { expect } from "@playwright/test";
import { DataTable, world } from "@cucumber/cucumber";


Then("Verify customer created in HCP and all details", {timeout:40000},async function (this: TestContext){
    await this.getNblySession().getHCPService(this).VerifyCustomerDetails()
})
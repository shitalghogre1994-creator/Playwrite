import {DataTable, Given, Then, When} from "@cucumber/cucumber";
import TestContext from "../../main/state/TestContext";
import {NblySessionFactory} from "../../main/factory/NblySessionFactory";

Then("Verify user is able to search lead", {timeout:40000},async function (this: TestContext){
    let leadNumber = this.getLead().getLeadNumber();
    await this.getNblySession().getPOSService(this).searchLead(leadNumber);
})


Then("User converts lead to workorder with the following data",  { timeout: 120000 },async function (this: TestContext, dataTable: DataTable) {
    await this.getNblySession().getPOSService(this).convertLeadToWorkOrder(dataTable);
});

When("User updates workorder with the following data", async function (this: TestContext, dataTable: DataTable) {
    await this.getNblySession().getPOSService(this).updateWorkOrder(dataTable);
});

Then("User performs Invoice with the following data", async function (this: TestContext, dataTable: DataTable) {
    await this.getNblySession().getPOSService(this).performInvoice(dataTable);
});

When("User fetches the sync job", async function (this: TestContext) {
    await this.getNblySession().getPOSService(this).fetchSyncJob();
});

Then("User verifies the sync job response", async function (this: TestContext) {
    await this.getNblySession().getPOSService(this).verifySyncJob();
});

Then("User verifies customer details synced", async function (this: TestContext) {
    await this.getNblySession().getPOSService(this).verifyCustomerSync();
});

Then("User verifies invoice details synced", async function (this: TestContext) {
    await this.getNblySession().getPOSService(this).verifyInvoiceSync();
});
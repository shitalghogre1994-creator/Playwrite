import { DataTable, Given, Then, When } from "@cucumber/cucumber";
import TestContext from "../../main/state/TestContext";

Then("User selects the customer", async function (this: TestContext) {
    await this.getNblySession().getCustomerService(this).selectCustomer();
});

Then("User selects the new customer", async function (this: TestContext) {
    await this.getNblySession().getCustomerService(this).selectNewCustomer();
});

Then("User fill the customer details", async function (this: TestContext, datatable: DataTable) {
    await this.getNblySession().getCustomerService(this).enterCustomerInfo(datatable)
});

Then("User fill the customer details without Name", async function (this: TestContext, datatable: DataTable) {
    await this.getNblySession().getCustomerService(this).enterCustomerInfoNew(datatable)
});

Then("User verifies customer detail", async function (this: TestContext, dataTable: DataTable) {
    await this.getNblySession().getCustomerService(this).verifyCustomerDetails();
})

When("User selects the campaign", async function (this: TestContext, dataTable: DataTable) {
    await this.getNblySession().getCustomerService(this).selectCampaign(dataTable);
});

When("User enters the campaign ZipCode", async function (this: TestContext, dataTable: DataTable) {
    await this.getNblySession().getCustomerService(this).selectCampaignZipCode(dataTable);
});

When("User edits customer information", async function (this: TestContext) {
    await this.getNblySession().getCustomerService(this).editCustomer();
});

Then("User selects the existing customer", async function (this: TestContext, dataTable: DataTable) {
    await this.getNblySession().getCustomerService(this).selectExistingCustomer(dataTable);
});

When("User enters the radiusSearch ZipCode", async function (this: TestContext, dataTable: DataTable) {
    await this.getNblySession().getCustomerService(this).selectRadiusSearchZipCode(dataTable);
});

When("User enters the Out of Area ZipCode", async function (this: TestContext, dataTable: DataTable) {
    await this.getNblySession().getCustomerService(this).selectOutOfAreaZipCode(dataTable);
});

Then("User enters the notes and call type for End Call", async function (this: TestContext, dataTable: DataTable) {
    await this.getNblySession().getCustomerService(this).enterUserInfoForEndCall(dataTable);
});
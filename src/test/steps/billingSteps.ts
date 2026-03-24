import {DataTable, Given, Then} from "@cucumber/cucumber";
import TestContext from "../../main/state/TestContext";


Given("User creates the rate card", async function (this: TestContext,dataTable: DataTable) {
    await this.getNblySession().getBillingService(this).createRateCard(dataTable);
});

Given("User creates the rate fee", async function (this: TestContext,dataTable: DataTable) {
    await this.getNblySession().getBillingService(this).createRateFee(dataTable);
});

Given("User updates the rate fee", async function (this: TestContext, dataTable: DataTable) {
    await this.getNblySession().getBillingService(this).updateRateFee(dataTable);
});

Given("User deletes the rate fee", async function (this: TestContext) {
    await this.getNblySession().getBillingService(this).deleteRateFee();
});

Given("User updates the ratecard", async function (this: TestContext) {
    await this.getNblySession().getBillingService(this).updateRateCard();
});

Given("User deletes the ratecard", async function (this: TestContext) {
    await this.getNblySession().getBillingService(this).deleteRateCard();
});

Then("User should navigate to Billing Dashboard", async function () {
    await this.getNblySession().getBillingService(this).navigateToBillingDashboard()
})

Then("User should able to generate report", async function () {
    await this.getNblySession().getBillingService(this).generateReport()
})

Then("User able to select brand as {string}", async function (brandName) {
    await this.getNblySession().getBillingService(this).brandselection(brandName);
});

Then('User verifies the rate card {string} successfully', async function (this: TestContext, action: string) {
    await this.getNblySession().getBillingService(this).verifyRateCard(action);
});

Then('User verifies the rate fee {string} successfully', async function (this: TestContext, action: string) {
    await this.getNblySession().getBillingService(this).verifyRateFee(action);
});

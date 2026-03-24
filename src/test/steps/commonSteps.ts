import {DataTable, Then, When} from "@cucumber/cucumber";
import TestContext from "../../main/state/TestContext";

Then("User selects the brand", async function (this: TestContext, dataTable: DataTable) {
    await this.getNblySession().getCommonService(this).selectBrand(dataTable);
});

When("User navigates to {string} tab", async function (this: TestContext, workType:string){
    await this.getNblySession().getCommonService(this).workNavigation(workType);
});

When("User clicks on {string} from left side panel", async function (this: TestContext, menuItem: string) {
    await this.getNblySession().getCommonService(this).clickOnLeftPanel(menuItem);
});

When("User creates outbound call for {string}", async function (this: TestContext, brand: string){
    await this.getNblySession().getCommonService(this).createOutboundCall(brand);
});

When("User creates call queue for {string}", async function (this: TestContext, brand: string, dataTable: DataTable){
    await this.getNblySession().getCommonService(this).createCallQueue(brand, dataTable);
})

When("User takes a call from Call Queue", async function (this: TestContext){
    await this.getNblySession().getCommonService(this).takeCallFromCallQueue();
})

Then("Verify User can access report viewer", async function (this: TestContext, dataTable: DataTable){
    await this.getNblySession().getCommonService(this).verifyReport(dataTable);
})

Then("Get the callId from URL", async function (this: TestContext){
   await this.getNblySession().getCommonService(this).getCallIdFromURL();
})

Then("Compare caller details and the notification details in CAN UI", async function (this: TestContext){
    await this.getNblySession().getCommonService(this).compareCallerAndNotificationDetails();
})

Then("User selects disposition and submits call", async function (this: TestContext) {
    await this.getNblySession().getCommonService(this).selectDispositionAndSubmit();
});

Then("User submits the lead", {timeout: 60 * 60 * 1000}, async function (this: TestContext) {
    await this.getNblySession().getCommonService(this).userSubmitsLead();
});

Then("User enters the fsp zipCode for email not configured", async function (this: TestContext){
    await this.getNblySession().getCommonService(this).enterNoEmailConfiguredZipCode();
});

Then('User should see notification details in CAN UI', async function (this: TestContext, dataTable: DataTable) {
    await this.getNblySession().getCommonService(this).verifyNotificationDetails(dataTable);
});

Then("User selects disposition and submits for End Call", async function (this: TestContext, dataTable: DataTable) {
    await this.getNblySession().getCommonService(this).selectDispositionForEndCall(dataTable);
});

Then("User should see the subject line with the updated template", async function (this: TestContext, dataTable: DataTable) {
    await this.getNblySession().getCommonService(this).verifySubjectLineWithUpdatedTemplate(dataTable);
});

Then("User enters the FirstName and LastName", async function (this: TestContext) {
    await this.getNblySession().getCommonService(this).enterFirstNameAndLastName();
});



Then("User selects the brand for Outbound Call", async function (this: TestContext, dataTable: DataTable) {
    await this.getNblySession().getCommonService(this).userSelectsBrandForOutboundCall(dataTable);
});
import {DataTable, Given, When, Then} from "@cucumber/cucumber";
import TestContext from "../../main/state/TestContext";

Then("User creates a template with below details", async function (this: TestContext, dataTable: DataTable) {
    await this.getNblySession().getStudioService(this).createTemplate(dataTable);
});

Then("User verify the created Template", async function () {
    await this.getNblySession().getStudioService(this).verifyTemplate();
});

Then("User should update the Template with below details", async function (this: TestContext, dataTable: DataTable) {
    await this.getNblySession().getStudioService(this).updateTemplate(dataTable);
});

Then("User delete the template", async function () {
    await this.getNblySession().getStudioService(this).deleteTemplate()
});

When("User creates token with below details", async function (this: TestContext, dataTable: DataTable){
    await this.getNblySession().getStudioService(this).createToken(dataTable);
});

Then("User verifies {string} token", async function (this: TestContext, activity: string){
    await this.getNblySession().getStudioService(this).verifyToken(activity);
});

When("User updates created token", async function (this: TestContext){
    await this.getNblySession().getStudioService(this).updateToken();
});

Then("User deletes token created", async function (this: TestContext){
    await this.getNblySession().getStudioService(this).deleteToken();
})

Then("User navigates to Worldpay component for {string}", async function (this: TestContext, Scriptname: string){
    await this.getNblySession().getStudioService(this).navigateToWorldpayComponent(Scriptname);
})

Then("User verifies Worldpay component is not Required", async function (this: TestContext){
    await this.getNblySession().getStudioService(this).verifyWorldpayComponentIsNotRequired();
})

Then("User verifies Worldpay component is Required", async function (this: TestContext){
    await this.getNblySession().getStudioService(this).verifyWorldpayComponentIsRequired();
})

Then("User navigates to Service Minder component for {string}", async function (this: TestContext, Scriptname: string){
    await this.getNblySession().getStudioService(this).navigateToServiceMinderComponent(Scriptname);
})

Then("User verifies Service Minder component is Required", async function (this: TestContext){
    await this.getNblySession().getStudioService(this).verifyWorldpayComponentIsRequired();
})

Then("User verifies Service Minder component isRequired is {string}", async function (this: TestContext, Required: string){
    const isRequired = Required === "true";
    await this.getNblySession().getStudioService(this).verifySMComponentIsNotRequired(Required);
})




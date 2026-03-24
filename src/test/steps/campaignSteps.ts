import {DataTable, Given, Then} from "@cucumber/cucumber";
import TestContext from "../../main/state/TestContext";

Given("User creates the call campaign",async function (this: TestContext,dataTable: DataTable) {
    await this.getNblySession().getCampaignService(this).createCampaign(dataTable)
});

Then("the user searches for the created campaign",async function (this: TestContext,dataTable: DataTable) {
    await this.getNblySession().getCampaignService(this).searchCampaign(dataTable)

});

Then("user edits the created campaign",async function (this: TestContext,dataTable: DataTable) {
    await this.getNblySession().getCampaignService(this).updateCampaign(dataTable)
});

Then("user deletes the created campaign", async function () {
    await this.getNblySession().getCampaignService(this).deleteCampaign()
});
import {DataTable, Given, Then} from "@cucumber/cucumber";
import TestContext from "../../main/state/TestContext";
import {NblySessionFactory} from "../../main/factory/NblySessionFactory";
import {campaign_selectors} from "../page_objects/campaign.page";
import {ncs_selectors} from "../page_objects/ncs.page";



Given("User logs in to NCS application with {string} role", async function (this: TestContext, role: string) {
    let nblySession = new NblySessionFactory().createSession();
    await nblySession.getNcsService(this).loginNCS(role);
    this.setNblySession(nblySession);
});

Then("User should be able to see billing tab", async function (this: TestContext) {
    await this.getNblySession().getNcsService(this).verifyBillingTab();
});

Then(/^Creates franchise group$/, async function (this: TestContext,dataTable:DataTable) {
    await this.getNblySession().getNcsService(this).createMyFranchiseGroups(dataTable);
});
Then(/^Verify the dashboard for the created group$/, async function (this: TestContext,dataTable:DataTable) {
    await this.getNblySession().getNcsService(this).verifydashboardMyfranchiseGroup(dataTable);
});
Then(/^Select a brand and franchise$/, async function (this: TestContext, dataTable: DataTable) {
    await this.getNblySession().getNcsService(this).selectBrandAndFranchise(dataTable);

});
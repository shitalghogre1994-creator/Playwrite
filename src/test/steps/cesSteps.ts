import {DataTable, Given, When, Then} from "@cucumber/cucumber";
import TestContext from "../../main/state/TestContext";
import {NblySessionFactory} from "../../main/factory/NblySessionFactory";

Given("User logs in to CES application with {string} role", async function (this: TestContext, role: string) {
    // Create session only if it doesn't exist
    if (!this.getNblySession()) {
        console.log(`🔧 Creating new NblySession for CES login`);
        let nblySession = new NblySessionFactory().createSession();
        this.setNblySession(nblySession);
    } else {
        console.log(`♻️ Reusing existing NblySession for CES login`);
    }
    
    await this.getNblySession().getCESService(this).loginCES(role);
});

When("User selects WebLocation", async function (this: TestContext, dataTable: DataTable) {
    await this.getNblySession().getCESService(this).selectWebLocation(dataTable);
});

Then("User configures contact details and email", async function (this: TestContext, dataTable: DataTable) {
    await this.getNblySession().getCESService(this).configureContactAndEmail(dataTable);
});

Then("User sets hours of operation", async function (this: TestContext, dataTable: DataTable) {
    await this.getNblySession().getCESService(this).setHoursOfOperation(dataTable);
});

When("User navigates into the CES Application and retrieves the information of the FP Page", async function (this: TestContext) {
    await this.getNblySession().getCESService(this).getCESInformation();
});

When("User sets day as blackout date", async function (this: TestContext) {
    await this.getNblySession().getCESService(this).setBlackoutDate();
});

When("User selects WebLocation and ensure there is no contact configured", async function (this: TestContext, dataTable: DataTable) {
    await this.getNblySession().getCESService(this).verifyNoContact(dataTable);
});

When("User sets opt-in options with optInForOutOfAreaNotification", async function (this: TestContext, dataTable: DataTable) {
    const data = dataTable.hashes()[0];
    console.log(`📋 DataTable data received:`, JSON.stringify(data, null, 2));
    
    // Try multiple possible column names
    const outOfAreaValue = data.OutOfAreaNotification || data.optInForOutOfAreaNotification || data.OptInForOutOfAreaNotification;
    
    if (outOfAreaValue === undefined) {
        console.error(`❌ OutOfAreaNotification value is undefined. Available columns:`, Object.keys(data));
        throw new Error(`OutOfAreaNotification column not found in DataTable. Available columns: ${Object.keys(data).join(', ')}`);
    }
    
    const optInBoolean = outOfAreaValue.toLowerCase() === 'true';
    console.log(`🎯 Setting optInForOutOfAreaNotification to: ${optInBoolean} (from value: '${outOfAreaValue}')`);
    await this.getNblySession().getCESService(this).setOptInOptions(optInBoolean);
});

When("User resets the blackout date", async function (this: TestContext) {
    await this.getNblySession().getCESService(this).resetBlackoutDate();
});

When("User configures the Rule Group", async function (this: TestContext, dataTable: DataTable) {
    await this.getNblySession().getCESService(this).setRuleGroup(dataTable);
});


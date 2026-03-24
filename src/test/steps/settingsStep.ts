import { DataTable, Given, Then, When } from "@cucumber/cucumber";
import TestContext from "../../main/state/TestContext";
import { NblySessionFactory } from "../../main/factory/NblySessionFactory";

When ("User set Rule Engine {string}", async function (this: TestContext, flag: string) {
    await this.getNblySession().getSettingsService(this).setRuleEngineFlag(flag);
});

When('User {string} Hourly Rate for {string} brand', async function (this: TestContext, action: string, brand: string) {
    await this.getNblySession().getSettingsService(this).updateHourlyRate(action, brand);
});

When ("User set Service Item Bundles {string}", async function (this: TestContext, flag: string) {
    await this.getNblySession().getSettingsService(this).setServiceItemFlag(flag);
});




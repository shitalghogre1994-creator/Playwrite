// @ts-ignore
import {Given, Then, When} from "@cucumber/cucumber";
// @ts-ignore
import TestContext from "../../main/state/TestContext";
import {CDPSession, expect, Page} from "@playwright/test";

Given(/^measure page load time for lead list page$/, async function (this: TestContext) {
    // const client: CDPSession = await this.page.context().newCDPSession(this.page);
    // Tell the DevTools session to record performance metrics
    // https://chromedevtools.github.io/devtools-protocol/tot/Performance/#method-getMetrics
    // await client.send('Performance.enable');
    // console.time("before navigate to Leads list page");
    // await this.page.goto("https://fsm-app.nblytest.com/static/wrapper/release/workorder/leads");
    await this.page.locator('[data-test-id="nav-main-sidebar_leads"]').click();
    await expect(this.page.getByPlaceholder('Search Leads')).toBeVisible({ timeout: 20000 })
    await expect(this.page.getByTestId('circular-progress').getByRole('img').first()).not.toBeVisible({timeout: 60000});
    // console.log("\n==== Devtools: Performance.getMetrics after lead list page load ====\n");
    // let performanceMetrics1 = await client.send('Performance.getMetrics');
    // console.log( performanceMetrics1.metrics );
    // await client.send('Performance.disable');
    // this.setCDPSession(client);
});

Given(/^measure page load time for estimate list page$/, async function (this: TestContext) {
    // const client = this.getCDPSession();
    // Tell the DevTools session to record performance metrics
    // https://chromedevtools.github.io/devtools-protocol/tot/Performance/#method-getMetrics
    // await client.send('Performance.enable');
    // console.time("before navigation to Estimate List page");
    // await this.page.goto("https://fsm-app.nblytest.com/static/wrapper/release/workorder/estimates");
    await this.page.locator('[data-test-id="nav-main-sidebar_estimates"]').click();
    await expect(this.page.getByPlaceholder('Search Estimate')).toBeVisible({ timeout: 20000 })
    await expect(this.page.getByTestId('circular-progress').getByRole('img').first()).not.toBeVisible({timeout: 60000});
    // console.log("\n==== Devtools: Performance.getMetrics after estimate list page load ====\n");
    // let performanceMetrics1 = await client.send('Performance.getMetrics');
    // console.log( performanceMetrics1.metrics );
    // await client.send('Performance.disable');
});

Given(/^measure page load time for production list page$/, async function (this: TestContext) {
    // const client = this.getCDPSession();
    // Tell the DevTools session to record performance metrics
    // https://chromedevtools.github.io/devtools-protocol/tot/Performance/#method-getMetrics
    // await client.send('Performance.enable');
    // console.time("before navigation to Production List page");
    // await this.page.goto("https://fsm-app.nblytest.com/static/wrapper/release/workorder/orders");
    await this.page.locator('[data-test-id="nav-main-sidebar_order"]').click();
    await expect(this.page.getByPlaceholder('Search Production')).toBeVisible({ timeout: 20000 })
    await expect(this.page.getByTestId('circular-progress').getByRole('img').first()).not.toBeVisible({timeout: 60000});
    // console.log("\n==== Devtools: Performance.getMetrics after production list page load ====\n");
    // let performanceMetrics1 = await client.send('Performance.getMetrics');
    // console.log( performanceMetrics1.metrics );
    // await client.send('Performance.disable');
});

Given(/^measure page load time for invoice list page$/, async function (this: TestContext) {
    // const client = this.getCDPSession();
    // Tell the DevTools session to record performance metrics
    // https://chromedevtools.github.io/devtools-protocol/tot/Performance/#method-getMetrics
    // await client.send('Performance.enable');
    // console.time("before navigation to Invoice List page");
    // await this.page.goto("https://fsm-app.nblytest.com/static/wrapper/release/invoice/list");
    await this.page.locator('[data-test-id="nav-main-sidebar_invoice"]').click();
    await expect(this.page.getByTestId('invoice-listing-search').getByPlaceholder('Search')).toBeVisible({ timeout: 20000 })
    await expect(this.page.getByTestId('circular-progress').getByRole('img').first()).not.toBeVisible({timeout: 60000});
    // console.log("\n==== Devtools: Performance.getMetrics after invoice list page load ====\n");
    // let performanceMetrics1 = await client.send('Performance.getMetrics');
    // console.log( performanceMetrics1.metrics );
    // await client.send('Performance.disable');
});

When(/^expand work section$/, async function (this: TestContext) {
    await this.page.getByRole('button', {name: 'Work Work'}).first().click();
});

When(/^measure page load time for estimate details page$/, async function (this: TestContext) {
    //Click first estimate link on the table
    await this.page.locator("//table[@id='estimate_grid_content_table']//tbody/tr[1]/td[1]/a").click();
    await expect(this.page.getByTestId('circular-progress').getByRole('img').first()).not.toBeVisible({timeout: 60000});
});

Then(/^measure page load time for production details page$/, async function (this: TestContext) {
    //Click first production link on the table
    await this.page.locator("//table[@id='production_grid_content_table']//tbody/tr[1]/td[1]/a").click();
    await expect(this.page.getByTestId('circular-progress').getByRole('img').first()).not.toBeVisible({timeout: 60000});
});
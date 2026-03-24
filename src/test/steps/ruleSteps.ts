import {Given, Then, When} from "@cucumber/cucumber";
import TestContext from "../../main/state/TestContext";

Then("User creates rule",async function (this: TestContext) {
    await this.getNblySession().getRuleService(this).createRule();
});

Then("User Verifies rule", async function (this: TestContext) {
    await this.getNblySession().getRuleService(this).verifyRule();
});

Then("User Updates the rule", async function (this: TestContext) {
    await this.getNblySession().getRuleService(this).updateRule();
});

Then("User Deletes the rule", async function (this: TestContext) {
    await this.getNblySession().getRuleService(this).deleteRule();
});

Then("User navigates to Rule group tab", async function(this: TestContext){
    await this.getNblySession().getRuleService(this).navigateRuleGroup();
});

When("User creates a Rule group with context {string} and save", async function(this: TestContext, context: string){
    await this.getNblySession().getRuleService(this).createRuleGroup(context);
});

Then("User verifies the Rule group with context {string}", async function(this: TestContext, context: string){
    await this.getNblySession().getRuleService(this).verifyRuleGroup(context);
});

When("User deletes the Rule group created", async function(this: TestContext){
    await this.getNblySession().getRuleService(this).deleteRuleGroup();
});

When("User updates the Rule group", async function(this: TestContext){
    await this.getNblySession().getRuleService(this).updateRuleGroup();
});     

Then('Action buttons "Clone", "Edit", and "Delete" should be visible for the rule', async function(this: TestContext) {
    await this.getNblySession().getRuleService(this).verifyRuleActionButtons();
});

When('User clicks on "Clone Rule" button for the rule', async function(this: TestContext) {
    await this.getNblySession().getRuleService(this).clickCloneRuleButton();
});

Then('The cloned rule name should be displayed', async function(this: TestContext) {
    await this.getNblySession().getRuleService(this).verifyClonedRuleName();
});

Then('The cloned rule should populate all fields that an existing rule has', async function(this: TestContext) {
    await this.getNblySession().getRuleService(this).verifyClonedRuleFields();
});

When('User saves the cloned rule', async function(this: TestContext) {
    await this.getNblySession().getRuleService(this).saveClonedRule();
});

Then('The cloned rule should be set to inactive by default and should be editable', async function(this: TestContext) {
    await this.getNblySession().getRuleService(this).verifyClonedRuleInactiveEditable();
});

Then('The cloned rule should support the same edit and delete functionality as existing rules', async function(this: TestContext) {
    await this.getNblySession().getRuleService(this).verifyClonedRuleEditDelete();
});

When('User selects the Lead Context Rule Group', async function(this: TestContext) {
    await this.getNblySession().getRuleService(this).selectLeadContextRuleGroup();
});

When('User clicks on the Create Rule button', async function(this: TestContext) {
    await this.getNblySession().getRuleService(this).clickCreateRuleButton();
});

When('User enters a Rule name and selects the necessary condition', async function(this: TestContext) {
    await this.getNblySession().getRuleService(this).enterRuleNameAndSelectCondition();
});

When('User clicks on the Success event dropdown', async function(this: TestContext) {
    await this.getNblySession().getRuleService(this).clickSuccessEventDropdown();
});

Then('Execute Rule Group success event should be present', async function(this: TestContext) {
    await this.getNblySession().getRuleService(this).verifyExecuteRuleGroupSuccessEventPresent();
});

When('User selects the Execute Rule Group success event and clicks on Edit success event', async function(this: TestContext) {
    await this.getNblySession().getRuleService(this).selectAndEditExecuteRuleGroupSuccessEvent();
});

Then('The Send To drop-down should list all Rule Groups with Lead context type', async function(this: TestContext) {
    await this.getNblySession().getRuleService(this).verifySendToDropdownListsLeadContextRuleGroups();
});

When('User clicks on the Active toggle and saves the Rule', async function(this: TestContext) {
    await this.getNblySession().getRuleService(this).toggleActiveAndSaveRule();
});
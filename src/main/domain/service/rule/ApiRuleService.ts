import {RuleService} from "./RuleService";
import TestContext from "../../../state/TestContext";
import {DataTable, world} from "@cucumber/cucumber";
import path from "path";
import fs from "fs";
import {expect, request} from "@playwright/test";
import {method} from "lodash";


const searchFilePath = path.join(__dirname, '../../../../test/data/payload/search.json');
const searchData = JSON.parse(fs.readFileSync(searchFilePath, 'utf-8'));

export class ApiRuleService extends RuleService{
    
    createRule(): void {
    }

    verifyRule() {
    }

    deleteRule() {
    }

    updateRule() {
    }

    navigateRuleGroup() { 
    }

    createRuleGroup(context: string){
    }

    verifyRuleGroup(context: string) {
    }

    updateRuleGroup() {
    }

    deleteRuleGroup(){  
    }

    verifyRuleGroupDeleted(context: string) {
    }

    verifyRuleActionButtons() {
    }

    clickCloneRuleButton() {
    }

    verifyClonedRuleName() {
    }

    verifyClonedRuleFields() {
    }

    saveClonedRule() {
    }

    verifyClonedRuleInactiveEditable() {
    }
    
    verifyClonedRuleEditDelete() {
    }

    selectLeadContextRuleGroup() { 
    }

    clickCreateRuleButton() {  
    }

    enterRuleNameAndSelectCondition() {
    }
    
    clickSuccessEventDropdown() {
    }

    verifyExecuteRuleGroupSuccessEventPresent() {
    }

    selectAndEditExecuteRuleGroupSuccessEvent() {
    }

    verifySendToDropdownListsLeadContextRuleGroups() {
    }

    toggleActiveAndSaveRule() {
    }
}
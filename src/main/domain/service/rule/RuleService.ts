import TestContext from "../../../state/TestContext";
import {DataTable} from "@cucumber/cucumber";

export abstract class RuleService {

    constructor(protected world: TestContext) {
    }

    abstract createRule(): void;

    abstract verifyRule():void;

    abstract updateRule():void;

    abstract deleteRule():void;

    abstract navigateRuleGroup():void;

    abstract createRuleGroup(context: string): void;
    
    abstract verifyRuleGroup(context: string): void;
    
    abstract updateRuleGroup(): void;

    abstract deleteRuleGroup(): void;

    abstract verifyRuleGroupDeleted(context: string): void;

    abstract verifyRuleActionButtons(): void;

    abstract clickCloneRuleButton(): void;

    abstract verifyClonedRuleName(): void;

    abstract verifyClonedRuleFields(): void;

    abstract saveClonedRule(): void;

    abstract verifyClonedRuleInactiveEditable(): void;

    abstract verifyClonedRuleEditDelete(): void;

    abstract selectLeadContextRuleGroup(): void;

    abstract clickCreateRuleButton(): void;

    abstract enterRuleNameAndSelectCondition(): void;
    
    abstract clickSuccessEventDropdown(): void;

    abstract verifyExecuteRuleGroupSuccessEventPresent(): void;

    abstract selectAndEditExecuteRuleGroupSuccessEvent(): void;

    abstract verifySendToDropdownListsLeadContextRuleGroups(): void;

    abstract toggleActiveAndSaveRule(): void;
}
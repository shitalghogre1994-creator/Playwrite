export default class Rule {
    private ruleName: string;
    private ruleEngine: boolean;
    private ruleGroupName: string;
    private context: string;
    private activeStatus: boolean;
    private clonedRule: string;

    getRuleName(): string {
        return this.ruleName;
    }
    setRuleName(value: string): void {
        this.ruleName = value;
    }

    getRuleEngine(): boolean {
        return this.ruleEngine;
    }
    setRuleEngine(value: boolean): void {
        this.ruleEngine = value;
    }

    getRuleGroupName(): string {
        return this.ruleGroupName;
    }
    setRuleGroupName(value: string): void {
        this.ruleGroupName = value;
    }

    getContext(): string {
        return this.context;
    }
    setContext(value: string): void {
        this.context = value;
    }

    getActiveStatus(): boolean {
        return this.activeStatus;
    }
    setActiveStatus(value: boolean): void {
        this.activeStatus = value;
    }

    getClonedRule(): string {
        return this.clonedRule;
    }
    setClonedRule(value: string): void {
        this.clonedRule = value;
    }
}


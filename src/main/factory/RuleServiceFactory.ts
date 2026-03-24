import TestContext from "../state/TestContext";
import {WebRuleService} from "../domain/service/rule/WebRuleService";
import {ApiRuleService} from "../domain/service/rule/ApiRuleService";
import {RuleService} from "../domain/service/rule/RuleService";


export class RuleServiceFactory {

    constructor(private world: TestContext) {
        // Constructor (if needed)
    }

    getService(): RuleService | null {

        let channel = null
        if (this.world.getExecutionPath() != undefined) {
            channel = this.world.getExecutionPath();
        }
        else {
            channel = this.world.parameters.executionPath
        }

        if (!channel) {
            return null;
        }

        switch (channel.toUpperCase()) {
            case "WEB":
                return new WebRuleService(this.world);
                break;
            case "API":
                return new ApiRuleService(this.world);
                break;
            default:
                return null;
        }
        return null;
    }
}

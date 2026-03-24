import TestContext from "../state/TestContext";
import APiBillingService from "../domain/service/billing/ApiBillingService";
import WebBillingService from "../domain/service/billing/WebBillingService";
import {BillingService} from "../domain/service/billing/BillingService";
import WebStudioService from "../domain/service/studio/WebStudioService";
import {StudioService} from "../domain/service/studio/StudioService";
import ApiStudioService from "../domain/service/studio/ApiStudioService";


export class StudioServiceFactory {
    constructor(private world: TestContext) {
        // Constructor (if needed)
    }
    getService(): StudioService | null {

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
                return new WebStudioService(this.world);
                break;
            case "API":
                return new ApiStudioService(this.world);
                break;
            default:
                return null;
        }
        return null;
    }
}

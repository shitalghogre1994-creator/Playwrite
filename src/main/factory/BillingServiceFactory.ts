import {BillingService} from "../domain/service/billing/BillingService";
import TestContext from "../state/TestContext";
import APiBillingService from "../domain/service/billing/ApiBillingService";
import WebBillingService from "../domain/service/billing/WebBillingService";


export class BillingServiceFactory {

    constructor(private world: TestContext) {
        // Constructor (if needed)
    }

    getService(): BillingService | null {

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
                return new WebBillingService(this.world);
                break;
            case "API":
                return new APiBillingService(this.world);
                break;
            default:
                return null;
        }
        return null;
    }
}

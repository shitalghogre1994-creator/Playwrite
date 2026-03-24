import TestContext from "../state/TestContext";
import { PaymentService } from "../domain/service/payment/PaymentService";
import { WebPaymentService } from "../domain/service/payment/WebPaymentService";
import { ApiPaymentService } from "../domain/service/payment/ApiPaymentService";

export class PaymentServiceFactory {
    constructor(private world: TestContext) {
        // Constructor (if needed)
    }

    // Method to create and return SettingsService instance
    getService(): PaymentService | null {

        let channel = null
        if (this.world.getExecutionPath() != undefined) {
            channel = this.world.getExecutionPath()
        } else {
            channel = this.world.parameters.executionPath
        }

        if (!channel) {
            return null;
        }

        switch (channel.toUpperCase()) {
            case "WEB":
                return new WebPaymentService(this.world);
                break;
            case "API":
                return new ApiPaymentService(this.world);
                break;
            default:
                return null;
        }
        return null;
    }
}

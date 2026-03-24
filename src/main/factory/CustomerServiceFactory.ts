import TestContext from "../state/TestContext";
import {CustomerService} from "../domain/service/customer/CustomerService";
import {WebCustomerService} from "../domain/service/customer/WebCustomerService";
import {ApiCustomerService} from "../domain/service/customer/ApiCustomerService";

export class CustomerServiceFactory {

    constructor(private world: TestContext) {
        // Constructor (if needed)
    }

    // Method to create and return SettingsService instance
    getService(): CustomerService | null {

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
                return new WebCustomerService(this.world);
                break;
            case "API":
                return new ApiCustomerService(this.world);
                break;
            default:
                return null;
        }
        return null;
    }
}

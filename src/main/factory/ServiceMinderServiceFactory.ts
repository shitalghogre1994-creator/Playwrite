import TestContext from "../state/TestContext";
import {serviceMinderService} from "../domain/service/serviceMinder/serviceMinderService";
import ApiServiceMinder from "../domain/service/serviceMinder/ApiServiceMinder";
import WebServiceMinder from "../domain/service/serviceMinder/WebServiceMinder";



export class ServiceMinderServiceFactory {
    constructor(private world: TestContext) {
        // Constructor (if needed)
    }
    getSMService(): serviceMinderService | null {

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
                return new WebServiceMinder(this.world);
                break;
            case "API":
                return new ApiServiceMinder(this.world);
                break;
            default:
                return null;
        }
        return null;
    }
}

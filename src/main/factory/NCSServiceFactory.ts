import TestContext from "../state/TestContext";
import WebNcsService from "../domain/service/ncs/WebNcsService";
import ApiNcsService from "../domain/service/ncs/ApiNcsService";
import {ncsService} from "../domain/service/ncs/ncsService";



export class NCSServiceFactory {
    constructor(private world: TestContext) {
        // Constructor (if needed)
    }
    getNcsService(): ncsService | null {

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
                return new WebNcsService(this.world);
                break;
            case "API":
                return new ApiNcsService(this.world);
                break;
            default:
                return null;
        }
        return null;
    }
}

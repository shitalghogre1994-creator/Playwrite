import TestContext from "../state/TestContext";
import {CommonService} from "../domain/service/common/CommonService";
import {WebCommonService} from "../domain/service/common/WebCommonService";
import {ApiCommonService} from "../domain/service/common/ApiCommonService";

export class CommonServiceFactory {

    constructor(private world: TestContext) {
        // Constructor (if needed)
    }

    // Method to create and return SettingsService instance
    getService(): CommonService | null {

        let channel = null

        if (this.world.getExecutionPath() != undefined) {
            channel = this.world.getExecutionPath()

        }
        else {
            channel = this.world.parameters.executionPath

        }

        if (!channel) {
            return null;
        }

        switch (channel.toUpperCase()) {
            case "WEB":
                return new WebCommonService(this.world);
            case "API":
                return new ApiCommonService(this.world);
            default:
                return new WebCommonService(this.world);
        }
    }
}

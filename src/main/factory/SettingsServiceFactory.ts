import {SettingsService} from "../domain/service/settings/SettingsService";
import TestContext from "../state/TestContext";
import {WebSettingsService} from "../domain/service/settings/WebSettingsService";
import {ApiSettingsService} from "../domain/service/settings/ApiSettingsService";

export class SettingsServiceFactory {
    constructor(private world: TestContext) {
    }

    getService(): SettingsService | null {

        let channel = null
        if (this.world.getExecutionPath() != undefined) {
            channel = this.world.getExecutionPath();
        }
        else {
            channel = this.world.parameters.executionPath;
        }

        if (!channel) {
            return null;
        }

        switch (channel.toUpperCase()) {
            case "WEB":
               return new WebSettingsService(this.world);
                break;
            case "API":
               return new ApiSettingsService(this.world);
                break;
            default:
                return null;
        }
    }
}

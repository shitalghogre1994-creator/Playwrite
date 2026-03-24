import {ScheduleService} from "../domain/service/schedule/ScheduleService";
import TestContext from "../state/TestContext";
import WebScheduleService from "../domain/service/schedule/WebScheduleService";
import ApiScheduleService from "../domain/service/schedule/ApiScheduleService";

export class ScheduleServiceFactory {

    constructor(private world: TestContext) {
        // Constructor (if needed)
    }

    getService(): ScheduleService | null {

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
               return new WebScheduleService(this.world);
                break;
            case "API":
               return new ApiScheduleService(this.world);
                break;
            default:
                return null;
        }
        return null;
    }
}

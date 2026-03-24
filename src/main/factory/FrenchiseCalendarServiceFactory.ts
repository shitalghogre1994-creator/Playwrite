import TestContext from "../state/TestContext";
import {WebFrenchiseCalendarService} from "../domain/service/frenchiseCalendar/WebFrenchiseCalendarService";
import {ApiFrenchiseCalendarService} from "../domain/service/frenchiseCalendar/APiFrenchiseCalendarService";
import {FrenchiseCalendarService} from "../domain/service/frenchiseCalendar/FrenchiseCalendarService";

export class FrenchiseCalendarServiceFactory {

    constructor(private world: TestContext) {
        // Constructor (if needed)
    }

    getService(): FrenchiseCalendarService | null {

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
                return new WebFrenchiseCalendarService(this.world);
                break;
            case "API":
                return new ApiFrenchiseCalendarService(this.world);
                break;
            default:
                return null;
        }
        return null;
    }
}
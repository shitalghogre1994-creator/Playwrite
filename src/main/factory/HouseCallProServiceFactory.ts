import TestContext from "../state/TestContext";
import {serviceMinderService} from "../domain/service/serviceMinder/serviceMinderService";
import ApiServiceMinder from "../domain/service/serviceMinder/ApiServiceMinder";
import WebServiceMinder from "../domain/service/serviceMinder/WebServiceMinder";
import {houseCallProService} from "../domain/service/HouseCallPro/HouseCallProService";
import ApiHouseCallPro from "../domain/service/HouseCallPro/ApiHouseCallPro";
import WebHouseCallPro from "../domain/service/HouseCallPro/WebHouseCallPro";


export class HouseCallProServiceFactory {
    constructor(private world: TestContext) {
        // Constructor (if needed)
    }
    getHCPService(): houseCallProService | null {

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
                return new WebHouseCallPro(this.world);
                break;
            case "API":
                return new ApiHouseCallPro(this.world);
                break;
            default:
                return null;
        }
        return null;
    }
}

import {CampaignService} from "../domain/service/campaign/CampaignService";
import TestContext from "../state/TestContext";
import ApiCampaignService from "../domain/service/campaign/ApiCampaignService";
import WebCampaignService from "../domain/service/campaign/WebCampaignService";


export class CampaignServiceFactory {

    constructor(private world: TestContext) {
        // Constructor (if needed)
    }

    getService(): CampaignService | null {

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
                return new WebCampaignService(this.world);
                break;
            case "API":
                return new ApiCampaignService(this.world);
                break;
            default:
                return null;
        }
        return null;
    }
}

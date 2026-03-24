import TestContext from "../state/TestContext";
import FSPWebLeadService from "../domain/service/lead/fsp/FSPWebLeadService";
import {LeadService} from "../domain/service/lead/LeadService";
import DVWWebLeadService from "../domain/service/lead/dvw/DVWWebLeadService";

export class CaNServiceFactory {

    constructor(private world: TestContext) {

    }

    // Method to create and return SettingsService instance
    getService(): LeadService | null {

        let channel = null
        let brand = null
        if (this.world.getExecutionPath() != undefined) {
            channel = this.world.getExecutionPath()
            brand = this.world.parameters.brandName
        }
        else {
            channel = this.world.parameters.executionPath
            brand = this.world.parameters.brandName
        }

        if (!channel || !brand) {
            return null;
        }

        switch (channel.toUpperCase()) {
            case "WEB":
                switch (brand.toUpperCase()) {

                    case "FSP":
                        return new FSPWebLeadService(this.world);

                    case "DVW":
                        return new DVWWebLeadService(this.world);
                }
                break;

            default:
                return null;
        }
        return null;
    }
}

import TestContext from "../state/TestContext";
import {PoSService} from "../domain/service/pos/PoSService";
import {DVWWebService} from "../domain/service/pos/dvw/DVWWebService";
import {DVWApiService} from "../domain/service/pos/dvw/DVWApiService";

export class PoSServiceFactory {

    constructor(private world: TestContext) {
        // Constructor (if needed)
    }

    // Method to create and return SettingsService instance
    getService(): PoSService | null {

        let channel = null;
        let brand = null;

        if (this.world.getExecutionPath() !== undefined) {
            channel = this.world.getExecutionPath();
            brand = this.world.getBrand();
        } else {
            channel = this.world.parameters.executionPath;
            brand = this.world.getBrand();
        }
        if (!channel || !brand) {
            return null;
        }

        switch (channel.toUpperCase()) {
            case "WEB":
                switch (brand.toUpperCase()) {
                    case "DVW":
                        return new DVWWebService(this.world);
                }
                break;
            case "API":
                switch (brand.toUpperCase()) {
                    case "DVW":
                        return new DVWApiService(this.world);
                }
                break;
            default:
                return null;
        }
        return null;
    }
}

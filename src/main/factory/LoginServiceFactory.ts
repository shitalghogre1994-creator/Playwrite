import {LoginService} from '../domain/service/session/login/LoginService';
import {WebLoginService} from '../domain/service/session/login/WebLoginService';
import {ApiLoginService} from "../domain/service/session/login/ApiLoginService";
import TestContext from "../state/TestContext";


// Define LoginServiceFactory class
export class LoginServiceFactory {

    constructor(private world: TestContext) {
        // Constructor (if needed)
    }

    // Method to get appropriate LoginService based on channel and brand
    getService(): LoginService | null {
        // Simplified channel and brand selection
        let channel = null

        if (this.world.getExecutionPath() != undefined) {
            channel = this.world.getExecutionPath()
           // brand = this.world.parameters.brandName
        } else {
            channel = this.world.parameters.executionPath
            //brand = this.world.parameters.brandName
        }

        if (!channel ) {
            return null;
        }

        switch (channel.toUpperCase()) {
            case "WEB":
                return new WebLoginService(this.world);
                break;
            case "API":
                return new ApiLoginService(this.world);
                break;
            default:
                return null;
        }
        return null;
    }
}

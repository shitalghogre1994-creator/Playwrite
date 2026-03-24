import TestContext from "../state/TestContext";
import {WebAdminService} from "../domain/service/admin/WebAdminService";
import {ApiAdminService} from "../domain/service/admin/ApiAdminService";
import {AdminService} from "../domain/service/admin/AdminService";


export class AdminServiceFactory {

    constructor(private world: TestContext) {
        // Constructor (if needed)
    }

    getService(): AdminService | null {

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
                return new WebAdminService(this.world);
                break;
            case "API":
                return new ApiAdminService(this.world);
                break;
            default:
                return null;
        }
        return null;
    }
}

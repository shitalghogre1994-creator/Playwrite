import TestContext from "../state/TestContext";
import {EmailService} from "../domain/service/email/EmailService";
import {WebEmailService} from "../domain/service/email/WebEmailService";
import {ApiEmailService} from "../domain/service/email/ApiEmailService";

export class EmailServiceFactory {
    constructor(private testContext: TestContext) {
    }

    getService(): EmailService | null {
        // Default to ApiEmailService for now
        // This can be made configurable based on test context parameters
        const serviceType = this.testContext.parameters?.emailServiceType || 'api';
        
        switch (serviceType.toLowerCase()) {
            case 'api':
                return new ApiEmailService(this.testContext);
            case 'web':
            default:
                return new WebEmailService(this.testContext);
        }
    }
}

import DataTable from "@cucumber/cucumber/lib/models/data_table";
import TestContext from "../../../state/TestContext";
import {EmailService} from "./EmailService";
import {expect} from "@playwright/test";

export class WebEmailService extends EmailService {

    constructor(protected world: TestContext) {
        super(world);
    }

    async getSubjectLine(): Promise<string> {
        return;
}

    async getAccessToken(): Promise<void> {
    }

    async searchTargetEmail() {
        return Promise.resolve();
    }

    async findTargetEmail() {

    }

    async validateEmailBodyContents() {

    }

    async validateEmailNotFound() {

    }

    async generateSubjectLineAndValidateNoEmailPresent() {

    }

    async validateNoEmailInNotificationSection () {

        //Retrieve callId from the context's data store
        const callId = this.world.getDataMap().get('callid');
        const urlViewPath = this.world.parameters.urlViewPath;
        const myUrl = urlViewPath + callId;
        await this.getNotificationText(this.world, myUrl);
    }

    private async getNotificationText(world: any, url: string) {
        await world.page.goto(url, { waitUntil: 'networkidle' });
        await expect(world.page.locator('//h6[normalize-space(.)="No notifications found"]')).toBeVisible({ timeout: 20000 });
    }

    async validateEmailInTargetMailbox(dataTable: DataTable) {
    }

}
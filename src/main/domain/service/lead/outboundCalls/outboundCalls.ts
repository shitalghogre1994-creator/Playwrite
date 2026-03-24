import { world } from "@cucumber/cucumber";
import TestContext from "../../../../state/TestContext";
import { APIRequestContext, APIResponse, expect, request } from "@playwright/test";


export default class OutboundCalls {
    constructor(protected world: TestContext) {
    }

    async outboundCalls() {
        const urlViewPath = this.world.parameters.urlViewPath.slice(0, -11);
        const outboundCallPath = this.world.parameters.outboundCallPath;

        await this.world.page.waitForURL(urlViewPath, { timeout: 60000 });
        await this.world.page.waitForLoadState('networkidle', { timeout: 60000 });


        await this.world.page.getByTestId('OutboundIcon').click({ timeout: 60000 });
        // await this.world.page.waitForLoadState('networkidle', { timeout: 60000 });

        await this.world.page.waitForURL(outboundCallPath, { timeout: 120000 });
        await this.world.page.waitForLoadState('networkidle', { timeout: 60000 });

        const searchName = getUniqueName(this.world);
        const searchPhone = this.world.uniquePhoneNumber;

        // Retry logic: Perform the entire search operation every 3 seconds for up to 12 attempts
        let attempts = 0;
        const maxAttempts = 15;
        let name = '';
        let success = false;

        while (attempts < maxAttempts && !success) {
            attempts++;

            await this.world.page.getByTestId('toolbar-filter-button').click();
            // await this.world.page.waitForLoadState('networkidle', { timeout: 60000 });

            await this.world.page.getByTestId('outbound-filter-customer-name-input').click();
            await this.world.page.getByRole('textbox', { name: 'Customer Name' }).fill(searchName);

            await this.world.page.getByTestId('outbound-filter-search-button').click();
            // await this.world.page.waitForLoadState('networkidle', { timeout: 60000 });

            await this.world.page.waitForTimeout(5000);

            try {
                const rowCount = await this.world.page.getByRole('row').count();

                if (rowCount <= 1) { // 1 for header row
                    continue;
                }

                // Wait for the expected name to be visible
                const uniqueName = getUniqueName(this.world);
                await expect(this.world.page.getByText(uniqueName).first()).toBeVisible({ timeout: 5000 });
                name = uniqueName;
                success = true;
            } catch (error: any) {
                console.log(`Attempt ${attempts}: Not found , will retry...`);

            }
        }

        if (!success) {
            throw new Error(`Not able to find the call in Outbound calls"`);
        }

        await expect(this.world.page.getByText(name).first()).toBeVisible({ timeout: 20000 });

    }

    async outboundCallsAPI() {
        const urlViewPath = this.world.parameters.urlViewPath.slice(0, -11);
        const outboundCallPath = this.world.parameters.outboundCallPath;

        await this.world.page.waitForURL(urlViewPath, { timeout: 60000 });
        await this.world.page.waitForLoadState('networkidle', { timeout: 60000 });


        await this.world.page.getByTestId('OutboundIcon').click({ timeout: 60000 });
        // await this.world.page.waitForLoadState('networkidle', { timeout: 60000 });

        await this.world.page.waitForURL(outboundCallPath, { timeout: 120000 });
        await this.world.page.waitForLoadState('networkidle', { timeout: 60000 });

        const searchPhone = this.world.uniquePhoneNumber;

        // Retry logic: Perform the entire search operation every 3 seconds for up to 12 attempts
        let attempts = 0;
        const maxAttempts = 15;
        let name = '';
        let success = false;

        while (attempts < maxAttempts && !success) {
            attempts++;

            await this.world.page.getByTestId('toolbar-filter-button').click();
            // await this.world.page.waitForLoadState('networkidle', { timeout: 60000 }    );

            await this.world.page.getByTestId('outbound-filter-caller-input').click();
            // await this.world.page.getByRole('textbox', { name: 'Caller' }).fill(searchPhone);

            await this.world.page.getByTestId('outbound-filter-search-button').click();
            // await this.world.page.waitForLoadState('networkidle', { timeout: 60000 });

            await this.world.page.waitForTimeout(5000);

            try {
                const rowCount = await this.world.page.getByRole('row').count();

                if (rowCount <= 1) { // 1 for header row
                    continue;
                }

                // Wait for the expected name to be visible
                // const uniqueName = getUniqueName(this.world);
                await expect(this.world.page.getByText('Angi Lead').first()).toBeVisible({ timeout: 5000 });
                name = 'Angi Lead';
                success = true;
            } catch (error: any) {
                console.log(`Attempt ${attempts}: Not found , will retry...`);

            }
        }

        if (!success) {
            throw new Error(`Not able to find the call in Outbound calls"`);
        }

        await expect(this.world.page.getByText(name).first()).toBeVisible({ timeout: 20000 });

    }

    async performPostRequest(
        apiRequestContext: APIRequestContext,
        url: string,
        data?: any
    ): Promise<APIResponse> {
        const response: APIResponse = await apiRequestContext.post(url, {
            headers: {
                'Content-Type': 'application/json'
            },
            data: data || {}
        });

        return response;
    }



}

export function getUniqueName(context: TestContext): string {
    const uniqueName = context.getDataMap()?.get('uniqueName');
    if (!uniqueName) {
        throw new Error('Unique name not found in TestContext. Make sure to call the email sending step first.');
    }
    return uniqueName;
}



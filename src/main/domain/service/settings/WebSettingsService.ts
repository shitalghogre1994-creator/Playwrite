import { SettingsService } from "./SettingsService";
import { DataTable } from "@cucumber/cucumber";
import TestContext from "../../../state/TestContext";

export class WebSettingsService extends SettingsService {
    constructor(protected world: TestContext) {
        super(world);
    }

    async updateHourlyRate(action: string, brand: string): Promise<void> {
        const page = this.world.page;
        console.log(`🔄 ${action} Hourly Rate for brand: ${brand}`);
        
        try {
            const hourlyRate = page.getByRole('combobox').nth(1);
            await hourlyRate.click();
            const isBrandSelected = await page.getByRole('option', { name: brand }).getAttribute('aria-selected');
            switch (action.toLowerCase()) {
                case 'enables':
                    if (isBrandSelected === 'false') {
                        await page.getByRole('option', { name: brand }).click();
                        console.log(`✅ Enabled Hourly Rate for ${brand}`);
                    }
                    else {
                        console.log(`✅ Hourly Rate is already enabled for ${brand}`);
                    }
                    break;
                case 'disables':
                    if (isBrandSelected === 'true') {
                        await page.getByRole('option', { name: brand }).click();
                        console.log(`✅ Disabled Hourly Rate for ${brand}`);
                    }
                    else {
                        console.log(`✅ Hourly Rate is already disabled for ${brand}`);
                    }
                    break;
            }
            await page.locator('body').click({position: {x: 10, y: 10}});
            await page.waitForTimeout(2000);
            await page.getByRole('button', {name: 'Save'}).nth(2).click();
            console.log(`✅ Clicked to ${action} Hourly Rate for ${brand}`);
            await page.waitForTimeout(2000);
        } catch (error) {
            console.error(`❌ Error ${action} Hourly Rate for ${brand}:`, error);
            throw error;
        }
    }

    async setRuleEngineFlag(flag: string): Promise<void> {

        const page = this.world.page;

        // Navigate to system settings
        await page.getByRole('link', { name: 'System Settings' }).click();
        await page.locator('li:nth-child(2) > a > .MuiButtonBase-root').click();
        //await page.locator('.MuiSvgIcon-root MuiSvgIcon-fontSizeMedium css-vubbuv').click();

        // Find the label row that contains "Enable Rule Engine"
        const ruleEngineRow = page.locator('text=Enable Rule Engine').locator('..');

        // Get the switch inside that same row
        const switchInput = ruleEngineRow.locator('input[type="checkbox"]');
        const isChecked = await switchInput.isChecked();

        if ((flag === 'enable' && !isChecked) || (flag === 'disable' && isChecked)) {
            // Click the visible switch (usually .MuiSwitch-root or similar)
            const switchButton = ruleEngineRow.locator('.MuiSwitch-root');
            await switchButton.click();
        }

        // Click SAVE if it's visible
        const saveButton = page.getByRole('button', { name: 'SAVE' }).first();
        if (await saveButton.isVisible()) {
            await saveButton.click();
        }
        await page.getByRole('link', { name: 'Call A Neighbor' }).click();
        console.log(`🔄 Setting Rule Engine flag via Web: ${flag}`);
        
        try {
            // TODO: Implement web-based rule engine flag setting
            // This should navigate to the appropriate settings page and toggle the rule engine flag
            console.log(`✅ Rule Engine flag set to: ${flag}`);
            await page.waitForTimeout(1000);
        } catch (error) {
            console.error(`❌ Error setting Rule Engine flag to ${flag}:`, error);
            throw error;
        }
    }

    async setServiceItemFlag(flag: string): Promise<void> {

        const page = this.world.page;

        // Navigate to system settings
        await page.getByRole('link', { name: 'System Settings' }).click();
        await page.locator('li:nth-child(2) > a > .MuiButtonBase-root').click();

        // Find the label row that contains "Enable Rule Engine"
        const serviceItemRow = page.locator('text=Enable Service Item Bundles').locator('..');

        // Get the switch inside that same row
        const switchInput = serviceItemRow.locator('input[type="checkbox"]');
        const isChecked = await switchInput.isChecked();

        if ((flag === 'enable' && !isChecked) || (flag === 'disable' && isChecked)) {
            // Click the visible switch (usually .MuiSwitch-root or similar)
            const switchButton = serviceItemRow.locator('.MuiSwitch-root');
            await switchButton.click();
        }

        // Click SAVE if it's visible
        const saveButton = page.getByRole('button', { name: 'SAVE' }).nth(2);
        if (await saveButton.isVisible()) {
            await saveButton.click();
        }
        await page.getByRole('link', { name: 'Call A Neighbor' }).click();
        console.log(`🔄 Setting Service Item Bundle flag via Web: ${flag}`);

        try {
            // TODO: Implement web-based rule engine flag setting
            // This should navigate to the appropriate settings page and toggle the rule engine flag
            console.log(`✅ Setting Service Item Bundle flag set to: ${flag}`);
            await page.waitForTimeout(1000);
        } catch (error) {
            console.error(`❌ Error setting Setting Service Item Bundle flag to ${flag}:`, error);
            throw error;
        }
    }
}
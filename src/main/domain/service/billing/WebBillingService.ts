import {DataTable, world} from "@cucumber/cucumber";
import TestContext from "../../../state/TestContext";
import {BillingService} from "./BillingService";
import {expect, Locator} from "@playwright/test";
import {billing_selectors} from "../../../../test/page_objects/billing.page";
import Billing from "../../model/Billing";

export default class WebBillingService extends BillingService {

    constructor(protected world: TestContext) {
        super(world);
    }

    private async scrollToEnd(){
        try {
            // Scroll the virtual scroller to the bottom using the content height
            await this.world.page.evaluate(() => {
                const virtualScroller = document.querySelector('.MuiDataGrid-virtualScroller') as HTMLElement;
                const virtualScrollerContent = document.querySelector('.MuiDataGrid-virtualScrollerContent') as HTMLElement;
                
                if (virtualScroller && virtualScrollerContent) {
                    const contentHeight = parseInt(virtualScrollerContent.style.height.replace('px', '')) || 0;
                    const viewportHeight = parseInt(virtualScroller.style.height.replace('px', '')) || 0;
                    
                    if (contentHeight > viewportHeight) {
                        const maxScrollTop = contentHeight - viewportHeight;
                        virtualScroller.scrollTop = maxScrollTop;
                        console.log('Scrolled virtualScroller - contentHeight:', contentHeight, 'viewportHeight:', viewportHeight, 'scrollTop:', virtualScroller.scrollTop);
                    } else {
                        console.log('Content fits in viewport, no scrolling needed - contentHeight:', contentHeight, 'viewportHeight:', viewportHeight);
                    }
                } else {
                    console.log('virtualScroller or virtualScrollerContent not found');
                }
            });
            console.log('📜 Scrolled MuiDataGrid virtualScroller to bottom');
            
        } catch (scrollError) {
            console.log('⚠️ Virtual scroller scroll failed:', scrollError.message);
        }
    }

    async createRateCard(dataTable: DataTable) {
        const data = dataTable.hashes();
        let billing: Billing = new Billing();
        for (const row of data) {
            const addService: string | undefined = row["addService"];
            const brandName: string = row["Brand"];
            const rateCardName = `Automation_RC_${new Date().getTime()}`;
            const displayName = `Automation_Display_${new Date().getTime()}`;
            const today = new Date();
            const todayUTCDate = new Date(Date.UTC(today.getFullYear(), today.getMonth(), today.getDate()));
            const startDate = `${(todayUTCDate.getMonth() + 1).toString().padStart(2, '0')}/${todayUTCDate
                .getDate()
                .toString()
                .padStart(2, '0')}/${todayUTCDate.getFullYear()}`;
            const tomorrowUTCDate = new Date(Date.UTC(today.getFullYear(), today.getMonth(), today.getDate() + 1));
            const endDate = `${(tomorrowUTCDate.getMonth() + 1).toString().padStart(2, '0')}/${tomorrowUTCDate
                .getDate()
                .toString()
                .padStart(2, '0')}/${tomorrowUTCDate.getFullYear()}`;
            await expect(this.world.page.getByRole('button', {name: billing_selectors.rateCardCreateBtn})).toBeVisible({timeout: 20000});
            await this.world.page.getByRole('button', {name: billing_selectors.rateCardCreateBtn}).click()
            await this.world.page.getByRole('textbox', {name: billing_selectors.rateCardName}).click();
            await this.world.page.getByRole('textbox', {name: billing_selectors.rateCardName}).fill(rateCardName);
            await this.world.page.getByRole('textbox', {name: billing_selectors.rateCardDisplayName}).click();
            await this.world.page.getByRole('textbox', {name: billing_selectors.rateCardDisplayName}).fill(displayName);
            await this.world.page.getByRole('combobox', {name: billing_selectors.brandSelect}).click();
            await this.world.page.getByRole('option', {name: brandName}).click();
            await this.world.page.getByRole('textbox', {name: billing_selectors.activeDate}).click();
            await this.world.page.getByRole('textbox', {name: billing_selectors.activeDate}).fill(startDate);
            await this.world.page.getByRole('textbox', {name: billing_selectors.endDate}).click();
            await this.world.page.getByRole('textbox', {name: billing_selectors.endDate}).fill(endDate);
            if (addService !== "false") {
                await this.world.page.getByRole('checkbox', {name: billing_selectors.activeToggle}).check();
            }
            await this.world.page.getByRole('button', {name: billing_selectors.createBtn}).click();
            await expect(this.world.page.getByText(billing_selectors.rateCardCreateSuccessMessage)).toBeVisible({timeout: 20000});
            console.log(`✅ RateCard ${rateCardName} created successfully`);
            billing.setRateCardName(rateCardName);
            billing.setRateCardDisplayName(displayName);
            billing.setBrand(brandName);
            billing.setActiveDate(startDate);
            billing.setEndDate(endDate);
            billing.setStatus(addService === "true");
            this.world.setBilling(billing);
        }
    }

    async updateRateCard() {
        const brand = this.world.getBilling().getBrand();
        const rateCardName = this.world.getBilling().getRateCardName();
        const updatedRateCardName = `Automation_RC_U_${new Date().getTime()}`;
        const updatedDisplayName = `Automation_Display_U_${new Date().getTime()}`;
        await this.world.page.waitForTimeout(1000);
        await this.world.page.getByRole('button', {name: 'Filters', exact: true}).click();
        await this.world.page.getByRole('combobox', {name: 'Brand'}).click();
        await this.world.page.getByRole('option', {name: `${brand}`}).click();
        await this.world.page.getByRole('button', {name: 'Search'}).click();
        await this.scrollToEnd();
        await this.world.page.waitForTimeout(1000);
        await this.world.page.locator('[data-field="rateCardName"]').filter({hasText: `${rateCardName}`}).locator('..').getByTestId('EditIcon').click();
        await this.world.page.getByRole('button', {name: billing_selectors.editRateCard}).click();
        await this.world.page.getByRole('textbox', {name: billing_selectors.rateCardName}).click();
        await this.world.page.getByRole('textbox', {name: billing_selectors.rateCardName}).fill(updatedRateCardName);
        await this.world.page.getByRole('textbox', {name: billing_selectors.rateCardDisplayName}).click();
        await this.world.page.getByRole('textbox', {name: billing_selectors.rateCardDisplayName}).fill(updatedDisplayName);
        await this.world.page.getByRole('button', {name: billing_selectors.saveBtn}).click();
        await expect(this.world.page.getByText(billing_selectors.rateCardUpdateSuccessMessage)).toBeVisible({timeout: 20000});
        console.log(`🔄 RateCard ${updatedRateCardName} updated successfully`);
        this.world.getBilling().setRateCardName(updatedRateCardName);
        this.world.getBilling().setRateCardDisplayName(updatedDisplayName);
    }

    async deleteRateCard() {
        const brand = this.world.getBilling().getBrand();
        const rateCardName = this.world.getBilling().getRateCardName();
        await this.world.page.waitForTimeout(2000);
        await this.world.page.waitForTimeout(1000);
        await this.world.page.getByRole('button', {name: 'Filters', exact: true}).click();
        await this.world.page.getByRole('combobox', {name: 'Brand'}).click();
        await this.world.page.getByRole('option', {name: `${brand}`}).click();
        await this.world.page.getByRole('button', {name: 'Search'}).click();
        await this.scrollToEnd();
        await this.world.page.waitForTimeout(1000);
        await this.world.page.locator('[data-field="rateCardName"]').filter({hasText: `${rateCardName}`}).locator('..').getByTestId(billing_selectors.deleteIcon).click();
        await this.world.page.getByRole('button', {name: billing_selectors.deleteBtn}).click();
        await expect(this.world.page.getByText(billing_selectors.deleteRateCard)).toBeVisible({timeout: 20000});
        console.log(`🗑️ RateCard ${rateCardName} deleted successfully`);
        this.world.getBilling().setRateCardName(undefined);
    }

    async createRateFee(dataTable: DataTable) {
        const data = dataTable.hashes();
        for (const row of data) {
            const addService: string | undefined = row["addService"];
            const rateFeeName = `Automation_RF_ ${new Date().getTime()}`;
            const feeDisplayName = `Automation_Display_${new Date().getTime()}`;
            const notes = row["Notes"];
            const feeAmount = row["FeeAmount"];
            const today = new Date();
            const todayUTCDate = new Date(Date.UTC(today.getFullYear(), today.getMonth(), today.getDate()));
            const startDate = `${(todayUTCDate.getMonth() + 1).toString().padStart(2, '0')}/${todayUTCDate
                .getDate()
                .toString()
                .padStart(2, '0')}/${todayUTCDate.getFullYear()}`;
            const tomorrowUTCDate = new Date(Date.UTC(today.getFullYear(), today.getMonth(), today.getDate() + 1));
            const endDate = `${(tomorrowUTCDate.getMonth() + 1).toString().padStart(2, '0')}/${tomorrowUTCDate
                .getDate()
                .toString()
                .padStart(2, '0')}/${tomorrowUTCDate.getFullYear()}`;
            await this.world.page.waitForTimeout(2000)
            await expect(this.world.page.getByRole('button', { name: 'Create Rate Fee' })).toBeVisible();
            await this.world.page.getByRole('button', {name: billing_selectors.createRateFee}).click()
            await this.world.page.getByRole('textbox', {name: billing_selectors.rateFeeName}).click()
            await this.world.page.getByRole('textbox', {name: billing_selectors.rateFeeName}).fill(rateFeeName)
            await this.world.page.getByRole('textbox', {name: billing_selectors.rateCardDisplayName}).click();
            await this.world.page.getByRole('textbox', {name: billing_selectors.rateCardDisplayName}).fill(feeDisplayName);
            await this.world.page.locator(billing_selectors.rateFeeAmount).fill(feeAmount);
            await this.world.page.getByRole('combobox', {name: billing_selectors.feeType}).click()
            await this.world.page.getByRole('option', {name: 'Flat'}).click()
            await this.world.page.getByRole('textbox', {name: billing_selectors.startDate}).click()
            await this.world.page.getByRole('textbox', {name: billing_selectors.startDate}).fill(startDate)
            await this.world.page.getByRole('textbox', {name: billing_selectors.endDate}).click()
            await this.world.page.getByRole('textbox', {name: billing_selectors.endDate}).fill(endDate)
            await this.world.page.getByRole('textbox', {name: billing_selectors.addNotes}).click();
            await this.world.page.getByRole('textbox', {name: billing_selectors.addNotes}).fill(notes);
            if (addService !== "false") {
                await this.world.page.getByRole('checkbox', {name: billing_selectors.activeToggle}).check();
            }
            await this.world.page.getByRole('button', {name: billing_selectors.createBtn}).click();
            await expect(this.world.page.getByText(`Rate card fee created successfully!`)).toBeVisible({timeout: 20000});
            console.log(`✅ RateFee ${rateFeeName} created successfully`);
            this.world.getBilling().setRateFeeName(rateFeeName);
            this.world.getBilling().setRateFeeDisplayName(feeDisplayName);
            this.world.getBilling().setRateFeeAmount(Number(feeAmount));
            this.world.getBilling().setRateFeeStartDate(startDate);
            this.world.getBilling().setRateFeeEndDate(endDate);
            this.world.getBilling().setRateFeeNotes(notes);
        }
    }

    async updateRateFee(dataTable: DataTable) {
        const data = dataTable.hashes()[0];
        const updatedNotes = data["UpdatedNotes"];
        const rateFeeName = this.world.getBilling().getRateFeeName();
        await this.world.page.locator('[data-field="rateCardFeeName"]').filter({hasText: `${rateFeeName}`}).locator('..').getByTestId(billing_selectors.editIcon).click();
        await this.world.page.getByRole('textbox', {name: billing_selectors.addNotes}).click();
        await this.world.page.getByRole('textbox', {name: billing_selectors.addNotes}).fill(updatedNotes);
        await this.world.page.getByRole('button', {name: billing_selectors.saveBtn}).click();
        await expect(this.world.page.getByText(billing_selectors.rateFeeUpdateSuccessMessage)).toBeVisible({timeout: 20000});
        console.log(`✅ RateFee ${rateFeeName} updated successfully`);
        this.world.getBilling().setRateFeeNotes(updatedNotes);
    }

    async deleteRateFee() {
        const rateFeeName = this.world.getBilling().getRateFeeName();
        await this.world.page.locator('[data-field="rateCardFeeName"]').filter({hasText: `${rateFeeName}`}).locator('..').getByTestId(billing_selectors.deleteIcon).click();
        await this.world.page.getByRole('button', {name: billing_selectors.deleteBtn}).click();
        await expect(this.world.page.getByText(billing_selectors.rateFeeDeleteSuccessMessage)).toBeVisible({timeout: 20000});
        console.log(`🗑️ RateFee ${rateFeeName} deleted successfully`);
        this.world.getBilling().setRateFeeName(undefined);
    }

    brandselection(brandName: string): Promise<void> {
        return Promise.resolve(undefined);
    }

    generateReport(): void {
    }

    async verifyRateCard(action: string): Promise<void> {
        const page = this.world.page;
        console.log(`🔍 Verifying rate card ${action}`);
        const brand = this.world.getBilling().getBrand();
        const rateCardName = this.world.getBilling().getRateCardName();
        //Filter 
        await page.waitForTimeout(2000);
        await page.getByRole('button', {name: 'Filters', exact: true}).click();
        await page.getByRole('combobox', {name: 'Brand'}).click();
        await page.getByRole('option', {name: brand}).click();
        await page.getByRole('button', {name: 'Search'}).click();
        await page.waitForTimeout(3000);
        await this.scrollToEnd();
        let titleLocator: Locator;
        try {
            switch (action.toLowerCase()) {
                case 'created':
                    await page.waitForTimeout(2000);
                    titleLocator = page.locator(`[data-field="rateCardName"] [title="${rateCardName}"]`);
                    await expect(titleLocator).toBeVisible({timeout: 10000});
                    console.log(`✅ Found rate card using title attribute: ${rateCardName}`);
                    break;
                case 'updated':
                    await page.waitForTimeout(2000);
                    titleLocator = page.locator(`[data-field="rateCardName"] [title="${rateCardName}"]`);
                    await expect(titleLocator).toBeVisible({timeout: 10000});
                    console.log(`✅ Found updated rate card using title attribute: ${rateCardName}`);
                    break;
                case 'deleted':
                    await page.waitForTimeout(2000);
                    await page.waitForTimeout(2000);
                    titleLocator = page.locator(`[data-field="rateCardName"] [title="${rateCardName}"]`);
                    await expect(titleLocator).toHaveCount(0, {timeout: 20000});
                    console.log(`✅ Rate card deleted successfully`);
                    break;
            }
            console.log(`✅ Rate card ${action} verification successful`);
        } catch (error) {
            console.error(`❌ Error verifying rate card ${action}:`, error);
            throw error;
        }
    }

    async verifyRateFee(action: string): Promise<void> {
        const page = this.world.page;
        console.log(`🔍 Verifying rate fee ${action}`);
        try {
            const rateCardFeeName = this.world.getBilling().getRateFeeName();
            const notes = this.world.getBilling().getRateFeeNotes();
            switch (action.toLowerCase()) {
                case 'created':
                await expect(page.locator('[data-field="rateCardFeeName"]').filter({hasText: `${rateCardFeeName}`})).toBeVisible({timeout: 20000});
                await expect(page.locator('[data-field="notes"]').filter({hasText: `${notes}`})).toBeVisible({timeout: 20000});
                break;
            case 'updated':
                await expect(page.locator('[data-field="rateCardFeeName"]').filter({hasText: `${rateCardFeeName}`})).toBeVisible({timeout: 20000});
                await expect(page.locator('[data-field="notes"]').filter({hasText: `${notes}`})).toBeVisible({timeout: 20000});
                break;
            case 'deleted':
                await page.waitForTimeout(2000);
                await expect(page.locator('[data-field="rateCardFeeName"]').filter({hasText: `${rateCardFeeName}`})).not.toBeVisible({timeout: 20000});
                break;
            }
            console.log(`✅ Rate fee ${action} verification successful`);            
        } catch (error) {
            console.error(`❌ Error verifying rate fee ${action}:`, error);
            throw error;
        }
    }
}

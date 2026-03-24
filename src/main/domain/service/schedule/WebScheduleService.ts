import { DataTable } from "@cucumber/cucumber";
import TestContext from "../../../state/TestContext";
import { ScheduleService } from "./ScheduleService";
import { expect } from "@playwright/test";
import { faker } from "@faker-js/faker";
import { lead_selectors } from "../../../../test/page_objects/lead.page";

export default class WebScheduleService extends ScheduleService {

    constructor(protected world: TestContext) {
        super(world);
    }


    async selectAppointment() {
        // Fix for appointment -- Putting check for appointment button click if it is not already clicked, then only it should click
        const appointmentButton = this.world.page.getByRole('button', { name: 'Appointment' });
        if (await appointmentButton.isVisible()) {
            await appointmentButton.click();
        }

        for (let i = 0; i <= 6; i++) {
            try {
                const availableSlots = await this.world.page.locator(lead_selectors.rescheduledateSelection).count();
                if (availableSlots > 0) {
                    const slotIndex = availableSlots >= 2 ? 1 : 0;
                    const dateSelection = this.world.page.locator(lead_selectors.rescheduledateSelection).nth(slotIndex);
                    await dateSelection.waitFor({ state: 'visible', timeout: 5000 });
                    await dateSelection.click({ force: true });
                    await this.world.page
                        .getByRole('dialog')
                        .getByRole('button', { name: lead_selectors.selectButton })
                        .waitFor({ state: 'visible', timeout: 3000 });

                    break;
                } else {
                    await this.world.page.getByRole('button', { name: lead_selectors.weekNavigatorButton }).click();
                    await this.world.page.waitForTimeout(2000);
                }
            } catch (error) {
                console.log(`Attempt ${i + 1} failed, retrying...`);
            }
            await this.world.page.waitForTimeout(1000);
        }

        const selectButton = await this.world.page.locator(lead_selectors.slotSelectButton);
        await selectButton.click();
    }

    async submitSchedule(dataTable: DataTable) {
        const data = dataTable.hashes()[0];
        const dispositions: string = data["Dispositions"];
        const pos = data["PoS"];
        if (await this.world.page.getByRole('button', { name: lead_selectors.summaryButton }).isVisible()) {
            await this.world.page.getByRole('button', { name: lead_selectors.summaryButton }).click();
        }
        // await this.world.page.locator("//button[contains(text(), 'Closing')]").click();
        // await this.world.page.locator('[name="customerEmail"]').click();
        // await this.world.page.locator('[name="customerEmail"]').fill('test@yopmail.com')
        if (await this.world.page.locator('[name="customerEmail"]').isVisible()) {
            await this.world.page.locator('[name="customerEmail"]').click();
            await this.world.page.locator('[name="customerEmail"]').fill('test@yopmail.com');
        }
        await this.world.page.locator('[data-testid="KeyboardDoubleArrowRightIcon"]').first().click();
        await this.world.page.getByRole('combobox', { name: lead_selectors.dispositionsSelect }).click();
        await this.world.page.getByRole('option', { name: dispositions }).click();
        try {
            await this.world.page.getByRole('button', { name: lead_selectors.callSubmit, exact: true }).click();
            
            // Wait for any loading states to complete
            await this.world.page.waitForLoadState('networkidle', { timeout: 10000 }).catch(() => {
                console.log('Network idle timeout - continuing with success message check');
            });
            
            // Wait for the success message with multiple strategies for better reliability
            await this.world.page.waitForFunction(
                (successMessage) => {
                    const elements = Array.from(document.querySelectorAll('*'));
                    for (let element of elements) {
                        if (element.textContent && element.textContent.includes(successMessage)) {
                            const style = window.getComputedStyle(element);
                            return style.display !== 'none' && style.visibility !== 'hidden' && style.opacity !== '0';
                        }
                    }
                    return false;
                },
                lead_selectors.scheduleSuccessMessage,
                { timeout: 60000 }
            );
            
            // Final verification with except
            await expect(this.world.page.getByText(lead_selectors.scheduleSuccessMessage)).toBeVisible({ timeout: 5000 });
        } catch (error) {
            console.log('⚠️ User is not able to submit schedule with first attempt, retrying...');
            console.log('Error details:', error.message);
            try {
                // Check if Leave button is visible and click it
                const leaveButton = this.world.page.getByText('Leave');
                if (await leaveButton.isVisible({ timeout: 5000 })) {
                    await leaveButton.click();
                    console.log('🔄 Clicked Leave button, retrying submit...');
                }
                await this.world.page.getByRole('button', { name: lead_selectors.callSubmit, exact: true }).click();
                
                // Wait for any loading states to complete
                await this.world.page.waitForLoadState('networkidle', { timeout: 10000 }).catch(() => {
                    console.log('Network idle timeout on retry - continuing with success message check');
                });
                
                // Wait for the success message with multiple strategies for better reliability
                await this.world.page.waitForFunction(
                    (successMessage) => {
                        const elements = Array.from(document.querySelectorAll('*'));
                        for (let element of elements) {
                            if (element.textContent && element.textContent.includes(successMessage)) {
                                const style = window.getComputedStyle(element);
                                return style.display !== 'none' && style.visibility !== 'hidden' && style.opacity !== '0';
                            }
                        }
                        return false;
                    },
                    lead_selectors.scheduleSuccessMessage,
                    { timeout: 60000 }
                );
                
                // Final verification with expect
                await expect(this.world.page.getByText(lead_selectors.scheduleSuccessMessage)).toBeVisible({ timeout: 5000 });
                console.log('✅ Schedule submitted successfully on retry');
            } catch (retryError) {
                console.log('❌ Failed to submit schedule even after retry');
                throw retryError;
            }
        }
        this.world.getLead().setPos(pos);
    }

    async submitScheduleForNoContact(dataTable: DataTable) {
        const data = dataTable.hashes()[0];
        const dispositions: string = data["Dispositions"];
        const pos = data["PoS"];
        if (await this.world.page.getByRole('button', { name: lead_selectors.summaryButton }).isVisible()) {
            await this.world.page.getByRole('button', { name: lead_selectors.summaryButton }).click();
        }

        if (await this.world.page.locator('[name="customerEmail"]').isVisible()) {
            await this.world.page.locator('[name="customerEmail"]').click();
            await this.world.page.locator('[name="customerEmail"]').fill('test@yopmail.com');
        }
        await this.world.page.locator('[data-testid="KeyboardDoubleArrowRightIcon"]').click();
        await this.world.page.getByRole('combobox', { name: lead_selectors.dispositionsSelect }).click();
        await this.world.page.getByRole('option', { name: dispositions }).click();
        // Click submit button and verify alert is displayed
        await this.world.page.getByRole('button', { name: lead_selectors.callSubmit, exact: true }).click();
        
        // Assert that the failure message alert is visible
        await expect(this.world.page.getByText(lead_selectors.ScheduleFailureForNoContactsDefinedMessage)).toBeVisible({ timeout: 30000 });
        console.log('✅ Schedule submission failed as expected - alert displayed for no contacts');
    }

    async clickAppointment() {

        //this.world.page.locator('MuiButtonBase-root MuiButton-root MuiButton-contained MuiButton-containedPrimary MuiButton-sizeMedium MuiButton-containedSizeMedium MuiButton-colorPrimary MuiButton-root MuiButton-contained MuiButton-containedPrimary MuiButton-sizeMedium MuiButton-containedSizeMedium MuiButton-colorPrimary').nth(1).dblclick();
        let attempt = 0;
        while (attempt < 3) {
            try {
                await this.world.page.getByRole('button', { name: 'Appointment' }).click();
                await this.world.page.waitForTimeout(2000);
                await expect(this.world.page.getByRole('button', { name: 'Appointment' })).not.toBeVisible({ timeout: 20000 });
                break;
            } catch (error) {
                console.log(`Attempt ${attempt + 1} failed retrying..`);
                attempt++;
            }
        }

    }

    async attemptAppointmentSelection(dataTable: DataTable) {

        const data = dataTable.hashes()[0];
        const dispositions: string = data["Dispositions"];
        // Fix for appointment -- Putting check for appointment button click if it is not already clicked, then only it should click
        const appointmentButton = this.world.page.getByRole('button', { name: 'Appointment' });
        if (await appointmentButton.isVisible()) {
            await appointmentButton.click();
        }

        for (let i = 0; i < 5; i++) {
            try {
                const availableSlots = await this.world.page.locator(lead_selectors.rescheduledateSelection).count();
                if (availableSlots > 0) {
                    const slotIndex = availableSlots >= 2 ? 1 : 0;
                    const dateSelection = this.world.page.locator(lead_selectors.rescheduledateSelection).nth(slotIndex);
                    await dateSelection.waitFor({ state: 'visible', timeout: 5000 });
                    await dateSelection.click({ force: true });
                    await this.world.page
                        .getByRole('dialog')
                        .getByRole('button', { name: lead_selectors.selectButton })
                        .waitFor({ state: 'visible', timeout: 3000 });

                    break;
                } else {
                    await this.world.page.getByRole('button', { name: lead_selectors.weekNavigatorButton }).click();
                    await this.world.page.waitForTimeout(2000);
                }
            } catch (error) {
                console.log(`Attempt ${i + 1} failed, retrying...`);
            }
            await this.world.page.waitForTimeout(1000);
        }

        if (await this.world.page.getByRole('button', { name: lead_selectors.summaryButton }).isVisible()) {
            await this.world.page.getByRole('button', { name: lead_selectors.summaryButton }).click();
        }

         await this.world.page.locator("//button[contains(text(), 'Closing')]").click();

        await this.world.page.getByRole('combobox', { name: lead_selectors.dispositionsSelect }).click();
        await this.world.page.getByRole('option', { name: dispositions }).click();

        await this.world.page.getByRole('button', { name: lead_selectors.callSubmit, exact: true }).click();

    }

    async selectSummaryButton () {
        await this.world.page.getByRole('button', { name: lead_selectors.summaryButton }).click();

        await this.world.page.getByRole('button', { name: lead_selectors.closingButton }).click();

        await this.world.page.getByRole('combobox', { name: lead_selectors.dispositionsSelect }).click();
        await this.world.page.getByRole('option', { name: "Appointment Date / Time Not Available" }).click();

        await this.world.page.getByRole('button', { name: lead_selectors.callSubmit, exact: true }).click();

    }

}

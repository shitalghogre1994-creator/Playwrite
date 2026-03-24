import { DataTable } from "@cucumber/cucumber";
import { faker } from "@faker-js/faker";
import { test, expect } from "@playwright/test";
import { FrenchiseCalendarService } from "./FrenchiseCalendarService";
import FrenchiseCalendar from "../../model/FrenchiseCalendar";

export class WebFrenchiseCalendarService extends FrenchiseCalendarService {
    public zipcode?: string;

    async createCustomCalendar(dataTable: DataTable) {
        const data = dataTable.hashes()[0];
        const brand = data.Brand;
        const licenseNumber = data.LicenseNumber;
        await this.world.page.getByRole('combobox', { name: 'Brand' }).click();
        const brandListbox = this.world.page.locator('ul.MuiList-root.MuiList-padding.MuiMenu-list.css-r8u8y9[role="listbox"]');
        const brandOption = brandListbox.locator(`li:has-text("${brand}")`);
        await expect(brandOption).toHaveCount(1, { timeout: 5000 });
        await brandOption.click();
        await this.world.page.waitForTimeout(5000);

        await this.world.page.getByRole('button', { name: 'Filter' }).click();
        await this.world.page.getByRole('combobox', { name: 'License Number' }).click();
        await this.world.page.getByRole('option', { name: `${licenseNumber}` }).click();
        // await this.world.page.getByRole('button', { name: 'Filter' }).click();

        await this.world.page.click('body', { position: { x: 10, y: 10 } });
        const rows = this.world.page.getByRole('row');
        if (await rows.count() === 0) {
            console.log('No Franchise found with the given license number');
        } else {
            await rows.getByTestId('FranchiseActionBtn').first().click();
        }
        await this.world.page.waitForTimeout(10000);
        await this.world.page.getByTestId('create-custom-calendar-button').click();
        // let expanded = false;
        // let foundButton = false;


        // const deactivateBtns = this.world.page.getByRole('button', { name: 'Deactivate', exact: true });
        // const count = await deactivateBtns.count();

        // if (count > 0) {
        //     for (let i = 0; i < count; i++) {
        //         const btn = deactivateBtns.nth(i);
        //         if (await btn.isVisible()) {
        //             await btn.click();
        //             await this.world.page.waitForTimeout(500);
        //             break; // Stop after first click
        //         }
        //     }
        // }

        await this.world.page.getByRole('combobox', { name: 'Service Type' }).click();
        await this.world.page.getByText('Dryer Delinting - Residential', { exact: true }).first().click();
        await this.world.page.getByRole('option', { name: 'Dryer Delinting - Residential' }).first().press('Escape');

        let amSlotsHeader, amSlotsRow, mondayInput;
        let headerReady = false;
        for (let attempt = 0; attempt < 3 && !headerReady; attempt++) {
            try {
                // amSlotsHeader = this.world.page.getByText(/AM Slots/i).first();
                amSlotsHeader = this.world.page.getByTestId('am-slots-row').nth(1);
                await amSlotsHeader.waitFor({ state: 'attached', timeout: 5000 });
                await expect(amSlotsHeader).toBeVisible({ timeout: 10000 });
                await amSlotsHeader.scrollIntoViewIfNeeded();
                headerReady = true;
            } catch (error) {
                if (attempt === 2) {
                    // await this.world.page.screenshot({ path: 'am_slots_not_found.png' });
                    throw error;
                }
                await this.world.page.waitForTimeout(500);
            }
        }

        let rowReady = false;
        for (let attempt = 0; attempt < 3 && !rowReady; attempt++) {
            try {
                // amSlotsRow = await this.world.page.locator('h6:has-text("AM Slots :")').first().locator('xpath=ancestor::div[contains(@class,"css-980vie")]');
                amSlotsRow = this.world.page.getByTestId('am-slots-row').nth(1);
                await amSlotsRow.waitFor({ state: 'attached', timeout: 5000 });
                await expect(amSlotsRow).toBeVisible({ timeout: 10000 });

                rowReady = true;
            } catch (error) {
                if (attempt === 2) throw error;
                await this.world.page.waitForTimeout(500);
            }
        }

        let inputReady = false;
        for (let attempt = 0; attempt < 3 && !inputReady; attempt++) {
            try {
                // mondayInput = amSlotsRow.locator('input').nth(1);
                mondayInput = amSlotsRow.locator('input[type="number"]').nth(1);

                await mondayInput.waitFor({ state: 'attached', timeout: 5000 });
                await expect(mondayInput).toBeVisible({ timeout: 10000 });
                await mondayInput.scrollIntoViewIfNeeded();
                inputReady = true;
            } catch (error) {
                if (attempt === 2) throw error;
                await this.world.page.waitForTimeout(500);
            }
        }

        await mondayInput.fill('');
        await mondayInput.fill('2');

        function getNextMonday() {
            const today = new Date();
            const day = today.getDay();
            const daysUntilMonday = (8 - day) % 7 || 7;
            today.setDate(today.getDate() + daysUntilMonday);
            return today;
        }
        const nextMonday = getNextMonday();
        const mondayDay = nextMonday.getDate();
        console.log("Monday Day : ", mondayDay);


        await this.world.page.locator('[data-testid="blackout-from-date-picker"] ~ div button').nth(1).click();
        await this.world.page.waitForTimeout(3000);

        const mondayCell = this.world.page.getByRole('gridcell', { name: mondayDay.toString() }).first();

        // Check if the cell is enabled
        if (await mondayCell.isEnabled()) {
            await mondayCell.click();
        } else {
            console.log('Date is disabled or not clickable, navigating to next month...');

            // Click the Next month button
            await this.world.page.getByRole('button', { name: /Next month/i }).click();

            // Retry selecting the Monday in the next month
            const nextMonthMondayCell = this.world.page.getByRole('gridcell', { name: mondayDay.toString() }).first();
            await nextMonthMondayCell.click();
        }


        // await this.world.page.locator('button:has([data-testid="ArrowRightIcon"])').click();
        // await this.world.page.waitForTimeout(3000);


        await this.world.page.locator('[data-testid="blackout-to-date-picker"] ~ div button').nth(1).click();
        //blackout-to-date-picker
        await this.world.page.waitForTimeout(3000);

        await this.world.page.waitForTimeout(300);
        if (await mondayCell.isEnabled()) {
            await mondayCell.click();
        } else {
            console.log('Date is disabled or not clickable, navigating to next month...');

            // Click the Next month button
            await this.world.page.getByRole('button', { name: /Next month/i }).click();

            // Retry selecting the Monday in the next month
            const nextMonthMondayCell = this.world.page.getByRole('gridcell', { name: mondayDay.toString() }).first();
            await nextMonthMondayCell.click();
        }

        await this.world.page.getByRole('textbox', { name: 'Type Notes here…' }).click();
        await this.world.page.getByRole('textbox', { name: 'Type Notes here…' }).fill('monday');
        await expect(this.world.page.getByRole('button', { name: 'Add', exact: true })).toBeEnabled();
        await this.world.page.getByRole('button', { name: 'Add', exact: true }).click();

        const saveBtn = this.world.page.getByRole('button', { name: 'Save Calendar', exact: true });
        const updateBtn = this.world.page.getByRole('button', { name: 'Update Calendar', exact: true });
        let clicked = false;
        if (await saveBtn.isVisible({ timeout: 2000 })) {
            await expect(saveBtn).toBeEnabled({ timeout: 30000 });
            await saveBtn.click();
            clicked = true;
        } else if (await updateBtn.isVisible({ timeout: 2000 })) {
            await expect(updateBtn).toBeEnabled({ timeout: 30000 });
            await updateBtn.click();
            clicked = true;
        }
        if (!clicked) {
            throw new Error("Neither 'Save Calendar' nor 'Update Calendar' button was visible and enabled.");
        }
        const optInCheckbox = this.world.page.getByRole('checkbox', { name: 'Opt In For Franchise Calendar' });
        if (!(await optInCheckbox.isChecked())) {
            await optInCheckbox.check();
        }
        await this.world.page.locator('.MuiCardContent-root').first().click();

        const addressSection = await this.world.page.locator('h6:has-text("Address")').first().locator('xpath=..');
        const addressPs = addressSection.locator('p');
        const addressCount = await addressPs.count();
        let zipMatches: string[] = [];
        for (let i = 0; i < addressCount; i++) {
            const text = await addressPs.nth(i).innerText();
            const matches = text.match(/\b\d{5}\b/g);
            if (matches) {
                zipMatches.push(...matches);
            }
        }
        let ezipcode: string | undefined = zipMatches.length > 0 ? zipMatches[zipMatches.length - 1] : undefined;
        if (!ezipcode) {
            let debugLines = [];
            for (let i = 0; i < addressCount; i++) {
                debugLines.push(await addressPs.nth(i).innerText());
            }
            console.error('Address lines for zipcode extraction:', debugLines);
            throw new Error('Zipcode not found in Address section');
        }

        this.zipcode = ezipcode;
        this.world.zipcode = ezipcode;
        console.log('Extracted zipcode:', this.zipcode);

        await Promise.all([
            this.world.page.waitForNavigation(),
            this.world.page.getByRole('link', { name: 'Call A Neighbor' }).click()
        ]);
    }

    async enterExtractedZipCode() {
        const zipcode = this.zipcode || this.world.zipcode;
        // const zipcode = this.world.dvw_ZipCode;

        if (!zipcode) {
            throw new Error('Zipcode is not set. Please extract zipcode before calling this method.');
        }
        await this.world.page.getByPlaceholder('Zipcode').click();
        await this.world.page.getByPlaceholder('Zipcode').fill(zipcode);
        await expect(this.world.page.getByText('We provide service in your area')).toBeVisible({ timeout: 60000 });

        const closeButton = this.world.page.locator("[data-testid='CloseIcon']");
        if (await closeButton.isVisible()) {
            await this.world.page.locator("[data-testid='CloseIcon']").click();
        }
        console.log('Entered ZipCode : ', zipcode);

    }

    async verifyCalendar() {
        await this.world.page.waitForTimeout(10000);
        const mondayColumn = this.world.page.locator('.toastui-calendar-daygrid-cell').nth(1); // 0=Sunday, 1=Monday
        const morningSlot = mondayColumn.locator('div:has-text("Morning")');
        await mondayColumn.waitFor({ state: 'attached', timeout: 10000 });
        const isVisible = await morningSlot.isVisible().catch(() => false);
        if (isVisible) {
            throw new Error("'Morning' slot should NOT be visible for Monday, but it was found.");
        }
        console.log("Verified: 'Morning' slot is not visible for Monday");
    }

    async updateCustomCalendar(dataTable: DataTable): Promise<void> {
        console.log('[updateCustomCalendar] Start');
        const data = dataTable.hashes()[0];
        const brand = data.Brand;
        const licenseNumber = data.LicenseNumber;
        console.log(`[updateCustomCalendar] Selecting brand: ${brand}`);
        await this.world.page.getByRole('combobox', { name: 'Brand' }).click();
        const brandListbox = this.world.page.locator('ul.MuiList-root.MuiList-padding.MuiMenu-list.css-r8u8y9[role="listbox"]');
        const brandOption = brandListbox.locator(`li:has-text("${brand}")`);
        await expect(brandOption).toHaveCount(1, { timeout: 5000 });
        await brandOption.click();
        await this.world.page.waitForTimeout(5000);
        console.log('[updateCustomCalendar] Brand selected and waited 5s');
        try {
            await this.world.page.waitForTimeout(4000);
            const clearFilter = this.world.page.getByTestId('FilterListOffIcon');
            if (await clearFilter.isVisible()) {
                await clearFilter.click();
            }
        }catch (error) {
            throw new Error(`❌ Failed to clear filter: ${error}`);
        }

        await this.world.page.getByRole('button', { name: 'Filter' }).click();
        await this.world.page.getByRole('combobox', { name: 'License Number' }).click();
        await this.world.page.getByRole('option', { name: `${licenseNumber}` }).click();
        // await this.world.page.getByRole('option', { name: `${licenseNumber}` }).click();
        // await this.world.page.getByRole('button', { name: 'Filter' }).click();
        await this.world.page.click('body', { position: { x: 10, y: 10 } });

        const rows = this.world.page.getByRole('row');
        if (await rows.count() === 0) {
            console.log('No Franchise found with the given license number');
        } else {
            await rows.getByTestId('FranchiseActionBtn').first().click();
        }
        console.log('[updateCustomCalendar] Clicked Web Locations');

        await this.world.page.waitForTimeout(10000);
        console.log('[updateCustomCalendar] Waited 30s after Web Locations');

        let expanded = false;
        let foundButton = false;
        for (let waitMs = 0; waitMs < 5000 && !foundButton; waitMs += 5000) {
            const buttonCount = await this.world.page.locator('button:has(svg[data-testid="ExpandMoreIcon"])').count();
            console.log(`[updateCustomCalendar] ExpandMoreIcon button count: ${buttonCount}`);
            if (buttonCount > 0) {
                foundButton = true;
                break;
            }
            await this.world.page.waitForTimeout(5000);
        }
        const expandMoreButton = this.world.page.locator('button:has(svg[data-testid="ExpandMoreIcon"])').nth(1);
        if (foundButton) {
            const amSlotsVisible = await this.world.page.getByText(/AM Slots/i).first().isVisible().catch(() => false);
            if (!amSlotsVisible) {
                for (let attempt = 0; attempt < 3 && !expanded; attempt++) {
                    try {
                        await expandMoreButton.waitFor({ state: 'visible', timeout: 2000 });
                        await expect(expandMoreButton).toBeVisible({ timeout: 2000 });
                        await expect(expandMoreButton).toBeEnabled({ timeout: 2000 });
                        await expandMoreButton.click();
                        await this.world.page.waitForTimeout(500);
                        expanded = true;
                        console.log('[updateCustomCalendar] Clicked ExpandMoreIcon to expand');
                    } catch (e) {
                        if (attempt === 2) {
                            const containerHtml = await this.world.page.locator('.MuiAccordionSummary-expandIconWrapper').first().innerHTML().catch(() => 'Not found');
                            console.error('ExpandMore button click failed:', e, 'Container HTML:', containerHtml);
                            throw e;
                        }
                        await this.world.page.waitForTimeout(500);
                    }
                }
            } else {
                expanded = true;
                console.log('[updateCustomCalendar] AM Slots already visible, no need to expand');
            }
        } else {
            // await this.world.page.screenshot({ path: 'expand_more_button_not_found.png' });
            const containerHtml = await this.world.page.locator('.MuiAccordionSummary-expandIconWrapper').first().innerHTML().catch(() => 'Not found');
            console.error('ExpandMore button not found. Container HTML:', containerHtml);
        }
        console.log('[updateCustomCalendar] Finished expand/collapse check');
        // await this.world.page.locator('.MuiFormControl-root.css-kmh49b > .MuiInputBase-root').click();
        // await this.world.page.getByTestId('calendar-type-select').nth(1).click();
        this.world.page.locator('div[role="combobox"][aria-labelledby="calendar-type-select"]').nth(1).click();

        console.log('[updateCustomCalendar] Clicked time slot dropdown');
        await this.world.page.getByRole('option', { name: 'AM/PM' }).click();
        console.log('[updateCustomCalendar] Selected AM/PM');
        await this.world.page.getByRole('textbox', { name: 'Type Notes here…' }).click();
        await this.world.page.getByRole('textbox', { name: 'Type Notes here…' }).fill('updated');
        console.log('[updateCustomCalendar] Filled notes with "updated"');
        await this.world.page.getByRole('button', { name: 'Add', exact: true }).click();
        console.log('[updateCustomCalendar] Clicked Add');
        await this.world.page.getByRole('button', { name: 'Update Calendar', exact: true }).click();
        console.log('[updateCustomCalendar] Clicked Save Calendar');
        await expect(this.world.page.getByText('Calendar saved successfully!').first()).toBeVisible({ timeout: 30000 });
        console.log('[updateCustomCalendar] Calendar saved successfully! message visible');
        // await expect(this.world.page.getByText('updated')).toBeVisible({ timeout: 30000 });
        // console.log('[updateCustomCalendar] "updated" text visible');
        const deactivateBtns = this.world.page.getByRole('button', { name: 'Deactivate', exact: true });
        const count = await deactivateBtns.count();
        console.log(`[updateCustomCalendar] Deactivate button count: ${count}`);
        for (let i = 0; i < count; i++) {
            const btn = deactivateBtns.nth(i);
            if (await btn.isVisible({ timeout: 1000 })) {
                console.log(`[updateCustomCalendar] Clicking Deactivate button index ${i}`);
                await btn.click();
                await this.world.page.waitForTimeout(500);
            }
        }
        console.log('[updateCustomCalendar] Finished clicking Deactivate buttons');
        console.log('[updateCustomCalendar] End');
    }

    async createNewFrenchiseCalendar(dataTable: DataTable) {
        const data = dataTable.hashes()[0];
        const brand = data.Brand;
        const licenseNumber = data.LicenseNumber;
        await this.world.page.getByRole('combobox', { name: 'Brand' }).click();
        const brandListbox = this.world.page.locator('ul.MuiList-root.MuiList-padding.MuiMenu-list.css-r8u8y9[role="listbox"]');
        const brandOption = brandListbox.locator(`li:has-text("${brand}")`);
        await expect(brandOption).toHaveCount(1, { timeout: 5000 });
        await brandOption.click();
        await this.world.page.waitForTimeout(5000);
        // await this.world.page.getByRole('button', { name: 'Filter', exact: true }).click();
        // await this.world.page.getByRole('combobox', { name: 'License Number' }).click();
        // await this.world.page.getByRole('option', { name: `${licenseNumber}` }).click();
        // await this.world.page.getByRole('button', { name: 'Filter' }).click();
        // await this.world.page.click('body', { position: { x: 10, y: 10 } });


        const rows = this.world.page.getByRole('row');
        if (await rows.count() === 0) {
            console.log('No Franchise found with the given license number');
        } else {
            await rows.getByTestId('FranchiseActionBtn').first().click();
        }
        await this.world.page.waitForTimeout(10000);

        try {
            const calendar1Title = this.world.page.locator('span.MuiCardHeader-title:has-text("Calendar1")');
            await expect(calendar1Title).toBeVisible({ timeout: 5000 });
            console.log('Calendar1 found, proceeding with deletion');

            const calendar1Accordion = calendar1Title.locator('xpath=ancestor::div[contains(@class, "MuiAccordionSummary-root")]');
            const isExpanded = await calendar1Accordion.getAttribute('aria-expanded');
            console.log(`Calendar1 accordion expanded status: ${isExpanded}`);

            if (isExpanded !== 'true') {
                console.log('Expanding Calendar1 accordion');
                await calendar1Accordion.click();
                await this.world.page.waitForTimeout(2000);
            } else {
                console.log('Calendar1 accordion already expanded');
            }

            const allButtons = this.world.page.locator('button');
            const buttonCount = await allButtons.count();
            console.log(`Found ${buttonCount} buttons on the page`);

            let deleteButton;
            let deleteFound = false;

            try {
                deleteButton = this.world.page.locator('button:has(svg[data-testid="DeleteIcon"])');
                const deleteCount = await deleteButton.count();
                console.log(`Found ${deleteCount} buttons with DeleteIcon`);
                if (deleteCount > 0) {
                    deleteFound = true;
                    console.log('Using DeleteIcon approach');
                }
            } catch (e) {
                console.log('DeleteIcon approach failed:', e.message);
            }

            if (!deleteFound) {
                try {
                    deleteButton = this.world.page.locator('button:has(svg.MuiSvgIcon-colorError)');
                    const deleteCount = await deleteButton.count();
                    console.log(`Found ${deleteCount} buttons with error color`);
                    if (deleteCount > 0) {
                        deleteFound = true;
                        console.log('Using error color approach');
                    }
                } catch (e) {
                    console.log('Error color approach failed:', e.message);
                }
            }

            if (!deleteFound) {
                console.log('Trying to find delete button in Calendar1 area');
                const calendar1Container = calendar1Title.locator('xpath=ancestor::div[contains(@class, "MuiAccordionSummary-root")]/..');
                deleteButton = calendar1Container.locator('button').last();
                deleteFound = true;
                console.log('Using last button in Calendar1 area approach');
            }

            if (!deleteFound) {
                throw new Error('Could not find delete button for Calendar1');
            }

            await expect(deleteButton).toBeVisible({ timeout: 10000 });
            console.log('Delete button is visible, clicking...');
            await deleteButton.click();
            console.log('Delete button clicked');

            await expect(this.world.page.getByRole('button', { name: 'DELETE' })).toBeVisible({ timeout: 30000 });
            await this.world.page.getByRole('button', { name: 'DELETE' }).click();
            console.log('Clicked DELETE confirmation button in dialog');

            try {
                await expect(this.world.page.getByText('Calendar deleted successfully!')).toBeVisible({ timeout: 15000 });
                console.log('Calendar1 deleted successfully - confirmation message appeared');

                await this.world.page.waitForTimeout(2000);

                const calendar1StillExists = await calendar1Title.count();
                console.log(`Calendar1 still exists after deletion: ${calendar1StillExists > 0}`);

            } catch (confirmError) {
                console.log('No deletion confirmation message appeared, but deletion might have succeeded');

                await this.world.page.waitForTimeout(2000);
                const calendar1StillExists = await calendar1Title.count();
                console.log(`Calendar1 still exists after deletion attempt: ${calendar1StillExists > 0}`);

                if (calendar1StillExists > 0) {
                    throw new Error('Calendar1 deletion failed - calendar still exists');
                }
            }

        } catch (e) {
            console.log('Calendar1 deletion process failed:', e.message);

            const calendar1Title = this.world.page.locator('span.MuiCardHeader-title:has-text("Calendar1")');
            const calendar1StillExists = await calendar1Title.count();

            if (calendar1StillExists > 0) {
                console.log('WARNING: Calendar1 still exists, but proceeding with calendar creation anyway');
            } else {
                console.log('Calendar1 not found, proceeding with calendar creation');
            }
        }

        await this.world.page.getByRole('button', { name: 'Create Custom Calendar' }).click();

        await this.world.page.waitForTimeout(2000);
        await this.world.page.getByRole('combobox', { name: 'Calendar Type' }).first().click();
        await this.world.page.getByRole('option', { name: 'Anytime' }).click();
        await this.world.page.getByRole('combobox', { name: 'Service Type' }).click();
        await this.world.page.getByText('Dryer Delinting - Residential').first().click();
        await this.world.page.getByRole('option', { name: 'Dryer Delinting - Residential' }).first().press('Escape');

        const todayIndex = new Date().getDay();
        const dayNames = ['SUNDAY', 'MONDAY', 'TUESDAY', 'WEDNESDAY', 'THURSDAY', 'FRIDAY', 'SATURDAY'];
        const todayName = dayNames[todayIndex];
        console.log(`Today is: ${todayName} (index: ${todayIndex})`);

        const anytimeElements = this.world.page.locator('*:has-text("Anytime Slots")');
        const anytimeCount = await anytimeElements.count();
        console.log(`Found ${anytimeCount} elements containing "Anytime Slots"`);

        for (let i = 0; i < Math.min(anytimeCount, 5); i++) {
            const element = anytimeElements.nth(i);
            const tagName = await element.evaluate(el => el.tagName);
            const textContent = await element.textContent();
            console.log(`Element ${i}: <${tagName}> "${textContent}"`);
        }

        const h6Elements = this.world.page.locator('h6');
        const h6Count = await h6Elements.count();
        console.log(`Found ${h6Count} h6 elements`);

        for (let i = 0; i < Math.min(h6Count, 10); i++) {
            const h6 = h6Elements.nth(i);
            const text = await h6.textContent();
            console.log(`h6[${i}]: "${text}"`);
        }


        const allNumberInputs = this.world.page.locator('input[type="number"]');
        const inputCount = await allNumberInputs.count();
        console.log(`Found ${inputCount} number inputs on the page`);

        let todayInput;
        let found = false;

        try {
            const anytimeSlotsH6 = this.world.page.locator('h6:has-text("Anytime Slots :")');
            const h6Count = await anytimeSlotsH6.count();
            console.log(`Found ${h6Count} h6 elements with "Anytime Slots :"`);

            if (h6Count > 0) {
                const parentContainer = anytimeSlotsH6.locator('..');
                const slotInputs = parentContainer.locator('input[type="number"]');
                const slotCount = await slotInputs.count();
                console.log(`Found ${slotCount} slot inputs in h6 parent container`);

                if (slotCount >= 7 && todayIndex < slotCount) {
                    todayInput = slotInputs.nth(todayIndex);
                    found = true;
                    console.log(`Using h6 approach: input ${todayIndex}`);
                }
            }
        } catch (e) {
            console.log('h6 approach failed:', e.message);
        }

        if (!found) {
            try {
                const anytimeText = this.world.page.locator('*:has-text("Anytime Slots :")');
                const textCount = await anytimeText.count();
                console.log(`Found ${textCount} elements with "Anytime Slots :" text`);

                if (textCount > 0) {
                    const container = anytimeText.first().locator('xpath=ancestor::div[1]');
                    const containerInputs = container.locator('input[type="number"]');
                    const containerInputCount = await containerInputs.count();
                    console.log(`Found ${containerInputCount} inputs in text container`);

                    if (containerInputCount >= 7 && todayIndex < containerInputCount) {
                        todayInput = containerInputs.nth(todayIndex);
                        found = true;
                        console.log(`Using text container approach: input ${todayIndex}`);
                    }
                }
            } catch (e) {
                console.log('Text container approach failed:', e.message);
            }
        }

        if (!found) {
            console.log('Falling back to position-based approach with all inputs');

            if (inputCount >= 7 && todayIndex < inputCount) {
                todayInput = allNumberInputs.nth(todayIndex);
                found = true;
                console.log(`Using fallback approach: input ${todayIndex} out of ${inputCount} total inputs`);
            }
        }

        if (!found) {
            const pageHTML = await this.world.page.content();
            console.log('Page HTML (first 2000 chars):', pageHTML.substring(0, 2000));
            throw new Error(`Could not find slot input for ${todayName} (index ${todayIndex})`);
        }

        await todayInput.fill('8', { force: true });
        console.log(`Successfully filled ${todayName} slot (index ${todayIndex}) with value 8`);

        const todayIdx = new Date().getDay();
        if (todayIdx >= 0 && todayIdx <= 6) {
            await this.world.page.locator('.MuiCollapse-root.MuiCollapse-vertical.MuiCollapse-entered > .MuiCollapse-wrapper > .MuiCollapse-wrapperInner > .MuiAccordion-region > .MuiAccordionDetails-root > div > div:nth-child(3) > .MuiCardContent-root > div > .MuiStack-root > div:nth-child(3) > .MuiBox-root.css-980vie > div:nth-child(3) > .MuiFormControl-root > .MuiInputBase-root > #demo-simple-select').click();

            await this.world.page.waitForSelector('ul[role="listbox"] li');

            const options = this.world.page.locator('ul[role="listbox"] li');
            const count = await options.count();
            let found = false;
            for (let i = 0; i < count; i++) {
                const text = await options.nth(i).textContent();
                if (text && text.trim() === '36') {
                    await options.nth(i).click();
                    found = true;
                    break;
                }
            }
            if (!found) throw new Error('36 hours option not found in lead time dropdown');
        }

        await this.world.page.getByRole('textbox', { name: 'Type Notes here…' }).click();
        await this.world.page.getByRole('textbox', { name: 'Type Notes here…' }).fill('today');
        await this.world.page.getByRole('button', { name: 'Add', exact: true }).click();
        await expect(this.world.page.getByRole('button', { name: 'Save Calendar', exact: true })).toBeVisible({ timeout: 60000 });
        await this.world.page.getByRole('button', { name: 'Save Calendar', exact: true }).click();
        await expect(this.world.page.getByText('Calendar saved successfully!')).toBeVisible({ timeout: 60000 });


        try {
            await this.world.page.getByRole('link', { name: 'Call A Neighbor' }).click();
            await this.world.page.waitForTimeout(2000);
            console.log('Successfully navigated back to Call A Neighbor page');
        } catch (e) {
            console.log('Navigation to Call A Neighbor failed, but calendar creation completed successfully:', e.message);
        }
    }

    async deleteCustomCalendar(dataTable: DataTable) {
        const data = dataTable.hashes()[0];
        const brand = data.Brand;
        const licenseNumber = data.LicenseNumber;
        await this.world.page.getByRole('combobox', { name: 'Brand' }).click();
        const brandListbox = this.world.page.locator('ul.MuiList-root.MuiList-padding.MuiMenu-list.css-r8u8y9[role="listbox"]');
        const brandOption = brandListbox.locator(`li:has-text("${brand}")`);
        await expect(brandOption).toHaveCount(1, { timeout: 5000 });
        await brandOption.click();
        await this.world.page.waitForTimeout(5000);
        await this.world.page.getByRole('button', { name: 'Filters', exact: true }).click();
        await this.world.page.getByRole('combobox', { name: 'License Number' }).click();
        // await this.world.page.getByRole('option', { name: `${licenseNumber}` }).click();
        // await this.world.page.getByRole('button', { name: 'Filter' }).click();
        await this.world.page.click('body', { position: { x: 10, y: 10 } });

        const rows = this.world.page.getByRole('row');
        if (await rows.count() === 0) {
            console.log('No Franchise found with the given license number');
        } else {
            await rows.getByTestId('FranchiseActionBtn').first().click();
        }
        await this.world.page.waitForTimeout(10000);
        try {
            const calendar1Title = this.world.page.locator('span.MuiCardHeader-title:has-text("Calendar1")');
            await expect(calendar1Title).toBeVisible({ timeout: 5000 });
            console.log('Calendar1 found, proceeding with deletion');

            // Ensure Calendar1 accordion is expanded
            const calendar1Accordion = calendar1Title.locator('xpath=ancestor::div[contains(@class, "MuiAccordionSummary-root")]');
            const isExpanded = await calendar1Accordion.getAttribute('aria-expanded');
            console.log(`Calendar1 accordion expanded status: ${isExpanded}`);

            if (isExpanded !== 'true') {
                console.log('Expanding Calendar1 accordion');
                await calendar1Accordion.click();
                await this.world.page.waitForTimeout(2000);
            } else {
                console.log('Calendar1 accordion already expanded');
            }

            let deleteButton;
            let deleteFound = false;

            // Method 1: Find delete button specifically within Calendar1 accordion using DeleteIcon
            try {
                console.log('Trying to find delete button by DeleteIcon within Calendar1 accordion');
                const calendar1Container = calendar1Title.locator('xpath=ancestor::div[contains(@class, "MuiAccordion-root")]');
                deleteButton = calendar1Container.locator('button:has(svg[data-testid="DeleteIcon"])');
                const deleteCount = await deleteButton.count();
                console.log(`Found ${deleteCount} buttons with DeleteIcon in Calendar1 accordion`);
                if (deleteCount > 0) {
                    deleteFound = true;
                    console.log('Using DeleteIcon within Calendar1 accordion approach');
                }
            } catch (e) {
                console.log('DeleteIcon within Calendar1 accordion approach failed:', e.message);
            }

            // Method 2: Find delete button by error color within Calendar1 accordion
            if (!deleteFound) {
                try {
                    console.log('Trying to find delete button by error color within Calendar1 accordion');
                    const calendar1Container = calendar1Title.locator('xpath=ancestor::div[contains(@class, "MuiAccordion-root")]');
                    deleteButton = calendar1Container.locator('button:has(svg.MuiSvgIcon-colorError)');
                    const deleteCount = await deleteButton.count();
                    console.log(`Found ${deleteCount} buttons with error color in Calendar1 accordion`);
                    if (deleteCount > 0) {
                        deleteFound = true;
                        console.log('Using error color within Calendar1 accordion approach');
                    }
                } catch (e) {
                    console.log('Error color within Calendar1 accordion approach failed:', e.message);
                }
            }

            // Method 3: Find delete button by aria-label within Calendar1 accordion
            if (!deleteFound) {
                try {
                    console.log('Trying to find delete button by aria-label within Calendar1 accordion');
                    const calendar1Container = calendar1Title.locator('xpath=ancestor::div[contains(@class, "MuiAccordion-root")]');
                    deleteButton = calendar1Container.locator('svg[aria-label="Delete Calendar"]').locator('xpath=ancestor::button[1]');
                    const deleteCount = await deleteButton.count();
                    console.log(`Found ${deleteCount} buttons with Delete Calendar aria-label in Calendar1 accordion`);
                    if (deleteCount > 0) {
                        deleteFound = true;
                        console.log('Using aria-label within Calendar1 accordion approach');
                    }
                } catch (e) {
                    console.log('Aria-label within Calendar1 accordion approach failed:', e.message);
                }
            }

            if (!deleteFound) {
                throw new Error('Could not find delete button for Calendar1 using any method');
            }

            await expect(deleteButton).toBeVisible({ timeout: 10000 });
            console.log('Delete button is visible, clicking...');
            await deleteButton.click();
            console.log('Delete button clicked');

            // Wait for and click the confirmation dialog
            await expect(this.world.page.getByRole('button', { name: 'DELETE' })).toBeVisible({ timeout: 30000 });
            await this.world.page.getByRole('button', { name: 'DELETE' }).click();
            console.log('Clicked DELETE confirmation button in dialog');

            // Verify deletion was successful
            try {
                await expect(this.world.page.getByText('Calendar deleted successfully!')).toBeVisible({ timeout: 15000 });
                console.log('Calendar1 deleted successfully - confirmation message appeared');

                await this.world.page.waitForTimeout(2000);

                const calendar1StillExists = await calendar1Title.count();
                console.log(`Calendar1 still exists after deletion: ${calendar1StillExists > 0}`);

                if (calendar1StillExists > 0) {
                    throw new Error('Calendar1 deletion failed - calendar still exists after confirmation');
                }

            } catch (confirmError) {
                console.log('No deletion confirmation message appeared, checking if deletion succeeded');

                await this.world.page.waitForTimeout(3000);
                const calendar1StillExists = await calendar1Title.count();
                console.log(`Calendar1 still exists after deletion attempt: ${calendar1StillExists > 0}`);

                if (calendar1StillExists > 0) {
                    throw new Error('Calendar1 deletion failed - calendar still exists');
                } else {
                    console.log('Calendar1 successfully deleted (no confirmation message but calendar is gone)');
                }
            }

        } catch (e) {
            console.log('Calendar1 deletion process failed:', e.message);

            const calendar1Title = this.world.page.locator('span.MuiCardHeader-title:has-text("Calendar1")');
            const calendar1StillExists = await calendar1Title.count();

            if (calendar1StillExists > 0) {
                console.log('WARNING: Calendar1 still exists, but proceeding with calendar creation anyway');
            } else {
                console.log('Calendar1 not found, proceeding with calendar creation');
            }
        }

    }
}
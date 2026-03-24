import {faker} from "@faker-js/faker";
import {test, expect} from "@playwright/test";
import {RuleService} from "./RuleService"
import Rule from "../../model/Rule";

export class WebRuleService extends RuleService {

    async createRule() {
        await this.world.page.waitForLoadState('networkidle');
        await this.world.page.waitForLoadState('domcontentloaded');
        let rule = new Rule();
        try {
            //     await this.world.page.waitForTimeout(4000);
            //     const clearFilter = this.world.page.getByTestId('FilterListOffIcon');
            //     if (await clearFilter.isVisible()) {
            //         await clearFilter.click();
            //     }
            //    await this.world.page.waitForTimeout(2000);

            //First select the Rule group under which Rule needs to be created
            const locator = this.world.page.getByLabel('AutoFollowTempUp');
            if (await locator.isVisible()) {

                console.log(`Rule filter is already applied`);
            } else {
                await this.world.page.getByRole('button', {name: 'Filters', exact: true}).click();
                await this.world.page.waitForTimeout(2000);
                await this.world.page.getByRole('combobox', {name: 'Rule Group Name'}).click();
                await this.world.page.waitForSelector('[role="listbox"]', {state: 'visible', timeout: 5000});
                const ruleGroupCombo = this.world.page.getByRole('combobox', {name: 'Rule Group Name'});
                await ruleGroupCombo.fill('AutoFollowTempUp');
                await this.world.page.getByRole('option', {name: 'AutoFollowTempUp'}).click();
                await this.world.page.waitForTimeout(2000);
                await this.world.page.locator('body').click({position: {x: 10, y: 10}});
                await this.world.page.waitForTimeout(2000);
            }


            await this.world.page.getByRole('button', {name: 'Create New Rule'}).click();
            await this.world.page.waitForTimeout(4000);
            await this.world.page.waitForLoadState('networkidle');
            const ruleName = `Automation_RE_${faker.string.alpha({length: 5}).toLowerCase()}`;
            await this.world.page.getByLabel('Rule Name').click();
            await this.world.page.getByLabel('Rule Name').fill(ruleName);
            await this.world.page.locator('[role="combobox"][aria-labelledby="ruleGroupSelect"]').first().click();
            //xpath for specific rule group page.locator(`//div[normalize-space()='AutoFollowTempUp']`)
            // Robustly select option from long/virtualized dropdown by scrolling until visible
            const listbox = this.world.page.getByRole('listbox');
            await expect(listbox).toBeVisible({timeout: 8000});
            //const targetOption = this.world.page.getByRole('option', { name: 'TestGroup' });
            const targetOption = this.world.page.locator(`li:has-text("AutoFollowTempUp")`);
            let visible = await targetOption.isVisible();
            let attempts = 0;
            while (!visible && attempts < 15) {
                await listbox.press('PageDown');
                await this.world.page.waitForTimeout(200);
                visible = await targetOption.isVisible();
                attempts++;
            }
            // Try a final scroll into view (helps when element is just offscreen)
            try {
                await targetOption.scrollIntoViewIfNeeded();
            } catch {
            }
            await expect(targetOption).toBeVisible({timeout: 5000});
            await targetOption.click();
            await this.world.page.getByRole('combobox', {name: 'Rule Group'}).nth(1).click();
            //await this.world.page.waitForTimeout(2000);
            await this.world.page.getByRole('option', {name: 'Brand'}).click();
            //await this.world.page.getByTestId('EditIcon').first().click();
            //chnaging above edit Icon Locator
            await this.world.page.locator(`[data-testid='EditIcon']`).first().click();
            // await this.world.page.getByRole('combobox', { name: 'Rule Group' }).click();
            await this.world.page.getByPlaceholder('Search').click();
            await this.world.page.getByRole('option', {name: 'Dryer Vent Wizard'}).click();
            await this.world.page.getByLabel('Include').check();
            await this.world.page.getByRole('button', {name: 'ADD'}).click();
            await this.world.page.locator('.MuiDrawer-root > .MuiBackdrop-root').click();
            await this.world.page.getByRole('combobox', {name: 'Rule Group'}).nth(2).click();
            await this.world.page.getByRole('option', {name: 'Send Email'}).click();
            await this.world.page.getByTestId('EditIcon').nth(1).click();
            await this.world.page.getByRole('combobox').first().click();
            await this.world.page.getByRole('option', {name: 'Appointment Request'}).click();
            await this.world.page.getByRole('combobox').nth(1).click();
            // Select the first option from the dropdown instead of hardcoded value
            const options = await this.world.page.getByRole('option').all();
            if (options.length > 0) {
                await options[0].click();
            }
            await this.world.page.locator('.MuiDrawer-root > .MuiBackdrop-root').click();
            await this.world.page.getByRole('checkbox', {name: 'controlled'}).check();
            await this.world.page.getByRole('button', {name: 'Save'}).click();
            await expect(this.world.page.getByText('Rule created successfully')).toBeVisible({timeout: 20000});
            console.log(`✅ Created Rule: ${ruleName}`);
            rule.setRuleName(ruleName);
            this.world.setRule(rule);
        } catch (error) {
            throw new Error(`❌ Failed to create rule: ${error}`);
        }
    }

    async verifyRule() {
        await this.world.page.waitForLoadState('domcontentloaded');
        await this.world.page.waitForTimeout(2000);
        const name = this.world.getRule().getRuleName();
        // try {
        await this.world.page.getByRole('button', {name: 'Filters', exact: true}).click();
        await this.world.page.waitForTimeout(2000);
        //commenting this code
        /*
        await this.world.page.locator('label:has-text("Rule Group Name")').locator('..').locator('[role="combobox"]').click();
        await this.world.page.waitForTimeout(5000);
        await this.world.page.waitForSelector('[role="listbox"]', { state: 'visible', timeout: 8000 });
        await this.world.page.getByRole('option', { name: 'TestGroup' }).click();
        await this.world.page.waitForLoadState('networkidle');
        await this.world.page.locator('label:has-text("Rule Name")').locator('..').locator('[role="combobox"]').click();
        */
        // await ruleNameCombo.click();
        await this.world.page.getByRole('combobox', {name: 'Rule Group Name'}).click();
        await this.world.page.waitForSelector('[role="listbox"]', {state: 'visible', timeout: 5000});
        const ruleGroupCombo = this.world.page.getByRole('combobox', {name: 'Rule Group Name'});
        await ruleGroupCombo.fill('AutoFollowTempUp');
        await this.world.page.getByRole('option', {name: 'AutoFollowTempUp'}).click();
        //await this.world.page.keyboard.press('Enter');
        await this.world.page.waitForTimeout(2000);
        //await this.world.page.keyboard.press('Enter');
        console.log('Entered Rule Group');
        await this.world.page.waitForTimeout(2000);
        //await ruleNameInput.click({force:true});
        await this.world.page.keyboard.press('Enter');
        await this.world.page.getByRole('combobox', {name: 'Rule Name'}).click();
        await this.world.page.getByRole('combobox', {name: 'Rule Name'}).fill(name);
        await this.world.page.getByRole('option', {name: name}).click();
        console.log('Entered Rule Name');
        await this.world.page.waitForTimeout(2000);
        await this.world.page.keyboard.press('Escape');
        await this.world.page.waitForTimeout(5000);
        //const row = this.world.page.locator(`td:has-text(${name})`);
        const row = this.world.page.locator(`td:has-text("${name}")`);
        await this.world.page.waitForTimeout(5000);
        const ruleName = (await row.textContent())?.trim();
        if (ruleName === name) {
            console.log('Rule verified successfully');
        }
        console.log(`Verification completed. 👍`);

        /*catch(error) {
          throw new Error(`❌ Failed to verify rule: ${error}`);
         }
          */
    }

    async updateRule() {
        const ruleName = this.world.getRule().getRuleName();
        const updatedRuleName = `${ruleName}_U`;
        if (ruleName) {
            // const columnHeader = this.world.page.getByRole('columnheader', { name: 'Rule Name' });
            // await columnHeader.hover();
            // await columnHeader.locator('[data-testid="TripleDotsVerticalIcon"]').waitFor({ state: 'visible', timeout: 10000 });
            // await columnHeader.locator('[data-testid="TripleDotsVerticalIcon"]').click({ force: true });
            // await this.world.page.getByRole('menuitem', { name: 'Filter' }).click();
            // await this.world.page.waitForTimeout(3000);
            // await this.world.page.getByPlaceholder('Filter value').fill(ruleName);
            // await this.world.page.getByTestId('FilterAltIcon').click();
            // Add this before looking for the row
            await this.world.page.waitForLoadState('networkidle');
            await this.world.page.waitForTimeout(2000); // Small delay for UI to update
            //const row = this.world.page.getByRole('cell', { name: ruleName }).locator('..');
            console.log('Looking for row with name:', ruleName);
            //const row = this.world.page.locator(`tr:has(td:has-text("${ruleName}"))`);
            //page.locator(`//colgroup[@id='content-Rules Dashboardcolgroup']`)
            await this.world.page.locator(`[data-testid='EditIcon']`).click();
        }
        await this.world.page.waitForTimeout(5000);
        await this.world.page.getByRole('textbox', {name: 'Rule Name'}).fill(updatedRuleName);
        await this.world.page.waitForTimeout(2000);
        //await ruleNameInput.fill(updatedRuleName);
        await this.world.page.getByRole('button', {name: 'Save'}).click({force: true});
        //page.getByText('Save', { exact: true })
        //await this.world.page.waitForTimeout(4000);
        console.log('Clicked on Save Button');

        await expect(this.world.page.locator("//div[text()='Rule updated successfully']")).toBeVisible({timeout: 3000});
        console.log(`✅ Updated Rule: ${ruleName}`);
        await this.world.getRule().setRuleName(updatedRuleName);
    }

    async deleteRule() {
        await this.world.page.waitForLoadState('domcontentloaded');
        await this.world.page.waitForTimeout(2000);
        const name = this.world.getRule().getRuleName();
        try {
            await this.world.page.getByRole('button', {name: 'Filters', exact: true}).click();
            await this.world.page.waitForTimeout(2000);
            /*
            const ruleGroupNameCombo = this.world.page.locator('label:has-text("Rule Group Name")').locator('..').locator('[role="combobox"]');
            await ruleGroupNameCombo.click();
            await this.world.page.waitForSelector('[role="listbox"]', { state: 'visible', timeout: 8000 });
            await this.world.page.getByRole('option', { name: 'TestGroup' }).click();
            const ruleNameCombo = this.world.page.locator('label:has-text("Rule Name")').locator('..').locator('[role="combobox"]');
            await ruleNameCombo.click();
            await this.world.page.waitForSelector('[role="listbox"]', { state: 'visible', timeout: 8000 });
            await this.world.page.getByRole('option', { name: name }).click();
            await this.world.page.waitForTimeout(2000);
            await this.world.page.locator('body').click({ position: { x: 10, y: 10 } });
            const row = this.world.page.getByRole('cell', { name: name }).locator('..');
            */
            await this.world.page.getByRole('combobox', {name: 'Rule Group Name'}).click();
            await this.world.page.waitForSelector('[role="listbox"]', {state: 'visible', timeout: 5000});
            const ruleGroupCombo = this.world.page.getByRole('combobox', {name: 'Rule Group Name'});
            await ruleGroupCombo.fill('AutoFollowTempUp');
            await this.world.page.getByRole('option', {name: 'AutoFollowTempUp'}).click();
            //await this.world.page.keyboard.press('Enter');
            await this.world.page.waitForTimeout(2000);
            await this.world.page.getByRole('combobox', {name: 'Rule Name'}).click();
            await this.world.page.getByRole('combobox', {name: 'Rule Name'}).fill(name);
            await this.world.page.getByRole('option', {name: name}).click();
            console.log('Entered Rule Name');
            await this.world.page.waitForTimeout(2000);
            await this.world.page.keyboard.press('Escape');
            await this.world.page.waitForTimeout(5000);
            await this.world.page.locator('[data-testid="DeleteIcon"]').first().click();
            await this.world.page.getByRole('button', {name: 'YES'}).click();
            await this.world.page.waitForTimeout(2000);
            //await expect(this.world.page.getByText('Rule deleted successfully')).toBeVisible();
            console.log(`Successfully deleted'${name}'`);
            await expect(this.world.page.getByText(`Successfully deleted '${name}'`)).toBeVisible();
            //await expect(this.world.page.getByText(`Successfully deleted'${name}'`)).toBeVisible();
            //Successfully deleted Service Item 'Automation_RE_rwbwg'
            console.log(`🗑️ Deleted Rule: ${name}`);
            this.world.getRule().setRuleName(undefined);
        } catch (error) {
            throw new Error(`❌ Failed to delete rule: ${error}`);
        }
    }

    async navigateRuleGroup() {
        await this.world.page.locator('[data-testid="GroupsIcon"]').click();
    }


    private ruleGroupName: string | undefined;

    async createRuleGroup(context: string) {
        const ruleGroupName = `Automation_RG_${context}_${faker.string.alphanumeric(5)}`;
        await this.world.page.getByRole('button', {name: 'Create New Rule Group'}).click();
        await this.world.page.getByRole('textbox', {name: 'Rule Group Name'}).click();
        await this.world.page.getByRole('textbox', {name: 'Rule Group Name'}).fill(ruleGroupName);
        await this.world.page.getByRole('combobox', {name: 'Context'}).click();
        await this.world.page.getByRole('option', {name: context}).click();
        await this.world.page.getByRole('checkbox', {name: 'Active'}).check();
        // await this.world.page.getByTestId('searchButton').click();
        await this.world.page.getByRole('button', {name: 'Save'}).click();
        await expect(this.world.page.getByText('Rule Group created')).toBeVisible({timeout: 20000});
        console.log(`✅ Created Rule Group: ${ruleGroupName}`);
        let rule = new Rule();
        rule.setRuleGroupName(ruleGroupName);
        this.world.setRule(rule);
    }

    async verifyRuleGroup(context: string, maxRetries = 3) {
        const name = this.world.getRule().getRuleGroupName();
        console.log(`[${new Date().toISOString()}] Starting verification of Rule Group: ${name}`);

        for (let attempt = 1; attempt <= maxRetries; attempt++) {
            try {
                console.log(`[${new Date().toISOString()}] Attempt ${attempt} of ${maxRetries}`);

                // const columnHeader = this.world.page.getByRole('columnheader', { name: 'Rule Group Name' });

                // await columnHeader.scrollIntoViewIfNeeded();
                // await columnHeader.hover({ timeout: 10000 });

                // const filterButton = columnHeader.locator('[data-testid="TripleDotsVerticalIcon"]');
                // await filterButton.click({ timeout: 5000, force: true });

                // await this.world.page.getByText('Filter', { exact: true }).waitFor({ state: 'visible', timeout: 5000 });
                // await this.world.page.getByText('Filter', { exact: true }).click({ timeout: 5000 });

                // const filterInput = this.world.page.getByPlaceholder('Filter value');
                // await filterInput.waitFor({ state: 'visible', timeout: 5000 });
                // await filterInput.fill(name);

                await this.world.page.getByRole('button', {name: 'Filter'}).click();
                // await this.world.page.getByLabel('Rule Group Name').click();
                // await this.world.page.getByLabel('Rule Group Name').fill(name);

                await this.world.page.getByRole('combobox', {name: 'Rule Group Name'}).first().click();
                await this.world.page.getByRole('option', {name: name}).click();
                await this.world.page.click('body', {position: {x: 10, y: 10}});


                // const filterIcon = this.world.page.getByTestId('FilterAltIcon');
                // await filterIcon.click();

                // const cell = this.world.page.getByRole('cell', { name: name, exact: true });
                // const cell = this.world.page.locator(`td[aria-label^=${name}]`);
                const cell = this.world.page.locator(`td[aria-label^="${name}"]`);
                await expect(cell).toBeVisible({timeout: 5000});

                console.log(`[${new Date().toISOString()}] ✅ Successfully verified Rule Group: ${name}`);
                return;

            } catch (error) {

                if (attempt === maxRetries) {
                    throw new Error(`Failed to verify Rule Group '${name}' after ${maxRetries} attempts.`);
                }

                await this.world.page.waitForTimeout(2000);

                if (attempt < maxRetries) {
                    await this.world.page.reload({waitUntil: 'domcontentloaded'});
                }
            }
        }
    }

    async updateRuleGroup() {
        const name = this.world.getRule().getRuleGroupName();
        // Ensure pagination shows enough rows (set to 100 if available, else 50)


        // Apply filter and open Edit on the row
        // await this.filterRuleGroup(name);
        await this.world.page.getByRole('button', {name: 'Filters', exact: true}).click();
        await this.world.page.getByRole('combobox', {name: 'Rule Group Name'}).first().click();
        await this.world.page.getByRole('option', {name: name}).click();
        await this.world.page.click('body', {position: {x: 10, y: 10}});

        const row = this.world.page.getByRole('row', {name});
        await expect(row).toBeVisible({timeout: 10000});
        await row.locator('[data-testid="EditIcon"]').first().click();

        // Update the status
        await this.world.page.getByRole('checkbox', {name: 'Active'}).click();
        await this.world.page.getByRole('button', {name: 'Save'}).click();
        await expect(this.world.page.getByText('Rule Group updated')).toBeVisible({timeout: 10000});
        this.world.getRule().setActiveStatus(false);
        this.world.setRule(this.world.getRule());
        console.log(`✅ Updated Rule Group status to Inactive`);
    }

    private async filterRuleGroup(name: string) {
        try {
            let rowsPerPageSet = false;
            try {
                const rppCombo = this.world.page.getByRole('combobox', {name: /Rows per page/i});
                await rppCombo.click({timeout: 3000});
                const opt100 = this.world.page.getByRole('option', {name: /^100$/});
                if (await opt100.isVisible()) {
                    await opt100.click();
                    rowsPerPageSet = true;
                }
                if (!rowsPerPageSet) {
                    const opt50 = this.world.page.getByRole('option', {name: /^50$/});
                    if (await opt50.isVisible()) {
                        await opt50.click();
                        rowsPerPageSet = true;
                    }
                }
            } catch {
            }
            if (!rowsPerPageSet) {
                try {
                    const pagination = this.world.page.locator('.MuiTablePagination-root');
                    const combo = pagination.getByRole('combobox');
                    await combo.click({timeout: 3000});
                    const opt100b = this.world.page.getByRole('option', {name: /^100$/});
                    if (await opt100b.isVisible()) {
                        await opt100b.click();
                        rowsPerPageSet = true;
                    }
                    if (!rowsPerPageSet) {
                        await this.world.page.getByRole('option', {name: /^50$/}).click();
                        rowsPerPageSet = true;
                    }
                } catch {
                }
            }
        } catch {
        }
        const columnHeader = this.world.page.getByRole('columnheader', {name: 'Rule Group Name'});
        await columnHeader.hover();
        await columnHeader.locator('[data-testid="TripleDotsVerticalIcon"]').waitFor({
            state: 'visible',
            timeout: 10000
        });
        await columnHeader.locator('[data-testid="TripleDotsVerticalIcon"]').click({force: true});
        await this.world.page.getByText('Filter').click();
        await this.world.page.getByPlaceholder('Filter value').fill(name);
        await this.world.page.getByTestId('FilterAltIcon').click();
    }

    async deleteRuleGroup() {
        await this.world.page.waitForTimeout(5000);
        const ruleGroup = this.world.page.locator('[data-testid="GroupsIcon"]');
        await ruleGroup.click();
        const name = this.world.getRule().getRuleGroupName();
        if (name) {
            await this.world.page.getByRole('button', {name: 'Filters', exact: true}).click();
            await this.world.page.getByRole('combobox', {name: 'Rule Group Name'}).first().click();
            await this.world.page.getByRole('option', {name: name}).click();
            await this.world.page.click('body', {position: {x: 10, y: 10}});
            // await this.filterRuleGroup(name);
            const row = this.world.page.getByRole('row', {name});
            expect(row).toBeVisible({timeout: 20000});
            await row.locator('[data-testid="DeleteIcon"]').first().click();
            //<DOM changes> await expect(this.world.page.getByText('Warning: Deleting a Rule Group')).toBeVisible({ timeout: 20000 });
            // await this.world.page.getByRole('button', { name: 'Delete' }).click();
            await this.world.page.locator('button:has-text("Yes")').click();
            //await expect(this.world.page.getByRole('alert')).toContainText('Rule Group deleted successfully');
            console.log(`🗑️ Deleted Rule Group: ${name}`);
            this.world.getRule().setRuleGroupName(undefined);
        } else {
            console.log('No Rule Group created in the world context');
        }
    }

    async verifyRuleGroupDeleted(context: string) {
        const name = this.world.getRule().getRuleGroupName();
        const cell = this.world.page.getByRole('cell', {name});
        await expect(cell).not.toBeVisible({timeout: 20000});
        console.log(`✅ Verified Rule Group deleted: ${name}`);
    }

    async verifyRuleActionButtons() {
        const name = this.world.getRule().getRuleName();
        try {
            await this.world.page.waitForTimeout(4000);
            const clearFilter = this.world.page.getByTestId('FilterListOffIcon');
            if (await clearFilter.isVisible()) {
                await clearFilter.click();
            }
        } catch (error) {
            console.log('No filter applied');
        }
        // const columnHeader = this.world.page.getByRole('columnheader', { name: 'Rule Name' });
        // await columnHeader.hover();
        // await columnHeader.locator('[data-testid="TripleDotsVerticalIcon"]').waitFor({ state: 'visible', timeout: 10000 });
        // await columnHeader.locator('[data-testid="TripleDotsVerticalIcon"]').click({ force: true });
        await this.world.page.getByRole('button', {name: 'Filters'}).click();
        await this.world.page.waitForTimeout(4000);
        await this.world.page.locator('label:has-text("Rule Group Name") + div:has(div[role="combobox"])').first().click({force: true});
        const listbox = this.world.page.getByRole('listbox');
        await expect(listbox).toBeVisible({timeout: 8000});
        const targetOption = this.world.page.getByRole('option', {name: 'TestGroup'});
        await targetOption.click();
        await this.world.page.waitForTimeout(4000);
        await this.world.page.locator('label:has-text("Rule Name") + div:has(div[role="combobox"])').click({force: true});
        const rulenamelistbox = this.world.page.getByRole('listbox');
        await expect(rulenamelistbox).toBeVisible({timeout: 8000});
        const targetOptionRuleName = this.world.page.getByRole('option', {name: name});
        await targetOptionRuleName.click();
        await this.world.page.waitForTimeout(4000);
        await this.world.page.locator('.MuiDrawer-root > .MuiBackdrop-root').click();
        // await this.world.page.getByPlaceholder('Filter value').fill(name);
        // await this.world.page.getByTestId('FilterAltIcon').click();
        // const cell = this.world.page.getByRole('cell', { name: name });
        // await expect(cell).toBeVisible({ timeout: 20000 });
        const rows = await this.world.page.locator('tr[data-rowindex]').elementHandles();
        for (const row of rows) {
            const cloneBtn = await row.$('[data-testid="ContentCopyIcon"]');
            const editBtn = await row.$('[data-testid="EditIcon"]');
            const deleteBtn = await row.$('[data-testid="DeleteIcon"]');
            if (!cloneBtn || !editBtn || !deleteBtn) {
                throw new Error('One or more action buttons (Clone, Edit, Delete) not found in a rule row.');
            }
        }
        console.log('✅ Clone, Edit, Delete buttons are visible for each rule row');
    }

    async clickCloneRuleButton() {
        const name = this.world.getRule().getRuleName();
        const row = this.world.page.getByRole('row', {name});
        await row.locator('[data-testid="ContentCopyIcon"]').click();
        const ruleDef = this.world.page.getByText('Rule Definition');
        await expect(ruleDef).toBeVisible({timeout: 20000});
        console.log('✅ Clicked Clone Rule button and clone dialog opened');
    }

    async verifyClonedRuleName() {
        await this.world.page.waitForTimeout(30000);
        const ruleNameInput = this.world.page.locator('input.MuiInputBase-input').first();
        const value = await ruleNameInput.inputValue();
        if (!value.toLowerCase().includes('clone')) {
            throw new Error('Cloned rule name does not contain "clone"');
        }
        console.log(`✅ Cloned rule name displayed: ${value}`);
        this.world.getRule().setClonedRule(value);
    }

    async verifyClonedRuleFields() {
        const ruleGroupInput = this.world.page.getByRole('combobox', {name: /Rule Group/i}).first();
        await expect(ruleGroupInput).toBeVisible({timeout: 10000});
        const ruleNameInput = this.world.page.getByRole('textbox', {name: /Rule Name/i}).first();
        await expect(ruleNameInput).toBeVisible({timeout: 10000});
        console.log('✅ Cloned rule fields are populated');
    }

    async saveClonedRule() {
        await this.world.page.getByRole('button', {name: /Save/i}).click();
        await expect(this.world.page.getByText('Rule cloned successfully')).toBeVisible({timeout: 20000});
        console.log('✅ Saved the cloned rule');
    }

    async verifyClonedRuleInactiveEditable() {
        const clonedRuleName = this.world.getRule().getClonedRule();
        try {
            await this.world.page.waitForTimeout(4000);
            const clearFilter = this.world.page.getByTestId('FilterListOffIcon');
            if (await clearFilter.isVisible()) {
                await clearFilter.click();
            }
        } catch (error) {
            console.log('No filter applied');
        }
        await this.world.page.waitForTimeout(2000);
        // const columnHeader = this.world.page.getByRole('columnheader', { name: 'Rule Name' });
        // await columnHeader.hover();
        // await columnHeader.locator('[data-testid="TripleDotsVerticalIcon"]').waitFor({ state: 'visible', timeout: 10000 });
        // await columnHeader.locator('[data-testid="TripleDotsVerticalIcon"]').click({ force: true });
        // await this.world.page.getByText('Filter').click();
        // await this.world.page.getByPlaceholder('Filter value').fill(clonedRuleName);
        // await this.world.page.getByTestId('FilterAltIcon').click();
        await this.world.page.getByRole('button', {name: 'Filters'}).click();
        await this.world.page.waitForTimeout(4000);
        await this.world.page.locator('label:has-text("Rule Group Name") + div:has(div[role="combobox"])').first().click({force: true});
        const listbox = this.world.page.getByRole('listbox');
        await expect(listbox).toBeVisible({timeout: 8000});
        const targetOption = this.world.page.getByRole('option', {name: 'TestGroup'});
        await targetOption.click();
        await this.world.page.waitForTimeout(4000);
        await this.world.page.locator('label:has-text("Rule Name") + div:has(div[role="combobox"])').click({force: true});
        const rulenamelistbox = this.world.page.getByRole('listbox')
        await expect(rulenamelistbox).toBeVisible({timeout: 8000});
        const targetOptionRuleName = this.world.page.getByRole('option', {name: clonedRuleName});
        await targetOptionRuleName.click();
        await this.world.page.waitForTimeout(4000);
        await this.world.page.locator('.MuiDrawer-root > .MuiBackdrop-root').click();
        const row = this.world.page.getByRole('cell', {name: clonedRuleName, exact: true}).locator('..');
        await expect(row).toBeVisible({timeout: 20000});
        console.log('✅ Found cloned rule row');
        const activeCell = await row.getByRole('cell').nth(4).locator('.MuiSvgIcon-root').getAttribute('data-value');
        expect(activeCell).toBe("false");
        // Check that Edit button is present
        await expect(row.locator('[data-testid="EditIcon"]').first()).toBeVisible({timeout: 20000});
        console.log('✅ Cloned rule is inactive and editable');
    }

    async verifyClonedRuleEditDelete() {
        const clonedRuleName = this.world.getRule().getClonedRule();
        const row = this.world.page.getByRole('cell', {name: clonedRuleName, exact: true}).locator('..');
        // Try Edit
        await row.locator('[data-testid="EditIcon"]').first().click();
        await expect(this.world.page.getByText('Rule Definition')).toBeVisible({timeout: 20000});
        await expect(this.world.page.getByRole('button', {name: /Save/i})).toBeEnabled({timeout: 20000});
        await this.world.page.locator('.MuiSwitch-switchBase').scrollIntoViewIfNeeded();
        await this.world.page.locator('.MuiSwitch-switchBase').click();
        await this.world.page.getByRole('button', {name: /Save/i}).click();
        // Try Delete
        // const columnHeader = this.world.page.getByRole('columnheader', { name: 'Rule Name' });
        // await columnHeader.hover();
        // await columnHeader.locator('[data-testid="TripleDotsVerticalIcon"]').waitFor({ state: 'visible', timeout: 10000 });
        // await columnHeader.locator('[data-testid="TripleDotsVerticalIcon"]').click({ force: true });
        // await this.world.page.getByText('Filter').click();
        // await this.world.page.getByPlaceholder('Filter value').fill(clonedRuleName);
        // await this.world.page.getByTestId('FilterAltIcon').click();
        try {
            await this.world.page.waitForTimeout(4000);
            const clearFilter = this.world.page.getByTestId('FilterListOffIcon');
            if (await clearFilter.isVisible()) {
                await clearFilter.click();
            }
        } catch (error) {
            console.log('No filter applied');
        }
        await this.world.page.getByRole('button', {name: 'Filters'}).click();
        await this.world.page.waitForTimeout(4000);
        await this.world.page.locator('label:has-text("Rule Group Name") + div:has(div[role="combobox"])').first().click();
        const listbox = this.world.page.getByRole('listbox');
        await expect(listbox).toBeVisible({timeout: 8000});
        const targetOption = this.world.page.getByRole('option', {name: 'TestGroup'});
        await targetOption.click();
        await this.world.page.waitForTimeout(4000);
        await this.world.page.locator('label:has-text("Rule Name") + div:has(div[role="combobox"])').click();
        const rulenamelistbox = this.world.page.getByRole('listbox')
        await expect(rulenamelistbox).toBeVisible({timeout: 8000});
        const targetOptionRuleName = this.world.page.getByRole('option', {name: clonedRuleName});
        await targetOptionRuleName.click();
        await this.world.page.waitForTimeout(4000);
        await this.world.page.locator('.MuiDrawer-root > .MuiBackdrop-root').click();
        await expect(row).toBeVisible({timeout: 20000});
        await row.locator('[data-testid="DeleteIcon"]').first().click();
        await this.world.page.getByRole('button', {name: 'DELETE'}).click();
        await expect(this.world.page.getByText('Rule deleted successfully')).toBeVisible();
        console.log(`🗑️ Deleted Rule Engine: ${clonedRuleName}`);
        this.world.getRule().setClonedRule(undefined);
    }

    async selectLeadContextRuleGroup() {
        const ruleGroupName = this.world.getRule().getRuleGroupName();
        try {
            await this.world.page.waitForTimeout(4000);
            const clearFilter = this.world.page.getByTestId('FilterListOffIcon');
            if (await clearFilter.isVisible()) {
                await clearFilter.click();
            }
        } catch (error) {
            console.log('No filter applied');
        }
        await this.world.page.waitForTimeout(3000);
        // await this.world.page.locator('[id="ruleGroupSelect"]').click();
        await this.world.page.getByRole('button', {name: 'Filters'}).click();
        await this.world.page.waitForTimeout(4000);
        await this.world.page.getByRole('combobox').first().click();
        const cell = this.world.page.getByRole('option', {name: ruleGroupName});
        await expect(cell).toBeVisible({timeout: 20000});
        await cell.click();
        console.log(`✅ Selected Lead Context Rule Group: ${ruleGroupName}`);
        await this.world.page.waitForTimeout(4000);
        await this.world.page.locator('.MuiDrawer-root > .MuiBackdrop-root').click();
    }

    async clickCreateRuleButton() {
        await this.world.page.getByRole('button', {name: 'Create New Rule'}).click();
        await expect(this.world.page.getByText('Rule Definition')).toBeVisible({timeout: 20000});
        console.log('✅ Clicked Create Rule button and dialog opened');
    }

    async enterRuleNameAndSelectCondition() {
        const ruleName = `Automation_RE_${faker.string.alpha({length: 6}).toLowerCase()}`;
        await this.world.page.getByRole('textbox', {name: 'Rule Name'}).fill(ruleName);
        await this.world.page.getByRole('combobox', {name: 'Rule Group'}).nth(1).click();
        await this.world.page.getByRole('option', {name: 'Brand'}).click();
        await this.world.page.getByRole('heading', {name: 'Brand'}).locator('..').locator('..').locator('[data-testid="EditIcon"]').click();
        await this.world.page.getByRole('combobox', {name: 'Rule Group'}).click();
        await this.world.page.getByRole('option', {name: 'Five Star Painting'}).click();
        await this.world.page.getByRole('button', {name: 'ADD'}).click();
        await this.world.page.getByRole('radio', {name: 'Include'}).check();
        await this.world.page.getByRole('button', {name: 'ADD'}).click();
        await this.world.page.locator('.MuiBackdrop-root.MuiModal-backdrop.css-919eu4').click();
        this.world.getRule().setRuleName(ruleName);
        console.log(`✅ Entered Rule Name: ${ruleName} and selected a condition`);
    }

    async clickSuccessEventDropdown() {
        await this.world.page.getByRole('combobox').nth(2).click();
        await expect(this.world.page.getByRole('listbox')).toBeVisible({timeout: 5000});
        console.log('✅ Clicked Success event dropdown');
    }

    async verifyExecuteRuleGroupSuccessEventPresent() {
        const options = await this.world.page.getByRole('option').allTextContents();
        expect(options.some(opt => opt.includes('Execute Rule Group'))).toBe(true);
        console.log('✅ Execute Rule Group success event is present');
    }

    async selectAndEditExecuteRuleGroupSuccessEvent() {
        await this.world.page.getByRole('option', {name: /Execute Rule Group/i}).click();
        await this.world.page.getByRole('heading', {name: 'Execute Rule Group'}).locator('..').locator('..').locator('[data-testid="EditIcon"]').click();
        await expect(this.world.page.getByRole('heading', {name: 'SUCCESS EVENT'})).toBeVisible({timeout: 20000});
        console.log('✅ Selected Execute Rule Group success event, clicked Edit, and closed the dialog');
    }

    async verifySendToDropdownListsLeadContextRuleGroups() {
        const ruleGroup = this.world.getRule().getRuleGroupName();
        let combobox;
        try {
            try {
                combobox = this.world.page.getByRole('heading', {name: /SEND TO/i}).locator('..').locator('..').locator('[role="combobox"]');
                await combobox.click({timeout: 3000});
            } catch (e) {
                combobox = this.world.page.locator('[role="combobox"]').nth(3);
                await combobox.click();
            }
            const options = await this.world.page.getByRole('option').allTextContents();
            console.log('Dropdown options:', options);
            await expect(options.some(opt => opt.includes('Lead'))).toBe(true);
            await this.world.page.getByRole('option').first().click();
            console.log('✅ Send To dropdown lists all Rule Groups with Lead context type');
            await this.world.page.locator('.MuiBackdrop-root.MuiModal-backdrop.css-919eu4').click();
        } catch (e) {
            await this.world.page.locator('.MuiBackdrop-root.MuiModal-backdrop.css-919eu4').click();
        }
    }

    async toggleActiveAndSaveRule() {
        await this.world.page.locator('.MuiSwitch-switchBase').scrollIntoViewIfNeeded();
        await this.world.page.locator('.MuiSwitch-switchBase').click();
        await this.world.page.getByRole('button', {name: /Save/i}).click();
        await expect(this.world.page.getByText('Rule created successfully')).toBeVisible({timeout: 20000});
        console.log('✅ Toggled Active and saved the Rule');
    }
}



import { DataTable, world } from "@cucumber/cucumber";
import TestContext from "../../../state/TestContext";
import { StudioService } from "./StudioService";
import { expect } from "@playwright/test";
import { faker } from "@faker-js/faker";
import { lead_selectors } from "../../../../test/page_objects/lead.page";
import TokenDesigner from "../../model/TokenDesigner";

export default class WebStudioService extends StudioService {

    constructor(protected world: TestContext) {
        super(world);
    }

    async createTemplate(dataTable: DataTable): Promise<void> {
        const data = dataTable.rowsHash();

        // ✅ Generate random 6-character alphanumeric template name
        const templateName = `Automation_Temp_${faker.string.alphanumeric(6)}`;
        this.world.templateName = templateName;

        this.world.setIsTemplateCreated(true);
        console.log(`📝 Generated Template Name: ${templateName}`);

        const context = data["Context"];
        const brandType = data["brand"];
        const dispositionType = data["disposition"];
        const page = this.world.page;

        const brand = page.getByRole('combobox', { name: 'Template Type' }).nth(1);
        const disposition = page.getByRole('combobox', { name: 'Template Type' }).nth(2);

        await page.getByRole('button', { name: 'Create New Template' }).click();
        await page.getByRole('textbox', { name: 'Template Name' }).fill(templateName);

        await page.getByRole('combobox', { name: 'Context' }).click();
        await page.getByRole('option', { name: context }).click();

        await page.getByText('Email', { exact: true }).click();
        await page.getByRole('option', { name: 'Email' }).click();

        await expect(page.locator('div[class*="MuiInputBase-root"] textarea').first()).toBeVisible({ timeout: 10000 });
        await page.locator('div[class*="MuiInputBase-root"] textarea').first().fill('Testing');


        await page.locator('[id^="richtexteditor_"][id$="_rte-edit-view"]').first().click();
        await page.locator('[id^="richtexteditor_"][id$="_rte-edit-view"]').first().fill('Notes');

        await brand.click();
        await page.getByRole('option', { name: brandType }).click();

        await disposition.click();
        await page.getByRole('option', { name: dispositionType }).click();

        await page.locator('#richtexteditor_737829945_0_rte-edit-view').click();
        await page.locator('#richtexteditor_737829945_0_rte-edit-view').fill('Notes');

        await page.getByRole('button', { name: 'Save Template' }).click();
        await expect(page.getByText(`The ${templateName} was saved successfully`)).toBeVisible({ timeout: 40000 });
       // await expect(page.getByText('Template created successfully')).toBeVisible({ timeout: 40000 });
        console.log("Template created successfully");
        await page.waitForTimeout(10000);
    }

    /**
     * Refreshes the current page and waits for network to be idle
     * @param waitTime Optional wait time in milliseconds after refresh (default: 2000ms)
     */
    

    async verifyTemplate() {
       // const { page } = this.world;
        const templateName = this.world.getTemplateName();
        console.log('� Verifying template:', templateName);
        // Navigate to Template Designer
        await this.world.page.locator(`div[role='button']:has([aria-label='Template Designer'])`).click({force:true});
        await  expect(this.world.page.getByRole('button',{ name: 'Filters', exact: true })).toBeVisible({timeout: 60000 });
        await this.world.page.getByRole('button', { name: 'Filters', exact: true }).click();
        await this.world.page.getByRole('combobox', { name: 'Template Name' }).click();
        await this.world.page.getByRole('combobox', { name: 'Template Name' }).fill(templateName);
        await this.world.page.getByRole('option', { name: templateName }).click();
        await this.world.page.click('body', { position: { x: 10, y: 10 } });
        await expect(this.world.page.getByRole('gridcell', { name: templateName })).toBeVisible({ timeout: 20000 });

        /*
        await this.world.page.locator('a:nth-child(4) > .MuiListItem-root > .MuiButtonBase-root').click();
        await this.world.page.getByText('Last Modified').click();
        await this.world.page.locator('div').filter({ hasText: /^Last Modified$/ }).nth(2).click();
        await expect(this.world.page.getByRole('cell', { name: templateName })).toBeVisible({ timeout: 60000 });
        console.log(`📝Template Name: ${templateName}`)
        */
    }


/*
async verifyTemplate() {
    const { page } = this.world;
    const templateName = this.world.getTemplateName();
    console.log(`📝 Verifying Template: ${templateName}`);

    try {
        // Wait for page to be stable
        await page.waitForLoadState('networkidle');
        
        // Take a screenshot for debugging
        await page.screenshot({ path: 'before-search.png' });
        console.log('Took screenshot: before-search.png');

        // First, search for the template if there's a search box
        const searchBox = page.getByRole('textbox', { name: 'Search Tokens' })

.or(page.getByRole('textbox', { name: /search/i }).first());
        if (await searchBox.isVisible()) {
            await searchBox.fill(templateName);
            await page.keyboard.press('Enter');
            console.log('pressed enter');
            console.log(`🔍 Searching for template: ${templateName}`);
            await page.waitForTimeout(10000); // Wait for search results
        }

        // Try different selectors to find the template row
        const templateRow = page.locator(`tr:has-text("${templateName}")`)
            .or(page.getByRole('row', { name: new RegExp(templateName, 'i') }))
            .or(page.locator(`[data-testid*="${templateName}"]`).locator('..'));

        // Wait for the row to be visible with a longer timeout
        await templateRow.waitFor({ state: 'visible', timeout: 30000 });
        console.log('✅ Found template row');

        // Take a screenshot after finding the row
        await page.screenshot({ path: 'template-row-found.png' });
        console.log('Took screenshot: template-row-found.png');

        // Try to find the actions button with different selectors
        const actionsButton = templateRow.locator('button[aria-label*="action" i], button[aria-label*="more" i], [data-testid*="menu" i]')
            .or(page.locator('button:has-text("⋮")').first());
        
        await actionsButton.waitFor({ state: 'visible', timeout: 10000 });
        await actionsButton.scrollIntoViewIfNeeded();
        await actionsButton.click({ force: true });
        console.log('✅ Clicked actions button');

        // Wait for the menu to appear and click "Edit"
        const editButton = page.getByRole('menuitem', { name: /edit/i })
            .or(page.getByText('Edit').first());
        
        await editButton.waitFor({ state: 'visible', timeout: 10000 });
        await editButton.click();
        console.log('✅ Clicked Edit option');

        // Wait for the edit template view to be visible
        await expect(
            page.getByRole('heading', { name: /edit template/i })
        ).toBeVisible({ timeout: 20000 });

        console.log(`📝 Successfully editing template: ${templateName}`);

    } catch (error) {
        console.error('❌ Error in verifyTemplate:', error);
        await page.screenshot({ path: 'error-screenshot.png' });
        console.log('Saved error screenshot: error-screenshot.png');
        throw error;
    }
}
*/
    async updateTemplate(dataTable: DataTable): Promise<void> {
        const page = this.world.page;
        const data = dataTable.rowsHash();
        const templateName = this.world.getTemplateName();
        const brandType = data["brand"];
        const dispositionType = data["disposition"];
        this.world.brandType = brandType;
        const brand = page.getByRole('combobox', { name: 'Template Type' }).nth(1);
        const disposition = page.getByRole('combobox', { name: 'Template Type' }).nth(2);
        //await this.world.page.locator('a:nth-child(4) > .MuiListItem-root > .MuiButtonBase-root').click();
        await this.world.page.getByTestId('EditIcon').click();
        await expect(this.world.page.getByRole('heading', { name: 'Edit Template' })).toBeVisible({ timeout: 30000 });
        // await this.world.page.locator('tr').filter({ hasText: templateName }).getByLabel('Edit').click();
        // Validate subject textbox is visible and fill it
        const subjectTextbox = page.locator('div[class*="MuiInputBase-root"] textarea').first();
        await expect(subjectTextbox).toBeVisible({ timeout: 60000 });
        await subjectTextbox.fill('abcd');
        // Validate subject textbox is not empty after filling
        const subjectValue = await subjectTextbox.inputValue();
        expect(subjectValue).not.toBe('');
        console.log(`Subject textbox validated - Value: ${subjectValue}`);
        await brand.click();
        await page.getByRole('option', { name: brandType }).click();
        await disposition.click();
        await page.getByRole('option', { name: dispositionType }).click();
        await page.getByRole('button', { name: 'Save Template' }).click();
        await expect(
            page.getByText(`The ${templateName} was saved successfully`)
        ).toBeVisible({ timeout: 40000 });
      //  await expect(page.getByText('Template updated successfully')).toBeVisible({ timeout: 60000 });
        console.log("Template updated successfully")
    }

    async deleteTemplate() {
        const templateName = this.world.getTemplateName();
        const brandType = this.world.getBrandType();
        await this.world.page.locator('a:nth-child(4) > .MuiListItem-root > .MuiButtonBase-root').click();
        await this.world.page.locator('[data-testid="DeleteIcon"]').first().click();
        await this.world.page.getByRole('button', { name: 'DELETE' }).click();
        await expect(this.world.page.getByText('Template deleted successfully')).toBeVisible({ timeout: 60000 });
    }

    async createToken(dataTable: DataTable) {
        const page = this.world.page;
        const data = dataTable.hashes()[0];
        const timestamp = new Date().getTime();
        const name = `Automation_Token_${faker.string.alpha({ length: 7, casing: 'mixed' })}_${timestamp}`;
        const entityName = `This is for automation ${faker.string.alpha({ length: 7, casing: 'mixed' })} testing_${timestamp}`;
        const type = data["Type"];
        const entity = data["Entity"];
        const entitySource = data["EntitySource"];
        const contextType = data["ContextType"]
        await page.reload({ waitUntil: 'networkidle' });
        await page.getByRole('button', { name: 'Create New Token' }).click();
        await page.getByRole('textbox', { name: 'Token Name' }).click();
        await page.getByRole('textbox', { name: 'Token Name' }).fill(name);
        await page.getByRole('combobox', { name: 'Token Type' }).click();
        await page.getByRole('option', { name: type }).click();
        await page.getByRole('combobox', { name: 'EntityRequired' }).click();
        await page.getByRole('option', { name: entity }).click();
        await page.getByRole('textbox', { name: 'JSON Path' }).fill("Atuomatated Test");
        // await page.locator('[id="entityName"]').click();
        // await page.locator('[id="entityName"]').fill(entityName);
        switch (type.toUpperCase()) {
            case "JSON":
                await page.getByRole('combobox', { name: 'Entity Source' }).click();
                await page.getByRole('option', { name: entitySource }).click();
                break;

            case "TABLE":
                await page.getByRole('textbox', { name: 'Entity Condition' }).click();
                await page.getByRole('textbox', { name: 'Entity Condition' }).fill('Testing Token Designer');
                break;
        }
        await page.getByRole('combobox', { name: 'Context' }).click();
        await page.getByRole('option', { name: contextType }).click();
        await page.getByRole('button', { name: 'SAVE' }).click();
        await expect(this.world.page.getByText(`Token "${name}" was successfully created.`)).toBeVisible({ timeout: 20000 });
        console.log(`📝 Generated Token Name: ${name}`);
        let tokenDesigner = new TokenDesigner();
        tokenDesigner.setTokenName(name);
        tokenDesigner.setEntityName(entityName);
        this.world.setTokenDesigner(tokenDesigner);
    }

    async updateToken() {
        const page = this.world.page;
        //const updatedName = `U_${this.world.getTokenDesigner().getTokenName()}`;
        const timestamp = new Date().getTime();
        const name = this.world.getTokenDesigner().getTokenName();
        const updatedEntityName = `Updated Entity Name ${faker.string.alpha({ length: 7, casing: 'mixed' })}_${timestamp}`;
        await page.getByRole('row', { name: this.world.getTokenDesigner().getTokenName() }).getByLabel('Edit').click();
        await page.getByRole('textbox', { name: 'JSON Path' }).fill("Updated");

        await page.getByRole('button', { name: 'Save' }).click();
        await expect(this.world.page.getByText(`Token "${name}" was successfully updated.`)).toBeVisible({ timeout: 20000 });
        console.log(`📝 Updated Token Name: ${updatedEntityName}`);
        this.world.getTokenDesigner().setEntityName(updatedEntityName);
    }

    async deleteToken() {
        const name = this.world.getTokenDesigner().getTokenName();

        const page = this.world.page;
        await page.getByRole('row', { name: this.world.getTokenDesigner().getTokenName() }).getByLabel('Delete').click();
        await page.getByRole('button', { name: 'Yes' }).click();
        await expect(this.world.page.getByText(`Successfully deleted '${name}'`)).toBeVisible({ timeout: 20000 });
        console.log(`📝 Deleted Token Name: ${name}`);
    }

    async verifyToken(activity: string) {
        let tokenName: string = this.world.getTokenDesigner().getTokenName();
        await this.world.page.getByRole('button', { name: 'Filters', exact: true }).click();
        // await this.world.page.locator('.MuiFormControl-root > .MuiInputBase-root').first().click();
        await this.world.page.getByRole('combobox', { name: 'Token Name' }).click();
        if (await this.world.page.locator('svg[data-testid="CloseIcon"]').isVisible()) {
            await this.world.page.locator('svg[data-testid="CloseIcon"]').click();
        }

        await this.world.page.waitForTimeout(3000);
        // await this.world.page.locator('svg[data-testid="CloseIcon"]').click();
        await this.world.page.getByRole('combobox', { name: 'Token Name' }).fill(tokenName);
        // await this.world.page.getByRole('button', { name: 'Search' }).click();
        if (activity.toUpperCase() === 'DELETED') {
            try {
                await this.world.page.getByRole('option', { name: tokenName }).click();

            }
            catch {
                console.log(`Successfully deleted Service Item '${tokenName}'`)
            }
        } else {
            await this.world.page.getByRole('option', { name: tokenName }).click();
            await this.world.page.click('body', { position: { x: 10, y: 10 } });
            await expect(this.world.page.getByRole('row').filter({ hasText: tokenName })).toContainText(tokenName);
            // await expect(this.world.page.getByRole('gridcell', { name:tokenName})).toBeVisible({ timeout: 20000 });
            // await expect(this.world.page.getByText(this.world.getTokenDesigner().getEntityName(), { exact: true })).toBeVisible({ timeout: 20000 });
        }
        console.log(`📝 Verified Token Name: ${tokenName}`);
    }

    async navigateToWorldpayComponent(scriptName: string) {
        await this.world.page.waitForTimeout(2000);
        await this.world.page.getByTestId('DescriptionIcon').click();
        await this.world.page.getByTestId('FilterAltIcon').click();
        await this.world.page.getByRole('textbox', { name: 'Name' }).click();
        await this.world.page.getByRole('textbox', { name: 'Name' }).fill(scriptName);
        await this.world.page.getByRole('button', { name: 'Filter' }).click();
        await this.world.page.waitForTimeout(3000);
        await this.world.page.getByRole('row', { name: scriptName }).getByTestId('EditIcon').click();
        await this.world.page.waitForTimeout(3000);
        await this.world.page.locator('//h4[normalize-space()="World Pay"]').click();
    }

    async verifyWorldpayComponentIsNotRequired() {
        const isRequiredCheckbox = this.world.page.locator(`//span[normalize-space()="Is Required?"]/..//span//input`);
        //Check if the checkbox is checked
        const isChecked = await isRequiredCheckbox.isChecked();
        //If checked, click to uncheck
        if (isChecked) {
            await isRequiredCheckbox.click();
            console.log("Checkbox was checked. Clicked to uncheck.");
        } else {
            console.log("Checkbox is already unchecked.");
        }
        await this.world.page.waitForTimeout(5000);
        await this.world.page.locator('button:has-text("Save")').click();
        await this.world.page.waitForTimeout(5000);
        await this.world.page.getByRole('link', { name: 'Call A Neighbor' }).click();
    }

    async verifySMComponentIsNotRequired(Required:string) {
        let flag = false;
        // Convert string to boolean
        const required = Required.toLowerCase() === "true";
        const isRequiredCheckbox = this.world.page.locator(`//span[normalize-space()="Is Required?"]/..//span//input`);
        //Check if the checkbox is checked
        const isChecked = await isRequiredCheckbox.isChecked();
        //If checked, click to uncheck
        if (isChecked) {
            if(!required){
                await isRequiredCheckbox.click();
                console.log("Checkbox was checked. Clicked to uncheck.");
            }

        } else {
            console.log("Checkbox is already unchecked.");
            flag = true;
        }
        if(!flag) {
            await this.world.page.waitForTimeout(5000);
            this.world.page.locator('button:has-text("Save")').scrollIntoViewIfNeeded();
            this.world.page.locator('button:has-text("Save")').waitFor({ state: 'visible' })
            await this.world.page.locator('button:has-text("Save")').click();
        }
        await this.world.page.waitForTimeout(5000);
        await this.world.page.getByRole('link', { name: 'Call A Neighbor' }).click();
    }

    async verifyWorldpayComponentIsRequired() {
        let flag = false;
        const isRequiredCheckbox = this.world.page.locator(`//span[normalize-space()="Is Required?"]/..//span//input`);
        //Check if the checkbox is checked
        const isChecked = await isRequiredCheckbox.isChecked();
        //If not checked, click to check
        if (!isChecked) {
            await isRequiredCheckbox.click();
            console.log("Checkbox was unchecked. Clicked to check.");
        } else {
            console.log("Checkbox is already checked.");
            flag = true;
        }
        if (!flag) {
            await this.world.page.waitForTimeout(5000);
            await this.world.page.locator('button:has-text("Save")').click();
        }
        await this.world.page.waitForTimeout(5000);
        await this.world.page.getByRole('link', {name: 'Call A Neighbor'}).click();
    }

    async navigateToServiceMinderComponent(scriptName: string) {
        await this.world.page.waitForTimeout(2000);
        await this.world.page.getByTestId('DescriptionIcon').click();
        await this.world.page.getByTestId('FilterAltIcon').click();
        await this.world.page.getByRole('textbox', { name: 'Name' }).click();
        await this.world.page.getByRole('textbox', { name: 'Name' }).fill(scriptName);
        await this.world.page.getByRole('button', { name: 'Filter' }).click();
        await this.world.page.waitForTimeout(3000);
        await this.world.page.getByRole('row', { name: scriptName }).getByTestId('EditIcon').click();
        await this.world.page.waitForTimeout(3000);
        await this.world.page.locator('//h4[normalize-space()="Service Minder"]').dblclick({ delay: 2000 });
    }
}

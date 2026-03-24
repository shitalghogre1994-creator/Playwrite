import TestContext from "../../../state/TestContext";
import {ncsService} from "./ncsService";
import {DataTable} from "@cucumber/cucumber";
import { expect } from "@playwright/test";
import {campaign_selectors} from "../../../../test/page_objects/campaign.page";
import {ncs_selectors} from "../../../../test/page_objects/ncs.page";

export default class WebNcsService extends ncsService {

    constructor(protected world: TestContext) {
        super(world);
    }
    async loginNCS(role: string) {
        await this.world.openNCSApp();
        let username: string;
        let password: string;
        switch (role.toUpperCase()){
            case "FBC":
                username = this.world.parameters.ncsFBCUserID;
                password = this.world.parameters.ncsFBCPassword;
                break;

            case "FRANCHISE":
                username = this.world.parameters.ncsFranchiseUserID;
                password = this.world.parameters.ncsFranchisePassword;
                break;
        }
        await this.world.page.locator('input[name="email"]').click();
        await this.world.page.locator('input[name="email"]').fill(username);
        await this.world.page.locator('input[name="password"]').click();
        await this.world.page.locator('input[name="password"]').fill(password);
        await this.world.page.getByRole('button', { name: 'SIGN IN' }).click();
        // to address blank page issue in CaN release environment after login
        try{
            await expect(this.world.page.getByRole('button', { name: 'Dashboard' })).toBeVisible({timeout: 20000});
        } catch (e) {
            await this.world.page.reload({timeout: 10000});
            await expect(this.world.page.getByRole('button', { name: 'Dashboard' })).toBeVisible({timeout: 20000});
        }
    }
     async verifyBillingTab(): Promise<void>{
        await expect(this.world.page.getByRole('button', { name: 'Billing' })).toBeVisible({timeout:20000});
    }

    async createMyFranchiseGroup(dataTable: DataTable): Promise<void> {
    }
    async selectBrandAndFranchise(dataTable:DataTable): Promise<void> {
        const data = dataTable.rowsHash();
        const brand = data.brand;
        console.log("Brand Selected"+' '+brand);
        // Try to locate the first button
        const dryerVentButton = this.world.page.getByRole('button', { name: 'Dryer Vent Wizard of Atlanta' });

        if (await dryerVentButton.isVisible()) {
            await dryerVentButton.click();
            console.log('Clicked: Dryer Vent Wizard of Atlanta');
        } else {
            // Fallback option
            await this.world.page.getByRole('button', { name: 'No Franchise To Select!' }).click();
            console.log('Clicked: No Franchise To Select!');
        }

        //  await this.world.page.getByRole('button', {name: 'No Franchise To Select!'}).click();
            await this.world.page.locator('div').filter({hasText: /^Brand$/}).getByLabel('Open').waitFor({timeout: 3000});
            await this.world.page.locator('div').filter({hasText: /^Brand$/}).getByLabel('Open').click({timeout: 30000});
            await this.world.page.getByText(brand, {exact: true}).click({timeout: 30000});
            await this.world.page.getByRole('combobox', {name: 'Franchises'}).click();
            await this.world.page.getByRole('option').nth(0).click();
            console.log("Franchise One Selected");
    }
    async createMyFranchiseGroups(dataTable: DataTable) {

            await this.world.page.getByRole('button', { name: ncs_selectors.myFranchisegroup }).click();
            await this.world.page.getByRole('button', { name: ncs_selectors.createGroup }).click();
          //  await expect(this.world.page.getByLabel(ncs_selectors.lblCreateGroup)).toBeVisible();
        await expect(this.world.page.locator('span').filter({ hasText: ncs_selectors.lblCreateGroup })).toBeVisible();
        const data = dataTable.hashes()[0];
        const brand = data["Brand"];
        const groupName = data["Groupname"];
        const franchiseOne = data["FranchiseOne"];
        const franchiseTwo = data["FranchiseTwo"];
            await this.world.page.getByRole('textbox', { name: ncs_selectors.txtGroupName }).click();
            await this.world.page.getByRole('textbox', { name: ncs_selectors.txtGroupName  }).fill(groupName);
            await this.world.page.getByRole('combobox', { name: ncs_selectors.txtBrand }).click();
            await this.world.page.getByRole('option', { name: brand }).click();
            await this.world.page.getByRole('button', { name: 'Open' }).nth(1).click({force:true, timeout:20000});
         //   await this.world.page.getByRole('option', { name: franchiseOne }).click();
            await this.world.page.getByRole('option').first().click();
            await this.world.page.getByRole('button', { name: 'Open' }).nth(1).click({force:true});
          //  await this.world.page.getByRole('option', { name: franchiseTwo }).click();
            await this.world.page.getByRole('option').first().click();

        let dashboardVisible = false;

        while (!dashboardVisible) {
            await this.world.page.getByRole('button', { name: ncs_selectors.btnCreateGroup }).click({ force: true, timeout: 30000 });

            try {
                // Try to locate the Dashboard button with a short timeout to check if it's visible
                await this.world.page.getByRole('button', { name: 'Dashboard' }).waitFor({ timeout: 3000 });
                dashboardVisible = true; // If found without error, exit loop
            } catch (error) {
                // If not found, continue the loop and click again
                dashboardVisible = false;
            }
        }

        const regex = new RegExp(`^${groupName} column$`);
        console.log("regular ex value#################################"+regex);
        await expect(this.world.page.getByRole('gridcell', { name: groupName })).toBeVisible();
        // Select the first 4 column headers (th) inside the table header row
        const headers = await this.world.page.$$(`table.e-table > thead > tr > th`);
        // Get the text content of the first 4 headers
        const headerTexts = await Promise.all(
            headers.slice(0, 4).map(async (th) => {
                return (await th.innerText()).trim();
            })
        );
        // Expected text values for the first 4 columns
        const expectedHeaders = ['Group Name', 'Brand', 'Franchises', 'Actions'];
        expect(headerTexts.length).toBe(expectedHeaders.length);
        for (let i = 0; i < expectedHeaders.length; i++) {
            expect(headerTexts[i]).toBe(expectedHeaders[i]);
        }
    }
    async verifydashboardMyfranchiseGroup(dataTable: DataTable) {
        const data = dataTable.hashes()[0];
        const groupName = data["Groupname"];
        await expect( this.world.page.getByRole('button', { name: 'Dashboard' })).toBeVisible();
        await this.world.page.getByRole('button', { name: 'Dashboard' }).click();
        await expect(this.world.page.getByRole('combobox', { name: 'Filter' })).toBeVisible();
        await this.world.page.getByRole('combobox', { name: 'Filter' }).click();
        await expect(this.world.page.getByRole('option', { name: groupName })).toBeVisible();
        await this.world.page.getByRole('option', { name: groupName }).click();

        //Clean up of test data after testing
        await this.world.page.getByRole('button', { name: ncs_selectors.myFranchisegroup }).click();
        await expect(this.world.page.getByRole('gridcell', { name: groupName })).toBeVisible();
        // Get all table rows
        const rows = await this.world.page.$$(`#franchiseGroups_content_table > tbody > tr`);

        for (const row of rows) {
            // Get text of the first column (td:nth-child(1))
            const firstColumnText = (await row.$eval('td:nth-child(1)', el => el.textContent?.trim() || ''));

            // Check if it matches your expected text
            if (firstColumnText === groupName) {
                // Find the Delete icon in the 4th column (adjust selector if needed)
                const deleteButton = await row.$('td:nth-child(4) >div>div>div>button:nth-child(2)');
                if (deleteButton) {
                    await deleteButton.click();
                    await this.world.page.getByRole('button', { name: 'DELETE' }).click();
                    await expect(this.world.page.getByText('Success', { exact: true })).toBeVisible();
                    console.log(`Clicked delete on row with group: ${firstColumnText}`);
                } else {
                    console.error('Delete icon not found in the 4th column');
                }

                break;
            }
        }
    }

}
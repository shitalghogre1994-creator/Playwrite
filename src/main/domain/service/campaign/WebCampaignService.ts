import {DataTable} from "@cucumber/cucumber";
import TestContext from "../../../state/TestContext";
import {CampaignService} from "./CampaignService";
import {expect} from "@playwright/test";
import {faker} from "@faker-js/faker";
import {campaign_selectors} from "../../../../test/page_objects/campaign.page";
import Lead from "../../model/Lead";

export default class WebCampaignService extends CampaignService {

    constructor(protected world: TestContext) {
        super(world);
    }

    async createCampaign(dataTable: DataTable) {
        const data = dataTable.hashes();
        for (const row of data) {
            const brandName: string = row["Brand"];
            const franchises: string = row["Franchises"]
            const country: string = row["Country"];
            const supportType: string = row["Support Type"];
            const numberType: string = row["Number Type"]
            const referralTypes: string = row["Referral Types"];
            const referralSource: string = row["Referral Source"];
            let lead = new Lead()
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
            console.log('📅 Campaign Start Date:', startDate);
            console.log('📅 Campaign End Date:', endDate);
            const name = `Automation_${faker.person.firstName()}`;
            const displayName = `Display_${name}`;
            const phoneNumber = faker.helpers.fromRegExp('[0-9]{10}');

            //Create campaign
            await this.world.page.getByRole('button', {name: campaign_selectors.addCampaign}).click();

            //Enter the campaign details
            await this.world.page.getByRole('textbox', {name: campaign_selectors.campaignName}).first().fill(name);
            console.log(`📝 Campaign Name: ${name}`);
            await this.world.page.getByRole('textbox', {name: campaign_selectors.campaignDisplay}).fill(displayName);
            console.log(`🏷️ Campaign Display Name: ${displayName}`);
            await this.world.page.getByRole('combobox', {name: campaign_selectors.selectBrand}).click();
            await this.world.page.getByRole('option', {name: brandName}).click();
            await this.world.page.getByRole('combobox', {name: campaign_selectors.franchisesName}).click();
            await this.world.page.getByRole('option', {name: franchises}).click();
            await this.world.page.getByRole('combobox', {name: campaign_selectors.selectCountry}).click();
            await this.world.page.getByRole('option', {name: country}).click();
            await this.world.page.getByRole('textbox', {name: campaign_selectors.phoneNumber}).click();
            await this.world.page.getByRole('textbox', {name: campaign_selectors.phoneNumber}).fill(phoneNumber);
            console.log(`📞 Campaign Phone Number: ${phoneNumber}`);
            await this.world.page.getByRole('textbox', {name: campaign_selectors.campaignStartDate}).click();
            await this.world.page.getByRole('textbox', {name: campaign_selectors.campaignStartDate}).fill(startDate);
            await this.world.page.getByRole('textbox', {name: campaign_selectors.campaignEndDate}).click();
            await this.world.page.getByRole('textbox', {name: campaign_selectors.campaignEndDate}).fill(endDate);
            await this.world.page.getByRole('combobox', {name: campaign_selectors.supportType}).click();
            await this.world.page.getByRole('option', {name: supportType}).click();
            await this.world.page.getByRole('combobox', {name: campaign_selectors.numberType}).click();
            await this.world.page.getByRole('option', {name: numberType}).first().click();
            await this.world.page.getByRole('button', {name: campaign_selectors.addReferralTypes}).click();
            await this.world.page.waitForTimeout(3000)
            await this.world.page.getByRole('combobox', {name: campaign_selectors.campaignReferralType}).click();
            await this.world.page.getByRole('option', {name: referralTypes}).click();
            await this.world.page.getByRole('combobox', {name: campaign_selectors.selectReferralSource}).click();
            await this.world.page.getByRole('option', {name: referralSource}).click();
            await this.world.page.getByRole('button', {name: 'Save'}).click();
            await this.world.page.getByRole('button', {name: campaign_selectors.addCampaignButton}).click();
            await expect(this.world.page.getByText(campaign_selectors.createCampaignSuccessMessage)).toBeVisible({timeout: 20000});
            lead.setPhoneNumber(phoneNumber);
            lead.setName(name);
            this.world.setLead(lead);
            console.log('✅ Campaign created successfully');
        }
    }

    async searchCampaign(dataTable: DataTable) {
        let lead = this.world.getLead();
        const data = dataTable.hashes();
        for (const row of data) {
            const brandName: string = row["Brand"];
            const numberType: string = row["Number Type"]
            let name=lead.getName()
            let phoneNumber=lead.getPhoneNumber()
            await this.world.page.waitForTimeout(2000);
            await this.world.page.getByTestId(campaign_selectors.campaignFilters).click();
            await this.world.page.getByRole('textbox', { name: campaign_selectors.campaignSearchName }).click();
            await this.world.page.getByRole('textbox', { name: campaign_selectors.campaignSearchName }).fill(name);
            await this.world.page.getByRole('combobox', { name: campaign_selectors.selectBrand}).click();
            await this.world.page.getByRole('option', { name: brandName }).click();
            await this.world.page.getByRole('textbox', { name: campaign_selectors.phoneNumber}).click();
            await this.world.page.getByRole('textbox', { name: campaign_selectors.phoneNumber }).fill(phoneNumber);
            await this.world.page.getByRole('combobox', { name: campaign_selectors.numberType }).click();
            await this.world.page.getByRole('option', { name: numberType }).click();
            await this.world.page.getByRole('checkbox', { name: campaign_selectors.activeCampaign }).check();
            await this.world.page.getByRole('button', { name: campaign_selectors.searchButton }).click();
            await this.world.page.waitForTimeout(2000);
            await expect(this.world.page.getByRole('gridcell', {name: name})).toBeVisible({timeout: 20000});
            console.log('🔍 Campaign verified successfully');
        }
    }

    async updateCampaign(dataTable: DataTable) {
        const data = dataTable.hashes();
        for (const row of data) {
            const franchises: string = row["Franchises"]
            await this.world.page.getByRole('button', {name: campaign_selectors.editButton}).click();
            await this.world.page.getByRole('combobox', { name: campaign_selectors.franchisesName }).hover();
            await this.world.page.getByRole('button', { name: 'Clear'}).click();
            await this.world.page.getByRole('combobox', {name: campaign_selectors.franchisesName}).click();
            await this.world.page.getByRole('option', {name: franchises}).click();
            await this.world.page.getByRole('button', { name: campaign_selectors.updateCampaign }).click();
            await expect(this.world.page.getByText(campaign_selectors.campaignSuccessMessage)).toBeVisible({timeout: 20000});
            console.log('🔄 Campaign updated successfully');
        }
    }

    async deleteCampaign(){
        await this.world.page.waitForTimeout(2000);
        await this.world.page.locator(campaign_selectors.deleteButton).click();
        await this.world.page.getByRole('button', { name: campaign_selectors.delete }).click();
        await expect(this.world.page.getByText(campaign_selectors.deleteSuccessMessage)).toBeVisible({timeout: 20000});
        console.log('🗑️ Campaign deleted successfully');
    }
}

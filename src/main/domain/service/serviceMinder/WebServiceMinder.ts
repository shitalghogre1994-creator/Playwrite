import {expect} from "@playwright/test";
import TestContext from "../../../state/TestContext";
import {serviceMinderService} from "./serviceMinderService";

export default class WebServiceMinder extends serviceMinderService {


    constructor(protected world: TestContext) {
        super(world);
    }
// Function to clean phone number
    async cleanPhoneNumber(phone :any) {
        return phone.replace(/\D/g, '');
    }
    async VerifyCustomerContact() {
        let contact = this.world.getCustomer().getPhoneNumber();
        const cleanedNumber = await this.cleanPhoneNumber(contact);
        console.log('Contact created is ', cleanedNumber);
        await expect(this.world.page.locator('i.fa-address-card')).toBeVisible({timeout: 60000});
        await  this.world.page.locator('i.fa-address-card').click();
        await expect(this.world.page.locator('td[role="gridcell"][aria-colindex="3"]').getByRole('textbox')).toBeVisible({timeout: 60000});
        await  this.world.page.locator('td[role="gridcell"][aria-colindex="3"]').getByRole('textbox').fill(cleanedNumber);
        await  this.world.page.locator('td[role="gridcell"][aria-colindex="3"]').getByRole('textbox').press('Enter');
        await  expect(this.world.page.locator('td[role="gridcell"][aria-colindex="2"] a')).toBeVisible({timeout: 60000})
        await  this.world.page.locator('td[role="gridcell"][aria-colindex="2"] a').click();
        await expect(this.world.page.locator('i.fa-regular.fa-chevron-down')).toBeVisible({timeout: 60000});
        await this.world.page.locator('i.fa-regular.fa-chevron-down').click();
        const creditCardTd = this.world.page.locator('#credit-card-on-file-details');
        await expect(creditCardTd).toBeVisible();
        await expect(creditCardTd).toHaveCount(1);
        const emailTd = this.world.page.locator('tr').first().locator('td').first();
        await expect(emailTd).toBeVisible();
        await expect(emailTd).toHaveCount(1);
        const phoneLink = this.world.page.locator('a[href^="tel:"]');
        await expect(phoneLink).toBeVisible();
        await expect(phoneLink).toHaveCount(1);

    }

}
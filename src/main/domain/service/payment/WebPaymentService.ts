import { DataTable } from "@cucumber/cucumber";
import TestContext from "../../../state/TestContext";
import { PaymentService } from "./PaymentService";
import { expect } from "@playwright/test";

export class WebPaymentService extends PaymentService {

    constructor(protected world: TestContext) {
        super(world);
        // Constructor of the subclass
    }

    async enterCreditCardInfo(dataTable: DataTable) {
        const data = dataTable.hashes()[0];
        const zipCode = data["zipCode"];
        const cardNumber: string = data["CardNumber"];
        const expiryMonth = data["ExpiryMonth"];
        const expiryYear = data["ExpiryYear"];
        const cvv = data["CVV"];
        //await this.world.page.getByTestId('next-step-Credit Card Information').click({timeout:6000});
        const getZipcode = await this.world.page.getAttribute('//span[contains(text(),"Zip")]/ancestor::legend/ancestor::fieldset/preceding-sibling::input', 'value');
        await expect(getZipcode).toEqual(zipCode);
        await this.world.page.waitForTimeout(5000);
        await this.enterCreditCardDetails(cardNumber, expiryMonth, expiryYear, cvv);
    }

    async verifyCardSavedSuccessfully() {
        await this.world.page.waitForTimeout(5000);
        await expect(this.world.page.locator('text=Card saved successfully!')).toBeVisible();
        await this.world.page.waitForTimeout(5000);
        await this.world.page.getByRole('button', { name: 'Appointment' }).click();
    }

    async errorMessageForInvalidCCInfoFirst2Attempts(dataTable: DataTable) {
        const data = dataTable.hashes()[0];
        const cardNumber: string = data["CardNumber"];
        const expiryMonth = data["ExpiryMonth"];
        const expiryYear = data["ExpiryYear"];
        const cvv = data["CVV"];
        await expect(this.world.page.locator('text=Address or Card Validation Value does not match, please try again')).toBeVisible();
        await this.enterCreditCardDetails(cardNumber, expiryMonth, expiryYear, cvv);
        await expect(this.world.page.locator('text=Address or Card Validation Value does not match, please try again')).toBeVisible();
        await this.enterCreditCardDetails(cardNumber, expiryMonth, expiryYear, cvv);
    }

    async enterCreditCardDetails(cardNumber: string, expiryMonth: string, expiryYear: string, cvv: string) {
        await this.world.page.getByRole('button', { name: 'Process Credit Card' }).click();
        await this.world.page.waitForTimeout(10000);
        const iframeElementHandle = await this.world.page.waitForSelector('iframe[title="Payment Gateway"]');
        const frame = await iframeElementHandle.contentFrame();

        if (!frame) {
            throw new Error("Frame with title 'Payment Gateway' not found");
        }

        await frame.click('input[id="cardNumber"]');
        await frame.waitForTimeout(100);
        await frame.fill('input[id="cardNumber"]', cardNumber, { timeout: 1000 });
        await frame.click('#ddlExpirationMonth');
        await frame.selectOption('#ddlExpirationMonth', expiryMonth);
        await frame.click('#ddlExpirationYear');
        await frame.selectOption('#ddlExpirationYear', expiryYear);
        await frame.click('#CVV');
        await frame.waitForTimeout(100);
        await frame.fill('#CVV', cvv, { timeout: 1000 });
        await frame.click('#submit');
    }

    async errorMessageForInvalidCCInfoThirdAttempt() {
        await expect(this.world.page.locator('text=Unexpected Error Occurred.')).toBeVisible();
        await this.world.page.getByRole('button', { name: 'Appointment' }).click();
    }
}
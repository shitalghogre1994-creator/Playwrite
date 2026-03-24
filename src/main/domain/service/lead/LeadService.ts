import { DataTable } from "@cucumber/cucumber";
import TestContext from "../../../state/TestContext";
import { expect } from "@playwright/test";
import { lead_selectors } from "../../../../test/page_objects/lead.page";
import Lead from "../../model/Lead";

export abstract class LeadService {

    constructor(protected world: TestContext) {
    }

    abstract verifyZipCode(): void;

    abstract enterUserInfo(notes: string, customerType: string): void;

    enterUserInfoProd?(notes: string, serviceType: string, customerInfo?: DataTable): void;

    abstract enterNameInfo(dataTable: DataTable): void;

    abstract enterServiceInfo(serviceDetails: DataTable): void;

    async verifyFees() {
        if (await this.world.page.getByRole('button', { name: 'Fees' }).isVisible()) {
            try {
                await this.world.page.getByRole('button', { name: 'Fees' }).click({ timeout: 20000 });
                await expect(this.world.page.getByRole('button', { name: 'Appointment' }).first()).toBeVisible({ timeout: 20000 });
            } catch (e) {
                await this.world.page.getByRole('button', { name: 'Fees' }).click({ timeout: 20000 });
                await expect(this.world.page.getByRole('button', { name: 'Appointment' }).first()).toBeVisible({ timeout: 20000 });
            }
        }
    }

    abstract submitLead(dataTable: DataTable): void;

    abstract enterZipCode(): void;

    abstract enterZipCodeandName(): void;

    abstract cancelSchedule(): void;

    abstract rescheduleAppointment(): void

    abstract generateQuotes(): void;

    abstract zipCode(zipCode: string): void;

    abstract enterFeeInfo(dataTable: DataTable): void;

    abstract outlookEmailSend(): void;

    abstract enterCustomerDetails(dataTable: DataTable): void;

    abstract verifyServiceMinderIframeVisibility(): void;

    abstract enterBlackoutZipCode(): void;

    abstract enterLeadServiceInfo(serviceDetails: DataTable): void;

    abstract enterNoContactsZipCode(): void;

    abstract navigateToServiceMinderHostedPage(): void;

    abstract verifyIsRequiredMessageVisibility(): void;

    abstract verifyNotRequiredMessageVisibility(): void;

    abstract enterServiceMinderCreditCardDetails(dataTable: DataTable): void;

    abstract cardLast4Digit(): void;

    abstract submittingTheCall(dataTable: DataTable): void;

    abstract skipCreditCardDetailsWarningMessage(): void;

    abstract skipCreditCardDetails(): void;

    abstract skipCreditCardDetailsForNotRequired(): void;

    abstract enterInformationForACampaignCall(dataTable: DataTable): void;

    abstract submitLeadWithoutCustomer(dataTable: DataTable): void;

     async submitFollowUpRequest(dataTable: DataTable){
        const page = this.world.page;
        const data = dataTable.hashes();
        const dispositions = data[0].Dispositions;
        const pos = data[0].PoS;
        try {
            const OfficeFollowUpReq = page.getByRole('button', { name: 'Office Follow Up Request' });
            if (await OfficeFollowUpReq.isVisible()) {
                await OfficeFollowUpReq.click();
                await page.waitForTimeout(2000)
            }
            await page.getByRole('button', { name: 'Closing' }).click();
            await page.locator('#mui-component-select-reasonForDisposition').click();
            await page.locator('li.MuiMenuItem-root', { hasText: `${dispositions}` }).click();
            await page.waitForTimeout(2000)
            await expect(page.getByRole('button', { name: 'Submit Call', exact: true })).toBeVisible();
            await page.getByRole('button', { name: 'Submit Call', exact: true }).click();
        } catch (error) {
            throw new Error(`Failed to submit follow up request: ${error}`);
        }
        if (!this.world.getLead()) {
            let leadData = new Lead();
            this.world.setLead(leadData);
        }
        this.world.getLead().setPos(pos);
    }



    enterDetailsAndSubmitAppointment(dataTable: DataTable) {
    }

    abstract serviceMinderCreditCardInvalidErrorMessage(dataTable: DataTable): void;

    abstract errorMessageForExpiryDate(): void;

    abstract errorMessageForCVV(): void;

    abstract errorMessageForCreditCardNumber(): void;

    abstract verifyHostedPaymentPageVisibility(): void;
    abstract verifyHouseCallProIframeVisibility(): void;
    abstract enterInformationDetails(dataTable: DataTable): void;
    abstract enterZipcodeAndUserName(dataTable: DataTable): void;
    abstract enterNotesAndCallType(dataTable: DataTable): void;
    abstract addCreditCardDetails(dataTable: DataTable): void;
}
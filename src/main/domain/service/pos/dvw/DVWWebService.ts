import TestContext from '../../../../state/TestContext';
import {expect} from "@playwright/test";
import {dvw_lead_page_selectors} from "../../../../../test/page_objects/dvw/lead.page";
import {DataTable, world} from "@cucumber/cucumber";
import Lead from "../../../model/Lead";
import Customer from "../../../model/Customer";
import WorkOrder from "../../../model/WorkOrder";
import {PoSService} from "../PoSService";
import SyncJob from "../../../model/SyncJob";
import axios from 'axios';
import console from "node:console";

export class DVWWebService extends PoSService {

    constructor(protected world: TestContext) {
        super(world);
    }

    async workNavigation(workType: string): Promise<void> {
        await this.world.page.getByRole('link', {name: 'Brand Logo'}).click({timeout: 60000});
        await expect(this.world.page.locator('[data-test-id="nav-main-sidebar_work"]')).toBeVisible({timeout: 60000});
       // await expect(this.world.page.getByRole('button', {name: 'Work'}).first()).toBeVisible({timeout: 60000});
        await this.world.page.locator('[data-test-id="nav-main-sidebar_work"]').click({timeout: 60000});
        switch (workType.toUpperCase()) {
            case "LEADS":
                await this.world.page.locator('[data-test-id="nav-main-sidebar_leads"]').click();
                await expect(this.world.page.getByPlaceholder('Search Leads')).toBeVisible({timeout: 20000});
                break;
            case "WORK ORDER":
                await this.world.page.locator('[data-test-id="nav-main-sidebar_order"]').click();
                await expect(this.world.page.getByPlaceholder('Search Work Order')).toBeVisible({timeout: 20000});
                break;
            case "INVOICES":
                await this.world.page.locator('[data-test-id="nav-main-sidebar_invoice"]').click();
                await expect(this.world.page.getByTestId('invoice-listing-search')).toBeVisible({timeout: 20000});
                break;
            case "HISTORICAL DATA":
                await this.world.page.locator('[data-test-id="nav-main-sidebar_historicalData"]').click();
                await expect(this.world.page.getByTestId('history-listing-search').getByPlaceholder('Search')).toBeVisible({timeout: 20000});
                break;
            default:
                break;
        }
    }

    async searchLead(leadNumber: string): Promise<void> {
        await this.workNavigation('Leads');
        await expect(this.world.page.getByPlaceholder('Search Leads')).toBeVisible({timeout: 20000})
        await this.world.page.getByRole('button', {name: 'MORE OPTIONS'}).click();
        await this.world.page.getByTestId('list-item-button-0').getByRole('checkbox').click();
        await this.world.page.locator('.MuiBackdrop-root').click();
        await this.world.page.getByPlaceholder('Search Leads').click();
        await this.world.page.getByPlaceholder('Search Leads').fill(leadNumber);
        await this.world.page.getByText('in Lead Number', {exact: true}).click({timeout: 60000});
        await expect(this.world.page.getByRole('link', {name: leadNumber})).toBeVisible({timeout: 60000});
        await this.world.page.getByRole('link', {name: leadNumber}).click();
        await expect(this.world.page.getByTestId('wo-tab_0').first())
            .toContainText('Details', {timeout: 20000});
    }

    async searchWO(workOrderNumber: string): Promise<void> {
        await this.workNavigation('Work Order');
        await expect(this.world.page.locator('#leads-listing-search')).toBeVisible({timeout: 20000})
        await this.world.page.locator(('#leads-listing-search')).click();
        await this.world.page.locator('#leads-listing-search').fill(workOrderNumber);
        await this.world.page.getByText('in Work Order ID', {exact: true}).click();
        await expect(this.world.page.getByRole('link', {name: workOrderNumber})).toBeVisible({timeout: 20000});
        await this.world.page.getByRole('link', {name: workOrderNumber}).click();
        await expect(this.world.page.getByTestId('wo-tab_0').first())
            .toContainText('Details', {timeout: 20000});
    }

    async convertLeadToWorkOrder(dataTable: DataTable): Promise<void> {
        const data = dataTable.hashes();
        for (const row of data) {
            let lead: Lead = this.world.getLead();
            let leadNumber: string = lead.getLeadNumber();
            let appointmentType: string = lead.getAppointmentType();
            const leadUpdateStatus: string = row["Status"];
            const leadConvertedStatus: string = row["LeadConvertedStatus"];
            const futureDate = row["FutureDaysAdd"];
            const skipServicePro = row["skipServicePro"];
            console.log(`Lead Update Status : ${leadUpdateStatus}, Lead Converted Status : ${leadConvertedStatus}`);
            lead.setStatus(leadUpdateStatus);
            await this.searchLead(leadNumber);
            //Schedule to convert lead to Estimate
            await this.performSchedule(skipServicePro);
            //Convert to Estimate and capture Estimate Number
            await this.world.page.getByTestId('wo-button-save').click();
            await this.searchLead(leadNumber);
            await expect(this.world.page.getByTestId('wo-details-panel').getByTestId('appointment-info-panel'))
                .toContainText(`Status${leadConvertedStatus}`, {timeout: 20000});
            await this.world.page.getByTestId('wo-details-panel').getByTestId('wo-tab_1').click();
            await expect(this.world.page.getByTestId('lead-wo-link')).toBeVisible({timeout: 20000})
            const workOrderNumber: string = await this.world.page.getByTestId('lead-wo-link').innerText();
            this.world.attach("Work Order Number : " + workOrderNumber);
            console.log("Work Order Number : " + workOrderNumber);
            //Create Work Order Object and persist Work Order Number
            let workOrder: WorkOrder = new WorkOrder();
            workOrder.setWorkOrderNumber(workOrderNumber);
            //Persist lead and estimate state
            this.world.setLead(lead);
            this.world.setWorkOrder(workOrder);
            console.log('Work Order Persisted : ', this.world.getWorkOrder().getWorkOrderNumber());
        }
    }

    private async performSchedule(skipServicePro) {
        let servicePro: string;
        let role: string;
        if (this.world.getUser() !== undefined) {
            servicePro = this.world.getUser().getFullName();
            role = this.world.getUser().getUserRole();
        }
        // Log to verify skipServicePro value
        console.log("skipServicePro: ", skipServicePro)

        await this.world.page.getByTestId('schedule-btn').click();
        await this.world.page.getByTestId('schedulingRules-toggle').getByRole('checkbox').click();
        //Adding this to select Full Day by default
        await expect(this.world.page.getByLabel('Full Day')).toBeEnabled({timeout: 20000});
        await this.world.page.getByLabel('Full Day').check();

        if (skipServicePro) {
            console.log("Skipping ServicePro selection.");
        } else if (servicePro === undefined || role === "BU Operator" || role === "BU Admin") {
            //If ServicePro is undefined, i.e no user created during the workflow, use the first service pro available from checkbox
            //If role is BU Operator or BU Admin, i.e user created by not available in schedule, then select 1st service pro
            await this.world.page.locator(".assign-work-force-sec .MuiTypography-alignLeft")
                .first().click();
            servicePro = await this.world.page.locator(".assign-work-force-sec .MuiTypography-alignLeft").first().innerText();
            //this.world.getEstimate().setServicePro(servicePro);
            console.log("The service pro is ", servicePro)
        } else {
            await this.world.page.getByText(servicePro).click();
        }

        //await this.world.page.getByTestId('update-schedule-appointment').click();
        await this.world.page.getByTestId('wo-button-scheduled-done-button').click();
        console.log("check syso ");
    }

    async addNotes(notes: string) {
        await this.world.page.getByRole('tab', {name: 'Notes'}).click();
        const addNote = this.world.page.getByTestId('wo-notes-panel').getByPlaceholder('Write a note...');
        await addNote.click()
        await addNote.fill(`${notes}`);
        await this.world.page.getByTestId('wo-notes-panel').getByTestId('wo-button-wo-add_notes').click();
        await this.world.page.locator('//button[@role="tab"][text()="Details"]').click();
    }

    async addDiscount(discountAmount?: string): Promise<void> {
        await this.world.page.getByTestId('wo-button-testId-add-discount').click();
        await this.world.page.getByTestId('wo-discount-discount-type-custom').getByRole('radio').check();
        await this.world.page.getByTestId('wo-discount-discount-fixed-input').locator('div').click();
        await this.world.page.locator('//input[@placeholder="Amount"]').fill(discountAmount);
        await this.world.page.getByPlaceholder('Describe the discount in a').click();
        await this.world.page.getByPlaceholder('Describe the discount in a').fill('Applying Discount');
        await this.world.page.getByTestId('wo-button-add-discount').click({timeout: 20000});
        await this.world.page.getByTestId('wo-discount-value').click();
    }

    async addCustomTax(customTax: string): Promise<void> {
        await expect(this.world.page.getByTestId('select-tax').getByText('Change')).toBeVisible({timeout: 20000});
        await this.world.page.getByTestId('select-tax').getByText('Change').scrollIntoViewIfNeeded();
        await this.world.page.getByTestId('select-tax').getByText('Change').click();
        await this.world.page.getByTestId('tax-type-custom').getByRole('radio').check();
        await this.world.page.getByPlaceholder('Percentage').click();
        await this.world.page.getByPlaceholder('Percentage').fill(customTax);
        await this.world.page.getByTestId('tax-dialog-action-btn').click();
    }

    async addStandardTax(): Promise<void> {
        await expect(this.world.page.getByTestId('select-tax').getByText('Change')).toBeVisible({timeout: 20000});
        await this.world.page.getByTestId('select-tax').getByText('Change').scrollIntoViewIfNeeded();
        if (await this.world.page.getByRole('button', {name: 'Show less'}).isVisible({timeout: 20000})) {
            await this.world.page.getByRole('button', {name: 'Show less'}).click();
        }
        await this.world.page.getByTestId('select-tax').getByText('Change').click();
        await this.world.page.getByTestId('tax-type-active').getByRole('radio').check();
        await this.world.page.getByTestId('tax-dialog-action-btn').click();
    }

    async updateWorkOrder(dataTable: any): Promise<void> {
        const workOrderNumber = this.world.getWorkOrder().getWorkOrderNumber();
        await this.searchWO(workOrderNumber);
        await this.world.page.getByRole('tab', {name: 'Details'}).click();
        let workOrder = this.world.getWorkOrder();
        let customer = this.world.getCustomer();
        const data: Record<string, string>[] = dataTable.hashes();
        let serviceName: string | undefined;
        let discount: string | undefined;
        for (const row of data) {
            const category: string | undefined = row["Category"];  // Category
            const serviceCode: string | undefined = row["ServiceCode"];
            serviceName = row["ServiceName"];  // Service Name
            const notes: string | undefined = row["Notes"];
            const customTax: string | undefined = row["CustomTax"]
            const standardTax: string | undefined = row["StandardTax"]
            discount = row["Discount"]
            if (notes !== undefined) {
                await this.addNotes(workOrder.getNotes()); //commented as private note section is disabled in DVW
            }
            if (customTax !== undefined) {
                await this.addCustomTax(customTax);
            }
            if (standardTax !== undefined) {
                await this.addStandardTax();
            }
            if (discount !== undefined) {
                await this.addDiscount(discount);
            }
        }
        await this.world.page.getByTestId('wo-button-save').click({timeout: 20000});
        await expect(this.world.page.getByText('Data has been updated')).toBeVisible({timeout: 20000});
        await this.world.page.getByTestId('wo-button-save').click({timeout: 20000});
        await expect(this.world.page.getByText('Data has been updated')).toBeVisible({timeout: 20000});
        const subtotalAmount = await this.world.page.getByTestId('wo-subtotal-value').innerText();
        const taxAmount = await this.world.page.getByTestId('wo-tax-value').innerText();
        const totalAmount = await this.world.page.getByTestId('wo-total-amount').innerText();
        if (discount != undefined) {
            const discountAmount = await this.world.page.getByTestId('wo-discount-value').innerText();
            workOrder.setDiscountAmount(discountAmount);
        }
        workOrder.setTaxAmount(taxAmount);
        workOrder.setSubTotalAmount(subtotalAmount);
        workOrder.setTotalAmount(totalAmount);
    }

    async performInvoice(dataTable: DataTable): Promise<void> {
        const data = dataTable.hashes();
        for (const row of data) {
            const initialPaymentStatus: string = row["InitialPaymentStatus"];
            const subtotal: string = row["Subtotal"];
            const tax: string = row["Tax"];
            const total: string = row["Total"];
            const fop: string = row["FormOfPayment"];
            const customAmountPartialAmount: string = row["CustomAmount"];
            const finalPaymentStatus: string = row["FinalPaymentStatus"];
            const expectedBalanceDue: string = row["BalanceDue"];

            console.log(`Initial Payment Status : ${initialPaymentStatus}
                , Form of Payment : ${fop}, Final Payment Status : ${finalPaymentStatus}`);

            let workOrderNumber = this.world.getWorkOrder().getWorkOrderNumber();
            await this.workNavigation("Invoices");

            if (await this.world.page.getByTestId('active-filters-clear-all-wo-listing-search').isVisible()) {
                await this.world.page.getByTestId('active-filters-clear-all-wo-listing-search').click();
            }

            await this.world.page.getByTestId('invoice-listing-search').getByPlaceholder('Search').click();
            await this.world.page.getByTestId('invoice-listing-search').getByPlaceholder('Search').fill(workOrderNumber);
            await this.world.page.getByText(`${workOrderNumber} in Work Order ID`).click({timeout: 20000})
            //await this.world.page.getByTestId('invoice-listing-search').getByPlaceholder('Search').press('Enter');
            await this.world.page.getByRole('link', {name: workOrderNumber}).first().click();
            await expect(this.world.page.getByTestId('invoice-view-payment')).toBeVisible({timeout: 20000});

            if (total !== undefined) {
                //Validate total amount before payment
                await expect(this.world.page.locator("[class='total-table']")).toContainText(subtotal, {timeout: 20000});
                await expect(this.world.page.locator("[class='total-table']")).toContainText(tax, {timeout: 20000});
                await expect(this.world.page.locator("[class='total-table']")).toContainText(total, {timeout: 20000});
                this.world.attach("Subtotal at the final payment page : " + subtotal);
                this.world.attach("Tax at the final payment page : " + tax);
                this.world.attach("Total Invoice Amount at the final payment page : " + total);

                const buffer = await this.world.page.screenshot({fullPage: true});
                this.world.attach(buffer, {mediaType: 'image/png'});
            }

            await this.world.page.getByTestId('invoice-view-payment').click();
            await this.world.page.getByTestId('wo-button-pay_now').click();
            // Check if the dialog exists and click No
            if (await this.world.page.getByText('Checklist Missing').isVisible()) {
                await this.world.page.getByTestId('add-checklist-secondAction-btn').click();
            }
            //this.world.getWorkOrder().setInvoiceNumber(workOrderNumber);
            await expect(this.world.page.getByText('Choose Mode of Payment')).toBeVisible({timeout: 20000});
            switch (fop.toUpperCase()) {
                case "CASH":
                    await this.world.page.getByLabel(`Cash`).check();
                    await this.world.page.getByTestId('wo-button-invoice-pay-now-modal-confirm-btn').click();
                    break;
                case "CHECK":
                    await this.world.page.getByLabel('Check').check();
                    await this.world.page.getByPlaceholder('Enter check #').click();
                    await this.world.page.getByPlaceholder('Enter check #').fill('12345');
                    const checkFrontFileChooserPromise = this.world.page.waitForEvent('filechooser');
                    await this.world.page.getByLabel('Upload').first().click();
                    const checkFrontfileChooser = await checkFrontFileChooserPromise;
                    await checkFrontfileChooser.setFiles('src/test/artifacts/Check1.png');
                    await expect(this.world.page.locator('form'))
                        .toContainText('Front of check', {timeout: 20000});
                    await this.world.page.waitForTimeout(1000);
                    const checkBackFileChooserPromise = this.world.page.waitForEvent('filechooser');
                    await this.world.page.getByLabel('Upload').first().click();
                    const checkBackfileChooser = await checkBackFileChooserPromise;
                    await checkBackfileChooser.setFiles('src/test/artifacts/Check2.png');
                    await expect(this.world.page.locator('form'))
                        .toContainText('Back of check', {timeout: 20000});
                    await expect(this.world.page.getByTestId('wo-button-invoice-pay-now-modal-confirm-btn'))
                        .toBeEnabled({timeout: 20000});
                    await this.world.page.getByTestId('wo-button-invoice-pay-now-modal-confirm-btn').click();
                    await expect(this.world.page.locator("[class='payment-transaction-summary']"))
                        .toContainText('Check: Check #', {timeout: 20000});
                    break;
                case "CC":
                    const cardNumber: string = this.world.parameters.CardNumber;
                    const cvvNumber: string = this.world.parameters.CardCvvNo;
                    const cardExpireDate: string = this.world.parameters.CardExpiryDate;
                    let customer: Customer = this.world.getCustomer();
                    let customerFirstName = customer.getCustomerFN();
                    let customerLastName = customer.getCustomerLN();
                    //Not working so far on demo, work with Nbly to get it resolved
                    await this.world.page.getByLabel('Credit Card').check();
                    await this.world.page.getByTestId('wo-button-invoice-pay-now-modal-confirm-btn').click();
                    // await this.world.page.goto('https://api.demo.convergepay.com/hosted-payments/?ssl_txn_auth_token=wmf9LidESQWG8gZseW9B0AAAAZGNZbt4#!/payment-form');
                    await this.world.page.getByLabel('Card Number').click({timeout: 60000});
                    await this.world.page.getByLabel('Card Number').fill(cardNumber);
                    await this.world.page.getByLabel('Expiration Date(MMYY)').click();
                    await this.world.page.getByLabel('Expiration Date(MMYY)').fill(cardExpireDate);
                    await this.world.page.getByLabel('CVV2').click();
                    await this.world.page.getByLabel('CVV2').fill(cvvNumber);
                    await this.world.page.getByLabel('First Name').click();
                    await this.world.page.getByLabel('First Name').fill(customerFirstName);
                    await this.world.page.getByLabel('Last name').fill(customerLastName);
                    await this.world.page.getByLabel('Postal Code').fill(this.world.parameters.zipCodeCaNWaM);
                    await this.world.page.getByRole('button', {name: 'Submit Payment'}).click();
                    await this.world.page.locator('.MuiTypography-root.PaymentSuccessful.MuiTypography-h2').isVisible({timeout: 20000});
                    try {
                        await expect(this.world.page.locator('.MuiTypography-root.PaymentSuccessful.MuiTypography-h2')).toContainText('Payment Successful', {timeout: 20000});
                    } catch (Eror) {

                    }
                    await this.world.page.getByRole('link', {name: 'Logo'}).click()
                    await expect(this.world.page.getByRole('button', {name: 'Work Work'}).first()).toBeVisible({timeout: 20000})
                    await this.world.page.getByRole('button', {name: 'Work Work'}).first().click();
                    await this.world.page.locator('[data-test-id="nav-main-sidebar_invoice"]').click();
                    await expect.soft(this.world.page.getByTestId('invoice-listing-search').getByPlaceholder('Search')).toBeVisible({timeout: 20000});


                    if (await this.world.page.getByTestId('active-filters-clear-all-wo-listing-search').isVisible()) {
                        await this.world.page.getByTestId('active-filters-clear-all-wo-listing-search').click();
                    }
                    await this.world.page.getByTestId('invoice-listing-search').getByPlaceholder('Search').click();
                    await this.world.page.getByTestId('invoice-listing-search').getByPlaceholder('Search').fill(workOrderNumber);
                    await this.world.page.getByTestId('invoice-listing-search').getByPlaceholder('Search').press('Enter');
                    await this.world.page.getByRole('link', {name: workOrderNumber}).first().click();
                    await expect(this.world.page.getByTestId('invoice-view-payment')).toBeVisible({timeout: 20000});
                    break;
                case "PAYPAL":
                    await this.world.page.getByLabel('P2P').click();
                    await expect(this.world.page.getByLabel('PayPal')).toBeVisible({timeout: 10000});
                    await this.world.page.getByLabel('PayPal').click();
                    await this.world.page.getByTestId('wo-button-invoice-pay-now-modal-confirm-btn').click();
                    await expect(this.world.page.getByTestId('invoice-page-content').locator('body')).toContainText('PayPal:', {timeout: 20000});
                    break;
                case "ACH":
                    await this.world.page.getByLabel('P2P').click();
                    await expect(this.world.page.getByLabel('ACH')).toBeVisible({timeout: 10000});
                    await this.world.page.getByLabel('ACH').click();
                    await this.world.page.getByTestId('wo-button-invoice-pay-now-modal-confirm-btn').click();
                    await expect(this.world.page.getByTestId('invoice-page-content').locator('body')).toContainText('ACH:', {timeout: 20000});
                    break;
                case "OTHERS":
                    await this.world.page.getByLabel('P2P').click();
                    await expect(this.world.page.getByLabel('Other')).toBeVisible({timeout: 10000});
                    await this.world.page.getByLabel('Other').click();
                    await this.world.page.getByTestId('wo-button-invoice-pay-now-modal-confirm-btn').click();
                    await expect(this.world.page.getByTestId('invoice-page-content').locator('body')).toContainText('Other:', {timeout: 20000});
                    break;
                default:
                    //Default FOP is cash if no appropriate value is passed
                    console.log("No appropriate value of FormOfPayment passed from gherkin, please pass either of : " +
                        "Cash, Cash - Partial, Check, Check - Partial, CC");
                    await this.world.page.getByLabel(`Cash`).check();
                    await this.world.page.getByTestId('wo-button-invoice-pay-now-modal-confirm-btn').click();
                    break;
            }

            // await expect(this.world.page.getByText('Work Order Number:')).toBeVisible({timeout: 20000});
            await this.world.page.getByTestId('header-back-button').click();
            await this.world.page.getByTestId('invoice-listing-search').getByPlaceholder('Search').click();
            await this.world.page.getByTestId('invoice-listing-search').getByPlaceholder('Search').fill(workOrderNumber);
            await this.world.page.getByText(`${workOrderNumber} in Invoice ID`).click({timeout: 20000})
            //await this.world.page.getByTestId('invoice-listing-search').getByPlaceholder('Search').press('Enter');
            await expect(this.world.page.locator(`[aria-label="Invoice Number: ${workOrderNumber}"]`)).toBeVisible({timeout: 20000});
            const actualFinalPaymentStatus: string = await this.world.page.locator("[id='Invoices_content_table']")
                .locator('tr').nth(0)
                .locator('td').nth(8)
                .innerText();
            this.world.attach("Actual Final Payment Status for Invoice : " + workOrderNumber + " is : " + actualFinalPaymentStatus)
            console.log("Actual Final Payment Status for Invoice : " + workOrderNumber + " is : " + actualFinalPaymentStatus);
            expect(actualFinalPaymentStatus).toContain(finalPaymentStatus);
            await this.world.page.getByRole('link', {name: workOrderNumber}).first().click();
            await expect(this.world.page.getByTestId('wo-button-refund')).toBeVisible({timeout: 20000});
            const balanceDueRowText = await this.world.page.locator("[class='balance-tr']").innerText();
            // const balanceDueRowText = await this.world.page.frameLocator('iframe[title="Invoice Page"]')
            //     .locator("[class='balance-tr']").innerText();
            console.log("Balance Due Row Text : " + balanceDueRowText);
            if (customAmountPartialAmount !== undefined) {
                expect(balanceDueRowText).not.toContain("$0.00");
            } else {
                expect(balanceDueRowText).toContain(expectedBalanceDue);
            }

            await this.world.page
                .getByRole('cell', {name: 'Payment Transaction Summary :'}).scrollIntoViewIfNeeded({timeout: 20000});
        }
    }

    /** async fetchSyncJob(){
     let syncJob = new SyncJob();
     let url = 'https://api2-test.dwyergroup.com/Identity/v1/Token';
     const data = new URLSearchParams({
     'grant_type': 'password',
     'username': this.world.parameters.franforceDBUserId,
     'password': this.world.parameters.franforceDBPassword
     });

     try {
     const response = await axios.post(url, data, {
     headers: {
     'Content-Type': 'application/x-www-form-urlencoded'
     }
     });
     this.world.setToken(response.data.access_token);
     console.log('Token Response:', JSON.stringify(response.data, null, 2));
     expect(this.world.getToken()).toBeDefined();
     } catch (error) {
     console.error("Error getting token:", error.response ? error.response.data : error.message);
     throw new Error('Failed to get access token');
     }
     await this.world.page.waitForTimeout(5000);
     //const jobNumber = this.world.getWorkOrder().getWorkOrderNumber();
     const jobNumber = String(this.world.getWorkOrder().getWorkOrderNumber());
     const syncSourceTypeId = this.world.parameters.syncSourceTypeId;
     const syncTenantId = this.world.parameters.syncTenantId;
     url = 'https://api2-test-syncgroup.dwyergroup.com/api/sync-jobs/search';
     const requestBody = {
     syncSourceTypeId: syncSourceTypeId,
     syncTenantId: syncTenantId,
     isActive: true,
     matchingJobNumbers: [jobNumber],
     };
     try {
     console.log('request for sync jobs',requestBody);
     const response = await axios.post(url, requestBody, {
     headers: { 'Authorization': `Bearer ${this.world.getToken()}` }
     });
     syncJob.setPOSSyncJobResponse(response.data);
     this.world.setSyncJob(syncJob);
     console.log('Sync Job Response:', JSON.stringify(response.data, null, 2));
     } catch (error) {
     console.error("Error fetching sync job:", error.response ? error.response.data : error.message);
     throw new Error('Failed to fetch sync job');
     }
     }*/
    async fetchSyncJob() {
        let syncJob = new SyncJob();
        let url = this.world.parameters.authApiBaseUrl;
        const data = new URLSearchParams({
            'grant_type': 'password',
            'username': this.world.parameters.franforceDBUserId,
            'password': this.world.parameters.franforceDBPassword
        });

        try {
            const response = await axios.post(url, data, {
                headers: {
                    'Content-Type': 'application/x-www-form-urlencoded'
                }
            });
            this.world.setToken(response.data.access_token);
            console.log('Token Response:', JSON.stringify(response.data, null, 2));
            expect(this.world.getToken()).toBeDefined();
        } catch (error) {
            console.error("Error getting token:", error.response ? error.response.data : error.message);
            throw new Error('Failed to get access token');
        }

        const jobNumber = String(this.world.getWorkOrder().getWorkOrderNumber());
        const syncSourceTypeId = this.world.parameters.syncSourceTypeId;
        const syncTenantId = this.world.parameters.syncTenantId;
        const urlSyncjob = this.world.parameters.syncJobsUrl;
        console.log('URl for sync job used is ', urlSyncjob);
        const requestBody = {
            syncSourceTypeId: syncSourceTypeId,
            syncTenantId: syncTenantId,
            isActive: true,
            matchingJobNumbers: [jobNumber],
        };

        // Polling configuration
        const pollInterval = 5000; // 5 seconds
        const maxDuration = 7 * 60 * 1000; // 7 minutes in milliseconds
        const maxAttempts = Math.floor(maxDuration / pollInterval); // 84 attempts
        let attempt = 0;
        let syncJobFound = false;

        console.log(`Starting to poll for sync job. Max attempts: ${maxAttempts} (${maxDuration / 1000} seconds)`);

        while (attempt < maxAttempts && !syncJobFound) {
            attempt++;
            console.log(`Polling attempt ${attempt}/${maxAttempts} for sync job...`);

            try {
                console.log('Request for sync jobs:', requestBody);
                const response = await axios.post(urlSyncjob, requestBody, {
                    headers: {'Authorization': `Bearer ${this.world.getToken()}`}
                });

                // Check if response has data (adjust condition based on your API response structure)
                if (response.data && Array.isArray(response.data) && response.data.length > 0) {
                    syncJob.setPOSSyncJobResponse(response.data);
                    this.world.setSyncJob(syncJob);
                    console.log('Sync Job Response:', JSON.stringify(response.data, null, 2));
                    console.log(`✓ Sync job found on attempt ${attempt}`);
                    syncJobFound = true;
                } else {
                    console.log(`Attempt ${attempt}: No sync job data found yet, retrying...`);
                    if (attempt < maxAttempts) {
                        await this.world.page.waitForTimeout(pollInterval);
                    }
                }
            } catch (error) {
                console.error(`Attempt ${attempt} - Error fetching sync job:`, error.response ? error.response.data : error.message);

                // If it's a timeout or network error, continue polling
                if (error.code === 'ECONNABORTED' || error.code === 'ETIMEDOUT' || error.response?.status >= 500) {
                    console.log(`Transient error on attempt ${attempt}, will retry...`);
                    if (attempt < maxAttempts) {
                        await this.world.page.waitForTimeout(pollInterval);
                    }
                } else {
                    // For other errors (4xx), throw immediately
                    throw new Error(`Failed to fetch sync job: ${error.message}`);
                }
            }
        }

        if (!syncJobFound) {
            throw new Error(`Sync job not found after ${maxAttempts} attempts (${maxDuration / 1000} seconds)`);
        }
    }

    async verifySyncJob() {
        await this.world.page.waitForTimeout(5000);
        expect(this.world.getSyncJob().getPOSSyncJobResponse()).toBeInstanceOf(Array);
        expect(this.world.getSyncJob().getPOSSyncJobResponse().length).toBeGreaterThan(0);
        const job = this.world.getSyncJob().getPOSSyncJobResponse()[0];
        this.world.getSyncJob().setPOSSyncJobId(job.syncJobId);
        this.world.getSyncJob().setPOSSyncCustomerId(job.syncCustomerId);
        this.world.getSyncJob().setPOSSyncLocationId(job.syncLocationId);
        expect(this.world.getSyncJob().getPOSSyncJobId(), 'syncJobId should be defined').toBeDefined();
        expect(this.world.getSyncJob().getPOSSyncCustomerId(), 'syncCustomerId should be defined').toBeDefined();
        expect(this.world.getSyncJob().getPOSSyncLocationId(), 'syncLocationId should be defined').toBeDefined();

    }


    async verifyCustomerSync() {
        const customerUrl = `${this.world.parameters.customerUrl}${this.world.getSyncJob().getPOSSyncCustomerId()}`;
        const contactsUrl = this.world.parameters.contactsUrl;
        const addressUrl = `${this.world.parameters.addressUrl}${this.world.getSyncJob().getPOSSyncCustomerId()}`;
        const headers = {'Authorization': `Bearer ${this.world.getToken()}`};

        try {
            const [customerRes, contactsRes, addressRes] = await Promise.all([
                axios.get(customerUrl, {headers}),
                axios.post(contactsUrl, {syncCustomerId: this.world.getSyncJob().getPOSSyncCustomerId()}, {headers}),
                axios.get(addressUrl, {headers})
            ]);

            this.world.getSyncJob().setPOSCustomerResponse(customerRes.data);
            console.log('SyncJob instance before set:', this.world.getSyncJob());
            console.log('Customer Name Response:', JSON.stringify(customerRes.data, null, 2));
            await this.world.page.waitForTimeout(5000);
            this.world.getSyncJob().setPOSContactsResponse(contactsRes.data);
            console.log('Customer Contacts Response:', JSON.stringify(contactsRes.data, null, 2));
            this.world.getSyncJob().setPOSAddressResponse(addressRes.data);
            console.log('Customer Address Response:', JSON.stringify(addressRes.data, null, 2));
            expect(this.world.getSyncJob().getPOSCustomerResponse()?.name).toEqual(this.world.getCustomer().getCustomerName());
            const expectedAddress = this.world.getCustomer().getAddress();
            console.log("Expected street Address ", expectedAddress);
            console.log(this.world.getSyncJob().getPOSAddressResponse());
            expect(this.world.getSyncJob().getPOSAddressResponse()).toBeInstanceOf(Array);
            const addressData = this.world.getSyncJob().getPOSAddressResponse()[0];
            const fullAddressDB = `${addressData?.street}, ${addressData?.city},`;
            expect(fullAddressDB).toContain(expectedAddress);
            expect(this.world.getSyncJob().getPOSAddressResponse().length).toBeGreaterThan(0);
            console.log("stored customer name", this.world.getCustomer().getCustomerName());
            const formatPhoneNumber = (phone: string): string => {
                return phone.replace(/[^\d]/g, '');
            };
            const formattedPhone = formatPhoneNumber(this.world.getCustomer().getPhoneNumber());
            console.log('Customer Details:', this.world.getCustomer().getCustomerEmail() + " " + formattedPhone + " " + this.world.getCustomer().getCustomerFN() + " " + this.world.getCustomer().getCustomerLN());
            const contactsResponse = this.world.getSyncJob().getPOSContactsResponse();

            const expectedEmail = this.world.getCustomer().getCustomerEmail();
            const expectedPhone = formattedPhone;
            expect(Array.isArray(contactsResponse), 'Contacts response should be an array').toBe(true);

            const emailContact = contactsResponse.find(c => c.syncContactTypeId === 1);
            const phoneContact = contactsResponse.find(c => c.syncContactTypeId === 2);
            console.log("emailContact value", emailContact);
            console.log("emailContact value", phoneContact);
            console.log("emailContact value", expectedEmail);
            expect(emailContact, 'Email contact should exist in response').toBeTruthy();
            expect(phoneContact, 'Phone contact should exist in response').toBeTruthy();

            // Using optional chaining to safely access contactDetail
            expect(emailContact?.contactDetail, 'Email should match').toBe(expectedEmail);
            expect(phoneContact?.contactDetail, 'Phone should match').toBe(expectedPhone);


        } catch (error) {
            console.error("Error fetching customer details:", error.response ? error.response.data : error.message);
            throw new Error('Failed to fetch customer details');
        }
    }

    async verifyInvoiceSync() {
        await this.world.page.waitForTimeout(10000);
        const url = this.world.parameters.syncInvoiceUrl;
        const requestBody = {syncJobId: this.world.getSyncJob().getPOSSyncJobId()};
        const headers = {'Authorization': `Bearer ${this.world.getToken()}`};

        try {
            const response = await axios.post(url, requestBody, {headers});
            this.world.getSyncJob().setPOSInvoiceResponse(response.data);
            console.log('Sync Invoice Response:', JSON.stringify(response.data, null, 2));
        } catch (error) {
            console.error("Error fetching sync invoice:", error.response ? error.response.data : error.message);
            throw new Error('Failed to fetch sync invoice');
        }

        expect(this.world.getSyncJob().getPOSInvoiceResponse()).toBeInstanceOf(Array);
        expect(this.world.getSyncJob().getPOSInvoiceResponse().length).toBeGreaterThan(0);
    }

}

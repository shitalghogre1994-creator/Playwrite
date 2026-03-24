import TestContext from "../../../state/TestContext";
import {expect, Locator, Page} from "@playwright/test";
import Customer from "../../model/Customer";
import exp from "node:constants";

export default class YopmailService {

    constructor(protected world: TestContext) {
    }

    async loginToYopmail(email:string): Promise<Page> {
        const yopmailPage: Page = await this.world.page.context().newPage();
        await yopmailPage.goto('https://yopmail.com');
        await yopmailPage.getByPlaceholder('Enter your inbox here').click();
        console.log("Email is : " + email);
        await yopmailPage.getByPlaceholder('Enter your inbox here').fill(email);
        await yopmailPage.getByPlaceholder('Enter your inbox here').press('Enter');
        await expect(yopmailPage.locator('[class="md but textu f24"]').first()).toBeVisible({timeout: 20000});
        return yopmailPage;
    }

    async cleanYopmailInbox(yopmailPage: Page) {
        await yopmailPage.locator('[class="md but textu f24"]').first().click();
        await this.world.page.waitForTimeout(2000);
        await yopmailPage.locator("//span[text()='Empty Inbox']").click();
        // await yopmailPage.locator('[id="delall"]').click({force: true});
        await yopmailPage.waitForTimeout(3000);
    }

    async refreshYopmailInbox(yopmailPage: Page) {
        if (await yopmailPage.locator("[id=r_parent]").isVisible({timeout: 5000})) {
            await yopmailPage.reload();
        }
        await yopmailPage.locator("[id='refresh']").click();
        //Static wait to allow for email to be received on yopmail server
        await yopmailPage.waitForTimeout(15000);
    }

    async countEmailsInYopmailInbox(emailLocator): Promise<number> {
        const emailCount: number = await emailLocator.count();
        console.log(`Found ${emailCount} emails even after sending notification from Estimate page`);
        expect(emailCount).not.toBe(0);
        return emailCount;
    }

    async checkEmail(yopmailPage: Page, emailCount: number,
                             emailLocator: Locator, attachmentFiles: string[]) {
        for (let i: number = 0; i <= emailCount-1; i++) {
            await emailLocator.nth(i).click()
            await yopmailPage.waitForTimeout(2000);
            let attachmentVisible: boolean;
            if (attachmentFiles !== undefined) {
                for (const attachment of attachmentFiles) {
                    attachmentVisible = await yopmailPage.frameLocator('iframe[name="ifmail"]')
                        .locator(`[title='${attachment}']`).isVisible();
                    await this.world.page.waitForTimeout(2000);
                    console.log("Attachment " + attachment + " visible : " + attachmentVisible);
                    if (attachment.includes("image-10mb") && attachmentVisible) {
                        //Break loop as max allowed attachments would only be 5 MB and fail the test
                        expect("Attachment with greater than 5 MB found attached in estimate detail email")
                            .toBe("Attachment greater than 5 MB should not be allowed in estimate detail email");
                    }
                }
            }

            let viewEstimateVisible: boolean = await yopmailPage.frameLocator('iframe[name="ifmail"]')
                .getByRole('link', { name: 'View Estimate' }).isVisible();
            console.log("View Estimate visible : " + viewEstimateVisible);
            if (viewEstimateVisible) {
                console.log("View Estimate link found in email : " + i+1);
                break;
            }
        }
    }

    async checkEmailAndSignEstimate(yopmailPage: Page, emailCount: number,
                     emailLocator: Locator) {
        for (let i: number = 0; i <= emailCount-1; i++) {
            await emailLocator.nth(i).click()
            await yopmailPage.waitForTimeout(2000);

            let viewEstimateVisible: boolean = await yopmailPage.frameLocator('iframe[name="ifmail"]')
                .getByRole('link', { name: 'View Estimate' }).isVisible();
            console.log("View Estimate visible : " + viewEstimateVisible);

            //NOTE: Handle Ads on Yopmail
            // await yopmailPage.locator('iframe[name="aswift_1"]').contentFrame().getByLabel('Close ad').click();

            if (viewEstimateVisible) {
                const page2Promise = yopmailPage.waitForEvent('popup');
                await yopmailPage.locator('iframe[name="ifmail"]').contentFrame().getByRole('link', { name: 'View Estimate' }).click();
                const page2 = await page2Promise;
                //Sign from notification
                await expect(page2.getByRole('button', { name: 'ACCEPT & SIGN' })).toBeVisible({timeout: 20000});
                await page2.getByRole('button', { name: 'ACCEPT & SIGN' }).click();
                await page2.getByTestId('type-tab').click();
                await page2.getByPlaceholder('Enter your name').click();
                await page2.getByPlaceholder('Enter your name').fill('AutomationSignature');
                await page2.getByTestId('signatureDialog-action-btn').click();
                await page2.waitForTimeout(3000);
                await page2.close();
                break;
            }
            else {
                console.log("View Estimate link not found in email : " + i+1 + ", retrying..");
            }
        }
    }

    async checkEmailAndViewInvoice(yopmailPage: Page, emailCount: number,
                                    emailLocator: Locator) {
        for (let i: number = 0; i <= emailCount-1; i++) {
            await emailLocator.nth(i).click()
            await yopmailPage.waitForTimeout(2000);

            let viewInvoiceVisible: boolean = await yopmailPage.frameLocator('iframe[name="ifmail"]')
                .getByRole('link', { name: 'Click to View Invoice' }).isVisible();
            console.log("View Invoice visible : " + viewInvoiceVisible);

            //NOTE: Handle Ads on Yopmail
            // await yopmailPage.locator('iframe[name="aswift_1"]').contentFrame().getByLabel('Close ad').click();

            if (viewInvoiceVisible) {
                const page2Promise = yopmailPage.waitForEvent('popup');
                await yopmailPage.locator('iframe[name="ifmail"]').contentFrame().getByRole('link', { name: 'Click to View Invoice' }).click();
                const page3 = await page2Promise;
                await expect(page3.getByText('Balance Due')).toBeVisible({timeout: 20000});
                await expect(page3.locator("[class='balance-tr']")).toBeVisible({timeout: 20000});
                await page3.waitForTimeout(3000);
                await page3.close();
                break;
            }
            else {
                console.log("View Invoice link not found in email : " + i+1 + ", retrying..");
            }
        }
    }

    async checkEmailAndViewNewUserNotification(yopmailPage: Page, emailCount: number,
                                   emailLocator: Locator) {
        let newAccountSetupVisible: boolean = false;
        for (let i: number = 0; i <= emailCount-1; i++) {
            await emailLocator.nth(i).click()
            await yopmailPage.waitForTimeout(2000);

            newAccountSetupVisible = await yopmailPage.frameLocator('iframe[name="ifmail"]')
                .getByRole('link', { name: 'Onverity Account Setup' }).isVisible();
            console.log("New User Account Setup visible : " + newAccountSetupVisible);

            //NOTE: Handle Ads on Yopmail
            // await yopmailPage.locator('iframe[name="aswift_1"]').contentFrame().getByLabel('Close ad').click();

            if (newAccountSetupVisible) {
                //Passed assertion
                expect("New User Notification visible on email")
                    .toBe("New User Notification visible on email")
                break;
            }
            else {
                console.log("New User Notification not visible on email : " + i+1 + ", retrying..");
            }
        }

        if (!newAccountSetupVisible) {
            //Failed assertion
            expect("New User Notification not visible on email")
                .toBe("New User Notification visible on email")
        }
    }

    async viewEstimateApprovedNotification(yopmailPage: Page, emailCount: number, emailLocator: Locator, estimateNumber: string) {
        let newEstimateApprovedVisible: boolean = false;
        for (let i: number = 0; i <= emailCount-1; i++) {
            await emailLocator.nth(i).click();
            await yopmailPage.waitForTimeout(2000);

            newEstimateApprovedVisible = await yopmailPage.locator('iframe[name="ifmail"]').contentFrame()
                .getByText(`Your Estimate ${estimateNumber} is Approved`).isVisible({timeout: 10000});

            console.log("New Estimate Approval visible : " + newEstimateApprovedVisible);

            //NOTE: Handle Ads on Yopmail
            // await yopmailPage.locator('iframe[name="aswift_1"]').contentFrame().getByLabel('Close ad').click();

            if (newEstimateApprovedVisible) {
                //Passed assertion
                expect("New Estimate approved visible on email")
                    .toBe("New Estimate approved visible on email");
                break;
            }
            else {
                console.log("New Estimate approved not visible on email : " + i+1 + ", retrying..");
            }
        }

        if (!newEstimateApprovedVisible) {
            //Failed assertion
            expect("New Estimate approved not visible on email")
                .toBe("New Estimate approved visible on email")
        }
    }

    async viewEstimateRejectedNotification(yopmailPage: Page, emailCount: number, emailLocator: Locator, estimateNumber: string) {
        let newEstimateRejectedVisible: boolean = false;
        for (let i: number = 0; i <= emailCount-1; i++) {
            await emailLocator.nth(i).click();
            await yopmailPage.waitForTimeout(2000);

            newEstimateRejectedVisible = await yopmailPage.locator('iframe[name="ifmail"]').contentFrame()
                .getByText(`Your Estimate ${estimateNumber} has been REJECTED`).isVisible({timeout: 10000});

            console.log("New Estimate Rejection visible : " + newEstimateRejectedVisible);

            //NOTE: Handle Ads on Yopmail
            // await yopmailPage.locator('iframe[name="aswift_1"]').contentFrame().getByLabel('Close ad').click();

            if (newEstimateRejectedVisible) {
                //Passed assertion
                expect("New Estimate rejected visible on email")
                    .toBe("New Estimate rejected visible on email");
                break;
            }
            else {
                console.log("New Estimate rejected not visible on email : " + i+1 + ", retrying..");
            }
        }

        if (!newEstimateRejectedVisible) {
            //Failed assertion
            expect("New Estimate rejected not visible on email")
                .toBe("New Estimate rejected visible on email")
        }
    }

    async closeYopmail(yopmailPage: Page) {
        await yopmailPage.close();
    }

    async verifyNewEstimateNotification(yopmailPage: Page, emailCount: number, emailLocator: Locator) {
        let newEstimateVisible: boolean = false;
        for (let i: number = 0; i <= emailCount-1; i++) {
            await emailLocator.nth(i).click();
            await yopmailPage.waitForTimeout(2000);

            newEstimateVisible = await yopmailPage.locator('iframe[name="ifmail"]').contentFrame()
                .getByText('Your Estimation is scheduled').isVisible({timeout: 10000});

            console.log("New Estimate visible : " + newEstimateVisible);

            //NOTE: Handle Ads on Yopmail
            // await yopmailPage.locator('iframe[name="aswift_1"]').contentFrame().getByLabel('Close ad').click();

            if (newEstimateVisible) {
                //Passed assertion
                expect("New Estimate approved visible on email")
                    .toBe("New Estimate approved visible on email");
                break;
            }
            else {
                console.log("Newly created Estimate not visible on email : " + i+1 + ", retrying..");
            }
        }

        if (!newEstimateVisible) {
            //Failed assertion
            expect("Newly created Estimate not visible on email")
                .toBe("New Estimate visible on email")
        }
    }

    async verifyProductionNotification(yopmailPage: Page, emailCount: number, emailLocator: Locator, workOrderStatus: string) {
        let expectedMessageVisible: boolean = false;

        let expectedEmailMessage: string;
        switch (workOrderStatus.toUpperCase()) {
            case "NEW":
                expectedEmailMessage = "Your Production is scheduled"
                break;
            case "DISPATCHED":
                expectedEmailMessage = "is on the way"
                break;
            case "ARRIVED":
                expectedEmailMessage = "has arrived"
                break;
            case "COMPLETED":
                expectedEmailMessage = "Your Production is scheduled"
                break;
            case "RESCHEDULED":
                expectedEmailMessage = "Your appointment is rescheduled"
                break;
            default:
                console.log("In default case for email verification")
                expectedEmailMessage = "Your Production is scheduled"
                break;
        }

        for (let i: number = 0; i <= emailCount-1; i++) {
            await emailLocator.nth(i).click();
            await yopmailPage.waitForTimeout(2000);

            if (workOrderStatus.toUpperCase() === "COMPLETED") {
                expectedMessageVisible = await yopmailPage.locator('iframe[name="ifmail"]')
                    .contentFrame().getByText('Production Completed').isVisible({timeout: 10000});
            }
            else {
                expectedMessageVisible = await yopmailPage.locator('iframe[name="ifmail"]').contentFrame()
                    .getByText(expectedEmailMessage).isVisible({timeout: 10000});
            }

            console.log(`${workOrderStatus} Production visible : ` + expectedMessageVisible);

            //NOTE: Handle Ads on Yopmail
            // await yopmailPage.locator('iframe[name="aswift_1"]').contentFrame().getByLabel('Close ad').click();

            if (expectedMessageVisible) {
                //Passed assertion
                expect(`${workOrderStatus} Production visible on email`)
                    .toBe(`${workOrderStatus} Production visible on email`);
                break;
            }
            else {
                console.log("Expected Production not visible on email : " + i+1 + ", retrying..");
            }
        }

        if (!expectedMessageVisible) {
            //Failed assertion
            expect(`${workOrderStatus} Production not visible on email`)
                .toBe(`${workOrderStatus} Production visible on email`)
        }
    }

    async verifyContractorNotification(yopmailPage: Page, emailCount: number, emailLocator: Locator) {
        let newAgreementVisible: boolean = false;
        for (let i: number = 0; i <= emailCount-1; i++) {
            await emailLocator.nth(i).click();
            await yopmailPage.waitForTimeout(2000);

            newAgreementVisible = await yopmailPage.locator('iframe[name="ifmail"]').contentFrame()
                .getByRole('link', { name: 'View Agreement' }).isVisible({timeout: 10000});
            console.log("newAgreementVisible : " + newAgreementVisible);

            //NOTE: Handle Ads on Yopmail
            // await yopmailPage.locator('iframe[name="aswift_1"]').contentFrame().getByLabel('Close ad').click();

            if (newAgreementVisible) {
                //Passed assertion
                expect("New Contractor Agreement visible on email")
                    .toBe("New Contractor Agreement visible on email");
                break;
            }
            else {
                console.log("Newly created Contractor Agreement not visible on email : " + i+1 + ", retrying..");
            }
        }

        if (!newAgreementVisible) {
            //Failed assertion
            expect("New Contractor Agreement not visible on email")
                .toBe("New Contractor Agreement visible on email")
        }
    }

    async viewInvoiceNotification(yopmailPage: Page, emailCount: number, emailLocator: Locator, estimateNumber: string) {
        let invoiceNotificationVisible: boolean = false;
        for (let i: number = 0; i <= emailCount-1; i++) {
            await emailLocator.nth(i).click();
            await yopmailPage.waitForTimeout(2000);

            invoiceNotificationVisible = await yopmailPage.frameLocator('iframe[name="ifmail"]')
                .getByRole('link', { name: 'Click to View Invoice' }).isVisible();

            console.log("New Invoice Notification visible : " + invoiceNotificationVisible);

            //NOTE: Handle Ads on Yopmail
            // await yopmailPage.locator('iframe[name="aswift_1"]').contentFrame().getByLabel('Close ad').click();

            if (invoiceNotificationVisible) {
                //Passed assertion
                expect("Invoice notification visible on email")
                    .toBe("Invoice notification visible on email");
                break;
            }
            else {
                console.log("Invoice notification not visible on email : " + i+1 + ", retrying..");
            }
        }

        if (!invoiceNotificationVisible) {
            //Failed assertion
            expect("Invoice notification not visible on email")
                .toBe("Invoice notification visible on email")
        }
    }
}
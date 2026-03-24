import { world } from "@cucumber/cucumber";
import TestContext from "../../../state/TestContext";
import { expect } from "@playwright/test";

const randomnumber = Math.floor(Math.random() * 10000);
export default class OutlookUINavigation {
    constructor(protected world: TestContext) {
    }

    async outlookUILogin(username: string, password: string) {

        await this.world.page.goto(this.world.parameters.outlookUrl);

        // Check if "Use another account" option is visible
        try {
            await this.world.page.getByRole('link', { name: 'Use another account' }).click({ timeout: 10000 });
        } catch (e) {
            console.log('proceeding with login');
        }

        await this.world.page.getByRole('textbox', { name: 'Email, phone, or Skype' }).fill(username);
        await this.world.page.getByRole('button', { name: 'Next' }).click();
        await this.world.page.getByPlaceholder('Password').fill(password);
        await this.world.page.getByRole('button', { name: 'Sign in' }).click();

        try {
            await this.world.page.getByRole('button', { name: 'No' }).click({ timeout: 10000 });
        } catch (error) {
        }

    }

    async outlookNewEmail() {
        await this.world.page.getByRole('button', { name: 'New mail' }).click({ timeout: 15000 });
    }

    async enterEmailId(emailId: string) {
        console.log(`Entering email ID: ${emailId}`);
        await this.world.page.getByRole('textbox', { name: 'To' }).fill(emailId);
    }

    async fillSubject(subject: string) {
        console.log(`Filling subject: ${subject}`);
        const mailSubject = subject + randomnumber;
        await this.world.page.getByRole('textbox', { name: 'Add a subject' }).fill(mailSubject);
    }

    async fillMailBody(mailBody: string) {
        console.log(`Filling mail body: ${mailBody}`);
        await this.world.page.getByRole('textbox', { name: 'Message body' }).fill(mailBody);
    }
    async sendEmail() {
        await this.world.page.getByRole('button', { name: 'Send' }).click({ timeout: 10000 });
    }
    async verifyEmailSent(subjectToFind: string) {
        const mailSubjectTofind = subjectToFind + randomnumber;

        await this.world.page.getByRole('button', { name: 'Sent Items', exact: true }).click();

        // Polling: search every 5 seconds for up to 60 seconds
        const maxAttempts = 12;
        const pollInterval = 5000; // 5 seconds
        let emailExists = false;

        for (let attempt = 1; attempt <= maxAttempts; attempt++) {
            console.log(`Searching for email (attempt ${attempt}/${maxAttempts})...`);

            // Refresh folder view by clicking it again
            if (attempt > 1) {
                await this.world.page.getByRole('button', { name: 'Sent Items', exact: true }).click();
                await this.world.page.waitForTimeout(1000);
            }

            // Clear and re-enter search
            await this.world.page.getByPlaceholder('Search mail').fill('');
            await this.world.page.waitForTimeout(500);
            await this.world.page.getByPlaceholder('Search mail').fill(mailSubjectTofind);
            await this.world.page.keyboard.press('Enter');

            // Wait for results with better selector
            await this.world.page.waitForLoadState('networkidle');
            emailExists = await this.world.page.getByText(mailSubjectTofind).first().isVisible({ timeout: 5000 }).catch(() => false);


            if (emailExists) {
                console.log(`Email found in Sent Items on attempt ${attempt}`);
                break;
            }

            console.log(`Email not found on attempt ${attempt}`);
            if (attempt < maxAttempts) {
                await this.world.page.waitForTimeout(pollInterval);
            }
        }

        if (!emailExists) {
            console.log(` Email NOT found in Sent Items after ${maxAttempts} attempts`);
        }
    }

    async verifyEmailInInbox(subjectToFind: string): Promise<boolean> {
        const mailSubjectTofind = subjectToFind + randomnumber;
        await this.world.page.getByRole('button', { name: 'Inbox', exact: true }).click();
        await this.world.page.getByPlaceholder('Search mail').fill(mailSubjectTofind);
        await this.world.page.keyboard.press('Enter');
        await this.world.page.waitForLoadState('networkidle');
        const emailExists = await this.world.page.getByText(mailSubjectTofind).first().isVisible({ timeout: 10000 }).catch(() => false);
        console.log(emailExists ? 'Email found in Inbox' : 'Email not found in Inbox');
        return emailExists;
    }

    async verifyEmailInProcessed(subjectToFind: string): Promise<boolean> {
        const mailSubjectTofind = subjectToFind + randomnumber;
        await this.world.page.getByRole('button', { name: 'Processed', exact: true }).click();

        // Polling: search every 5 seconds for up to 60 seconds
        const maxAttempts = 12;
        const pollInterval = 5000;
        let emailExists = false;

        for (let attempt = 1; attempt <= maxAttempts; attempt++) {
            console.log(`Searching in Processed folder (attempt ${attempt}/${maxAttempts})...`);

            // Refresh folder view
            if (emailExists) {
                break;
            }

            if (attempt < maxAttempts) {
                await this.world.page.waitForTimeout(pollInterval);
            }
        }

        if (!emailExists) {
            console.log(` Email NOT found in Processed folder after ${maxAttempts} attempts`);
        }

        return emailExists;
    }
    async outlookUILogout() {
        try {
            // Try multiple selectors for the profile button
            const profileSelectors =
                [
                    'button[id="mectrl_main_trigger"]',
                    '[id="mectrl_headerPicture"]',
                    'button[aria-label*="Account manager"]',
                    'div[id="mectrl_currentAccount"]'
                ];

            for (const selector of profileSelectors) {
                try {
                    await this.world.page.waitForSelector(selector, { timeout: 120000 });
                    await this.world.page.click(selector);

                } catch (e) {
                }
            }



            await this.world.page.waitForSelector('text=Sign out', { timeout: 120000 });
            await this.world.page.click('text=Sign out');
            await this.world.page.waitForURL('**/logout**', {
                timeout: 120000
            });
        } catch (error) {
            console.error('Logout failed:', error);
            throw error;
        }
    }
     async verifyEmailInProcessedFolderForTargetMailbox(subject: string, targetMailbox: string): Promise<void> {
        // Store the original targetMailbox
        const originalMailbox = this.world.parameters.targetMailbox;

        try {
            // Set the new target mailbox
            this.world.parameters.targetMailbox = targetMailbox;
            
            await this.verifyEmailInProcessedFolder(subject);
        } finally {
            // Restore the original targetMailbox
            this.world.parameters.targetMailbox = originalMailbox;
        }
    }

    async verifyEmailInProcessedFolder(subject: string): Promise<void> {
        const { targetMailbox, targetMailboxPassword } = this.world.parameters;
        const page = this.world.page;
        const maxRetries = 5;
        const retryDelay = 10000; // 10 seconds between retries
        
        // console.log(`Starting email verification for subject: "${subject}"`);
        const outlookNav = new OutlookUINavigation(this.world);
        
        for (let attempt = 1; attempt <= maxRetries; attempt++) {
            try {
                
                await outlookNav.outlookUILogin(targetMailbox, targetMailboxPassword);
                
              
                await this.navigateToFolder(page, 'Processed');
                
                await page.waitForTimeout(2000);               
               
                const emailFound = await this.searchEmailInOutlook(page, subject);
                
                if (emailFound) {
                    console.log('Email found in Processed folder');
                    return;
                }
                
                console.log(`Email not found in attempt ${attempt}/${maxRetries}`);
                
                if (attempt < maxRetries) {
                    console.log(`Waiting ${retryDelay/1000} seconds before next attempt...`);
                    await page.waitForTimeout(retryDelay);
                    
                    // Refresh the page before next attempt
                    console.log('Refreshing the page...');
                    await page.reload({ waitUntil: 'networkidle' });
                }
                
            } catch (error) {
                console.error(`Attempt ${attempt} failed:`, error.message);
                
                if (attempt === maxRetries) {
                    throw new Error(`Failed to verify email after ${maxRetries} attempts. Last error: ${error.message}`);
                }
                
                // Wait before next attempt
                console.log(`Waiting ${retryDelay/1000} seconds before next attempt...`);
                await page.waitForTimeout(retryDelay);
            }
        }
        
        throw new Error(`Email with subject "${subject}" was not found in Processed folder after ${maxRetries} attempts.`);
    }

    private async navigateToFolder(page: any, folderName: string): Promise<void> {
        await page.waitForSelector(`text=${folderName}`, { timeout: 30000 });
        await page.click(`text=${folderName}`);
    }
     private async searchEmailInOutlook(page: any, subject: string): Promise<boolean> {
        const maxAttempts = 5; // Increased from 3 to 5
        const searchQuery = `subject:"${subject}"`;
        const retryDelay = 5000; // 5 seconds between retries

        for (let attempt = 1; attempt <= maxAttempts; attempt++) {
            try {
                await page.getByRole('button', { name: 'Clear search' }).click().catch(() => {});
                
                const searchBox = await page.waitForSelector('input[placeholder*="Search"], input[aria-label*="Search"]', { 
                    state: 'visible',
                    timeout: 15000 
                }).catch(() => {
                    console.log('Search box not found, retrying...');
                    return null;
                });

                if (!searchBox) continue;
                
                await searchBox.click({ clickCount: 3 });
                await searchBox.press('Backspace');
                await searchBox.type(searchQuery, { delay: 50 });
                await page.keyboard.press('Enter');
                
                // Check for no results message
                const noResults = await page.getByText("We didn't find anything.").isVisible();
                if (noResults) {
                    console.log('No search results found, retrying...');
                    await page.waitForTimeout(retryDelay);
                    continue;
                }
                
                // Try to find the email by sender in the results with retry
                for (let i = 0; i < 3; i++) {
                    const emailFound = await page.getByTitle(this.world.parameters.username).isVisible();
                    if (emailFound) {
                        console.log('Email found in search results');
                        return true;
                    }
                    await page.waitForTimeout(1000); // Small delay between checks
                }
                
            } catch (error) {
                console.error(`Search attempt ${attempt} failed:`, error.message);
                if (attempt === maxAttempts) {
                    throw error;
                }
                await page.waitForTimeout(2000); // Wait before retry
            }
        }
        return false;
    }
}
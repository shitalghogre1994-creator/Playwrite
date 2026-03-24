import { Given, When, Then, setDefaultTimeout, DataTable } from '@cucumber/cucumber';
import { test, expect } from '@playwright/test';
import axios, { AxiosResponse } from 'axios';
import TestContext from "../../main/state/TestContext";

setDefaultTimeout(60 * 1000); // 60 seconds

interface GetTokenParams {
    tenantId: string;
    clientId: string;
    clientSecret: string;
    username: string;
    password: string;
    callId: string;
}

Given('User has a valid access token', async function () {
    await this.getNblySession().getEmailService(this).getAccessToken();
});

When('User searches for the email in the target mailbox', { timeout: 12 * 60 * 1000 }, async function () {
    await this.getNblySession().getEmailService(this).searchTargetEmail();
});

Then('User should find the email in the target mailbox', async function () {
    await this.getNblySession().getEmailService(this).findTargetEmail();
});

Then('Validate no email is present in the UI notification section', async function () {
    await this.getNblySession().getEmailService(this).validateNoEmailInNotificationSection();
});

Then('User should not find the email in the target mailbox', async function () {
    await this.getNblySession().getEmailService(this).validateEmailNotFound();
});

const getNotificationText = async (world: any, url: string) => {
    await world.page.goto(url, { waitUntil: 'networkidle' });
    await expect(world.page.locator('//h6[normalize-space(.)="No notifications found"]')).toBeVisible({ timeout: 20000 });
};

Then('The email body should contain the expected keyword', async function () {
    await this.getNblySession().getEmailService(this).validateEmailBodyContents();
});

Then('Get the subject line for the email', async function () {
    await this.getNblySession().getEmailService(this).getSubjectLine();
});

When('User searches for the target email', async function (email: string) {
    console.log('Email from feature file:', email);
    //Validate that the body contains the correct email
    const emailBody = this.emailBody;
    // Build the expected line
    const expectedLine = `Phone Number: ${email}`;
    // Check if the exact line is present
    expect(emailBody.includes(expectedLine)).toBe(true);
});

Then('Generate the subject line and validate that it is not present in the Notification section', async function () {
    await this.getNblySession().getEmailService(this).generateSubjectLineAndValidateNoEmailPresent();
});


Then('User should be able to validate the email in the target mailbox', {timeout: 13 * 60 * 1000}, async function (this: TestContext, dataTable: DataTable) {
    await this.getNblySession().getEmailService(this).validateEmailInTargetMailbox(dataTable);
});

function isPhoneNumberExactMatch(emailBody: string, expectedPhone: string): boolean {
    // Extract the phone number from the line "Phone Number: ..."
    const match = emailBody.match(/Phone Number:\s*(\d+)/i);
    if (!match) return false;
    return match[1] === expectedPhone;
}

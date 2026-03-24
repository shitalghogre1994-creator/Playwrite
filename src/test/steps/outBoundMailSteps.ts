import { DataTable, Given, Then, When } from "@cucumber/cucumber";
import TestContext from "../../main/state/TestContext";
import OutlookUINavigation from "../../main/domain/service/email/OutlookUINavigation";
import { NblySessionFactory } from "../../main/factory/NblySessionFactory";
import OutboundCalls, { getUniqueName } from "../../main/domain/service/lead/outboundCalls/outboundCalls";



// Helper function to get the email service instance
function getEmailService(context: TestContext) {
    return context.getNblySession().getEmailService(context) as any;
}

// New step definitions for composing and sending emails via API
Given('User gets access token for email API', async function (this: TestContext) {
    const apiEmailService = getEmailService(this);
    await apiEmailService.getAccessToken();
});

When('User composes and sends email from {string} to {string} with subject {string} and body:',
    async function (this: TestContext, senderEmail: string, recipientEmail: string, subject: string, docString: string) {
        const apiEmailService = getEmailService(this);
        // Generate a unique name with timestamp
        const uniqueName = `TestUser_${Date.now()}`;

        // Initialize data map if it doesn't exist
        if (!this.getDataMap()) {
            this.setDataMap(new Map<string, string>());
        }

        // Store the unique name in TestContext for later use
        this.getDataMap().set('uniqueName', uniqueName);

        let updatedBody = docString;
        updatedBody = updatedBody.replace(/First Name:.*/g, `First Name: ${uniqueName}`);


        await apiEmailService.sendEmailWithRandomSubject(
            senderEmail,
            recipientEmail,
            subject,
            updatedBody,
            'Text',
            uniqueName
        );
    });


Then('User verifies email has moved to processed folder in target mailbox via Outlook',
    async function (this: TestContext) {
        const outlookNav = new OutlookUINavigation(this);
        const uniqueSubject = this.getEmailSubject();

        await outlookNav.verifyEmailInProcessedFolderForTargetMailbox(
            uniqueSubject,
            'fivestarpaintingtestleads@dwyergroup.com'
        );
    });

Then('User logs to CaN application with {string} role', async function (this: TestContext, role: string) {
    if (!this.getNblySession()) {
        let nblySession = new NblySessionFactory().createSession();
        this.setNblySession(nblySession);
    } else {
        console.log(` Reusing existing NblySession for CaN login`);
    }

    this.getNblySession().getLoginService(this).loginCaN(role);
});


Then('User validates the outbound call in CAN application', { timeout: 3 * 60 * 1000 }, async function (this: TestContext) {
    const outboundCalls = new OutboundCalls(this);
    // const searchName = this.getDataMap()?.get('uniqueName');
    // const searchPhone= this.uniquePhoneNumber;


    await outboundCalls.outboundCalls();
})


Then('User validates the outbound call in CAN application posted via API', { timeout: 5 * 60 * 1000 }, async function (this: TestContext) {
    const outboundCalls = new OutboundCalls(this);
    // const searchName = this.getDataMap()?.get('uniqueName');
    // const searchPhone= this.uniquePhoneNumber;


    await outboundCalls.outboundCallsAPI();
})
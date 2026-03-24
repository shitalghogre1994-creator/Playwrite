import {DataTable, Given, Then, When} from "@cucumber/cucumber";
import TestContext from "../../main/state/TestContext";
import {NblySessionFactory} from "../../main/factory/NblySessionFactory";

Then("User verifies the ZipCode", async function (this: TestContext) {
    await this.getNblySession().getLeadService(this).verifyZipCode();
});

Then ("User enters the notes as {string} and call type as {string}", async function (this: TestContext, notes: string, serviceType: string) {
    await this.getNblySession().getLeadService(this).enterUserInfo(notes, serviceType);
});

Then ("User enters the notes as {string} and call type as {string} in Prod", async function (this: TestContext, notes: string, serviceType: string,dataTable: DataTable) {
    await this.getNblySession().getLeadService(this).enterUserInfoProd(notes, serviceType, dataTable);
});

Then ("User enters the below details in the Information page", async function (this: TestContext, dataTable: DataTable) {
    await this.getNblySession().getLeadService(this).enterServiceInfo(dataTable);
});

Then ("User enters the below details in the Information page for lead flow", async function (this: TestContext, dataTable: DataTable) {
    await this.getNblySession().getLeadService(this).enterLeadServiceInfo(dataTable);
});

Then ("User submit the Lead from CaN", async function (this: TestContext, dataTable: DataTable) {
    await this.getNblySession().getLeadService(this).submitLead(dataTable);
});

Then("User enters the ZipCode", async function (this: TestContext) {
    await this.getNblySession().getLeadService(this).enterZipCode();
});

Then("User enters the ZipCode and UserName", async function (this: TestContext) {
    await this.getNblySession().getLeadService(this).enterZipCodeandName();
});

Then("User cancels the schedule", async function (this: TestContext) {
    await this.getNblySession().getLeadService(this).cancelSchedule()
});

Then("User reschedule the appointment",async function (this: TestContext) {
    await this.getNblySession().getLeadService(this).rescheduleAppointment()
});

Then("User generate quotes",async function (this: TestContext) {
    await this.getNblySession().getLeadService(this).generateQuotes();
});

Then("User fill the following detail", async function (this: TestContext, dataTable: DataTable) {
    console.log('💡 DataTable:', dataTable.raw());
    console.log('💡 RowsHash:', dataTable.rowsHash());
    await this.getNblySession().getLeadService(this).enterNameInfo(dataTable)
});

Then("User enters the ZipCode as {string}", async function (this: TestContext, zipCode: string) {
    await this.getNblySession().getLeadService(this).zipCode(zipCode);
})

Then("User enters the below details in the Fee step", async function (this: TestContext, dataTable: DataTable) {
    await this.getNblySession().getLeadService(this).enterFeeInfo(dataTable);
})

Then("User enters the credit card Information", async function (this: TestContext, dataTable: DataTable) {
    await this.getNblySession().getPaymentService(this).enterCreditCardInfo(dataTable);
})

Then("User verifies Card saved successfully message", async function (this: TestContext) {
    await this.getNblySession().getPaymentService(this).verifyCardSavedSuccessfully();
})

Then("User verifies Error Message for invalid credit card information first 2 attempts", async function (this: TestContext, dataTable: DataTable) {
    await this.getNblySession().getPaymentService(this).errorMessageForInvalidCCInfoFirst2Attempts(dataTable);
})

Then("User verifies Error Message for invalid credit card information third attempt", async function (this: TestContext) {
    await this.getNblySession().getPaymentService(this).errorMessageForInvalidCCInfoThirdAttempt();
})

Then("Login to Outlook",async function (this: TestContext){    
await this.getNblySession().getLeadService(this).outlookEmailSend();
})

Then("User enters the below details in the CustomerType step", async function (this: TestContext, dataTable: DataTable) {
    await this.getNblySession().getLeadService(this).enterCustomerDetails(dataTable);
})

Then("User verifies the iframe or Service Minder is visible", async function (this: TestContext) {
    await this.getNblySession().getLeadService(this).verifyServiceMinderIframeVisibility();
})

Then("User enters the blackout ZipCode", async function (this: TestContext) {
    await this.getNblySession().getLeadService(this).enterBlackoutZipCode();
});

Then("User enters the no-contacts ZipCode", async function (this: TestContext) {
    await this.getNblySession().getLeadService(this).enterNoContactsZipCode();
});

Then("User verifies Service Minder isRequired warning message", async function (this: TestContext) {
    await this.getNblySession().getLeadService(this).verifyIsRequiredMessageVisibility();
})

Then("User navigates to Service Minder hosted page", async function (this: TestContext) {
    await this.getNblySession().getLeadService(this).navigateToServiceMinderHostedPage();
})

Then("User verifies Service Minder is not Required warning message", async function (this: TestContext) {
    await this.getNblySession().getLeadService(this).verifyNotRequiredMessageVisibility();
});

Then("User submits Lead without customer details", async function (this: TestContext, dataTable: DataTable) {
    await this.getNblySession().getLeadService(this).submitLeadWithoutCustomer(dataTable);
});


Then("User enters the Service Minder credit card information with below details",{timeout: 60000}, async function (this: TestContext, dataTable: DataTable) {
    await this.getNblySession().getLeadService(this).enterServiceMinderCreditCardDetails(dataTable);
})

Then("User verifies Last 4 digit of Saved Card",{timeout: 60000}, async function (this: TestContext) {
    await this.getNblySession().getLeadService(this).cardLast4Digit();
})

Then("User verifies the skip credit card details warning message", async function (this: TestContext) {
    await this.getNblySession().getLeadService(this).skipCreditCardDetailsWarningMessage();
})

Then("User submits the call", async function (this: TestContext, dataTable: DataTable) {
    await this.getNblySession().getLeadService(this).submittingTheCall(dataTable);
})

Then("User skips the Credit card details", async function (this: TestContext) {
    await this.getNblySession().getLeadService(this).skipCreditCardDetails();
})

Then("User skips the Credit card details for not required", async function (this: TestContext) {
    await this.getNblySession().getLeadService(this).skipCreditCardDetailsForNotRequired();
})

Then("And User enters the GUY Campaign ZipCode", async function (this: TestContext) {
    await this.getNblySession().getLeadService(this).verifyZipCode();
});

Then("User enters the below details in the Information page for a campaign", async function (this: TestContext, dataTable: DataTable) {
    await this.getNblySession().getLeadService(this).enterInformationForACampaignCall(dataTable);
});

Then("User submit the FollowUp request", async function (this: TestContext, dataTable: DataTable) {
    await this.getNblySession().getLeadService(this).submitFollowUpRequest(dataTable);
})

Then ("User enters the below details in the information page and submits appointment", async function (this: TestContext, dataTable: DataTable) {
    await this.getNblySession().getLeadService(this).enterDetailsAndSubmitAppointment(dataTable);
});

Then("User validates Service Minder credit card errors for invalid credit card information with below details", { timeout: 120000 }, async function (this: TestContext, dataTable: DataTable) {
    await this.getNblySession().getLeadService(this).serviceMinderCreditCardInvalidErrorMessage(dataTable);
});

Then("User verifies the Hosted Payment Page visibility", async function (this: TestContext) {
    await this.getNblySession().getLeadService(this).verifyHostedPaymentPageVisibility();
});

Then("User enters the below details in the Information page for MollyMaid", async function (this: TestContext, dataTable: DataTable) {
    await this.getNblySession().getLeadService(this).enterInformationDetails(dataTable);
});

Then("User enters the notes and CallType", async function (this: TestContext, dataTable: DataTable) {
    await this.getNblySession().getLeadService(this).enterNotesAndCallType(dataTable);
});

Then("User enters the ZipCode and Name", async function (this: TestContext, dataTable: DataTable) {
    await this.getNblySession().getLeadService(this).enterZipcodeAndUserName(dataTable);
});

Then("User verifies the iframe or HouseCallPro is visible", async function (this: TestContext) {
    await this.getNblySession().getLeadService(this).verifyHouseCallProIframeVisibility();
});

Then("Add credit card", async function (this: TestContext,dataTable: DataTable) {
    await this.getNblySession().getLeadService(this).addCreditCardDetails(dataTable);
});






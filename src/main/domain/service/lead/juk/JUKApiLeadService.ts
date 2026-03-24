import {DataTable, world} from "@cucumber/cucumber";
import TestContext from "../../../../state/TestContext";
import {expect} from "@playwright/test";
import {LeadService} from "../LeadService";

export default class JUKApiLeadService extends LeadService{
    enterServiceMinderCreditCardDetails(dataTable: DataTable): void {
        throw new Error("Method not implemented.");
    }
    cardLast4Digit(): void {
        throw new Error("Method not implemented.");
    }
    submittingTheCall(dataTable: DataTable): void {
        throw new Error("Method not implemented.");
    }
    skipCreditCardDetailsWarningMessage(): void {
        throw new Error("Method not implemented.");
    }
    skipCreditCardDetails(): void {
        throw new Error("Method not implemented.");
    }
    skipCreditCardDetailsForNotRequired(): void {
        throw new Error("Method not implemented.");
    }
    enterInformationForACampaignCall(dataTable: DataTable): void {
        throw new Error("Method not implemented.");
    }
    navigateToServiceMinderHostedPage(): void {
        throw new Error("Method not implemented.");
    }
    verifyIsRequiredMessageVisibility(): void {
        throw new Error("Method not implemented.");
    }

    constructor(protected world: TestContext) {
        super(world);
    }
    verifyZipCode(){
    };

    cancelSchedule(): void {
    }

    enterServiceInfo(serviceDetails: DataTable): void {
    }

    enterUserInfo(notes: string, customerType: string): void {
    }

    enterZipCode() {
    }

    rescheduleAppointment(): void {
    }

    submitLead(): void {
    }

    setRuleEngineFlag(flag: string) {
    }

    generateQuotes(): void {
    }

    enterNameInfo(dataTable: DataTable): void {
    }

    enterFeeInfo(dataTable: DataTable): void {
    }

    zipCode(zipCode: string): void {
    }

    outlookEmailSend(): void {
    }
    enterCustomerDetails(dataTable: DataTable) {
    }

    verifyServiceMinderIframeVisibility() {
    }

    enterBlackoutZipCode() {
    }

    enterLeadServiceInfo() {
    }

    enterNoContactsZipCode() {
    }

    verifyNotRequiredMessageVisibility() {
    }

    submitLeadWithoutCustomer(dataTable: DataTable) {
    }

    enterDetailsAndSubmitAppointment(dataTable: DataTable) {
    }
    serviceMinderCreditCardInvalidErrorMessage(dataTable: DataTable): void {
    }
    errorMessageForExpiryDate(): void {
    }
    errorMessageForCVV(): void {
    }
    errorMessageForCreditCardNumber(): void {
    }   
    verifyHostedPaymentPageVisibility() {
    }
    enterZipCodeandName(){
    }
    enterInformationDetails(dataTable: DataTable): void {
    }
    enterZipcodeAndUserName(dataTable: DataTable): void {
    }
    enterNotesAndCallType(dataTable: DataTable): void {
    }
    verifyHouseCallProIframeVisibility() {
    }
    addCreditCardDetails(dataTable: DataTable): void{
    }
}
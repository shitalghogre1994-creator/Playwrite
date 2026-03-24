import {DataTable, world} from "@cucumber/cucumber";
import TestContext from "../../../../state/TestContext";
import {expect} from "@playwright/test";
import {LeadService} from "../LeadService";

export default class FSPApiLeadService extends LeadService{
    navigateToServiceMinderHostedPage(): void {
        throw new Error("Method not implemented.");
    }
    verifyIsRequiredMessageVisibility(): void {
        throw new Error("Method not implemented.");
    }

    constructor(protected world: TestContext) {
        super(world);
    }

    selectCustomer(){
    };

    verifyZipCode(){
    };

    enterUserInfo(notes: string,serviceType: string){
    };

    enterServiceInfo(serviceDetails: DataTable) {
    };

    submitLead(){
    };

    enterZipCode() {
    };

    cancelSchedule(): void {
    }

    rescheduleAppointment(): void {
    }

    setRuleEngineFlag() {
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

    enterInformationForACampaignCall(dataTable: DataTable) {

    }
    cardLast4Digit() {
    }
    enterServiceMinderCreditCardDetails(dataTable: DataTable) {
    }
    submittingTheCall(dataTable: DataTable){
        
    }
    skipCreditCardDetailsWarningMessage() {
    }
    skipCreditCardDetails() {
    }
    skipCreditCardDetailsForNotRequired() {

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
};

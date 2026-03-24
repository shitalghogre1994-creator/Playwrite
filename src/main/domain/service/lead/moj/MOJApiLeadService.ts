import {DataTable, world} from "@cucumber/cucumber";
import TestContext from "../../../../state/TestContext";
import {expect} from "@playwright/test";
import {LeadService} from "../LeadService";

export default class MOJApiLeadService extends LeadService{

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

    enterZipCodeandName():void{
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

    zipCode(): void {
    }

    enterFeeInfo(dataTable: DataTable): void {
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

    navigateToServiceMinderHostedPage() {
    }

    verifyIsRequiredMessageVisibility() {
    }

    verifyNotRequiredMessageVisibility() {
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

    enterInformationForACampaignCall(dataTable: DataTable) {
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
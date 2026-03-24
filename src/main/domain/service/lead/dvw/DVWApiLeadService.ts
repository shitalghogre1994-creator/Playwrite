import {DataTable, world} from "@cucumber/cucumber";
import TestContext from "../../../../state/TestContext";
import {LeadService} from "../LeadService";
import path from "path";
import fs from "fs";
import {expect} from "@playwright/test";
import {method} from "lodash";
const searchFilePath = path.join(__dirname, '../../../../../test/data/payload/search.json');
const searchData = JSON.parse(fs.readFileSync(searchFilePath, 'utf-8'));
const filePath = path.join(__dirname, '../../../../../test/data/payload/serviceRequest.json');
const servicedata = JSON.parse(fs.readFileSync(filePath, 'utf-8'));

export default class DVWApiLeadService extends LeadService {
    navigateToServiceMinderHostedPage(): void {
        throw new Error("Method not implemented.");
    }
    verifyIsRequiredMessageVisibility(): void {
        throw new Error("Method not implemented.");
    }
    outlookEmailSend(): void {
        throw new Error("Method not implemented.");
    }

    constructor(protected world: TestContext) {
        super(world);
    }

    async verifyZipCode() {
        searchData.phone = this.world.parameters.callerNumber;
        console.log('📤 Request Payload:', JSON.stringify(searchData));

        const url = this.world.parameters.apiBaseUrl + '/MasterCustomers/Search';
        const method = 'POST';
        const token = this.world.getToken();

        await this.world.getNblySession()
            .getCommonService(this.world)
            .fetchdata(url, method, token, searchData)
            .then(({statusCode, responseBody}) => {
                console.log('🟢 Response Data:', responseBody);
                expect(statusCode).toEqual(200);
                expect(responseBody.masterCustomer[0].zip).toEqual(this.world.parameters.zipCode);
                console.log('✅ Verified ZipCode successfully');

            }).catch(error => {
                console.error('❌ Customer selection failed:', error);

            })
    };

    enterUserInfo(notes: string, serviceType: string) {

    };

    async enterServiceInfo(serviceDetails: DataTable) {
        const data = serviceDetails.hashes();
        const {apiBaseUrl, callerNumber} = this.world.parameters;

        for (const row of data) {
            servicedata.responses.leadSource = row["PrimaryLeadSource"];
            servicedata.responses.secondaryLeadSource = row["SecondaryLeadSource"];
            servicedata.responses.customerType = row["CustomerType"];
            servicedata.responses.serviceType = row["AdditonalServiceType"];

            console.log("🔵 Request Payload:", JSON.stringify(servicedata, null, 2));

            const url = `${apiBaseUrl}/calls/upsert-call`;
            const method = 'PUT';
            const token = this.world.getToken();

            await this.world.getNblySession()
                .getCommonService(this.world)
                .fetchdata(url, method, token, servicedata)
                .then(({statusCode, responseBody}) => {
                    console.log('Response Data : ' + responseBody)
                    expect(statusCode).toEqual(200);
                    expect(responseBody.responses.serviceType).toEqual(servicedata.responses.serviceType);
                    console.log("✅ Service Request details entered successfully");

                }).catch((error) => {
                    console.error("❌ API call failed:", error);
                    throw error;
                })
        }
    }

    async verifyFees() {
    }

    async submitLead() {
        console.log('🔵 Initiating Submit Lead API call...');

        const {apiBaseUrl} = this.world.parameters;
        const url = `${apiBaseUrl}/calls/upsert-call`;
        const method = 'PUT';
        const token = this.world.getToken();

        await this.world.getNblySession()
            .getCommonService(this.world)
            .fetchdata(url, method, token, servicedata)
            .then(({statusCode, responseBody}) => {
                console.log('Response Data : ' + responseBody)
                expect(statusCode).toEqual(200);
                console.log("✅ Lead has been submitted successfully");
            }).catch((error) => {
                console.error("❌ API call failed:", error);
                throw error;
            })
    }

    enterZipCode() {
    };

    cancelSchedule(): void {
    }

    rescheduleAppointment(): void {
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

    selectDispositionAndSubmit(): void {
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

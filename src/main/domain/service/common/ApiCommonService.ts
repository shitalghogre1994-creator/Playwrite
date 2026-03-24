import TestContext from "../../../state/TestContext";
import {CommonService} from "./CommonService";
import {DataTable, world} from "@cucumber/cucumber";
import {expect, request} from "@playwright/test";
import path from "path";
import fs from "fs";
import {method} from "lodash";
import * as console from "node:console";
import { CESService } from "../ces/CESService";

const serviceRequestFilePath = path.join(__dirname, '../../../../test/data/payload/serviceRequest.json');
const serviceRequestData = JSON.parse(fs.readFileSync(serviceRequestFilePath, 'utf-8'));

export class ApiCommonService extends CommonService {
    constructor(protected world: TestContext) {
        super(world);
    }

    async fetchdata(url: string, method: string, accessToken: string, data?: object) {
        const apiRequest = await request.newContext();
        console.log(`📡 Sending ${method} request to: ${url}`);
        console.log(`bearer ${accessToken}`);
        const response = await apiRequest[method.toLowerCase()](url, {
            headers: {Authorization: `bearer ${accessToken}`, 'Content-Type': 'application/json'},
            data,
        });
        console.log(`Response: ${await response.text()}`);
        if (!response.ok()) throw new Error(`${method} request failed: ${await response.text()}`);
        const statusCode = response.status();
        const responseBody = await response.json();
        return {statusCode, responseBody};
    }

    async selectBrand(dataTable:DataTable) {
        serviceRequestData.brandSelect = this.world.parameters.concept;
        serviceRequestData.called = this.world.parameters.callerNumber;
        serviceRequestData.caller = this.world.parameters.callerNumber; // Fixed typo

        console.log('📤 Request Payload:', JSON.stringify(serviceRequestData));

        const url = this.world.parameters.apiBaseUrl + '/calls/upsert-call';
        const method = 'PUT';
        const token = this.world.getToken();

        await this.world.getNblySession()
            .getCommonService(this.world)
            .fetchdata(url, method, token, serviceRequestData)
            .then(({statusCode, responseBody}) => {
                console.log('🟢 Response Data:', responseBody);
                expect(statusCode).toEqual(200);
                expect(responseBody.responses.brandSelect).toBe(serviceRequestData.brandSelect);
                console.log('✅ Brand selection is successful');
            }).catch((error) => {
                console.error('❌ Brand selection failed:', error);
                throw error;
            })
    }

    workNavigation(workType: string): void {
    }

    clickOnLeftPanel(menuItem: string): void {
    }

    logoNavigation(): void {
    }

    checkElementNotDisplayed(pageName: string): void {
    }

    createOutboundCall(brand: string): void {
    }

    createCallQueue(brand: string, dataTable: DataTable): void {
    }

    takeCallFromCallQueue(): void {
    }

    generateUniqueAlphabeticString(): Promise<string> {
        return Promise.resolve("");
    }

    verifyReport(dataTable: DataTable): void {
    }

    getCallIdFromURL(): void {
    }

    compareCallerAndNotificationDetails(): void {
    }

    selectDispositionAndSubmit(): void {
    }

    enterNoEmailConfiguredZipCode(): void {
    }

    selectDispositionForEndCall(): void {
    }
    async userSelectsBrandForOutboundCall(dataTable: DataTable){}
}
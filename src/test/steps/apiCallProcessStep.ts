import { DataTable, Given, Then, When } from "@cucumber/cucumber";
import { APIRequestContext, APIResponse, expect, request } from "@playwright/test";
import OutboundCalls from "../../main/domain/service/lead/outboundCalls/outboundCalls";
import TestContext from "../../main/state/TestContext";

Given('User request the URL {string}', async function (this: TestContext, url: string) {
    const apiRequestContext = await request.newContext();
    const outboundCalls = new OutboundCalls(this);

    // Generate unique identifier
    const uniqueNumber = `${Math.floor(Math.random() * 9000000000 + 1000000000).toString()}`;
    
    // Import lead data from JSON file
    const leadData = require('../data/payload/leadData.json');
    
    // Create a copy of the data and update the primaryPhone with the unique number
    const data = { ...leadData, primaryPhone: uniqueNumber };
    const response = await outboundCalls.performPostRequest(apiRequestContext, url, data);
    
    // Store uniqueNumber for later use in outbound calls search
    this.uniquePhoneNumber = uniqueNumber;
});

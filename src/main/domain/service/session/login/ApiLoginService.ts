// Import necessary modules or libraries
import axios, { AxiosResponse } from 'axios'; // Using axios for HTTP requests

// Import the LoginService abstract class if it's defined in a separate file
import { LoginService } from './LoginService';
import {LoginServiceFactory} from "../../../../factory/LoginServiceFactory";
import TestContext from "../../../../state/TestContext";
import {APIResponse, expect, request} from "@playwright/test"; // Adjust path as needed
import Reporting from '../../../../reporting/logger/reporting';
// import {RestService} from "../../../../../platform/RestService";

// Define ApiLoginService class extending LoginService
export class ApiLoginService extends LoginService {

    constructor(protected world: TestContext) {
        super(world);
        // Constructor of the subclass
    }

    // Implementing the abstract login method from LoginService
    async loginCaN(role:  string): Promise<void> {
        let accessToken: string;
        let username: string;
        let password: string;
        switch (role.toUpperCase()){
            case "ADMIN":
                username = this.world.parameters.adminId;
                password = this.world.parameters.adminPassword;
                break;

            case "USER":
                username = this.world.parameters.userId;
                password = this.world.parameters.userPassword;
                break;
        }
        console.log('🔑 Requesting new access token...');
        const apiRequest = await request.newContext();
        const tokenResponse = await apiRequest.post(this.world.parameters.authApiBaseUrl, {
            form: {
                grant_type: 'password',
                userName: username,
                password: password
            },
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded'
            }
        });

        if (!tokenResponse.ok()) {
            throw new Error(`Failed to get token: ${await tokenResponse.text()}`);
        }

        const tokenData = await tokenResponse.json();
        accessToken = tokenData.access_token;
        console.log('✅ Access token received successfully.');
        this.world.setToken(accessToken);
    }

    async logoutCaN(): Promise<void> {
    }

    async loginPoS(pos:string){

    }
}

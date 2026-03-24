// Import the LoginService abstract class if it's defined in a separate file
import {LoginService} from './LoginService';
import TestContext from "../../../../state/TestContext";
import {expect} from "@playwright/test";
import {login_selectors} from "../../../../../test/page_objects/login.page"; // Adjust path as needed

// Define WebLoginService class extending LoginService
export class WebLoginService extends LoginService {

    constructor(protected world: TestContext) {
        super(world);
        // Constructor of the subclass
    }

    async loginCaN(role: string) {
        await this.world.openCaNApp();
        let username: string;
        let password: string;
        switch (role.toUpperCase()) {
            case "ADMIN":
                username = this.world.parameters.adminId;
                password = this.world.parameters.adminPassword;
                break;

            case "USER":
                username = this.world.parameters.userId;
                password = this.world.parameters.userPassword;
                break;
        }
        await this.world.page.getByLabel('Username').click();
        await this.world.page.getByLabel('Username').fill(username);
        await this.world.page.getByLabel('Password').click();
        await this.world.page.getByLabel('Password').fill(password);
        await this.world.page.getByTestId('LoginButton').click();
        // to address blank page issue in CaN release environment after login
        try {
            await expect(this.world.page.getByTestId('AddIcCallIcon')).toBeVisible({timeout: 60000});
        } catch (e) {
            await this.world.page.reload({timeout: 60000});
            await expect(this.world.page.getByTestId('AddIcCallIcon')).toBeVisible({timeout: 60000});
        }

    }

    async logoutCaN(): Promise<void> {
        const logoutAction = async () => {
            await this.world.page.locator('[aria-label = "Logout"]').click();
        };
        try {
            await logoutAction();
        } catch (error) {
            console.log("Retrying logout...");
            await this.world.page.waitForTimeout(60000);
            await logoutAction();
        }
    }

    async loginOnverity() {
        let {company, businessUnit,} = this.world.parameters;
        let username = this.world.parameters.businessUnitAdminId;
        let password = this.world.parameters.businessUnitAdminPassword;
        await this.world.page.getByPlaceholder(login_selectors.loginUsernameEntry).fill(username);
        await this.world.page.getByPlaceholder(login_selectors.loginPasswordEntry).click();
        await this.world.page.getByPlaceholder(login_selectors.loginPasswordEntry).fill(password);
        await this.world.page.getByRole('button', {name: login_selectors.loginButton}).click();
        // await expect(this.world.page.getByRole('heading', {name: /Welcome/i}).first()).toBeVisible({timeout: 60000});
    }

    async loginServiceMinder() {
        let {company, businessUnit,} = this.world.parameters;
        let username = this.world.parameters.SMUserId;
        let password = this.world.parameters.SMPassword;
        await this.world.page.getByRole('textbox', { name: 'Email' }).click();
        await this.world.page.getByRole('textbox', { name: 'Email' }).fill(username);
        await this.world.page.getByRole('textbox', { name: 'Password' }).click();
        await this.world.page.getByRole('textbox', { name: 'Password' }).pressSequentially('Ranu@12345678',{delay: 50,});
        await this.world.page.locator('#login-btn').click();
        await expect(this.world.page.getByRole('link', { name: 'Contacts' })).toBeVisible({timeout: 60000});
    }

    async loginHouseCallPro() {
        let {company, businessUnit,} = this.world.parameters;
        let username = this.world.parameters.HCPUserId;
        let password = this.world.parameters.HCPPassword;
        await this.world.page.getByRole('textbox', { name: 'Email' }).click();
        await this.world.page.getByRole('textbox', { name: 'Email' }).fill(username);
        await this.world.page.getByRole('textbox', { name: 'Password' }).click();
        await this.world.page.getByRole('textbox', { name: 'Password' }).pressSequentially('H0use@Staging',{delay: 50,});
        await this.world.page.getByRole('button', { name: 'Sign in', exact: true }).click();
        await expect( this.world.page.getByRole('tab', { name: 'More' })).toBeVisible({timeout: 60000});
    }

    async loginPoS(pos: string) {
        switch (pos.toUpperCase()) {
            case "ONVERITY":
                await this.world.openOnverityApp();
                await this.loginOnverity();
                break;
            case "SM":
                await this.world.openSMApp();
                await this.loginServiceMinder();
                break;
            case "HCP":
                await this.world.openHCPApp();
                await this.loginHouseCallPro();
                break;
        }
    }
}

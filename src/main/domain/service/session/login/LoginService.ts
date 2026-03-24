// Define an abstract class LoginService
import {expect} from "@playwright/test";
import TestContext from "../../../../state/TestContext";
import {login_selectors} from "../../../../../test/page_objects/login.page";
import exp from "node:constants";

export abstract class LoginService {

    constructor(protected world: TestContext) {
        // Constructor
    }

    // Abstract method (to be implemented by subclasses)
    //TODO: Code to be moved to WebLoginService and corresponding information in ApiLoginService

    abstract loginCaN(role: string): void;

    abstract logoutCaN(): void

    abstract loginPoS(pos: string): void;

}

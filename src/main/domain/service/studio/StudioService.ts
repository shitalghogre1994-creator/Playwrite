import {DataTable} from "@cucumber/cucumber";
import TestContext from "../../../state/TestContext";
import Customer from "../../model/Customer";
import {expect} from "@playwright/test";
import {faker} from "@faker-js/faker";

export abstract class StudioService {
    constructor(protected world: TestContext) {
    }

    abstract createTemplate(dataTable: DataTable):void;

    abstract verifyTemplate():void;

    abstract updateTemplate(dataTable: DataTable):void;

    abstract deleteTemplate():void;

    abstract createToken(dataTable: DataTable): void;

    abstract verifyToken(activity: string): void;

    abstract updateToken(): void;

    abstract deleteToken(): void;

    abstract navigateToWorldpayComponent(scriptName: string): void;

    abstract verifyWorldpayComponentIsNotRequired(): void;

    abstract verifyWorldpayComponentIsRequired(): void;
    
    abstract navigateToServiceMinderComponent(scriptName: string): void;

    abstract verifySMComponentIsNotRequired(Required: string): void;
}

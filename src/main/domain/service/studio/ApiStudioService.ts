import {DataTable, world} from "@cucumber/cucumber";
import TestContext from "../../../state/TestContext";
import Customer from "../../model/Customer";
import {expect} from "@playwright/test";
import {faker} from "@faker-js/faker";
import {StudioService} from "./StudioService";

export default class ApiStudioService extends StudioService {

    constructor(protected world: TestContext) {
        super(world);
    }

    createTemplate(dataTable: DataTable): void {
    }

    verifyTemplate(): void {
    }

    updateTemplate(dataTable: DataTable): void {
    }

    deleteTemplate(): void {
    }

    createToken(dataTable: DataTable): void {
    }

    deleteToken(): void {
    }

    updateToken(): void {
    }

    verifyToken(activity: string): void {
    }

    navigateToWorldpayComponent(scriptName: string): void {
    }

    verifyWorldpayComponentIsNotRequired(): void {
    }

    verifyWorldpayComponentIsRequired(): void {
    }
    navigateToServiceMinderComponent(scriptName: string): void {
    }
    verifySMComponentIsNotRequired(Required: string): void{
    }
}
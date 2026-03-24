import {DataTable} from "@cucumber/cucumber";
import TestContext from "../../../state/TestContext";
import Customer from "../../model/Customer";
import {expect} from "@playwright/test";
import {faker} from "@faker-js/faker";

export abstract class SettingsService {
    constructor(protected world: TestContext) {
    }

    abstract setRuleEngineFlag(flag: string): void;
    
    abstract updateHourlyRate(action: string, brand: string): void;

    abstract setServiceItemFlag(flag: string): void;

}

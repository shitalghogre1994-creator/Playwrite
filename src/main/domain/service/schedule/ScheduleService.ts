import {DataTable} from "@cucumber/cucumber";
import TestContext from "../../../state/TestContext";
import Customer from "../../model/Customer";
import {expect} from "@playwright/test";
import {faker} from "@faker-js/faker";

export abstract class ScheduleService {

    constructor(protected world: TestContext) {
    }

    abstract selectAppointment(): void;
    abstract submitSchedule(dataTable: DataTable): void;
    abstract submitScheduleForNoContact(dataTable: DataTable): void;
    abstract clickAppointment(): void;
    abstract selectSummaryButton(): void;

}
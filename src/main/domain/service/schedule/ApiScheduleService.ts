import {DataTable, world} from "@cucumber/cucumber";
import TestContext from "../../../state/TestContext";
import {ScheduleService} from "./ScheduleService";
import Customer from "../../model/Customer";
import {expect} from "@playwright/test";
import {faker} from "@faker-js/faker";

export default class ApiScheduleService extends ScheduleService {

    constructor(protected world: TestContext) {
        super(world);
    }

    selectAppointment(){
    }

    submitSchedule(dataTable: DataTable){
    }

    submitScheduleForNoContact(dataTable: DataTable): void {
    }
    clickAppointment(): void{
    }
    selectSummaryButton(): void{
    }

}
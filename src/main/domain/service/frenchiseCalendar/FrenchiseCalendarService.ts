import TestContext from "../../../state/TestContext";
import {DataTable} from "@cucumber/cucumber";

export abstract class FrenchiseCalendarService {

    constructor(protected world: TestContext) {
    }

    abstract createCustomCalendar(dataTable: DataTable): Promise<void>;

    abstract enterExtractedZipCode(): Promise<void>;

    abstract verifyCalendar(): Promise<void>;

    abstract updateCustomCalendar(dataTable: DataTable): Promise<void>;

    abstract createNewFrenchiseCalendar(dataTable: DataTable): Promise<void>;

    abstract deleteCustomCalendar(dataTable: DataTable): Promise<void>;
}
import { DataTable } from "@cucumber/cucumber";
import {FrenchiseCalendarService} from "./FrenchiseCalendarService";

export class ApiFrenchiseCalendarService extends FrenchiseCalendarService {
    createCustomCalendar(dataTable: DataTable): Promise<void> {
        throw new Error("Method not implemented.");
    }
    enterExtractedZipCode(): Promise<void> {
        throw new Error("Method not implemented.");
    }
    verifyCalendar(): Promise<void> {
        throw new Error("Method not implemented.");
    }
    updateCustomCalendar(dataTable: DataTable): Promise<void> {
        throw new Error("Method not implemented.");
    }
    createNewFrenchiseCalendar(dataTable: DataTable): Promise<void> {
        throw new Error("Method not implemented.");
    }
    deleteCustomCalendar(dataTable: DataTable): Promise<void> {
        throw new Error("Method not implemented.");
    }
    

}

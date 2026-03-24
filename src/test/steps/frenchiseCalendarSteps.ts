import {DataTable, Then, When} from "@cucumber/cucumber";
import TestContext from "../../main/state/TestContext";

Then("User creates a customer calendar",async function (this: TestContext, dataTable: DataTable) {
    await this.getNblySession().getFrenchiseCalendarService(this).createCustomCalendar(dataTable);
});

Then("User enters the extracted ZipCode", async function (this: TestContext) {
    await this.getNblySession().getFrenchiseCalendarService(this).enterExtractedZipCode();
})

Then("Verify the calendar", async function (this: TestContext) {
    await this.getNblySession().getFrenchiseCalendarService(this).verifyCalendar();
})

Then("User update a customer calendar",async function (this: TestContext, dataTable: DataTable) {
    await this.getNblySession().getFrenchiseCalendarService(this).updateCustomCalendar(dataTable);
});

Then("User creates a new frenchise calendar for same frenchise",async function (this: TestContext, dataTable: DataTable) {
    await this.getNblySession().getFrenchiseCalendarService(this).createNewFrenchiseCalendar(dataTable);
});

Then("User Delete a Custom Calendar", async function (this: TestContext, dataTable: DataTable) {
    await this.getNblySession().getFrenchiseCalendarService(this).deleteCustomCalendar(dataTable);
});

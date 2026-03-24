import {DataTable, Then} from "@cucumber/cucumber";
import TestContext from "../../main/state/TestContext";

Then("User selects the appointment", async function (this: TestContext) {
  await this.getNblySession().getScheduleService(this).selectAppointment();
});

Then("User submit the Schedule from CaN", async function (this: TestContext,dataTable: DataTable) {
  await this.getNblySession().getScheduleService(this).submitSchedule(dataTable);
});

Then("User submit the Schedule for NoContacts configured from CaN", async function (this: TestContext,dataTable: DataTable) {
  await this.getNblySession().getScheduleService(this).submitScheduleForNoContact(dataTable);
});

Then("User clicks on the appointment button", async function (this: TestContext) {
  await this.getNblySession().getScheduleService(this).clickAppointment();
});

Then("User selects summary button", async function (this: TestContext) {
  await this.getNblySession().getScheduleService(this).selectSummaryButton();
});

// Then("User cancels the schedule", async function (this: TestContext) {
//   await this.getNblySession().getScheduleService(this).cancelSchedule()
// });



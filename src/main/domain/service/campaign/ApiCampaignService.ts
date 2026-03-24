import {DataTable, world} from "@cucumber/cucumber";
import TestContext from "../../../state/TestContext";
import {CampaignService} from "./CampaignService";
import Customer from "../../model/Customer";
import {expect} from "@playwright/test";
import {faker} from "@faker-js/faker";

export default class ApiCampaignService extends CampaignService {

    constructor(protected world: TestContext) {
        super(world);
    }

     searchCampaign(dataTable: DataTable) {

     }

     updateCampaign(dataTable: DataTable) {

     }

     deleteCampaign() {

     }

    createCampaign(dataTable: DataTable): void {
    }

}
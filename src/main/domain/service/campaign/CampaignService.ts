import {DataTable} from "@cucumber/cucumber";
import TestContext from "../../../state/TestContext";
import Customer from "../../model/Customer";
import {expect} from "@playwright/test";
import {faker} from "@faker-js/faker";

export abstract class CampaignService {

    constructor(protected world: TestContext) {
    }

    abstract createCampaign(dataTable: DataTable):void;

    abstract searchCampaign(dataTable: DataTable):void;

    abstract updateCampaign(dataTable: DataTable): void;

    abstract deleteCampaign(): void;

}
import {DataTable} from "@cucumber/cucumber";
import TestContext from "../../../state/TestContext";

export abstract class BillingService {

    constructor(protected world: TestContext) {
    }

    abstract createRateCard(dataTable: DataTable):void;

    abstract createRateFee(dataTable: DataTable):void;

    abstract updateRateFee(dataTable: DataTable):void;

    abstract deleteRateFee():void;

    abstract updateRateCard():void;

    abstract deleteRateCard():void;

    abstract brandselection(brandName: string): void;

    abstract generateReport():void;

    abstract verifyRateCard(action: string): void;

    abstract verifyRateFee(action: string): void;
}
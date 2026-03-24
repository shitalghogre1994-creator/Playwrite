import {DataTable, world} from "@cucumber/cucumber";
import TestContext from "../../../state/TestContext";
import {BillingService} from "./BillingService";
import Customer from "../../model/Customer";
import {expect} from "@playwright/test";
import {faker} from "@faker-js/faker";

export default class APiBillingService extends BillingService {

    constructor(protected world: TestContext) {
        super(world);
    }

    createRateCard(dataTable: DataTable): void {
    }

    createRateFee(dataTable: DataTable): void {
    }

    updateRateFee(dataTable: DataTable): void {
    }

    deleteRateFee(): void {
    }

    updateRateCard(): void {
    }

    deleteRateCard(): void {
    }

    generateReport(): void {
    }

    navigateToBillingDashboard(): void {
    }

    brandselection(brandName: string) {
        return Promise.resolve(undefined);
    }

    verifyRateCard(action: string) {
    }

    verifyRateFee(action: string) {
    }
}
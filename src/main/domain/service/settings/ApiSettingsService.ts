import { SettingsService } from "./SettingsService";
import { DataTable } from "@cucumber/cucumber";
import TestContext from "../../../state/TestContext";

export class ApiSettingsService extends SettingsService {
    constructor(protected world: TestContext) {
        super(world);
    }
    
    setRuleEngineFlag(flag: string): void {
        // TODO: Implement API-based rule engine flag setting
        console.log(`🔄 Setting Rule Engine flag via API: ${flag}`);
    }

    updateHourlyRate(action: string, brand: string) {
    }

    setServiceItemFlag(flag: string): void {
        // TODO: Implement API-based rule engine flag setting
        console.log(`🔄 Setting Service Item Flag via API: ${flag}`);
    }
}
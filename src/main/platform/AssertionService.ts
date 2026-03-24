import {Expect, expect} from "@playwright/test";
import Reporting from '../reporting/logger/reporting';
import {LogType} from "../reporting/logger/LogType";

export class AssertionService {

    assertThat(actualValue: string, expected: string): void {
        try {
            expect(actualValue).toBe(expected)
            Reporting.getLogger("").log(LogType.PASS,"", "", actualValue, expected);
        }
        catch (error) {
            Reporting.getLogger("").log(LogType.FAIL,"", "", actualValue, expected);
        }
    }

    assertPass(): void {

    }

    assertFail(): void {

    }

}
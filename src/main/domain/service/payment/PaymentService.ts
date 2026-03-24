import { DataTable } from "@cucumber/cucumber";
import TestContext from "../../../state/TestContext";

export abstract class PaymentService {
    constructor(protected world: TestContext) {
        // Constructor
}
    abstract enterCreditCardInfo(dataTable: DataTable): void;
    abstract verifyCardSavedSuccessfully(): void;
    abstract errorMessageForInvalidCCInfoFirst2Attempts(dataTable: DataTable): void;
    abstract errorMessageForInvalidCCInfoThirdAttempt(): void;
}
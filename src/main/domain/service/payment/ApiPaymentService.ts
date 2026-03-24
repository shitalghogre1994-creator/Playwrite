import { DataTable } from "@cucumber/cucumber";
import TestContext from "../../../state/TestContext";
import { PaymentService } from "./PaymentService";

export class ApiPaymentService extends PaymentService {

    constructor(protected world: TestContext) {
        super(world);
        // Constructor of the subclass
}
    enterCreditCardInfo(dataTable: DataTable): void {
    }
    errorMessageForInvalidCCInfoFirst2Attempts(dataTable: DataTable): void {
    }
    verifyCardSavedSuccessfully(): void {
    }
    errorMessageForInvalidCCInfoThirdAttempt(): void {
    }
}
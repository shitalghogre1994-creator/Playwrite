import TestContext from "../../../state/TestContext";


export abstract class serviceMinderService{

    constructor(protected world: TestContext) {
    }
    abstract VerifyCustomerContact(): void;


}
import TestContext from "../../../state/TestContext";


export abstract class houseCallProService {

    constructor(protected world: TestContext) {
    }
    abstract VerifyCustomerDetails(): void;


}
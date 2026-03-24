export default class Assertion {
    private assertion: string;
    private expectedOutput: string;
    private actualOutput: string;
    private assertionStatus: string;

    getAssertion(): string {
        return this.assertion;
    }

    setAssertion(value: string) {
        this.assertion = value;
    }

    getExpectedOutput(): string {
        return this.expectedOutput;
    }

    setExpectedOutput(value: string) {
        this.expectedOutput = value;
    }

    getActualOutput(): string {
        return this.actualOutput;
    }

    setActualOutput(value: string) {
        this.actualOutput = value;
    }

    getAssertionStatus(): string {
        return this.assertionStatus;
    }

    setAssertionStatus(value: string) {
        this.assertionStatus = value;
    }

    // constructor(assertion: string, expectedOutput: string, actualOutput: string, assertionStatus: string) {
    //     this.assertion = assertion;
    //     this.expectedOutput = expectedOutput;
    //     this.actualOutput = actualOutput;
    //     this.assertionStatus = assertionStatus;
    // }
}

import Assertion from "./Assertion";

export default class TestStep {
    private stepName: string;
    private time: string;
    private stepStatus: string;
    private assertions: Assertion[] | null;
    private lineNumber: number | null;

    // constructor(stepName: string, time: string, stepStatus: string, assertions: Assertion[] | null, lineNumber: number | null) {
    //     this.stepName = stepName;
    //     this.time = time;
    //     this.stepStatus = stepStatus;
    //     this.assertions = assertions;
    //     this.lineNumber = lineNumber;
    // }

    // Getter for stepName
    public getStepName(): string {
        return this.stepName;
    }

    // Setter for stepName
    public setStepName(value: string) {
        this.stepName = value;
    }

    // Getter for time
    public getTime(): string {
        return this.time;
    }

    // Setter for time
    public setTime(value: string) {
        this.time = value;
    }

    // Getter for stepStatus
    public getStepStatus(): string {
        return this.stepStatus;
    }

    // Setter for stepStatus
    public setStepStatus(value: string) {
        this.stepStatus = value;
    }

    // Getter for assertions
    public getAssertions(): Assertion[] | null {
        return this.assertions;
    }

    // Setter for assertions
    public setAssertions(value: Assertion[] | null) {
        this.assertions = value;
    }

    // Getter for lineNumber
    public getLineNumber(): number | null {
        return this.lineNumber;
    }

    // Setter for lineNumber
    public setLineNumber(value: number | null) {
        this.lineNumber = value;
    }

}
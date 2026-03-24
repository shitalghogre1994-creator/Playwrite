export default class Failure {

    private errorName: string;
    private errorType: string;
    private testStep: string;
    private expectedValue: string;
    private affectedSystem: string;
    private manualErrortype: string;

    getErrorName(): string {
        return this.errorName;
    }

    setErrorName(value: string) {
        this.errorName = value;
    }

    getErrorType(): string {
        return this.errorType;
    }

    setErrorType(value: string) {
        this.errorType = value;
    }

    getTestStep(): string {
        return this.testStep;
    }

    setTestStep(value: string) {
        this.testStep = value;
    }

    getExpectedValue(): string {
        return this.expectedValue;
    }

    setExpectedValue(value: string) {
        this.expectedValue = value;
    }

    getAffectedSystem(): string {
        return this.affectedSystem;
    }

    setAffectedSystem(value: string) {
        this.affectedSystem = value;
    }

    getManualErrortype(): string {
        return this.manualErrortype;
    }

    setManualErrortype(value: string) {
        this.manualErrortype = value;
    }
}
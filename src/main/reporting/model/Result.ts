import Release from "./Release";
import TestCase from "./TestCase";
import Run from "./Run";

export default class Result {

    private release:Release;
    private run:Run;
    private testCase:TestCase;

    constructor() {
    }

    // constructor(release:Release, run:Run, testCase:TestCase) {
    //     this.release = release;
    //     this.run = run;
    //     this.testCase = testCase;
    // }

    // Getter and setter for release
    getRelease() {
        return this.release;
    }
    setRelease(value) {
        this.release = value;
    }

    // Getter and setter for run
    getRun() {
        return this.run;
    }
    setRun(value) {
        this.run = value;
    }

    // Getter and setter for testCase
    getTestCase() {
        return this.testCase;
    }
    setTestCase(value) {
        this.testCase = value;
    }
}

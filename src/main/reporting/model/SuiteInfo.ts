import Release from "./Release";
import Run from "./Run";

export default class SuiteInfo {
    private release: Release;
    private run: Run;

    constructor() {
    }

    // constructor(release: Release, run: Run) {
    //     this.release = release;
    //     this.run = run;
    // }

    // Getter and setter for release
    getRelease(): Release {
        return this.release;
    }
    setRelease(value: Release): void {
        this.release = value;
    }

    // Getter and setter for run
    getRun(): Run {
        return this.run;
    }
    setRun(value: Run): void {
        this.run = value;
    }
}

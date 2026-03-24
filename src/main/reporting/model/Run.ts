import Program from "./Program";

export default class Run {

    private runId:string;
    private executionStartTime:string;
    private executionEndTime:string;
    private executionFramework:string;
    private product:string;
    private productArea:string;
    private osType:string;
    private jenkinsJob:string;
    private buildUrl:string;
    private totalTestCaseCount:number;
    private env:string;
    private phase:string;
    private cukeTags:string;
    private testSuite:string;
    private testType:string;
    program:Program;
    private isBaseRun:boolean;

    // constructor() {
    //     this.runId = "";
    //     this.executionStartTime = "";
    //     this.executionEndTime = "";
    //     this.executionFramework = "";
    //     this.product = "";
    //     this.productArea = "";
    //     this.osType = "";
    //     this.jenkinsJob = "";
    //     this.buildUrl = "";
    //     this.totalTestCaseCount = 0;
    //     this.env = "";
    //     this.phase = "";
    //     this.cukeTags = "";
    //     this.program = null; // Assuming Program is another class or structure
    //     this.isBaseRun = false;
    // }

    // Getter and setter for runId
    getRunId() {
        return this.runId;
    }

    setRunId(value) {
        this.runId = value;
    }

    // Getter and setter for executionStartTime
    getExecutionStartTime() {
        return this.executionStartTime;
    }
    setExecutionStartTime(value) {
        this.executionStartTime = value;
    }

    // Getter and setter for executionEndTime
    getExecutionEndTime() {
        return this.executionEndTime;
    }
    setExecutionEndTime(value) {
        this.executionEndTime = value;
    }

    // Getter and setter for executionFramework
    getExecutionFramework() {
        return this.executionFramework;
    }
    setExecutionFramework(value) {
        this.executionFramework = value;
    }

    // Getter and setter for product
    getProduct() {
        return this.product;
    }
    setProduct(value) {
        this.product = value;
    }

    // Getter and setter for productArea
    getProductArea() {
        return this.productArea;
    }
    setProductArea(value) {
        this.productArea = value;
    }

    // Getter and setter for osType
    getOsType() {
        return this.osType;
    }
    setOsType(value) {
        this.osType = value;
    }

    // Getter and setter for jenkinsJob
    getJenkinsJob() {
        return this.jenkinsJob;
    }
    setJenkinsJob(value) {
        this.jenkinsJob = value;
    }

    // Getter and setter for buildUrl
    getBuildUrl() {
        return this.buildUrl;
    }
    setBuildUrl(value) {
        this.buildUrl = value;
    }

    // Getter and setter for totalTestCaseCount
    getTotalTestCaseCount() {
        return this.totalTestCaseCount;
    }
    setTotalTestCaseCount(value) {
        this.totalTestCaseCount = value;
    }

    // Getter and setter for env
    getEnv() {
        return this.env;
    }
    setEnv(value) {
        this.env = value;
    }

    // Getter and setter for phase
    getPhase() {
        return this.phase;
    }
    setPhase(value) {
        this.phase = value;
    }

    // Getter and setter for cukeTags
    getCukeTags() {
        return this.cukeTags;
    }
    setCukeTags(value) {
        this.cukeTags = value;
    }

    // Getter and setter for program
    getProgram() {
        return this.program;
    }
    setProgram(value) {
        this.program = value;
    }

    // Getter and setter for isBaseRun
    getIsBaseRun() {
        return this.isBaseRun;
    }
    setIsBaseRun(value) {
        this.isBaseRun = value;
    }

    getTestType(): string {
        return this.testType;
    }

    setTestType(value: string) {
        this.testType = value;
    }

    getTestSuite(): string {
        return this.testSuite;
    }

    setTestSuite(value: string) {
        this.testSuite = value;
    }
}
import TestStep from "./TestStep";
import Failure from "./Failure";

export default class TestCase {
    private testCaseName: string;
    private component: string;
    private startTime: string | null;
    private endTime: string | null;
    private tags: string;
    private status: string;
    private productArea: string;
    private product: string;
    private releaseId: string;
    private environment: string;
    private phase: string;
    private jenkinsJob: string;
    private programName: string;
    private executionFramework: string;
    private testSteps: TestStep[] = [];
    private logs: string[];
    private log: string | null;
    private dumps: any[];
    private failures: Failure[];
    private lineNumber: number | null;
    private rallyStoryId: string;
    private hasDumped: boolean;
    private uxRerunId: string | null;
    private logRefId: string | null;
    private errorHandledMap: any;
    private comparisonStatus: string;
    private runId: string;
    private screenshot: string;

    // Getter methods
    getTestCaseName(): string {
        return this.testCaseName;
    }

    getComponent(): string {
        return this.component;
    }

    getStartTime(): string | null {
        return this.startTime;
    }

    getEndTime(): string | null {
        return this.endTime;
    }

    getTags(): string {
        return this.tags;
    }

    getStatus(): string {
        return this.status;
    }

    getProductArea(): string {
        return this.productArea;
    }

    getProduct(): string {
        return this.product;
    }

    getReleaseId(): string {
        return this.releaseId;
    }

    getEnvironment(): string {
        return this.environment;
    }

    getPhase(): string {
        return this.phase;
    }

    getJenkinsJob(): string {
        return this.jenkinsJob;
    }

    getProgramName(): string {
        return this.programName;
    }

    getExecutionFramework(): string {
        return this.executionFramework;
    }

    getTestSteps(): TestStep[] {
        return this.testSteps;
    }

    getLogs(): string[] {
        return this.logs;
    }

    getLog(): string | null {
        return this.log;
    }

    getDumps(): any[] {
        return this.dumps;
    }

    getFailures(): Failure[] {
        return this.failures;
    }

    getLineNumber(): number | null {
        return this.lineNumber;
    }

    getRallyStoryId(): string {
        return this.rallyStoryId;
    }

    isHasDumped(): boolean {
        return this.hasDumped;
    }

    getUxRerunId(): string | null {
        return this.uxRerunId;
    }

    getLogRefId(): string | null {
        return this.logRefId;
    }

    getErrorHandledMap(): any {
        return this.errorHandledMap;
    }

    getComparisonStatus(): string {
        return this.comparisonStatus;
    }

    // Setter methods
    setTestCaseName(testCaseName: string): void {
        this.testCaseName = testCaseName;
    }

    setComponent(component: string): void {
        this.component = component;
    }

    setStartTime(startTime: string | null): void {
        this.startTime = startTime;
    }

    setEndTime(endTime: string | null): void {
        this.endTime = endTime;
    }

    setTags(tags: string): void {
        this.tags = tags;
    }

    setStatus(status: string): void {
        this.status = status;
    }

    setProductArea(productArea: string): void {
        this.productArea = productArea;
    }

    setProduct(product: string): void {
        this.product = product;
    }

    setReleaseId(releaseId: string): void {
        this.releaseId = releaseId;
    }

    setEnvironment(environment: string): void {
        this.environment = environment;
    }

    setPhase(phase: string): void {
        this.phase = phase;
    }

    setJenkinsJob(jenkinsJob: string): void {
        this.jenkinsJob = jenkinsJob;
    }

    setProgramName(programName: string): void {
        this.programName = programName;
    }

    setExecutionFramework(executionFramework: string): void {
        this.executionFramework = executionFramework;
    }

    setTestSteps(testSteps: TestStep[]): void {
        this.testSteps = testSteps;
    }

    setLogs(logs: string[]): void {
        this.logs = logs;
    }

    setLog(log: string | null): void {
        this.log = log;
    }

    setDumps(dumps: any[]): void {
        this.dumps = dumps;
    }

    setFailures(failures: Failure[]): void {
        this.failures = failures;
    }

    setLineNumber(lineNumber: number | null): void {
        this.lineNumber = lineNumber;
    }

    setRallyStoryId(rallyStoryId: string): void {
        this.rallyStoryId = rallyStoryId;
    }

    setHasDumped(hasDumped: boolean): void {
        this.hasDumped = hasDumped;
    }

    setUxRerunId(uxRerunId: string | null): void {
        this.uxRerunId = uxRerunId;
    }

    setLogRefId(logRefId: string | null): void {
        this.logRefId = logRefId;
    }

    setErrorHandledMap(errorHandledMap: any): void {
        this.errorHandledMap = errorHandledMap;
    }

    setComparisonStatus(comparisonStatus: string): void {
        this.comparisonStatus = comparisonStatus;
    }

    getRunId(): string {
        return this.runId;
    }

    setRunId(runId: string) {
        this.runId = runId;
    }

    getScreenshot(): string {
        return this.screenshot;
    }

    setScreenshot(value: string) {
        this.screenshot = value;
    }
}

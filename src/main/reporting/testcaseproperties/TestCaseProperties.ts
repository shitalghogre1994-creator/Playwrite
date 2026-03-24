export default class TestCaseProperties {
    private testCaseName: string;
    private testCaseStatus: string;
    private testCaseID: string;
    private priority: string;
    private suiteName: string;
    private product: string;
    private productArea: string;
    private componentName: string;
    private executionFramework: string;
    private story: string;
    private scenarioLineNum: string;
    private releaseId: string;
    private programName: string;
    private runId: string;
    private env: string;
    private jenkinsJob: string;
    private totalTestCaseCount: number;
    private phase: string;
    private uxRerunId: string;
    private cukeTags: string;
    private tags: string;
    private testCasePath: string;
    private logRefId: string;
    private isBaseRun: boolean;
    private testType: string;

    constructor() {
        this.testCaseName = '';
        this.testCaseStatus = '';
        this.testCaseID = '';
        this.priority = '';
        this.suiteName = '';
        this.product = '';
        this.productArea = '';
        this.componentName = '';
        this.executionFramework = '';
        this.story = '';
        this.scenarioLineNum = '';
        this.releaseId = '';
        this.programName = '';
        this.runId = '';
        this.env = '';
        this.jenkinsJob = '';
        this.totalTestCaseCount = 0;
        this.phase = '';
        this.uxRerunId = '';
        this.cukeTags = '';
        this.tags = '';
        this.testCasePath = '';
        this.logRefId = '';
        this.testType = '';
        this.isBaseRun = false;
    }

    // Getters
    getTestCaseName(): string {
        return this.testCaseName;
    }

    getTestCaseStatus(): string {
        return this.testCaseStatus;
    }

    getTestCaseID(): string {
        return this.testCaseID;
    }

    getPriority(): string {
        return this.priority;
    }

    getSuiteName(): string {
        return this.suiteName;
    }

    getProduct(): string {
        return this.product;
    }

    getProductArea(): string {
        return this.productArea;
    }

    getComponentName(): string {
        return this.componentName;
    }

    getExecutionFramework(): string {
        return this.executionFramework;
    }

    getStory(): string {
        return this.story;
    }

    getScenarioLineNum(): string {
        return this.scenarioLineNum;
    }

    getReleaseId(): string {
        return this.releaseId;
    }

    getProgramName(): string {
        return this.programName;
    }

    getRunId(): string {
        return this.runId;
    }

    getEnv(): string {
        return this.env;
    }

    getJenkinsJob(): string {
        return this.jenkinsJob;
    }

    getTotalTestCaseCount(): number {
        return this.totalTestCaseCount;
    }

    getPhase(): string {
        return this.phase;
    }

    getUxRerunId(): string {
        return this.uxRerunId;
    }

    getCukeTags(): string {
        return this.cukeTags;
    }

    getTags(): string {
        return this.tags;
    }

    getTestCasePath(): string {
        return this.testCasePath;
    }

    getLogRefId(): string {
        return this.logRefId;
    }

    getIsBaseRun(): boolean {
        return this.isBaseRun;
    }

    // Setters
    setTestCaseName(testCaseName: string): void {
        this.testCaseName = testCaseName;
    }

    setTestCaseStatus(testCaseStatus: string): void {
        this.testCaseStatus = testCaseStatus;
    }

    setTestCaseID(testCaseID: string): void {
        this.testCaseID = testCaseID;
    }

    setPriority(priority: string): void {
        this.priority = priority;
    }

    setSuiteName(suiteName: string): void {
        this.suiteName = suiteName;
    }

    setProduct(product: string): void {
        this.product = product;
    }

    setProductArea(productArea: string): void {
        this.productArea = productArea;
    }

    setComponentName(componentName: string): void {
        this.componentName = componentName;
    }

    setExecutionFramework(executionFramework: string): void {
        this.executionFramework = executionFramework;
    }

    setStory(story: string): void {
        this.story = story;
    }

    setScenarioLineNum(scenarioLineNum: string): void {
        this.scenarioLineNum = scenarioLineNum;
    }

    setReleaseId(releaseId: string): void {
        this.releaseId = releaseId;
    }

    setProgramName(programName: string): void {
        this.programName = programName;
    }

    setRunId(runId: string): void {
        this.runId = runId;
    }

    setEnv(env: string): void {
        this.env = env;
    }

    setJenkinsJob(jenkinsJob: string): void {
        this.jenkinsJob = jenkinsJob;
    }

    setTotalTestCaseCount(totalTestCaseCount: number): void {
        this.totalTestCaseCount = totalTestCaseCount;
    }

    setPhase(phase: string): void {
        this.phase = phase;
    }

    setUxRerunId(uxRerunId: string): void {
        this.uxRerunId = uxRerunId;
    }

    setCukeTags(cukeTags: string): void {
        this.cukeTags = cukeTags;
    }

    setTags(tags: string): void {
        this.tags = tags;
    }

    setTestCasePath(testCasePath: string): void {
        this.testCasePath = testCasePath;
    }

    setLogRefId(logRefId: string): void {
        this.logRefId = logRefId;
    }

    setIsBaseRun(isBaseRun: boolean): void {
        this.isBaseRun = isBaseRun;
    }

    getTestType(): string {
        return this.testType;
    }

    setTestType(value: string) {
        this.testType = value;
    }
}

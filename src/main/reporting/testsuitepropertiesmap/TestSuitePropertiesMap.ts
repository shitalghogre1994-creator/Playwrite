export default class TestSuitePropertiesMap {
    private ReleaseId: string;
    private buildNumber: string;
    private workSpace: string;
    private component: string;
    private executionEnv: string;
    private testCasesCount: string;
    private projectId: string;
    private moduleName: string;
    private cmtId: string;
    private dumpLocation: string;
    private executionFramework: string;
    private executionStartTime: string;
    private executionStartDate: string;
    private executionEndTime: string;
    private executionEndDate: string;
    private uapZone: string;
    private codeCoverage: string;
    private jenkinsBuild: string;
    private osType: string;
    private runId: string;

    constructor() {
        this.ReleaseId = '';
        this.buildNumber = '';
        this.workSpace = '';
        this.component = '';
        this.executionEnv = '';
        this.testCasesCount = '';
        this.projectId = '';
        this.moduleName = '';
        this.cmtId = '';
        this.dumpLocation = '';
        this.executionFramework = '';
        this.executionStartTime = '';
        this.executionStartDate = '';
        this.executionEndTime = '';
        this.executionEndDate = '';
        this.uapZone = '';
        this.codeCoverage = '';
        this.jenkinsBuild = '';
        this.osType = '';
        this.runId = '';
    }

    // Getters and setters
    getCodeCoverage(): string {
        return this.codeCoverage;
    }

    setCodeCoverage(codeCoverage: string): void {
        this.codeCoverage = codeCoverage;
    }

    getUapZone(): string {
        return this.uapZone;
    }

    setUapZone(uapZone: string): void {
        this.uapZone = uapZone;
    }

    getJenkinsBuild(): string {
        return this.jenkinsBuild;
    }

    setJenkinsBuild(jenkinsBuild: string): void {
        this.jenkinsBuild = jenkinsBuild;
    }

    getExecutionStartTime(): string {
        return this.executionStartTime;
    }

    setExecutionStartTime(executionStartTime: string): void {
        this.executionStartTime = executionStartTime;
    }

    getExecutionStartDate(): string {
        return this.executionStartDate;
    }

    setExecutionStartDate(executionStartDate: string): void {
        this.executionStartDate = executionStartDate;
    }

    getExecutionEndTime(): string {
        return this.executionEndTime;
    }

    setExecutionEndTime(executionEndTime: string): void {
        this.executionEndTime = executionEndTime;
    }

    getExecutionEndDate(): string {
        return this.executionEndDate;
    }

    setExecutionEndDate(executionEndDate: string): void {
        this.executionEndDate = executionEndDate;
    }

    getOsType(): string {
        return this.osType;
    }

    setOsType(osType: string): void {
        this.osType = osType;
    }

    getExecutionFramework(): string {
        return this.executionFramework;
    }

    setExecutionFramework(executionFramework: string): void {
        this.executionFramework = executionFramework;
    }

    getReleaseId(): string {
        return this.ReleaseId;
    }

    setReleaseId(releaseId: string): void {
        this.ReleaseId = releaseId;
    }

    getBuildNumber(): string {
        return this.buildNumber;
    }

    setBuildNumber(buildNumber: string): void {
        this.buildNumber = buildNumber;
    }

    getWorkSpace(): string {
        return this.workSpace;
    }

    setWorkSpace(workSpace: string): void {
        this.workSpace = workSpace;
    }

    getComponent(): string {
        return this.component;
    }

    setComponent(component: string): void {
        this.component = component;
    }

    getExecutionEnv(): string {
        return this.executionEnv;
    }

    setExecutionEnv(executionEnv: string): void {
        this.executionEnv = executionEnv;
    }

    getTestCasesCount(): string {
        return this.testCasesCount;
    }

    setTestCasesCount(testCasesCount: string): void {
        this.testCasesCount = testCasesCount;
    }

    getProjectId(): string {
        return this.projectId;
    }

    setProjectId(projectId: string): void {
        this.projectId = projectId;
    }

    getModuleName(): string {
        return this.moduleName;
    }

    setModuleName(moduleName: string): void {
        this.moduleName = moduleName;
    }

    getCmtId(): string {
        return this.cmtId;
    }

    setCmtId(cmtId: string): void {
        this.cmtId = cmtId;
    }

    getDumpLocation(): string {
        return this.dumpLocation;
    }

    setDumpLocation(dumpLocation: string): void {
        this.dumpLocation = dumpLocation;
    }

    getRunId(): string {
        return this.runId;
    }

    setRunId(runId: string) {
        this.runId = runId;
    }
}

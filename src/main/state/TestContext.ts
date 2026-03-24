import { DataTable, IWorldOptions, setDefaultTimeout, setWorldConstructor, Status, World } from "@cucumber/cucumber";
import { NblySession } from "../domain/service/session/NblySession";
import {
    Browser,
    BrowserContext,
    CDPSession,
    chromium,
    devices,
    Page,
    PlaywrightTestConfig,
    request
} from "@playwright/test";
import * as messages from "@cucumber/messages";
import axios, { AxiosResponse } from "axios";
import Customer from "../domain/model/Customer";
import Lead from "../domain/model/Lead";
import NCSContacts from "../domain/model/NCSContacts";
import Rule from "../domain/model/Rule";
import path from "path";
import { result } from "lodash";
import TokenDesigner from "../domain/model/TokenDesigner";
import WorkOrder from "../domain/model/WorkOrder";
import User from "../domain/model/User";
import SyncJob from "../domain/model/SyncJob";
import FranchiseProfile from "../domain/model/FranchiseProfile";
import ServiceBundle from "../domain/model/AdminConfigs";
import AdminConfigs from "../domain/model/AdminConfigs";
import Billing from "../domain/model/Billing";
import Ces from "../domain/model/Ces";
import Email from "../domain/model/Email";

export default class TestContext extends World {

    getLoginService(arg0: TestContext) {
        throw new Error("Method not implemented.");
    }
    setData(arg0: string, tabName: string) {
        throw new Error("Method not implemented.");
    }
    getData(arg0: string) {
        throw new Error("Method not implemented.");
    }
    private dataStore: string;
    private dataMap: Map<string, string>;
    private nblySession: NblySession;
    private testCaseName: string;
    private testStepName: string;
    private brand: string;
    private userRole: string;
    private executionPath: string;
    private liveReport: boolean;
    private token: string;
    public templateName?: string;
    public brandType?: string;
    public zipcode?: string;
    private isTemplateCreated: boolean;

    //CaN Domain classes
    private lead: Lead;
    private workOrder: WorkOrder;
    private customer: Customer;
    private user: User;
    private adminConfigs: AdminConfigs;
    private billing: Billing;
    private rule: Rule;
    private tokenDesigner: TokenDesigner;
    private syncJob: SyncJob;
    private franchiseProfile: FranchiseProfile;
    private ces: Ces;
    private email: Email;
    private paginationState: { tabName: string; currentPage: number; expectedRows: string } | null = null;
    public messages: any[] = [];
    // public dvw_ZipCode?: string;
    private page1: Page;
    parameters: any;
    callId: string;
    emailSubject: string;
    generatedSubjectLine: string;
    uniquePhoneNumber: string;

    private tagList: string[];

    getPage1(): Page {
        return this.page1;
    }
    setPage1(value: Page) {
        this.page1 = value;
    }

    browser!: Browser;
    context!: BrowserContext;
    page!: Page;
    // homePage!: HomePage;
    playwrightConf: PlaywrightTestConfig;
    private cdpSession: CDPSession;

    constructor(opts: IWorldOptions) {
        super(opts);
        this.nblySession = new NblySession();
        this.franchiseProfile = new FranchiseProfile();
        this.syncJob = new SyncJob();
        this.customer = new Customer();

        let viewport = this.parameters.viewport === 'extended' ? { width: 1920, height: 1080 } : undefined;
        console.log("Viewport : " + this.parameters.viewport);

        this.playwrightConf = {
            use: {
                screenshot: 'only-on-failure',
                trace: 'on',
                video: 'retain-on-failure',
                // screenshot: 'on',
                headless: this.parameters.headless,
                //Adjust this setting based on larger monitor
                viewport: viewport,
                browserName: 'chromium',
                channel: this.parameters.channel || 'chrome',
                navigationTimeout: 180000,
            },
            timeout: 120000, // Increased from 30000 to 120000 (2 minutes)
            // 3 minutes for navigation
            snapshotDir: 'results/screenshots/',
        };
    }

    /**
     * init: setup browser, context and new page and any page objects
     * this is called from a cucumber Before hook to ensure everything
     * is setup before each set of tests
     */
    async init(scenarioName: string) {
        const { timeout, use } = this.playwrightConf;

        this.browser = await chromium.launch({
            headless: use?.headless,
            channel: use?.channel,
            timeout,
        });

        if (this.parameters.device !== undefined) {
            console.log("Launching execution on device : " + this.parameters.device)
            this.context = await this.browser.newContext({
                ...devices[this.parameters.device],
                recordVideo: {
                    dir: "results/videos"
                },
            });
        } else {
            this.context = await this.browser.newContext({
                recordVideo: {
                    dir: "results/videos"
                },
            });
        }

        if (this.parameters.traceLog) {
            await this.context.tracing.start({
                name: scenarioName,
                title: scenarioName,
                sources: true,
                screenshots: true, snapshots: true
            });
        }
        this.page = await this.context.newPage();
        //Adjust this setting based on larger monitor
        if (this.parameters.viewport === 'extended') {
            await this.page.setViewportSize(use?.viewport);
        }

        //Performance monitoring
        // await this.page.evaluate(() => {
        //     window.performance.mark('start');
        // });

        // this.homePage = new HomePage(this);

        await this.page.goto(this.parameters.appUrl, { timeout: 180000 });
        await this.page.waitForLoadState('networkidle', { timeout: 180000 });
    }

    /**
     * destroy: close page, browser context and browser.
     * This is usually called from a cucumber After hook
     */
    async destroy(path: string) {
        console.log("🔧 Starting destroy process...");

        // Stop tracing with timeout
        if (this.parameters.traceLog) {
            try {
                console.log("📹 Stopping tracing...");
                await Promise.race([
                    this.context.tracing.stop({ path: path }),
                    new Promise((_, reject) =>
                        setTimeout(() => reject(new Error('Tracing stop timeout')), 15000)
                    )
                ]);
                console.log("✅ Tracing stopped successfully");
            } catch (e) {
                console.error("❌ Error stopping tracing:", e.message);
            }
        }

        // Close page with timeout
        try {
            console.log("📄 Closing page...");
            if (this.page && !this.page.isClosed()) {
                await Promise.race([
                    this.page.close(),
                    new Promise((_, reject) =>
                        setTimeout(() => reject(new Error('Page close timeout')), 10000)
                    )
                ]);
                console.log("✅ Page closed successfully");
            }
        } catch (e) {
            console.error("❌ Error closing page:", e.message);
        }

        // Delete video with timeout
        try {
            console.log("🎥 Deleting video file...");
            if (this.page && this.page.video) {
                await Promise.race([
                    this.page.video().delete(),
                    new Promise((_, reject) =>
                        setTimeout(() => reject(new Error('Video delete timeout')), 5000)
                    )
                ]);
                console.log("✅ Video file deleted successfully");
            }
        } catch (e) {
            console.error("❌ Video file not deleted:", e.message);
        }

        // Close context with timeout
        try {
            console.log("🌐 Closing browser context...");
            if (this.context) {
                await Promise.race([
                    this.context.close(),
                    new Promise((_, reject) =>
                        setTimeout(() => reject(new Error('Context close timeout')), 10000)
                    )
                ]);
                console.log("✅ Browser context closed successfully");
            }
        } catch (e) {
            console.error("❌ Error closing context:", e.message);
        }

        // Close browser with timeout
        try {
            console.log("🌐 Closing browser...");
            if (this.browser) {
                await Promise.race([
                    this.browser.close(),
                    new Promise((_, reject) =>
                        setTimeout(() => reject(new Error('Browser close timeout')), 10000)
                    )
                ]);
                console.log("✅ Browser closed successfully");
            }
        } catch (e) {
            console.error("❌ Error closing browser:", e.message);
        }

        console.log("🏁 Destroy process completed");
    }

    async updateAdo(pickle: messages.Pickle, result: messages.TestStepResult) {
        let scenarioName = pickle.name
        let tagList = pickle.tags.map(tag => tag.name);
        let testStatus: string = result.status == Status.FAILED || result.status == Status.SKIPPED ? "failed" : "passed";
        await this.updateADOTestCase(tagList, testStatus).then(value => {
            console.log("ADO updated successfully for test case : " + scenarioName)
        })
    }

    extractTestCaseTags(tagList: string[]): string[] {
        const tcTags: string[] = [];

        for (const tag of tagList) {
            if (tag.includes('TC-')) {
                const parts = tag.split('-');
                if (parts.length > 1) {
                    tcTags.push(parts[1]);
                }
            }
        }

        return tcTags;
    }

    extractTestPlanTag(tagList: string[]): string {
        let tp = '';

        for (const tag of tagList) {
            if (tag.includes('TP-')) {
                const parts = tag.split('-');
                if (parts.length > 1) {
                    tp = parts[1];
                }
            }
        }
        return tp;
    }

    async getSuiteIdFromTestCase(tcTag: string) {
        const reqSpec = {
            url: `https://dev.azure.com/dwyergroup/_apis/testplan/suites?testCaseId=${tcTag}&api-version=7.1-preview.1`,
            method: 'GET',
            // log: true,
            // failOnStatusCode: false,
            headers: {
                'Authorization': 'Basic YW51a3VsLnNpbmdoYWxAZHd5ZXJncm91cC5jb206cmViNTJyMm96bnRyanM1dnVjZ3Jjc2tqZnI3Zm9vdXpzMjNvaDVncHViNHY1anNqNW5jcQ=='
            }
        }
        return new Promise(resolve => {
            axios(reqSpec).then(function (response: any) {
                // console.log(response.status);
                // console.log(response.data);
                resolve(response.data);
            })
                .catch(function (error: any) {
                    console.log(error);
                });
        })
    }

    async getTestPointsList(tpTag: string, testSuiteId: string, tcTag: string) {
        const reqSpec = {
            url: `https://dev.azure.com/dwyergroup/main/_apis/testplan/Plans/${tpTag}/Suites/${testSuiteId}/TestCase/${tcTag}?api-version=7.0`,
            method: 'GET',
            // log: true,
            // failOnStatusCode: false,
            headers: {
                'Authorization': 'Basic YW51a3VsLnNpbmdoYWxAZHd5ZXJncm91cC5jb206cmViNTJyMm96bnRyanM1dnVjZ3Jjc2tqZnI3Zm9vdXpzMjNvaDVncHViNHY1anNqNW5jcQ==',
            }
        }
        return new Promise(resolve => {
            axios(reqSpec).then(function (response: any) {
                // console.log(response.status);
                // console.log(response.data);
                resolve(response.data);
            })
                .catch(function (error: any) {
                    console.log(error);
                });
        })
    }

    async updateADOOutcome(response: any, tpTag: string, testSuiteId: string, testStatus: string) {
        const testPointsArray = response.value[0].pointAssignments;
        const testPointsList = testPointsArray.map((point: any) => point.id);
        const body = testPointsList.map(testPoint => ({
            id: testPoint,
            results: {
                outcome: testStatus
            }
        }));
        let payload = JSON.stringify(body)

        await axios
            .patch(`https://dev.azure.com/dwyergroup/main/_apis/testplan/Plans/${tpTag}/Suites/${testSuiteId}/TestPoint?api-version=7.1-preview.2`, payload, {
                headers: {
                    'Authorization': 'Basic YW51a3VsLnNpbmdoYWxAZHd5ZXJncm91cC5jb206cmViNTJyMm96bnRyanM1dnVjZ3Jjc2tqZnI3Zm9vdXpzMjNvaDVncHViNHY1anNqNW5jcQ==',
                    'Content-Type': 'application/json'
                },
            }).then(response => {
                console.log(response.status);
                // console.log(response.data);
                console.log("Successfully Updated ADO Test Outcome");
            });
    }

    async updateADOTestCase(tagList: string[], testStatus: string): Promise<void> {
        const tcTags = this.extractTestCaseTags(tagList);
        // const tpTag = this.extractTestPlanTag(tagList);
        const tpTag: string = this.parameters.adoTestPlanId;
        if (tpTag !== undefined) {
            let testSuiteId = "";
            for (const tcTag of tcTags) {
                await this.getSuiteIdFromTestCase(tcTag).then((responseData: any) => {
                    if (responseData.value && responseData.value.length > 0) {
                        const tsId = responseData.value.at(-1).id;
                        testSuiteId = String(tsId);
                    } else {
                        console.warn("Test Suite not found for provided test case id tag, please check and correct");
                    }
                }).then(async res => {
                    await this.getTestPointsList(tpTag, testSuiteId, tcTag).then(async (response: any) => {
                        await this.updateADOOutcome(response, tpTag, testSuiteId, testStatus)
                    })
                })
            }
        }
        else {
            console.warn("ADO test plan tag is undefined in cucumber.js, please add appropriate value for adoTestPlanId and then re-execute");
        }
    }

    getNblySession(): NblySession {
        return this.nblySession;
    }

    setNblySession(value: NblySession) {
        this.nblySession = value;
    }

    getDataStore(): string {
        return this.dataStore;
    }

    setDataStore(value: string) {
        this.dataStore = value;
    }

    getDataMap(): Map<string, string> {
        return this.dataMap;
    }

    setDataMap(value: Map<string, string>) {
        this.dataMap = value;
    }

    getTestCaseName(): string {
        return this.testCaseName;
    }

    setTestCaseName(value: string) {
        this.testCaseName = value;
    }

    getTestStepName(): string {
        return this.testStepName;
    }

    setTestStepName(value: string) {
        this.testStepName = value;
    }

    getBrand(): string {
        return this.brand;
    }

    setBrand(value: string) {
        this.brand = value;
    }

    getExecutionPath(): string {
        return this.executionPath;
    }

    setExecutionPath(value: string) {
        this.executionPath = value;
    }

    getIsTemplateCreated(): boolean {
        return this.isTemplateCreated;
    }

    setIsTemplateCreated(value: boolean) {
        this.isTemplateCreated = value;
    }

    getLead(): Lead {
        return this.lead;
    }

    setLead(value: Lead) {
        this.lead = value;
    }

    getWorkOrder(): WorkOrder {
        return this.workOrder;
    }

    setWorkOrder(value: WorkOrder) {
        this.workOrder = value;
    }

    getCustomer(): Customer {
        return this.customer;
    }

    setCustomer(value: Customer) {
        this.customer = value;
    }

    getUser(): User {
        return this.user;
    }

    setUser(value: User) {
        this.user = value;
    }

    setAdminConfigs(value: AdminConfigs) {
        this.adminConfigs = value;
    }

    getAdminConfigs(): AdminConfigs {
        return this.adminConfigs;
    }

    setBilling(value: Billing) {
        this.billing = value;
    }

    getBilling(): Billing {
        return this.billing;
    }

    setRule(value: Rule): void {
        this.rule = value;
    }

    getRule(): Rule {
        return this.rule;
    }

    setTokenDesigner(value: TokenDesigner) {
        this.tokenDesigner = value;
    }

    getTokenDesigner(): TokenDesigner {
        return this.tokenDesigner;
    }

    getSyncJob(): SyncJob {
        return this.syncJob;
    }

    setSyncJob(value: SyncJob) {
        this.syncJob = value;
    }

    getUserRole(): string {
        return this.userRole;
    }

    setUserRole(value: string) {
        this.userRole = value;
    }

    getCallId(): string {
        return this.callId;
    }

    setCallId(value: string) {
        this.callId = value;
    }

    getEmailSubject(): string {
        return this.emailSubject;
    }

    setEmailSubject(value: string) {
        this.emailSubject = value;
    }

    getGeneratedSubjectLine(): string {
        return this.generatedSubjectLine;
    }

    setGeneratedSubjectLine(value: string) {
        this.generatedSubjectLine = value;
    }

    async openCaNApp() {
        await this.page.goto(this.parameters.appUrl, { timeout: 60000 });
        await this.page.waitForLoadState('domcontentloaded');
    }

    async openOnverityApp() {
        await this.page.goto(this.parameters.onverityUrl, { timeout: 60000 });
        await this.page.waitForLoadState('networkidle');
    }

    async openSMApp() {
        await this.page.goto(this.parameters.SMUrl, { timeout: 60000 });
        await this.page.waitForLoadState('networkidle');
    }

    async openHCPApp() {
        await this.page.goto(this.parameters.HCPUrl, { timeout: 60000 });
        await this.page.waitForLoadState('networkidle');
    }

    async openNCSApp() {
        await this.page.goto(this.parameters.ncsappUrl, { timeout: 60000 });
        await this.page.waitForLoadState('domcontentloaded');
    }

    getLiveReport(): boolean {
        return this.liveReport;
    }

    setLiveReport(value: boolean) {
        this.liveReport = value;
    }

    getToken(): string {
        return this.token;
    }

    setToken(value: string) {
        this.token = value;
    }

    getTemplateName(): string | undefined {
        return this.templateName;
    }

    setTemplateName(value: string) {
        this.templateName = value;
    }

    getBrandType(): string | undefined {
        return this.brandType;
    }

    setBrandType(value: string) {
        this.brandType = value;
    }

    getFranchiseProfile(): FranchiseProfile {
        return this.franchiseProfile;
    }

    setFranchiseProfile(value: FranchiseProfile) {
        this.franchiseProfile = value;
    }

    setCes(value: Ces) {
        this.ces = value;
    }

    getCes(): Ces {
        return this.ces;
    }

    setEmail(value: Email) {
        this.email = value;
    }

    getEmail(): Email {
        return this.email;
    }

    setPaginationState(value: { tabName: string; currentPage: number; expectedRows: string }) {
        this.paginationState = value;
    }

    getPaginationState(): { tabName: string; currentPage: number; expectedRows: string } | null {
        return this.paginationState;
    }

    getTagList(): string[] {
        return this.tagList;
    }

    setTagList(value: string[]) {
        this.tagList = value;
    }

}

setWorldConstructor(TestContext)
setDefaultTimeout(60 * 1000 * 2)
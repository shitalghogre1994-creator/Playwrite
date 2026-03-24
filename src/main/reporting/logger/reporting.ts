// @ts-ignore
import axios, {AxiosResponse} from 'axios';
// @ts-ignore
import moment from 'moment-timezone';
import TestCaseProperties from '../testcaseproperties/TestCaseProperties';
import Release from '../model/Release';
import Run from '../model/Run';
import Result from '../model/Result';
import TestCase from '../model/TestCase';
import SuiteInfo from '../model/SuiteInfo';
import Logger from "./logger";
import Program from "../model/Program";
import PropertiesReader from "properties-reader";
import TestSuitePropertiesMap from "../testsuitepropertiesmap/TestSuitePropertiesMap";

import TestStep from "../model/TestStep";

class Reporting {
    public reportLocation: string = '';
    public reporterUrl: string = '';
    public uploaderUrl: string = '';
    private runId: string = '';
    private runStartTime: string = '';
    private reportingMap: Map<string, Logger> = new Map();
    private threadTCMap: Map<string, TestCaseProperties> = new Map();
    private logger : Logger = null;
    static PassTestCases: Map<string, TestCaseProperties> = new Map();
    static FailTestCases: Map<string, TestCaseProperties> = new Map();
    isLiveReportinEnabled: boolean = true;

    getRunId(): string {
        return this.runId;
    }

    setRunId(runId: string): void {
        this.runId = runId;
    }

    getRunStartTime(): string {
        return this.runStartTime;
    }

    setRunStartTime(runStartTime: string): void {
        this.runStartTime = runStartTime;
    }

    setUploaderUrl(uploaderUrl: string): void {
        this.uploaderUrl = uploaderUrl;
    }

    setReporterUrl(reporterUrl: string): void {
        this.reporterUrl = reporterUrl;
    }

    async createFolder(envName: string, releaseNum: string, uapLiveProperties: any): Promise<void> {
        let currentDate = this.getCurrentDate();
        let modifiedDateParts = currentDate.split(' ');
        let runId = `${envName}-${releaseNum}-${modifiedDateParts[0]}-${modifiedDateParts[1]}`;
        this.setRunId(runId);
        // await this.createReportDirectory();
        this.loadPropertiesFile(uapLiveProperties);
        await this.createFiles();
    }

    // public async createReportDirectory(): Promise<void> {
    //     this.reportLocation = process.cwd() + "\\reports\\";
    //     let runIdDir = this.reportLocation + this.runId + "/";
    //     console.log(`Report Location : ${this.reportLocation}`);
    //     console.log(`Run Id : ${this.runId}`);
    //     let errorLogsLoc = runIdDir + "errorLogs";
    //     let hostsLogFolder = runIdDir + "Logs";
    //     let externalDataReportsDir = runIdDir + "ExternalDataLogs";
    //     let jsonLogFolder = runIdDir + "JsonLogs";
    //     let failedJsonLogFolder = runIdDir + "FailedJsonLogs";
    //
    //     console.log(`New Report Location : ${runIdDir}`);
    //
    //     try {
    //         await fs.promises.mkdir(runIdDir, { recursive: true });
    //         console.log(`Directory ${runIdDir} created successfully.`);
    //     } catch (err) {
    //         console.error(`Error creating directory ${runIdDir}:`, err);
    //     }
    //
    //     // Create subdirectories
    //     try {
    //         await fs.promises.mkdir(hostsLogFolder, { recursive: true });
    //         await fs.promises.mkdir(jsonLogFolder, { recursive: true });
    //         await fs.promises.mkdir(failedJsonLogFolder, { recursive: true });
    //         await fs.promises.mkdir(externalDataReportsDir, { recursive: true });
    //         console.log("Subdirectories created successfully.");
    //     } catch (err) {
    //         console.error(`Error creating subdirectories:`, err);
    //     }
    // }

    loadPropertiesFile(uapLiveProperties: any): void {
        this.setReporterUrl("http://192.168.1.11:9000");
        this.setUploaderUrl("http://192.168.1.11:8089");
    }

    async createFiles(): Promise<void> {
        console.log(this.uploaderUrl);
        console.log(this.runId);
        try {
            const signInResponse: AxiosResponse<any> = await axios.post(`${this.uploaderUrl}/users/signin?username=admin&password=admin`);
            if (signInResponse.status === 200) {
                console.log("Authentication Successful");
                const authCode: string = signInResponse.data;
                const authHeaders = {
                    Authorization: `Bearer ${authCode}`
                };
                await axios.get(`${this.uploaderUrl}/createDirectory?dirName=${this.runId}`, {headers: authHeaders});
                await axios.get(`${this.uploaderUrl}/createSubDirectory?dirName=${this.runId}&subfolders=Logs/Datafiles`, {headers: authHeaders});
                await axios.get(`${this.uploaderUrl}/createSubDirectory?dirName=${this.runId}&subfolders=Logs/Datafiles/CompareLogs`, {headers: authHeaders});
                await axios.get(`${this.uploaderUrl}/createSubDirectory?dirName=${this.runId}&subfolders=ExternalDataLogs`, {headers: authHeaders});

                console.log("Directories created successfully");
            } else {
                console.log("Authentication failed");
            }
        } catch (error) {
            console.error("Error creating files:", error);
            throw error;
        }
    }

    startReporter(testCasePropertiesMap: TestCaseProperties): Promise<Logger> {
        return new Promise(resolve => {
            const allowedPhases: string[] = this.getPhaseList();
            const testCase: TestCase = new TestCase();
            const testSteps: TestStep[] = [];
            const release: Release = new Release();
            const run: Run = new Run();
            const result: Result = new Result();

            let programName: string = testCasePropertiesMap.getProgramName();

            release.setReleaseId(testCasePropertiesMap.getReleaseId());
            release.setReleaseType("Regression");
            let runId = testCasePropertiesMap.getRunId();
            run.setRunId(runId);
            run.setEnv(testCasePropertiesMap.getEnv());
            run.setExecutionFramework(testCasePropertiesMap.getExecutionFramework());
            run.setProductArea(testCasePropertiesMap.getProductArea());
            run.setProduct(testCasePropertiesMap.getProduct());
            run.setJenkinsJob(testCasePropertiesMap.getJenkinsJob());
            run.setOsType(this.getOSType());
            run.setTotalTestCaseCount(testCasePropertiesMap.getTotalTestCaseCount());
            run.setCukeTags(testCasePropertiesMap.getCukeTags());
            run.setTestSuite(testCasePropertiesMap.getSuiteName());
            run.setTestType(testCasePropertiesMap.getTestType());
            const runStartTime: string = this.getRunStartTime();
            console.log("startReporter::Run Start Time is : " + runStartTime)
            run.setExecutionStartTime(runStartTime);
            // run.setExecutionEndTime("2024-07-16 09:10:00")

            testCase.setComponent(testCasePropertiesMap.getComponentName());
            testCase.setTestCaseName(this.cleanUpFileName(testCasePropertiesMap.getTestCaseName()));
            testCase.setTags(testCasePropertiesMap.getTags());
            testCase.setTestSteps(testSteps);

            try {
                // testCase.setStartTime(departure);
                const tcStartTime: string = this.getCurrentDateTime();
                testCase.setStartTime(tcStartTime);
            } catch (error) {
                console.log("Unable to format time in startReporter method : " + error.message);
            }

            // Assuming isLiveReportingEnabled and suiteInfoPublished are defined elsewhere
            const isLiveReportingEnabled: boolean = true;
            let suiteInfoPublished: boolean = false;

            if (isLiveReportingEnabled) {
                if (!suiteInfoPublished && isLiveReportingEnabled) {
                    let programNm: string = programName && programName.trim() ? programName.trim() : "OTHERS";
                    try {
                        run.program = new Program(3, programNm);
                        //TODO: Fix this later
                        // let response: AxiosResponse<any> = await axios.get(`${this.reporterUrl}/getAll/Programs`, {
                        //     headers: {'Content-Type': 'application/json; charset=UTF-8'}
                        // });
                        // let programs: any[] = response.data;
                        // let firstProgram = programs.find(p => p.programName.trim().toLowerCase() === programNm.toLowerCase());
                        // if (firstProgram) {
                        //     run.program = firstProgram;
                        // } else {
                        //     let othersProgram = programs.find(p => p.programName.trim().toLowerCase() === "others");
                        //     run.program = othersProgram;
                        // }
                    } catch (error) {
                        console.error("Error fetching programs:", error.message);
                    }

                    let suiteInfo: SuiteInfo = new SuiteInfo();
                    suiteInfo.setRelease(release);
                    suiteInfo.setRun(run);


                    try {
                        let body = JSON.stringify(suiteInfo)
                        console.log("Dump Suite payload... " + body)
                        // this.dumpSuiteInfo(body).then((responseData: any) => {
                        //     console.log(responseData.body);
                        // })
                        let reporterUrl = this.getProperty('reporter.url')
                        let reporterPort = this.getProperty('reporter.port')

                        // const reqSpec = {
                        //     url: `${reporterUrl}/dump/suiteInfo`,
                        //     method: 'POST',
                        //     // log: true,
                        //     // failOnStatusCode: false,
                        //     headers: {'Content-Type': 'application/json; charset=UTF-8'}
                        // }
                        // axios(reqSpec).then(function (response: any) {
                        //     // console.log(response.status);
                        //     // console.log(response.data);
                        //     resolve(response.data);
                        // })
                        // .catch(function (error: any) {
                        //     console.log(error);
                        // });

                        // let dumpSuiteInfo : Promise<AxiosResponse<any, any>> = axios.post(`${reporterUrl}/dump/suiteInfo`, suiteInfo, {
                        //     headers: {'Content-Type': 'application/json; charset=UTF-8'}
                        // });
                        // dumpSuiteInfo.then(value => {
                        //     console.log("Successfully dumped suite info")
                        // })
                        axios.post(`${reporterUrl}/dump/suiteInfo`, suiteInfo, {
                            headers: {'Content-Type': 'application/json; charset=UTF-8'}
                        }).then(response => {
                            console.log("dumpSuiteInfo status : " + response.status);
                            console.log("Successfully dumped suite info")
                        }).catch(error => {
                            console.log("Error dumping suite info : " + error)
                        })
                        // console.log(dumpSuiteInfo)

                    } catch (error) {
                        console.error("Error publishing suite info:", error.message);
                    }
                }
            }

            result.setRelease(release);
            result.setRun(run);
            result.setTestCase(testCase);

            this.logger = new Logger();
            this.reportingMap.set(testCasePropertiesMap.getTestCaseName(), this.logger);
            this.threadTCMap.set(testCasePropertiesMap.getTestCaseName(), testCasePropertiesMap);

            this.logger.setTestStepList([]);
            this.logger.setTc(testCase);
            this.logger.setResult(result);

            resolve(this.logger);
        })
    }

    getLogger(testCaseName : string) : Logger {
        return this.reportingMap.get(testCaseName);
    }

    getThreadTCMap(): Map<string, TestCaseProperties> {
        return this.threadTCMap;
    }

    getTestCaseProperties(testCaseName: string) : TestCaseProperties {
        return this.threadTCMap.get(testCaseName);
    }

    getCurrentDate(): string {
        const format: string = "MMDDYY HHmmssSSSS";
        const istZone: string = "Asia/Kolkata";
        const leaving: moment.Moment = moment().tz(istZone);
        const departure: moment.Moment = leaving.clone().tz(istZone);
        const startTime: Date = new Date();
        const runStartTime: string = moment(startTime).format("YYYY-MM-DD HH:mm:ss");
        console.log("RUN START TIME : " + runStartTime);
        let out1: string = "";
        try {
            out1 = departure.format(format);
        } catch (error) {
            console.log(`${departure} can't be formatted!`);
        }
        return out1;
    }

    getCurrentDateTime(): string {
        const istTime: moment.Moment = moment.tz("Asia/Kolkata");
        return istTime.format("YYYY-MM-DD HH:mm:ss");
    }

    private dumpSuiteInfo(body: string) {
        return new Promise(async (resolve: any) => {
            const reqSpec = {
                url: `http://192.168.1.11:9000/dump/suiteInfo`,
                method: "POST",
                // failOnStatusCode: false,
                headers: {
                    'Content-Type': 'application/json; charset=UTF-8'
                },
                body: body
            }

            axios(reqSpec).then(function (response: any) {
                console.log(response.status);
                console.log(response.body);
                console.log('Successfully dumped suite info');
                resolve(response.body);
            })
            .catch(function (error: any) {
                console.log("Error caught while trying to dump suite info")
                console.log(error);
            });
        })
    }

    getSuiteIdFromTestCase(tcTag: string) {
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
                console.log(response.status);
                console.log(response.body);
                console.log('Successfully dumped suite info');
                resolve(response.body);
            })
                .catch(function (error: any) {
                    console.log(error);
                });
        })
        // const reqSpec: Partial<Cypress.RequestOptions> = {
        //     url: `https://dev.azure.com/dwyergroup/_apis/testplan/suites?testCaseId=${tcTag}&api-version=7.1-preview.1`,
        //     method: 'GET',
        //     log: true,
        //     failOnStatusCode: false,
        //     headers: {
        //         'Authorization': 'Basic YW51a3VsLnNpbmdoYWxAZHd5ZXJncm91cC5jb206cmViNTJyMm96bnRyanM1dnVjZ3Jjc2tqZnI3Zm9vdXpzMjNvaDVncHViNHY1anNqNW5jcQ=='
        //     }
        // };
        // return new Promise(resolve => {
        //     cy.request(reqSpec).then(response => {
        //         expect(response.status).to.be.eq(200);
        //         resolve(response.body);
        //     })
        // })
    }

    getTestPointsList(tpTag: string, testSuiteId: string, tcTag: string) {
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
                console.log(response.status);
                console.log(response.body);
                console.log('Successfully dumped suite info');
                resolve(response.body);
            })
            .catch(function (error: any) {
                console.log(error);
            });
        })
        // const reqSpec: Partial<Cypress.RequestOptions> = {
        //     url: `https://dev.azure.com/dwyergroup/main/_apis/testplan/Plans/${tpTag}/Suites/${testSuiteId}/TestCase/${tcTag}?api-version=7.0`,
        //     method: 'GET',
        //     log: true,
        //     failOnStatusCode: false,
        //     headers: {
        //         'Authorization': 'Basic YW51a3VsLnNpbmdoYWxAZHd5ZXJncm91cC5jb206cmViNTJyMm96bnRyanM1dnVjZ3Jjc2tqZnI3Zm9vdXpzMjNvaDVncHViNHY1anNqNW5jcQ==',
        //     }
        // }
        // return new Cypress.Promise(resolve => {
        //     cy.request(reqSpec).then(response => {
        //         expect(response.status).to.be.eq(200);
        //         resolve(response.body);
        //     })
        // })
    }

    updateADOOutcomeOld(tpTag: string, testSuiteId: string, body: any) {
        const reqSpec = {
            url: `https://dev.azure.com/dwyergroup/main/_apis/testplan/Plans/${tpTag}/Suites/${testSuiteId}/TestPoint?api-version=7.1-preview.2`,
            method: "PATCH",
            failOnStatusCode: false,
            headers: {
                'Authorization': 'Basic YW51a3VsLnNpbmdoYWxAZHd5ZXJncm91cC5jb206cmViNTJyMm96bnRyanM1dnVjZ3Jjc2tqZnI3Zm9vdXpzMjNvaDVncHViNHY1anNqNW5jcQ==',
                'Content-Type': 'application/json'
            },
            body: body
        }
        return new Promise(resolve => {
            axios(reqSpec).then(function (response: any) {
                console.log(response.status);
                console.log(response.body);
                console.log('Successfully dumped suite info');
                resolve(response.body);
            })
                .catch(function (error: any) {
                    console.log(error);
                });
        })
        // return new Promise(resolve => {
        //     cy.request({
        //         url: `https://dev.azure.com/dwyergroup/main/_apis/testplan/Plans/${tpTag}/Suites/${testSuiteId}/TestPoint?api-version=7.1-preview.2`,
        //         method: "PATCH",
        //         failOnStatusCode: false,
        //         headers: {
        //             'Authorization': 'Basic YW51a3VsLnNpbmdoYWxAZHd5ZXJncm91cC5jb206cmViNTJyMm96bnRyanM1dnVjZ3Jjc2tqZnI3Zm9vdXpzMjNvaDVncHViNHY1anNqNW5jcQ==',
        //             'Content-Type': 'application/json'
        //         },
        //         body: body
        //     }).its('status').should('be.equal', 200)
        // })
    }

    updateADOOutcome(response: any, tpTag: string, testSuiteId: string, testStatus: string) {
        const testPointsArray = response.value[0].pointAssignments;
        const testPointsList = testPointsArray.map((point: any) => point.id);
        const body = testPointsList.map(testPoint => ({
            id: testPoint,
            results: {
                outcome: testStatus
            }
        }));
        const reqSpec = {
            url: `https://dev.azure.com/dwyergroup/main/_apis/testplan/Plans/${tpTag}/Suites/${testSuiteId}/TestPoint?api-version=7.1-preview.2`,
            method: "PATCH",
            // failOnStatusCode: false,
            headers: {
                'Authorization': 'Basic YW51a3VsLnNpbmdoYWxAZHd5ZXJncm91cC5jb206cmViNTJyMm96bnRyanM1dnVjZ3Jjc2tqZnI3Zm9vdXpzMjNvaDVncHViNHY1anNqNW5jcQ==',
                'Content-Type': 'application/json'
            },
            body: body
        }
        return new Promise(resolve => {
            axios(reqSpec).then(function (response: any) {
                console.log(response.status);
                console.log(response.body);
                console.log('Successfully dumped suite info');
                resolve(response.body);
            })
                .catch(function (error: any) {
                    console.log(error);
                });
        })
        // return new Promise(resolve => {
        //     cy.request({
        //         url: `https://dev.azure.com/dwyergroup/main/_apis/testplan/Plans/${tpTag}/Suites/${testSuiteId}/TestPoint?api-version=7.1-preview.2`,
        //         method: "PATCH",
        //         failOnStatusCode: false,
        //         headers: {
        //             'Authorization': 'Basic YW51a3VsLnNpbmdoYWxAZHd5ZXJncm91cC5jb206cmViNTJyMm96bnRyanM1dnVjZ3Jjc2tqZnI3Zm9vdXpzMjNvaDVncHViNHY1anNqNW5jcQ==',
        //             'Content-Type': 'application/json'
        //         },
        //         body: body
        //     }).its('status').should('be.equal', 200)
        // })
    }

    updateADOTestCase(tagList: string[], testStatus: string): Promise<string> {
        return new Promise(resolve => {
            const tcTags = this.extractTestCaseTags(tagList);
            const tpTag = this.extractTestPlanTag(tagList);
            let testSuiteId = "";
            for (const tcTag of tcTags) {
                this.getSuiteIdFromTestCase(tcTag).then((responseData: any) => {
                    if (responseData.value && responseData.value.length > 0) {
                        const tsId = responseData.value[0].id;
                        testSuiteId = String(tsId);
                    } else {
                        console.warn("Test Suite not found for provided test case id tag, please check and correct");
                    }
                }).then(res => {
                    this.getTestPointsList(tpTag, testSuiteId, tcTag).then((response: any) => {
                        this.updateADOOutcome(response, tpTag, testSuiteId, testStatus)
                    })
                })
            }
        })
    }

    extractTestCaseTags(tagList: string[]): string[] {
        const tcTags: string[] = [];

        tagList.forEach(tag => {
            if (tag.includes("TC-")) {
                tcTags.push(tag.split("-")[1]);
            }
        });

        return tcTags;
    }

    extractTestPlanTag(tagList: string[]): string {
        let tp = "";

        tagList.forEach(tag => {
            if (tag.includes("TP-")) {
                tp = tag.split("-")[1];
            }
        });

        return tp;
    }

    getPhaseList(): string[] {
        let phases: string[] = [];
        phases.push("PLANNED");
        phases.push("FAILED");
        return phases;
    }

    getProperty(propertyName: string): string {
        const prop = PropertiesReader('appConfig.ini');
        return <string>prop.get(propertyName);
    }

    getOSType(): string {
        return "LINUX";
    }

    cleanUpFileName(name: string): string {
        return name.replace(/[<>:"/\\|?*]/g, '_');
    }

    afterSuite(
        testCaseCount: string,
        exeEnv: string,
        release: string,
        jenkinsJobName: string,
        testSuiteMap: TestSuitePropertiesMap
    ): void {
        testSuiteMap.setBuildNumber(jenkinsJobName);
        testSuiteMap.setTestCasesCount(testCaseCount);
        testSuiteMap.setExecutionFramework('CUCUMBER');
        console.log("Execution Complete");
    }

}

// @ts-ignore
export = new Reporting();

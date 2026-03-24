import Assertion from "../model/Assertion";
import TestCase from "../model/TestCase";
import Result from "../model/Result";
import TestStep from "../model/TestStep";
import Failure from "../model/Failure";
// @ts-ignore
import axios, {AxiosResponse} from "axios";
import {LogType} from "./LogType";
import PropertiesReader from "properties-reader";
import moment from "moment-timezone";

// import gson = require('gson');

export default class Logger {

    private tc: TestCase; // You should replace `any` with the specific type of `tc` if possible
    private result: Result; // You should replace `any` with the specific type of `result` if possible
    private teststep: TestStep;
    private stepName: string;
    private assertionsList: Assertion[] = null;
    private stepFailed: boolean = false;
    private testStepList: TestStep[] = [];
    private objLogMap: Map<string, any[]>;

    constructor() {
        this.objLogMap = new Map<string, any[]>();
    }
    // constructor() {
    //     this.tc = null;
    //     this.result = null;
    // }
    getTestStep(): TestStep {
        this.teststep = new TestStep();
        return this.teststep;
    }

    setStepName(stepName:string) {
        this.stepName = stepName;
    }

    getTc(): TestCase { // Replace `any` with the specific type of `tc` if possible
        return this.tc;
    }

    setTc(tc: TestCase): void { // Replace `any` with the specific type of `tc` if possible
        this.tc = tc;
    }

    getResult(): Result { // Replace `any` with the specific type of `result` if possible
        return this.result;
    }

    setResult(result: Result): void { // Replace `any` with the specific type of `result` if possible
        this.result = result;
    }

    getTestStepList(): TestStep[] {
        return this.testStepList;
    }

    setTestStepList(value: TestStep[]) {
        this.testStepList = value;
    }

    stepInfo(logType: LogType, stepDescription: string): void {
        let tc: any; // Assuming tc is some variable accessible in the scope
        this.teststep = new TestStep();
        this.assertionsList = [];

        // let id: number = Thread.currentThread().getId(); // Assuming Thread is accessible
        // let _testCaseProperties: TestCaseProperties | undefined = Reporting.getThreadMap().get(id);

        let status: string = logType.toString();

        // setCustomMessageStatus([]); // Assuming setCustomMessageStatus is defined elsewhere

        // let testCaseName: string | undefined = _testCaseProperties?.testCaseName || '';

        // if (Reporting.testCasePropertyMap.has(testCaseName)) {
        //     Reporting.testCasePropertyMap.get(testCaseName)?.setTestCaseStatus(status);
        // } else {
        //     if (_testCaseProperties) {
        //         _testCaseProperties.setTestCaseStatus(status);
        //         Reporting.testCasePropertyMap.set(testCaseName, _testCaseProperties);
        //     }
        // }

        this.teststep.setStepName(stepDescription);

        let result: Result = this.getResult(); // Assuming getResult() retrieves the result object
        // if (result.run.executionFramework.includes("CUCUMBER")) {
        //     testStep.lineNumber = result.testCase.lineNumber;
        // }

        stepDescription = "step:-" + stepDescription;
    }

    log(logType: LogType, tcName: string, stepDescription: string, expectedOutput: string, actualOutput: string): void {
        expectedOutput = this.replaceASCIIValuesWithSpaces(expectedOutput);
        actualOutput = this.replaceASCIIValuesWithSpaces(actualOutput);

        // let id: number = Thread.currentThread().getId(); // Assuming Thread is accessible
        // let _testCaseProperties: TestCaseProperties | undefined = Reporting.getThreadMap().get(id);

        // if (_testCaseProperties) {
        // let status: string = logType;
        // let testCaseName: string = _testCaseProperties.testCaseName;

        // if (Reporting.testCasePropertyMap.has(testCaseName)) {
        //     let currentStatus: string | undefined = Reporting.testCasePropertyMap.get(testCaseName)?.testCaseStatus;
        //
        //     if (currentStatus && currentStatus.toUpperCase() === "FAIL") {
        //         _testCaseProperties.testCaseStatus = status;
        //     } else if (status.toUpperCase() === "INFO" || status.toUpperCase() === "WARNING" || status.toUpperCase() === "PASS") {
        //         _testCaseProperties.testCaseStatus = status;
        //     }
        // } else {
        //     _testCaseProperties.testCaseStatus = status;
        //     Reporting.testCasePropertyMap.set(testCaseName, _testCaseProperties);
        // }

        // Reporting.getcustomMessageStatus().push(status);
        // Reporting.updateTestCaseStatusMap(testCaseName, status, _testCaseProperties);

        // if (status.toUpperCase() !== "INFO") {
        let assertion: Assertion = new Assertion();
        assertion.setAssertionStatus(logType.toString());
        assertion.setAssertion(stepDescription);
        assertion.setExpectedOutput(expectedOutput);
        assertion.setActualOutput(actualOutput);

        if (!this.assertionsList) {
            this.assertionsList = [];
        }
        this.assertionsList.push(assertion);
        this.teststep.setAssertions(this.assertionsList);
        const currentTime: string = this.getCurrentDateTime();
        this.teststep.setTime(currentTime);
        // testStep.time = testStepDuration;
        this.setStatus(logType.toString());

        // Assuming testStepList and tc are defined and accessible
        if (!this.testStepList.includes(this.teststep)) {
            this.testStepList.push(this.teststep);
        }
        if (!this.tc.getTestSteps().includes(this.teststep)) {
            this.tc.getTestSteps().push(this.teststep);
        }
        // }

        this.populateFailure(logType, expectedOutput, actualOutput);
        // }
    }

    populateFailure(logType: LogType, expectedOutput: string, actualOutput: string): void {
        if (logType === LogType.FAIL) {
            let failure: Failure = new Failure();
            let testcase: TestCase = this.result.getTestCase();
            //TODO: Hardcoding to OTHERS for now, fix later
            let _issueType: string = 'OTHERS';
            let _affectedSystem: string = '';
            let _actualOutput: string = actualOutput;

            // if (Reporting.isQXEnabled && Reporting.isLiveReportinEnabled) {
            // _issueType = getErrorType(actualOutput, Reporting.getErrorDictionaryList());

            // if (Reporting.isMlClassifyError && _issueType === 'OTHERS') {
            //     _issueType = classifyError(actualOutput); // Assuming classifyError is defined
            // }

            // _affectedSystem = getAffectedSystem(actualOutput, Reporting.getErrorDictionaryList());
            // _actualOutput = getActualFailure(actualOutput, Reporting.getErrorDictionaryList());
            // }

            failure.setErrorName(_actualOutput);
            failure.setErrorType(_issueType);
            failure.setAffectedSystem(_affectedSystem);
            failure.setExpectedValue(expectedOutput);
            failure.setTestStep(testcase.getTestSteps()[testcase.getTestSteps().length - 1].getStepName());
            let existingFailures: Failure[] = testcase.getFailures() || [];
            existingFailures.push(failure);
            existingFailures = existingFailures.filter((value, index, self) => self.findIndex(f => f.getErrorName() === value.getErrorName()) === index);
            testcase.setFailures(existingFailures);
        }
    }

    dumpResult() {
        const reqSpec = {
            url: `http://192.168.1.11:9000/dump/testcase`,
            method: 'POST',
            // log: true,
            // failOnStatusCode: false,
            body: this.result,
            headers: {
                'Authorization': 'application/json; charset=UTF-8',
            }
        }
        return new Promise(resolve => {
            axios(reqSpec).then(function (response: any) {
                console.log(response.status);
                console.log(response.body);
                console.log('Successfully dumped');
                resolve(response.body);
            })
            .catch(function (error: any) {
                console.log(error);
            });
        })

        // return new Promise(resolve => {
        //     cy.request(reqSpec).then(response => {
        //         expect(response.status).to.be.eq(200);
        //         resolve(response.body);
        //     })
        // })
    }

    addRequestResponseToLog(stepName: string, request: string, response: string): void {
        let objReqResMap: Map<string, string> = new Map<string, string>();
        objReqResMap.set("Step", stepName);
        objReqResMap.set("TestStep", this.stepName); // Assuming this.stepName is a property of the class
        objReqResMap.set("Request", request);
        objReqResMap.set("Response", response);
        this.objLogMap.set(stepName, [objReqResMap]);
    }

    async publishJson(tcName: string): Promise<String> {

        // let isCucumber: boolean = false;
        // const exeFrmk: string = this.result.getRun().getExecutionFramework();
        // const logRefId: string = result.testCase.logRefId; // Assuming logRefId is accessible in result.testCase
        // const id: number = process.pid; // Simulate Thread.currentThread().getId() with process.pid in Node.js
        // const _testCaseProperties: TestCaseProperties = Reporting.getTestCaseProperties(tcName);

        let fileName: string = this.result.getTestCase().getTestCaseName();
        if (fileName.endsWith(".")) {
            fileName = fileName.substring(0, fileName.length - 1);
        }
        // this.result.getTestCase().setStatus("PASS");
        const currentDateTime: string = this.getCurrentDateTime();
        this.result.getTestCase().setEndTime(currentDateTime);
        this.result.getTestCase().setStatus("PASS");
        for (const eachStep of this.result.getTestCase().getTestSteps()) {
            if (eachStep.getStepStatus() === "FAIL") {
                this.result.getTestCase().setStatus("FAIL");
                break;
            }
            if (eachStep.getStepStatus() === "SKIPPED") {
                this.result.getTestCase().setStatus("SKIPPED");
            }
        }
        // console.log("Live Reporting is " + Reporting.isLiveReportinEnabled);
        // this.dumpResult().then((responseData: any) => {
        //     // if (responseData.data.includes("\"dumpStatus\":\"SUCCESS\"") || responseData.data.includes("\"dumpStatus\": \"SUCCESS\"")) {
        //     //     console.log("Successfully Dumped");
        //     // } else {
        //     //     cy.task('log', responseData.data)
        //     // }
        //     resolve(responseData.data)
        // })
        let body = JSON.stringify(this.result)
        let reporterUrl = this.getProperty('reporter.url')
        let reporterPort = this.getProperty('reporter.port')
        // let dumpResultResponse : Promise<AxiosResponse<any, any>> = axios.post(`${reporterUrl}/dump/testcase`, body, {
        //     headers: {
        //         'Content-Type': 'application/json; charset=UTF-8'
        //     },
        // });
        //
        // dumpResultResponse.then(value => {
        //     console.log("Successfully Dumped")
        // })

        return new Promise(resolve => {
            axios.post(`${reporterUrl}/dump/testcase`, body, {
                headers: {
                    'Content-Type': 'application/json; charset=UTF-8'
                },
            }).then(response => {
                console.log("dump testcase to db status : " + response.status);
                console.log("Successfully Dumped")
                resolve('Success');
            })
            // if (response.data.includes("\"dumpStatus\":\"SUCCESS\"") || response.data.includes("\"dumpStatus\": \"SUCCESS\"")) {
            //     console.log("Successfully Dumped");
            // } else {
            //     console.log(response.data);
            // }

        });


        // Set testCase.log OR testCase.logs
        // if (exeFrmk.includes("CUCUMBER")) {
        //     let logFilePath: string;
        //     logFilePath = path.join(Reporting.getReportLocation(), "AppLogs", `${cleanUpFileName(fileName)}_${_testCaseProperties?.scenarioLineNum}.log`);
        //     try {
        //         const content: string = fs.readFileSync(logFilePath, 'utf-8');
        //         const logs: Logs[] = JSON.parse(content); // Assuming jsonify() converts content to JSON
        //         result.testCase.logs = logs;
        //     } catch (error) {
        //         console.error("Something went wrong while reading the log file. Log may not be available in results folder.");
        //         console.error(error);
        //     }
        // }

        // Set testCase.status


        // Set testCase.endTime
        // const tcEndTime: string = DateTime.now().setZone('US/Central').toFormat('yyyy-MM-dd HH:mm:ss');
        // result.testCase.endTime = tcEndTime;

        // console.log("Log Assertion is " + Reporting.isLogAssertionEnabled);
        // if (!Reporting.isLogAssertionEnabled) {
        //     for (const eachTestStep of result.testCase.testSteps) {
        //         if (eachTestStep.stepStatus === "PASS") {
        //             eachTestStep.assertions = [];
        //         }
        //     }
        // }

        // if (this.result.getRun().getExecutionFramework().includes("CUCUMBER")) {
        //     result.testCase.lineNumber = null;
        //     isCucumber = true;
        // }

         // Use appropriate JSON library for serialization

        // let fw: fs.WriteStream | null = null;
        // try {
        //     if (isCucumber) {
        //         let logPath: string;
        //         if (exeFrmk.includes("CUCUMBER_UX")) {
        //             logPath = path.join(Reporting.getReportLocation(), "JsonLogs", `${logRefId}.json`);
        //         } else {
        //             logPath = path.join(Reporting.getReportLocation(), "JsonLogs", `${cleanUpFileName(result.testCase.testCaseName)}_${_testCaseProperties?.scenarioLineNum}.json`);
        //         }
        //         fw = fs.createWriteStream(logPath);
        //     } else {
        //         fw = fs.createWriteStream(path.join(Reporting.getReportLocation(), "JsonLogs", `${cleanUpFileName(result.testCase.testCaseName)}.json`));
        //     }
        // } catch (error) {
        //     console.error(error);
        // }

        // fw && gson.toJson(result, fw);
        // try {
        //     fw?.close();
        // } catch (error) {
        //     console.error(error);
        // }

        // if (Reporting.isLiveReportinEnabled) {
            // const credentials = {
            //     username: "admin",
            //     password: "admin"
            // };
            //
            // try {
            //     const signInResponse = await axios.post(`${Reporting.uploaderUrl}/users/signin`, credentials);
            //     let authCode = "";
            //     if (signInResponse.status === 200) {
            //         console.log("Authentication Successful");
            //         authCode = signInResponse.data;
            //     }
            //
            //     const authMap = {
            //         Authorization: `Bearer ${authCode}`
            //     };
            //
            //     if (isCucumber) {
            //         let logPath: string;
            //         if (exeFrmk.includes("CUCUMBER_UX")) {
            //             logPath = path.join(Reporting.getReportLocation(), "Logs", `${logRefId}.html`);
            //         } else {
            //             logPath = path.join(Reporting.getReportLocation(), "Logs", `${cleanUpFileName(result.testCase.testCaseName)}_${_testCaseProperties?.scenarioLineNum}.html`);
            //         }
            //
            //         const uploadLogResponse = await axios.post(`${Reporting.uploaderUrl}/doUploadInFolder?folderName=${result.run.runId}/Logs`, fs.createReadStream(logPath), {
            //             headers: authMap,
            //             maxContentLength: Infinity,
            //             maxBodyLength: Infinity,
            //         });
            //         console.log(uploadLogResponse.data);
            //
            //         const logComparisonReportPath = path.join(Reporting.getReportLocation(), "Logs", "LogsComparisonReports", `${logRefId}.html`);
            //         if (fs.existsSync(logComparisonReportPath) && exeFrmk.includes("CUCUMBER_UX")) {
            //             const uploadComparisonReportResponse = await axios.post(`${Reporting.uploaderUrl}/doUploadInFolder?folderName=${result.run.runId}/Logs/LogsComparisonReports`, fs.createReadStream(logComparisonReportPath), {
            //                 headers: authMap,
            //                 maxContentLength: Infinity,
            //                 maxBodyLength: Infinity,
            //             });
            //             console.log(uploadComparisonReportResponse.data);
            //         }
            //
            //         const compareLogPath = path.join(Reporting.getReportLocation(), "Logs", "Datafiles", "CompareLogs");
            //         if (fs.existsSync(compareLogPath)) {
            //             let compareLogName = cleanUpFileName(result.testCase.testCaseName) + "_" + _testCaseProperties?.scenarioLineNum;
            //             if (exeFrmk.includes("CUCUMBER_UX")) {
            //                 compareLogName = logRefId;
            //             }
            //             const fileList = fs.readdirSync(compareLogPath);
            //             const filteredFiles = fileList.filter(file => file.includes(compareLogName) && !file.endsWith(".zip"));
            //             if (filteredFiles.length > 1) {
            //                 const reportPath = path.join(Reporting.getReportLocation(), "Logs", "Datafiles", "CompareLogs", compareLogName);
            //                 const zipName = ".zip";
            //                 const zipPath = reportPath + zipName;
            //                 const zipStream = fs.createWriteStream(zipPath);
            //                 zipFileList(filteredFiles.map(file => path.join(compareLogPath, file)), zipStream);
            //                 zipStream.close();
            //
            //                 const uoloadZipResponse = await axios.post(`${Reporting.uploaderUrl}/doUploadInFolder?folderName=${result.run.runId}/Logs/Datafiles/CompareLogs`, fs.createReadStream(zipPath), {
            //                     headers: authMap,
            //                     maxContentLength: Infinity,
            //                     maxBodyLength: Infinity,
            //                 });
            //                 console.log(uoloadZipResponse.data);
            //             } else if (filteredFiles.length === 1) {
            //                 let compareLogPath = path.join(Reporting.getReportLocation(), "Logs", "Datafiles", "CompareLogs");
            //                 if (exeFrmk.includes("CUCUMBER_UX")) {
            //                     compareLogPath = path.join(Reporting.getReportLocation(), "Logs", "Datafiles", "CompareLogs", `${logRefId}.html`);
            //                 } else {
            //                     compareLogPath = path.join(Reporting.getReportLocation(), "Logs", "Datafiles", "CompareLogs", `${cleanUpFileName(result.testCase.testCaseName)}_${_testCaseProperties?.scenarioLineNum}.html`);
            //                 }
            //                 const uploadCompareLogResponse = await axios.post(`${Reporting.uploaderUrl}/doUploadInFolder?folderName=${result.run.runId}/Logs/Datafiles/CompareLogs`, fs.createReadStream(compareLogPath), {
            //                     headers: authMap,
            //                     maxContentLength: Infinity,
            //                     maxBodyLength: Infinity,
            //                 });
            //                 console.log(uploadCompareLogResponse.data);
            //             }
            //         }
            //     }
            // } catch (error) {
            //     console.error("Something went wrong while uploading logs or reports.");
            //     console.error(error);
            // }
            //
            // try {
            //     const liveReportIndicatorFile = path.join(Reporting.getReportLocation(), "LiveReportIndicator.txt");
            //     if (!fs.existsSync(liveReportIndicatorFile)) {
            //         fs.writeFileSync(liveReportIndicatorFile, `LiveIndicator=${Reporting.isLiveReportingEnabled}`);
            //     }
            // } catch (error) {
            //     console.error(error);
            // }


        // }
    }

    setStatus(status: string): void {
        if (!this.stepFailed && this.teststep.getStepStatus() !== null) {
            if (status.toUpperCase() === "FAIL") {
                this.teststep.setStepStatus(status);
                this.stepFailed = true;
            } else {
                this.teststep.setStepStatus(status);
            }
        } else if (this.teststep.getStepStatus() === null) {
            this.teststep.setStepStatus(status);
            if (status.toUpperCase() === "FAIL") {
                this.stepFailed = true;
            }
        }
    }

    replaceASCIIValuesWithSpaces(value: string): string {
        // Implement logic to replace ASCII values with spaces if needed
        return value;
    }

    getProperty(propertyName: string): string {
        const prop = PropertiesReader('appConfig.ini');
        return <string>prop.get(propertyName);
    }

    // updateTestCaseStatusMap(testCaseName: string, testCaseStatus: string, testCaseProperties: TestCaseProperties): void {
    //     if (testCaseStatus.toUpperCase() === "PASS" || testCaseStatus.toUpperCase() === "INFO") {
    //         if (!Reporting.FailTestCases.has(testCaseName)) {
    //             Reporting.PassTestCases.set(testCaseName, testCaseProperties);
    //         }
    //     } else if (testCaseStatus.toUpperCase() === "FAIL") {
    //         Reporting.FailTestCases.set(testCaseName, testCaseProperties);
    //         if (Reporting.PassTestCases.has(testCaseName)) {
    //             Reporting.PassTestCases.delete(testCaseName);
    //         }
    //     }
    // }

    getCurrentDateTime(): string {
        const istTime: moment.Moment = moment.tz("Asia/Kolkata");
        return istTime.format("YYYY-MM-DD HH:mm:ss");
    }


}

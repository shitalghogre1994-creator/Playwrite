// @ts-ignore
import {After, AfterAll, AfterStep, Before, BeforeAll, BeforeStep, Status} from "@cucumber/cucumber";
// @ts-ignore
import Reporting from '../reporting/logger/reporting';
// @ts-ignore
import TestSuitePropertiesMap from "../reporting/testsuitepropertiesmap/TestSuitePropertiesMap";
// @ts-ignore
import axios, {AxiosResponse} from "axios";
import fs from "fs";
// @ts-ignore
import TestCaseProperties from "../reporting/testcaseproperties/TestCaseProperties";
// @ts-ignore
import TestCase from "../reporting/model/TestCase";
// @ts-ignore
import moment from 'moment-timezone';

import {LogType} from "../reporting/logger/LogType";
import PropertiesReader from 'properties-reader';
import TestContext from "../state/TestContext";
import path from "path";
import {generatePrompt} from '../utils/generatePrompt';

const prop = PropertiesReader('appConfig.ini');
const getProperty = (pty) => {
    return prop.get(pty);
}
const testSuitePropertiesMap = new TestSuitePropertiesMap();
// const uploaderUrl = getProperty('uploader.url')
// const uploaderPort = getProperty('uploader.port')
const liveReporting = getProperty('liveReporting')

let passed: number = 0;
let failed: number = 0;
let skipped: number = 0;

BeforeAll(async function () {
    console.log("Executing before run.. ");
    const liveReport = process.env.liveReporting || this.parameters['liveReporting'];
    let isLiveReport: boolean = false;
    if (typeof liveReport === "string") {
        isLiveReport = liveReport.toLowerCase() === 'true' || liveReport === '1';
    }
    console.log("Live Reporting flag is : " + isLiveReport);
    if (isLiveReport) {
        const productArea: any = process.env.productArea || this.parameters['productArea'];
        const product: any = process.env.product || this.parameters['product'];
        const environment: any = process.env.environment || this.parameters['environment'];
        const testSuite: any = process.env.testSuite || this.parameters['testSuite'];
        const testType: any = process.env.testType || this.parameters['testType'];
        const executionType: any = process.env.executionType || this.parameters['executionType'];
        const build: any = process.env.build || this.parameters['build'];
        const tag: any = process.env.TAG
        console.log(`Live Reporting parameter is: ${liveReport}`);
        console.log(`productArea is: ${productArea}`);
        console.log(`product is: ${product}`);
        console.log(`testSuite is: ${testSuite}`);
        console.log(`testType is: ${testType}`);
        console.log(`executionType is: ${executionType}`);
        console.log(`environment is: ${environment}`);
        console.log(`build is: ${build}`);
        console.log(`Executing tag: ${tag}`)
        return new Promise(async (resolve: any) => {
            let currentDate = Reporting.getCurrentDate();
            let runStartTime = Reporting.getCurrentDateTime();
            Reporting.setRunStartTime(runStartTime);
            let modifiedDateParts = currentDate.split(' ');
            const istTime = moment.tz("Asia/Kolkata");
            // Format the date as ddmmyy
            const todaysDate = istTime.format("DDMMYY");
            const releaseId: string = `${product}_${testSuite}_${environment}_${executionType}_${todaysDate}`;
            console.log("today's date in IST: " + todaysDate);
            let runId = `${environment}-${releaseId}-${modifiedDateParts[0]}-${modifiedDateParts[1]}`;
            Reporting.setRunId(runId);
            console.log("Process ID : " + process.pid);
            Reporting.reportLocation = process.cwd() + "/reports/";
            let runIdDir = Reporting.reportLocation + Reporting.getRunId() + "/";
            console.log(`Report Location : ${Reporting.reportLocation}`);
            console.log(`Run Id : ${Reporting.getRunId()}`);
            let errorLogsLoc = runIdDir + "errorLogs";
            let hostsLogFolder = runIdDir + "Logs";
            let externalDataReportsDir = runIdDir + "ExternalDataLogs";
            let jsonLogFolder = runIdDir + "JsonLogs";
            let failedJsonLogFolder = runIdDir + "FailedJsonLogs";
            console.log(`New Report Location : ${runIdDir}`);

            try {
                await fs.promises.mkdir(runIdDir, {recursive: true});
                console.log(`Directory ${runIdDir} created successfully.`);
            } catch (err) {
                console.error(`Error creating directory ${runIdDir}:`, err);
            }

            // Create subdirectories
            try {
                await fs.promises.mkdir(hostsLogFolder, {recursive: true});
                await fs.promises.mkdir(jsonLogFolder, {recursive: true});
                await fs.promises.mkdir(failedJsonLogFolder, {recursive: true});
                await fs.promises.mkdir(externalDataReportsDir, {recursive: true});
                console.log("Subdirectories created successfully.");
            } catch (err) {
                console.error(`Error creating subdirectories:`, err);
            }
            // Reporting.loadPropertiesFile(null);
            // Reporting.createFiles();
            //Create Files on server

            // const getAuthApiConfig = {
            //     method: 'POST',
            //     url: `${uploaderUrl}:${uploaderPort}/users/signin?username=admin&password=admin`
            // };
            // axios(getAuthApiConfig)
            //     .then(function (authResponse: any) {
            //         const directoryApiConfig = {
            //             method: 'GET',
            //             url: `${uploaderUrl}:${uploaderPort}/createDirectory?dirName=${runId}`,
            //             headers: {
            //                 Authorization: 'Bearer ' + authResponse.data
            //             }
            //         }
            //         axios(directoryApiConfig)
            //             .then(function (response: any) {
            //                 console.log('Created Directory');
            //                 const subdirectoryApiConfig = {
            //                     method: 'GET',
            //                     url: `${uploaderUrl}:${uploaderPort}/createSubDirectory?dirName=${runId}&subfolders=Logs`,
            //                     headers: {
            //                         Authorization: 'Bearer ' + authResponse.data
            //                     }
            //                 }
            //                 axios(subdirectoryApiConfig)
            //                     .then(function (response: any) {
            //                         console.log('Successfully created Log directory');
            //                     })
            //                     .catch(function (error: any) {
            //                         console.log(error);
            //                     });
            //             })
            //             .catch(function (error: any) {
            //                 console.log(error);
            //             });
            //         console.log('Successfully Created Directories..');
            //         resolve('Success');
            //     })
            //     .catch(function (error: any) {
            //         console.log(error);
            //     });

            console.log("back to on:before:run")
            // await Reporting.createFolder('DEV', 'Cypress_2706', null);
            // const executionStartDate: string = istTime.format("YYYY-MM-DD");
            const executionStartDateTime = istTime.format("YYYY-MM-DD HH:mm:ss");
            let dateTimeSplit = executionStartDateTime.split(' ');
            testSuitePropertiesMap.setExecutionStartDate(dateTimeSplit[0]);
            testSuitePropertiesMap.setExecutionStartTime(dateTimeSplit[1]);
            testSuitePropertiesMap.setReleaseId(releaseId);
            testSuitePropertiesMap.setExecutionEnv(environment);
            testSuitePropertiesMap.setComponent('Web');
            testSuitePropertiesMap.setProjectId('COE');
            testSuitePropertiesMap.setUapZone('Green');
            testSuitePropertiesMap.setJenkinsBuild('108');
            testSuitePropertiesMap.setBuildNumber('108');
            testSuitePropertiesMap.setRunId(Reporting.getRunId());
            console.log("Before Test Run Started...");
            resolve('Success');
        })
    }
});

Before(async function (this: TestContext, {pickle}) {
    console.log("Before scenario : " + pickle.name)
    const liveReport = process.env.liveReporting || this.parameters['liveReporting'];
    let isLiveReport: boolean = false;
    if (typeof liveReport === "string") {
        isLiveReport = liveReport.toLowerCase() === 'true' || liveReport === '1';
    }
    this.setLiveReport(isLiveReport);
    this.setTestCaseName(pickle.name)
    //Experimental Reporting code
    let scenarioName = pickle.name;
    const separator = path.sep;
    let componentName = pickle.uri.split(separator).pop().split("\.")[0];
    let scenarioUniqueName: string = pickle.name + pickle.id;
    let tagList = pickle.tags.map(tag => tag.name);
    this.setTagList(tagList);
    if (isLiveReport) {
        const productArea: any = process.env.productArea || this.parameters['productArea'];
        const product: any = process.env.product || this.parameters['product'];
        const environment: any = process.env.environment || this.parameters['environment'];
        const testSuite: any = process.env.testSuite || this.parameters['testSuite'];
        const testType: any = process.env.testType || this.parameters['testType'];
        const executionType: any = process.env.executionType || this.parameters['executionType'];
        const build: any = process.env.build || this.parameters['build'];
        const istTime = moment.tz("Asia/Kolkata");
        // Format the date as ddmmyy
        const todaysDate = istTime.format("DDMMYY");
        const releaseId: string = `${product}_${testSuite}_${environment}_${executionType}_${todaysDate}`;
        const testCase = new TestCase();
        testCase.setProductArea(productArea);
        testCase.setProduct(product);
        testCase.setReleaseId(releaseId);
        testCase.setEnvironment(environment);
        testCase.setPhase(executionType);
        testCase.setJenkinsJob("QA_Automation");
        testCase.setProgramName(productArea);
        testCase.setComponent(componentName);
        testCase.setTestCaseName(pickle.name);
        //Before Scenario
        const testCaseProperties = new TestCaseProperties();
        testCaseProperties.setTestCaseName(testCase.getTestCaseName());
        testCaseProperties.setProductArea(testCase.getProductArea());
        testCaseProperties.setProduct(testCase.getProduct());
        testCaseProperties.setSuiteName(testSuite);
        testCaseProperties.setTestType(testType);
        testCaseProperties.setComponentName(testCase.getComponent());
        // testCaseProperties.setLogRefId(testCase.getLogRefId());
        // testCaseProperties.setIsBaseRun(testCase.getIsBaseRun());
        testCaseProperties.setExecutionFramework("CUCUMBER");
        testCaseProperties.setReleaseId(testCase.getReleaseId());
        testCaseProperties.setEnv(testCase.getEnvironment());
        testCaseProperties.setJenkinsJob(testCase.getJenkinsJob());
        testCaseProperties.setPhase(testCase.getPhase());
        // testCaseProperties.setTags(testCase.getTags());
        testCaseProperties.setProgramName(testCase.getProgramName());
        testCaseProperties.setTotalTestCaseCount(0);
        testCaseProperties.setRunId(Reporting.getRunId());
        //Start Reporter
        // Reporting.startReporter(testCaseProperties);
        Reporting.startReporter(testCaseProperties).then(value => {
            console.log("Started reporter for test case : " + pickle.name)
        });
    }
    //code ends

    if (this.parameters.executionPath.toUpperCase() === "WEB") {
        await this.init(scenarioUniqueName);
    }
    console.log("Before scenario : Launched Browser for scenario : " + pickle.name)
})

After(async function (this: TestContext, {pickle, result}) {
    const liveReport: boolean = this.getLiveReport();
    let tcName = pickle.name;
    let videoPath: string;
    let pickleId: string = pickle.id;
    console.log("After scenario : " + tcName)
    //Get screenshot as buffer
    const buffer: Buffer = await this.page.screenshot();
    const screenshotBufferAsBase64: string =  buffer.toString('base64');
    try {
        console.log("Taking screenshot after scenario : " + tcName)
        const filename = pickle.name + '.png';
        const buffer = await this.page.screenshot({
            path: `${this.playwrightConf.snapshotDir}/${filename}`,
            type: "png",
            timeout: 90000
        });
        this.attach(buffer, {mediaType: 'image/png'});

        const path: string = `./results/trace/${pickle.id}.zip`;
        if (result?.status === Status.PASSED) {
            passed += 1;
        } else if (result?.status === Status.FAILED) {
            console.error('Message: ', result.message);
            console.error('Error: ', result.exception);
            console.error('Stack Trace: ', result.exception.stackTrace);
            failed += 1;
            if (this.parameters.videoEmbed) {
                videoPath = await this.page.video().path();
                this.attach(fs.readFileSync(videoPath),
                    'video/webm');
            }
            if (this.parameters.traceLog) {
                const traceFileLink = `<a href="https://trace.playwright.dev/">Open ${path}</a>`
                this.attach(`Trace file: ${traceFileLink}`, 'text/html');
            }
        } else if (result?.status == Status.SKIPPED) {
            skipped += 1;
        }

        if (this.parameters.executionPath.toUpperCase() === "WEB") {
            await this.destroy(path);
        }

        if (this.parameters.adoIntegration) {
            await this.updateAdo(pickle, result);
        }
        console.log("Scenario Result : " + result.status)
        console.log("After scenario : Closed Browser")
    } catch (error) {
        console.log("Error Found in after scenario : " + tcName + " Error : " + error)
    } finally {
        if (liveReport) {
            //Added code for the screenshot base64 buffer to be shown on TestLens
            let testcase: TestCase = Reporting.getLogger(tcName).getResult().getTestCase();
            testcase.setScreenshot(screenshotBufferAsBase64);
            console.log("Dumping result to DB");
            await Reporting.getLogger(tcName).publishJson(tcName);
            console.log("Result successfully dumped for scenario : " + tcName)
        }
    }
})

BeforeStep(async function (this: TestContext, {pickle, pickleStep}) {
    console.log("Before Step : " + pickleStep.text)
    let stepName: string = pickleStep.text
    let scenarioName: string = pickle.name
    const liveReport: boolean = this.getLiveReport();
    this.setTestStepName(stepName);
    if (liveReport) {
        Reporting.getLogger(scenarioName).stepInfo(LogType.KEYSTART, stepName);
        Reporting.getLogger(scenarioName).setStepName(stepName);
    }
})

AfterStep(async function (this: TestContext, {pickle, pickleStep, result}) {
    console.log("After Step : " + pickleStep.text)
    const liveReport: boolean = this.getLiveReport();
    // // Capture resource usage metrics
    // const resourceUsage: {cpuUsage: number} = await this.page.evaluate(() => {
    //     return {
    //         cpuUsage: window.performance.now(), // Example CPU usage metric
    //         // memoryUsage: window.performance.memory.usedJSHeapSize // Example memory usage metric
    //     };
    // });
    //
    // this.attach("CPU usage for step : " + pickleStep.text + " is : " + resourceUsage.cpuUsage);
    // console.log('Resource usage for step : ' + pickleStep.text, resourceUsage);

    //Take Screenshot on failure, skip screenshots for calendar
    if (result?.status == Status.FAILED) {
        // take screenshots if switched on for errors
        if (this.playwrightConf.use?.screenshot !== 'off') {
            const filename =
                // pickle.feature?.name.replaceAll(' ', '_') +
                // '_' +
                // pickle.name.replaceAll(' ', '_') +
                // '.png';
                pickle.name +
                '.png';

            const buffer = await this.page.screenshot({
                path: `${this.playwrightConf.snapshotDir}/${filename}`,
            });
            // const buffer = await this.page.screenshot();
            this.attach(buffer, {mediaType: 'image/png'});
        }
    }

    let promptContent: string = "";
    // --- Playwright-style prompt creation on failure ---
    if (result?.status === Status.FAILED) {
        try {
            const testName = pickle.name;
            const file = pickle.uri;
            const location = `${file}`;
            const errorMessage = result.message || 'Unknown error';
            // Generate the failure prompt
            promptContent = await generatePrompt({
                testName,
                location,
                errorMessage,
                page: this.page
            });
        } catch (err) {
            console.error('Error generating debug prompt:', err);
        }
    }

    if (liveReport) {
        let stepName = pickleStep.text
        let scenarioName = pickle.name
        if (result?.status == Status.PASSED) {
            Reporting.getLogger(scenarioName).log(LogType.PASS, scenarioName, stepName, "", "")
        } else if (result?.status == Status.FAILED) {
            Reporting.getLogger(scenarioName).log(LogType.FAIL, scenarioName, stepName, "", result.message)
            Reporting.getLogger(scenarioName).getResult().getTestCase().getFailures()[0].setExpectedValue(promptContent);
        } else if (result?.status == Status.SKIPPED) {
            Reporting.getLogger(scenarioName).log(LogType.SKIPPED, scenarioName, stepName, "", "")
        } else if (result?.status == Status.AMBIGUOUS) {
            Reporting.getLogger(scenarioName).log(LogType.FAIL, scenarioName, stepName, "", result.message)
        }
    }
    console.log("Step Result for step : " + pickleStep.text + " is : " + result.status)
});

After({tags: "@Delete_NCSContacts"}, async function (this: TestContext, {result}) {
    try {
        console.log("Deleting the calendar event which got created during scenario");
        if (this.getAdminConfigs() !== undefined) {
            if (this.getAdminConfigs().getIsNcsContactCreated()) {
                await this.getNblySession().getAdminService(this).deleteNCSContacts();
            } else {
                console.log("No NCS contact created, hence not taking any action in hooks..");
            }
        } else {
            console.log("No NCS contact created, hence not taking any action in hooks..");
        }
    } catch (error) {
        console.log(error.message);
        console.log(error.exception);
        console.log(error.stack);
        console.error('Message: ', result.message);
        console.error('Error: ', result.exception);
        // console.error('Stack Trace: ', result.exception.stackTrace);
    }
});
After({ tags: "@Create_Template" }, async function (this: TestContext) {
    console.log("Deleting created template which got created during scenario");

    if (this.getIsTemplateCreated()) {
        await this.getNblySession().getStudioService(this).deleteTemplate();
    } else {
        console.log("No template was created, skipping delete in After hook.");
    }
});

After({ tags: "@Update_Template" }, async function (this: TestContext) {
    console.log("Deleting created template which got created during scenario");

    if (this.getIsTemplateCreated()) {
        await this.getNblySession().getStudioService(this).deleteTemplate();
    } else {
        console.log("No template was created, skipping delete in After hook.");
    }
});

After({ tags: "@Delete_RateCard" }, async function (this: TestContext) {
    console.log("Deleting rate card which got created during scenario");
    if (this.getBilling().getRateCardName()) {
        await this.getNblySession().getCommonService(this).clickOnLeftPanel("Rate Cards");
        await this.getNblySession().getBillingService(this).deleteRateCard();
    } else {
        console.log("No rate card was created, skipping delete in After hook.");
    }
})

After({ tags: "@Delete_RateFee" }, async function (this: TestContext) {
    console.log("Deleting rate fee which got created during scenario");
    if (this.getBilling().getRateFeeName()) {
        await this.getNblySession().getBillingService(this).deleteRateFee();
    } else {
        console.log("No rate fee was created, skipping delete in After hook.");
    }
})

After({ tags: "@Delete_ServiceItem" }, async function (this: TestContext) {
    console.log("Deleting service item which got created during scenario");
    if (this.getAdminConfigs().getIsServiceItemCreated()) {
        await this.getNblySession().getAdminService(this).deleteServiceItem();
    } else {
        console.log("No service item was created, skipping delete in After hook.");
    }
});

After({tags: "@DeleteVolumePricing"}, async function (this: TestContext) {
    console.log("Deleting volume pricing created using automation");
    const flag = this.getFranchiseProfile().getIsVolumePricingCreated();
    if (flag) {
        await this.getNblySession().getAdminService(this).deleteVolumePricing();
    } else {
        console.log('No Volume Pricing available in the world context');
    }
})

After({tags: "@Delete_Rule"}, async function (this: TestContext) {
    console.log("Deleting rule engine created using automation");
    const name = this.getRule().getRuleName();
    if (name) {
        await this.getNblySession().getRuleService(this).deleteRule();
    } else {
        console.log('No Rule Engine available in the world context');
    }
})

After({tags: "@Delete_RuleGroup"}, async function (this: TestContext) {
    console.log("Deleting rule group created using automation");
    const name = this.getRule().getRuleGroupName();
    if (name) {
        await this.getNblySession().getRuleService(this).deleteRuleGroup();
    } else {
        console.log('No Rule Group available in the world context');
    }
})

After({tags: "@DeleteServiceBundle"}, async function (this: TestContext) {
    console.log("Deleting service bundle created using automation");
    const name = this.getAdminConfigs().getBundleName();
    if (name) {
        await this.getNblySession().getAdminService(this).deleteServiceBundle();
    } else {
        console.log('No Service Bundle available in the world context');
    }
})

After({ tags: "@CaN_Admin_ServiceCategory" }, async function (this: TestContext) {
    console.log("Cleaning up Service Category feature toggle after scenario");
    const brand = this.getBrand();
    try {
        await this.getNblySession().getCommonService(this).workNavigation("System Settings");
        await this.getNblySession().getCommonService(this).clickOnLeftPanel("Feature Toggle");
        await this.getNblySession().getSettingsService(this).updateHourlyRate("disable", brand);
        console.log(`Successfully disabled Hourly Rate feature toggle for ${brand}`);
    } catch (error) {
        console.error(`Error during Service Category cleanup for ${brand}:`, error);
    }
});

After({tags: "@Delete_ServiceCategory"}, async function (this: TestContext) {
    console.log("Deleting service category created using automation");
    const category = this.getAdminConfigs().getCategory();
    if (category) {
        console.log(`Deleting service category: ${category}`);
        await this.getNblySession().getCommonService(this).workNavigation("Admin Configs");
        await this.getNblySession().getCommonService(this).clickOnLeftPanel("Service Categories");
        await this.getNblySession().getAdminService(this).selectBrandOnAdminConfig(this.getBrand());
        await this.getNblySession().getAdminService(this).deleteServiceCategory();
    } else {
        console.log('No Service Category available in the world context');
    }
})

After({tags: "@ResetBlackoutDate"}, async function (this: TestContext) {
    console.log("Resetting blackout date created using automation");
    const blackoutDate = this.getCes().getBlackoutDate();
    if (blackoutDate) {
        await this.getNblySession().getCESService(this).resetBlackoutDate();
    } else {
        console.log('No Blackout Date available in the world context');
    }
})

AfterAll(async function () {
    console.log("Executing After All..")
    // console.log("Generating Report Summary..")
    // generateReportSummary();
    const runEndTime = Reporting.getCurrentDateTime();
    let modifiedDateParts: string[] = runEndTime.split(' ');
    testSuitePropertiesMap.setExecutionEndDate(modifiedDateParts[0]);
    testSuitePropertiesMap.setExecutionEndTime(modifiedDateParts[1]);
    Reporting.afterSuite("1",
        testSuitePropertiesMap.getExecutionEnv(), testSuitePropertiesMap.getReleaseId(),
        testSuitePropertiesMap.getJenkinsBuild(), testSuitePropertiesMap);
})

const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));
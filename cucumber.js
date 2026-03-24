const path = require('path');
require('dotenv').config();
/**
 * Cucumber.js Config
 * Cucumber profiles for different browser / devices, execution path and brand name
 */

const can_develop_config = {
    worldParameters: {
        appUrl: process.env.APP_URL || 'https://dev.callaneighbor.com/develop/login',
        authApiBaseUrl: 'https://api2-test.dwyergroup.com/Identity/v1/Token',
        apiBaseUrl: 'https://api.nblytest.com/callcenterorchestrations-api-release/v1/protected',
        executionPath: 'WEB',
        env: 'develop',
        userId: process.env.userIdDev,
        userPassword: process.env.userPasswordDev,
        adminId: process.env.adminIdDev,
        adminPassword: process.env.adminPasswordDev,
        outlookUrl: "https://outlook.office.com",
        callerNumber: '8976546733',
        zipCode: '27511',
        asv_ZipCode: '78703',
        lap_ZipCode: '46123',
        shg_ZipCode:'75033',
        mrr_ZipCode:'03851',
        mrh_ZipCode:'33419',
        mre_ZipCode:'57104',
        dvw_ZipCode:'78247',
        juk_ZipCode:'95834',
        rbw_ZipCode:'75033',
        pds_ZipCode:'35806',
        rpm_ZipCode:'27707',
        wdg_ZipCode:'01010',
        nbly_ZipCode:'78247',
        hmc_ZIpcode:'L5M 8B4',
        tenantId: process.env.tenantId,
        clientId: process.env.clientId,
        clientSecret: process.env.clientSecret,
        username: process.env.usernameDev,
        password: process.env.passwordDev,
        targetMailbox: 'emailtestautomationprod@nbly.com',
        subject: '(RE) Unscheduled Service - CACFAHAJBEAHEH LeadFlowAutoCaN',
        bodyKeyword: 'Customer Email: guy@yopmail.com'
    },
};

const can_release_config = {
    worldParameters: {
        appUrl: process.env.APP_URL || 'https://shr-can.nblytest.com/static/can-web/release/login',
        authApiBaseUrl: 'https://api2-test.dwyergroup.com/Identity/v1/Token',
        apiBaseUrl: 'https://api.nblytest.com/callcenterorchestrations-api-release/v1/protected',
        syncInvoiceUrl: 'https://api2-test-syncgroup.dwyergroup.com/api/sync-invoices/search',
        customerUrl: 'https://api2-test-syncgroup.dwyergroup.com/api/sync-customers/',
        contactsUrl: 'https://api2-test-syncgroup.dwyergroup.com/api/sync-customer-contacts/search',
        addressUrl: 'https://api2-test-syncgroup.dwyergroup.com/api/sync-locations/',
        syncJobsUrl :'https://api2-test-syncgroup.dwyergroup.com/api/sync-jobs/search',
        urlViewPath: 'https://shr-can.nblytest.com/static/can-web/release/can/call/view/',
        outboundCallPath: 'https://shr-can.nblytest.com/static/can-web/release/can/outbound-call',
        cesUrl: 'https://api.nblytest.com/franchisegroup-api-release/v1/protected',
        cesApiBaseUrl: 'https://api.nblytest.com/engagementservices-api-release/v1/protected',
        onverityUrl: 'https://fsm-app.nblytest.com/static/wrapper/release/',
        ncsappUrl:'https://can-qa.neighborly.com/static/can-franchise-portal/release/login',
        ncsFranchiseUserID: process.env.ncsFranchiseUserIDRelease || "ncsfranchiseeautomation@nbly.com",
        ncsFranchisePassword: process.env.ncsFranchisePasswordRelease || "Automation@CaN1",
        ncsFBCUserID: process.env.ncsFBCUserIDRelease || "ncsfbcautomation@nbly.com",
        ncsFBCPassword: process.env.ncsFBCPasswordRelease || "Automation@CaN1",
        SMUrl: 'https://serviceminder.com/home/login',
        SMUserId: process.env.SMUserId || "your-sm-userid-here",
        SMPassword: process.env.SMPassword || 'your-sm-password-here',
        HCPUrl: 'https://pro.housecallpro-staging.com/app/home',
        HCPUserId: process.env.HCPUserId || "your-hcp-userid-here",
        HCPPassword: process.env.HCPPassword || 'your-hcp-password-here',
        executionPath: 'WEB',
        env: 'release',
        userId: process.env.userIDReleease || "callcentervendoruser@nbly.com",
        userPassword: process.env.pwdReleease || "Neighborly2024!",
        adminId: process.env.adminIdRelease || "automationuser@nbly.com",
        adminPassword: process.env.adminpwdRelease || "Automation@User1",
        businessUnitAdminId: process.env.businessUnitAdminIdRelease || "canuser.onverity@nbly.com",
        businessUnitAdminPassword: process.env.businessUnitAdminpwdRelease || "CaN$Pas!Onv01",
        franforceDBUserId: process.env.franforceDBUserIdRelease || "leadflowtestuser@nbly.com",
        franforceDBPassword: process.env.franforceDBpwdRelease || "acBybAD_x8K_LA6",
        company: 'DO NOT USE AUTOMATION Brain Trust Ventures, INC',
        callerNumber: '8976546733',
        syncSourceTypeId: 40,
        syncTenantId: 11898,
        zipCode: '27511',
        asv_ZipCode:'78703',
        lap_ZipCode:'35763',
        guy_ZipCode:'01810',
        shg_ZipCode:'27511',
        mrr_ZipCode:'27511',
        mrh_ZipCode:'27511',
        mre_ZipCode:'27511',
        moj_ZipCode:'27511',
        moj_ZipCode:'99749',
        dvw_ZipCode:'27511',
        dvw_Blackout_ZipCode:'94931',
        dvw_Nocontact_ZipCode:'14622',
        juk_ZipCode:'95834',
        rbw_ZipCode:'27511',
        pds_ZipCode:'35806',
        rpm_ZipCode:'27707',
        wdg_ZipCode:'27511',
        nbly_ZipCode:'78247',
        hms_Zipcode:'27511',
        hmc_ZipCode:'L5M 8B4',
        fsp_ZipCode:'32778',
        fsp_Nocontact_ZipCode:'33032',
        tenantId: process.env.tenantId || 'your-tenant-id-here',
        clientId: process.env.clientId || 'your-client-id-here',
        clientSecret: process.env.clientSecret || 'your-client-secret-here',
        username: process.env.usernameDev || 'ra-emailaccess@nbly.com',
        password: process.env.passwordDev || 'your-password-here',
        targetMailbox: 'fivestarpaintingtestleads@dwyergroup.com',
        targetMailboxPassword: process.env.targetMailboxPasswordRelease || 'your-target-mailbox-password-here',
        outlookUrl: "https://outlook.office.com",
        },
};

const can_prod_config = {
    worldParameters: {
        appUrl: process.env.APP_URL || 'https://shr-can.nblyprod.com/static/can-web/login/can',
        authApiBaseUrl: 'https://api2.dwyergroup.com/Identity/v1/Token',
        apiBaseUrl: 'https://api.nblytest.com/callcenterorchestrations-api-release/v1/protected',
        onverityUrl: 'https://app.onverity.com/static/wrapper',
        syncInvoiceUrl: 'https://api2-syncgroup.dwyergroup.com/api/sync-invoices/search',
        customerUrl: 'https://api2-syncgroup.dwyergroup.com/api/sync-customers/',
        contactsUrl: 'https://api2-syncgroup.dwyergroup.com/api/sync-customer-contacts/search',
        addressUrl: 'https://api2-syncgroup.dwyergroup.com/api/sync-locations/',
        syncJobsUrl :'https://api2-syncgroup.dwyergroup.com/api/sync-jobs/search',
        executionPath: 'WEB',
        env: 'release',
        userId: process.env.userIdProd || "callcentervendoruser@nbly.com",
        userPassword: process.env.userPasswordProd || "Neighborly2024!",  
        adminId: process.env.adminIdProd || "canautomation@nbly.com",   
        adminPassword: process.env.adminPasswordProd || "CaNAutomation01Dec!!",
        businessUnitAdminId: process.env.businessUnitAdminIdProd || "wamusers.onverity@nbly.com",  
        businessUnitAdminPassword: process.env.businessUnitAdminPasswordProd || "P!rdCan##Onv0",
        franforceDBUserId: process.env.franforceDBUserIdProd || "leadflowtestuser@nbly.com", 
        franforceDBPassword: process.env.franforceDBPasswordProd || "xeYgaBR_h9H_KX5",
        company: 'Test Entity Owner',
        callerNumber: '8976546733',
        syncSourceTypeId: 41,
        syncTenantId: 10168,
        zipCode: '99747',
        mre_ZipCode:'99747',
        mrr_ZipCode:'99747',
        dvw_ZipCode:'99747',
        juk_ZipCode:'99747',
        rbw_ZipCode:'99747',
        rpm_ZipCode:'99747',
        wdg_ZipCode:'99747',
        nbly_ZipCode:'99747',
        hms_Zipcode:'99747',
        asv_ZipCode:'99747',
        guy_ZipCode:'99747',
        moj_ZipCode:'99747' ,
        lap_ZipCode:'99747',
        pds_ZipCode:'99747'
    },
};

// Node parameters set via command line or CI
const can_develop_common = {
    format: [
        `json:results/cucumber-report.json`,
        'html:results/cucumber-report.html',
    ],
    require: [path.join(__dirname, 'src/test/steps/**/*.ts'),
        path.join(__dirname, 'src/main/events/hooks.ts'),
        path.join(__dirname, 'src/main/state/TestContext.ts')],
    paths: [path.join(__dirname, 'src/test/features/**/*.feature')],
    requireModule: ['ts-node/register/transpile-only'],
    //requireModule: ['ts-node/register'],
    // require: [path.join(__dirname, 'src/**/*.ts')],
    // paths: [path.join(__dirname, 'src/test/features/')],
    timeout: 60000,
    worldParameters: {
        ...can_develop_config.worldParameters,
        headless: false,
        adoIntegration: false,
        perfMetrics: false,
        traceLog: true,
        videoEmbed: false,
        priceValidation: false,
        channel: 'chrome',
        liveReporting: "false",
        productArea: "AppIntegration",
        product: "CaN",
        testSuite: "BookingFlow",
        testType: "UI",
        executionType: "UI",
        environment: "develop",
        build: "3_4",
    },
};

const can_release_common = {
    format: [
        `json:results/cucumber-report.json`,
        'html:results/cucumber-report.html',
    ],
  require: [path.join(__dirname, 'src/test/steps/**/*.ts'),
        path.join(__dirname, 'src/main/events/hooks.ts'),
        path.join(__dirname, 'src/main/state/TestContext.ts')],
    paths: [path.join(__dirname, 'src/test/features/**/*.feature')],
    requireModule: ['ts-node/register/transpile-only'],
    // requireModule: ['ts-node/register'],
     require: [path.join(__dirname, 'src/**/*.ts')],
      paths: [path.join(__dirname, 'src/test/features/')],
    timeout: 180000,
    worldParameters: {
        ...can_release_config.worldParameters,
        headless: false,
        adoIntegration: false,
        perfMetrics: false,
        traceLog: true,
        videoEmbed: false,
        priceValidation: false,
        channel: 'chrome',
        liveReporting: "false",
        productArea: "AppIntegration",
        product: "CaN",
        testSuite: "Smoke",
        testType: "UI",
        executionType: "UI",
        environment: "Release",
        build: "3_4",
        tenantId: process.env.tenantId || 'your-tenant-id-here',
        clientId: process.env.clientId || 'your-client-id-here',
        clientSecret: process.env.clientSecret || 'your-client-secret-here',
        username: process.env.usernameDev || 'ra-emailaccess@nbly.com',
        password: process.env.passwordDev || 'your-password-here',
        targetMailbox: 'emailtestautomationprod@nbly.com',
        //bodyKeyword: '38763 Andrew Lights Suite 618 Parkertown'
    },
};

const can_prod_common = {
    format: [
        `json:results/cucumber-report.json`,
        'html:results/cucumber-report.html',
    ],
  require: [path.join(__dirname, 'src/test/steps/**/*.ts'),
        path.join(__dirname, 'src/main/events/hooks.ts'),
        path.join(__dirname, 'src/main/state/TestContext.ts')],
    paths: [path.join(__dirname, 'src/test/features/**/*.feature')],
    requireModule: ['ts-node/register/transpile-only'],
    // requireModule: ['ts-node/register'],
    // require: [path.join(__dirname, 'src/**/*.ts')],
    // paths: [path.join(__dirname, 'src/test/features/')],
    timeout: 60000,
    worldParameters: {
        ...can_prod_config.worldParameters,
        headless: false,
        adoIntegration: false,
        perfMetrics: false,
        traceLog: true,
        videoEmbed: false,
        priceValidation: false,
        channel: 'chrome',
        liveReporting: "false",
        productArea: "AppIntegration",
        product: "CaN",
        testSuite: "BookingFlow",
        testType: "UI",
        executionType: "UI",
        environment: "Prod",
        build: "3_4",
    },
};

const can_develop_local= {
    ...can_develop_common,
};

const can_release_local= {
    ...can_release_common,
};

const can_prod_local= {
    ...can_prod_common,
};

const can_develop_ci = {
    ...can_develop_common,
    // parallel: 5, // run in parallel in pipeline to speed up test execution
    worldParameters: {
        ...can_develop_common.worldParameters,
        headless: true,
        adoIntegration: false,
        traceLog: false,
    },
};

const can_release_ci = {
    ...can_release_common,
    // parallel: 5, // run in parallel in pipeline to speed up test execution
    worldParameters: {
        ...can_release_common.worldParameters,
        headless: true,
        adoIntegration: false,
        traceLog: false,
    },
};

const can_prod_ci = {
    ...can_prod_common,
    // parallel: 5, // run in parallel in pipeline to speed up test execution
    worldParameters: {
        ...can_prod_common.worldParameters,
        headless: true,
        adoIntegration: false,
        traceLog: false,
    },
};

module.exports = {
    //default: fsp_develop_local,
    can_develop_local: can_develop_local,
    can_develop_ci: can_develop_ci,
    can_release_local: can_release_local,
    can_release_ci: can_release_ci,
    can_prod_local: can_prod_local,
    can_prod_ci: can_prod_ci
};

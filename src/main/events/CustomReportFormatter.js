const { Formatter, formatterHelpers} = require('@cucumber/cucumber');
const fs = require('fs');
const path = require('path');
const emailValidationQueue = require('../../utils/emailValidationQueue');

class CustomReportFormatter extends Formatter {
    constructor(options) {
        super(options);

        // Initialize variables to keep track of counts
        this.totalTests = 0;
        this.passedTests = 0;
        this.failedTests = 0;
        this.skippedTests = 0;
        this.testStatusMap = {};  // To track the status of each test case

        // Subscribe to the 'envelope' event and handle the test run results
        options.eventBroadcaster.on('envelope', (envelope) => {
            if (envelope.testRunStarted) {
                this.testRunStarted(envelope.testRunStarted);
            }
            if (envelope.testCaseStarted) {
                this.testCaseStarted(envelope.testCaseStarted);
            }
            if (envelope.testCaseFinished) {
                this.logTestCaseFinished(envelope.testCaseFinished);
            }
            if (envelope.testRunFinished) {
                this.testRunFinished(envelope.testRunFinished);
            }
        });
    }

    testRunStarted(event) {
        // Initialize email validation queue
        emailValidationQueue.clearQueue();
        console.log("Test run started - Email validation queue initialized");
    }

    // Handle test case start event
    testCaseStarted(event) {
        // Increment total tests count on test case start
        // this.totalTests++;
    }

    logTestCaseFinished(testCaseFinished) {
        const testCaseAttempt = this.eventDataCollector.getTestCaseAttempt(testCaseFinished.testCaseStartedId);
        const testCaseKey = testCaseAttempt.pickle.uri + ' ' + testCaseAttempt.pickle.name; // Unique key for each test case

        // Log test case details
        this.log(testCaseAttempt.gherkinDocument.feature.name + ' / ' + testCaseAttempt.pickle.name + '\n');

        const parsed = formatterHelpers.parseTestCaseAttempt({
            cwd: this.cwd,
            snippetBuilder: this.snippetBuilder,
            supportCodeLibrary: this.supportCodeLibrary,
            testCaseAttempt
        });

        const status = parsed.testCase.worstTestStepResult.status;
        console.log("Test Case result : " + status);

        // Ensure that we don't double-count tests that have already been processed
        if (!this.testStatusMap[testCaseKey]) {
            // If the test has not been counted yet, count it based on the final status

            // Increment counters based on the test result status
            if (status === 'PASSED') {
                this.passedTests++;
                this.totalTests++; // Increment totalTests only for the first successful run
            } else if (status === 'FAILED') {
                this.failedTests++;
                this.totalTests++; // Increment totalTests only for the first failure
            } else if (status === 'SKIPPED') {
                this.skippedTests++;
                this.totalTests++; // Increment totalTests only for the first skipped run
            }

            // Mark this test as processed in the map to prevent double counting
            this.testStatusMap[testCaseKey] = status;
        }

        this.log('\n');
    }

    // Handle test run finish event
    async testRunFinished(testRunFinished) {
        this.log(testRunFinished.success ? 'SUCCESS' : 'FAILURE')
        console.log("Finishing Test Run..")

        // Perform bulk email validation
        //NOTE: Bulk email validation is now happening as part of a test scenario rather than test run finished event
        // await this.performBulkEmailValidation();

        // Calculate failure and passing percentages
        const failurePercentage = this.totalTests > 0 ? ((this.failedTests / this.totalTests) * 100).toFixed(2) : 0;
        const passingPercentage = this.totalTests > 0 ? ((this.passedTests / this.totalTests) * 100).toFixed(2) : 0;

        // Output the final summary
        console.log(`
Test Run Summary:
=================
Final result of test run ${this.totalTests} ${this.passedTests} ${this.failedTests} 0 ${this.skippedTests}
`);
    }

    async performBulkEmailValidation() {
        console.log("Starting bulk email validation...");

        const emailValidationData = emailValidationQueue.getQueue();

        if (emailValidationData.length === 0) {
            console.log("No email validations to perform");
            return;
        }

        let validationResults = {
            total: emailValidationData.length,
            passed: 0,
            failed: 0,
            errors: []
        };

        console.log(`Found ${emailValidationData.length} email validations to process`);

        for (const emailData of emailValidationData) {
            try {
                console.log(`Validating email for scenario: ${emailData.scenarioName}`);

                // Perform actual email validation here
                const isValid = await this.validateSingleEmail(emailData);

                if (isValid) {
                    validationResults.passed++;
                    console.log(`✓ Email validation passed for: ${emailData.scenarioName}`);
                } else {
                    validationResults.failed++;
                    validationResults.errors.push({
                        scenario: emailData.scenarioName,
                        error: 'Email validation failed'
                    });
                    console.log(`✗ Email validation failed for: ${emailData.scenarioName}`);
                }
            } catch (error) {
                validationResults.failed++;
                validationResults.errors.push({
                    scenario: emailData.scenarioName,
                    error: error.message
                });
                console.error(`Error validating email for ${emailData.scenarioName}: ${error.message}`);
            }
        }

        // Log summary
        console.log(`
Email Validation Summary:
========================
Total: ${validationResults.total}
Passed: ${validationResults.passed}
Failed: ${validationResults.failed}
        `);

        if (validationResults.errors.length > 0) {
            console.log("Errors:");
            validationResults.errors.forEach(error => {
                console.log(`  - ${error.scenario}: ${error.error}`);
            });
        }

        // Save results to file
        fs.writeFileSync('email-validation-results.json', JSON.stringify(validationResults, null, 2));

        // Clean up queue
        emailValidationQueue.clearQueue();
    }

    async validateSingleEmail(emailData) {
        try {
            // Try to import and use the existing email service
            const { ApiEmailService } = require('../domain/service/email/ApiEmailService');

            // Create a mock email service context to reuse existing validation logic
            const mockContext = {
                getToken: () => emailData.accessToken,
                getEmail: () => ({ getEmailSubject: () => emailData.subjectLine }),
                parameters: { targetMailbox: emailData.targetMailbox },
                messages: null,
                getNblySession: () => ({
                    getToken: () => emailData.accessToken
                })
            };

            const emailService = new ApiEmailService(mockContext);

            // Create a mock DataTable for the validation
            const mockDataTable = {
                hashes: () => [{ EmailValidation: emailData.expectedValidation }]
            };

            // Perform the validation using existing logic
            await emailService.validateEmailInTargetMailboxNew(mockContext, mockDataTable, emailData);
            return true;
        } catch (importError) {
            console.warn(`Error caught in validating email: ${importError.message}, trace: ${importError.stack}`);
            return false;
        }
    }
}

module.exports = CustomReportFormatter;





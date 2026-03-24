const fs = require('fs');
const path = './results/cucumber-report.json';  // Path to your Cucumber JSON report

// Function to generate summary report
function generateReportSummary() {
    try {
        console.log("In method generate report summary..");
        fs.readFile(path, (err, data) => {
            console.log("In read file..");
            if (err) {
                console.log("Error reading cucumber report:", err);
                console.error("Error reading cucumber report:", err);
                return;
            }

            console.log("Reading json data..");

            const jsonData = JSON.parse(data);

            console.log("Parsing json data now..");
            let totalTests = 0;
            let passing = 0;
            let failing = 0;
            let pending = 0;
            let skipped = 0;
            let totalDuration = 0; // to accumulate the duration of all tests
            let featureSummaries = [];

            let printedLines = [];

            // Print the feature header
            console.log(`
      ┌────────────────────────────────────────────────────────────────────────────────────────────────┐
      │ Feature                                            Tests  Passing  Failing  Pending  Skipped   │
      └────────────────────────────────────────────────────────────────────────────────────────────────┘
    `);

            printedLines.push(`
      ┌────────────────────────────────────────────────────────────────────────────────────────────────┐
      │ Feature                                            Tests  Passing  Failing  Pending  Skipped   │
      └────────────────────────────────────────────────────────────────────────────────────────────────┘
    `);

            jsonData.forEach((feature) => {
                console.log("Feature name : " + feature.name);
                let featureTests = 0;
                let featurePassing = 0;
                let featureFailing = 0;
                let featurePending = 0;
                let featureSkipped = 0;
                let featureDuration = 0;
                let featureFailed = false;

                feature.elements.forEach((element) => {
                    let elementStatus = 'pending';  // Default to pending
                    let elementDuration = 0;

                    // Iterate over the steps array to get the result and status
                    element.steps.forEach((step) => {
                        if (step.result && step.result.status) {
                            switch (step.result.status) {
                                case 'passed':
                                    elementStatus = elementStatus === 'pending' ? 'passed' : elementStatus;
                                    break;
                                case 'failed':
                                    elementStatus = 'failed';
                                    break;
                                case 'skipped':
                                    elementStatus = elementStatus === 'pending' ? 'skipped' : elementStatus;
                                    break;
                                default:
                                    break;
                            }
                            // Add step duration to element duration (if present)
                            elementDuration += step.result.duration || 0;
                        }
                    });

                    // Aggregate for the feature level
                    featureTests += 1;
                    featureDuration += elementDuration;

                    // Update feature-level status counts based on element's status
                    switch (elementStatus) {
                        case 'passed':
                            featurePassing += 1;
                            passing += 1;
                            break;
                        case 'failed':
                            featureFailing += 1;
                            failing += 1;
                            featureFailed = true;  // Mark feature as failed if any element fails
                            break;
                        case 'skipped':
                            featureSkipped += 1;
                            skipped += 1;
                            break;
                        default:
                            featurePending += 1;
                            pending += 1;
                            break;
                    }
                });

                totalTests += featureTests;
                totalDuration += featureDuration;  // Add feature duration to total duration

                const featureNameSplit = feature.uri.split("\\");
                const featureName = featureNameSplit[featureNameSplit.length - 1];

                // Store feature-level summary
                featureSummaries.push({
                    feature: featureName,
                    duration: formatDuration(featureDuration),
                    tests: featureTests,
                    passing: featurePassing,
                    failing: featureFailing,
                    pending: featurePending,
                    skipped: featureSkipped,
                    failed: featureFailed,  // Add the failed status
                });
            });

            const failurePercentage = totalTests > 0 ? ((failing / totalTests) * 100).toFixed(2) : 0;
            const totalDurationFormatted = formatDuration(totalDuration);  // Format the total duration for all features

            // Print the detailed feature-level summaries
            featureSummaries.forEach((featureSummary) => {
                const featureStatus = featureSummary.failed ? '✖' : '✔';
                console.log(`
        │ ${featureStatus}  ${featureSummary.feature.padEnd(50)} ${featureSummary.duration}    ${featureSummary.tests.toString().padStart(2)}  ${featureSummary.passing.toString().padStart(2)}   ${featureSummary.failing.toString().padStart(2)}   ${featureSummary.pending.toString().padStart(2)}   ${featureSummary.skipped.toString().padStart(2)} │
      `);
                printedLines.push(`
        │ ${featureStatus}  ${featureSummary.feature.padEnd(50)} ${featureSummary.duration}    ${featureSummary.tests.toString().padStart(2)}  ${featureSummary.passing.toString().padStart(2)}   ${featureSummary.failing.toString().padStart(2)}   ${featureSummary.pending.toString().padStart(2)}   ${featureSummary.skipped.toString().padStart(2)} │
      `);
            });

            // Determine the final status
            const finalStatus = failing === 0 ? '✔' : '✖';
            const finalFailurePercentage = totalTests > 0 ? ((failing / totalTests) * 100).toFixed(2) : 0;
            const totalPassingPercentage = totalTests > 0 ? ((passing / totalTests) * 100).toFixed(2) : 0;

            // Print the final totals
            console.log(`
      └────────────────────────────────────────────────────────────────────────────────────────────────┘
      ${finalStatus}  ${failing === 0 ? `${passing} of ${totalTests} passed (${totalPassingPercentage}%)` : `${failing} of ${totalTests} failed (${finalFailurePercentage}%)`}                     ${totalDurationFormatted}    ${totalTests.toString().padStart(3)}  ${passing.toString().padStart(3)}  ${failing.toString().padStart(3)}  ${pending.toString().padStart(3)}  ${skipped.toString().padStart(3)} 
    `);
            // Print the final totals
            printedLines.push(`
      └────────────────────────────────────────────────────────────────────────────────────────────────┘
      ${finalStatus}  ${failing === 0 ? `${passing} of ${totalTests} passed (${totalPassingPercentage}%)` : `${failing} of ${totalTests} failed (${finalFailurePercentage}%)`}                     ${totalDurationFormatted}    ${totalTests.toString().padStart(3)}  ${passing.toString().padStart(3)}  ${failing.toString().padStart(3)}  ${pending.toString().padStart(3)}  ${skipped.toString().padStart(3)} 
    `);

            // // Write the last 8 lines to a file (log.txt)
            // const last8Lines = printedLines.slice(-8).join('\n');
            //
            // fs.writeFile('./log.txt', last8Lines, (err) => {
            //     if (err) {
            //         console.error("Error writing to log file:", err);
            //     } else {
            //         console.log("Last 8 lines written to log.txt");
            //     }
            // });
        });
    }
    catch (err) {
        console.error("An error occurred during report generation:", err);
    }
}

// Function to format the duration from nanoseconds to HH:MM:SS
function formatDuration(duration) {
    if (duration === 0) return '00:00';
    const seconds = Math.floor(duration / 1000000000);
    const minutes = Math.floor(seconds / 60);
    const hours = Math.floor(minutes / 60);
    const remainingSeconds = seconds % 60;
    const remainingMinutes = minutes % 60;
    return `${String(hours).padStart(2, '0')}:${String(remainingMinutes).padStart(2, '0')}:${String(remainingSeconds).padStart(2, '0')}`;
}

// // Call the summary function
// generateReportSummary();

module.exports = { generateReportSummary };  // Export the function to use in other files
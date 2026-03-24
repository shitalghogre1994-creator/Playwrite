// Prepare folder structure
const fs = require('fs-extra');
const dir = '../../../results';

// if (fs.existsSync(dir)) {
//   fs.removeSync(dir);
// }
// fs.mkdirSync(dir, { recursive: true });

// Report configuration
const reporter = require('cucumber-html-reporter');
const options = {
  theme: 'bootstrap',
  jsonDir: '../../../results',
  output: '../../../results/cucumber_bootstrap_report.html',
  reportSuiteAsScenarios: true,
  scenarioTimestamp: true,
  launchReport: true,
  metadata: {},
  ignoreBadJsonFile: true
};

// Generate report
reporter.generate(options);

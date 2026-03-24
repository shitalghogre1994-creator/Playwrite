# CaN Test Automation Framework

CaN Functional test automation framework using Cucumber JS + Playwright (Typescript)

## Installation Instructions

* Prerequiste - Minimum node version required - 18.x

```commandline
npm install
npx playwright install
```

## Test Setup by executing basic script

* From CMD - From your root directory where you have package.json file, run the following command (from cli) to verify setup is done correctly

```commandline
npm run test 
```

It would trigger the following script internally:

```commandline
npm cucumber-js test --tags @test
```

* From IDE (VSCode or Jetbrains Aqua)
  * Open package.json
  * Mouse over any script under "scripts" section, click the play icon or Run from your respective IDE
  * NOTE: For testing basic setup, recommend to run the "test" script only

## Using Playwright Codegen for Script record and generation

```commandline
npx playwright codegen https://fsm-app.nblytest.com/static/wrapper/
```

## Creating new Feature automation

* Create feature branch from develop

```commandline
git checkout develop
git pull
git branch -a <feature_branch>
```

* create automation tests
* push changes to branch (rebase branch from master to pull in any recent changes)

```commandline
git rebase -r develop
git commit -m "<add your commit message here>" <feature_branch>
git push <feature_branch>
```

* Create PR - as per guidelines

* Switch back to develop

```commandline
git checkout develop
```

## ADO Integration

### Publishing Test Script artifacts in User Story

* Ensure the following tag structure in robot test script

```gherkin
@Regression @TP-311192
Feature: Lead Examples Feature file
  This feature covers lead creation scenarios

  @Lead_TC001 @flaky @TC-318564
  Scenario: Create a lead with appointment type and referral type
    Given user logs in to application
```
* By default, at the feature level, add the test plan id as @TP-<test_plan_id_from_ADO>
* At scenario level, add the test case id as @TC-<test_case_id_from_ado>

### Updating Test Case Outcome in Test Plan

* Using the same tag structure as described above, the workflow would be:
    * Using Test plan, Test suite and Test Case tag - get all test points
    * Update test outcome for all relevant test points in ADO

## Usage

Command line script to execute cucumber js tests:

* Using package.json, run any script locally, for example, executing test_fsp_preprod_local can be executed on cli using:

```commandline
npm run test_fsp_preprod_local
```

* Using testrunner.sh

```commandline
./testrunner.sh @test fsp_develop_local 
```

where first argument to testrunner.sh script is the cucumber tag you want to execute, and second argument is the profile you want to execute.

NOTE: All profiles are located under cucumber.js file in the root dir of the framework

* Executing tests on mobile devices on chromium engine

In Cucumber.js, there are additional indicators supported (under worldParameters) to supply channel and device as below:

```javascript
const fsp_develop_common = {
  worldParameters: {
    channel: 'chrome',
    device: 'iPad Pro 11',    
  }
};
```

Supported channel names are:

```
chrome, msedge, webkit
```

Supported list of all devices which are compatible to run with playwright at the time of this writing (this can be used in the **device** section of configuration):

```
  "Blackberry PlayBook"
  "Blackberry PlayBook landscape"
  "BlackBerry Z30"
  "BlackBerry Z30 landscape"
  "Galaxy Note 3"
  "Galaxy Note 3 landscape"
  "Galaxy Note II"
  "Galaxy Note II landscape"
  "Galaxy S III"
  "Galaxy S III landscape"
  "Galaxy S5"
  "Galaxy S5 landscape"
  "Galaxy S8"
  "Galaxy S8 landscape"
  "Galaxy S9+"
  "Galaxy S9+ landscape"
  "Galaxy Tab S4"
  "Galaxy Tab S4 landscape"
  "iPad (gen 5)"
  "iPad (gen 5) landscape"
  "iPad (gen 6)"
  "iPad (gen 6) landscape"
  "iPad (gen 7)"
  "iPad (gen 7) landscape"
  "iPad Mini"
  "iPad Mini landscape"
  "iPad Pro 11"
  "iPad Pro 11 landscape"
  "iPhone 6"
  "iPhone 6 landscape"
  "iPhone 6 Plus"
  "iPhone 6 Plus landscape"
  "iPhone 7"
  "iPhone 7 landscape"
  "iPhone 7 Plus"
  "iPhone 7 Plus landscape"
  "iPhone 8"
  "iPhone 8 landscape"
  "iPhone 8 Plus"
  "iPhone 8 Plus landscape"
  "iPhone SE"
  "iPhone SE landscape"
  "iPhone X"
  "iPhone X landscape"
  "iPhone XR"
  "iPhone XR landscape"
  "iPhone 11"
  "iPhone 11 landscape"
  "iPhone 11 Pro"
  "iPhone 11 Pro landscape"
  "iPhone 11 Pro Max"
  "iPhone 11 Pro Max landscape"
  "iPhone 12"
  "iPhone 12 landscape"
  "iPhone 12 Pro"
  "iPhone 12 Pro landscape"
  "iPhone 12 Pro Max"
  "iPhone 12 Pro Max landscape"
  "iPhone 12 Mini"
  "iPhone 12 Mini landscape"
  "iPhone 13"
  "iPhone 13 landscape"
  "iPhone 13 Pro"
  "iPhone 13 Pro landscape"
  "iPhone 13 Pro Max"
  "iPhone 13 Pro Max landscape"
  "iPhone 13 Mini"
  "iPhone 13 Mini landscape"
  "iPhone 14"
  "iPhone 14 landscape"
  "iPhone 14 Plus"
  "iPhone 14 Plus landscape"
  "iPhone 14 Pro"
  "iPhone 14 Pro landscape"
  "iPhone 14 Pro Max"
  "iPhone 14 Pro Max landscape"
  "iPhone 15"
  "iPhone 15 landscape"
  "iPhone 15 Plus"
  "iPhone 15 Plus landscape"
  "iPhone 15 Pro"
  "iPhone 15 Pro landscape"
  "iPhone 15 Pro Max"
  "iPhone 15 Pro Max landscape"
  "Kindle Fire HDX"
  "Kindle Fire HDX landscape"
  "LG Optimus L70"
  "LG Optimus L70 landscape"
  "Microsoft Lumia 550"
  "Microsoft Lumia 550 landscape"
  "Microsoft Lumia 950"
  "Microsoft Lumia 950 landscape"
  "Nexus 10"
  "Nexus 10 landscape"
  "Nexus 4"
  "Nexus 4 landscape"
  "Nexus 5"
  "Nexus 5 landscape"
  "Nexus 5X"
  "Nexus 5X landscape"
  "Nexus 6"
  "Nexus 6 landscape"
  "Nexus 6P"
  "Nexus 6P landscape"
  "Nexus 7"
  "Nexus 7 landscape"
  "Nokia Lumia 520"
  "Nokia Lumia 520 landscape"
  "Nokia N9"
  "Nokia N9 landscape"
  "Pixel 2"
  "Pixel 2 landscape"
  "Pixel 2 XL"
  "Pixel 2 XL landscape"
  "Pixel 3"
  "Pixel 3 landscape"
  "Pixel 4"
  "Pixel 4 landscape"
  "Pixel 4a (5G)"
  "Pixel 4a (5G) landscape"
  "Pixel 5"
  "Pixel 5 landscape"
  "Pixel 7"
  "Pixel 7 landscape"
  "Moto G4"
  "Moto G4 landscape"
  "Desktop Chrome HiDPI"
  "Desktop Edge HiDPI"
  "Desktop Firefox HiDPI"
  "Desktop Safari"
  "Desktop Chrome"
  "Desktop Edge"
  "Desktop Firefox"
```
NOTE: Please note that alterations to the script might be required as per the UI design for different devices, please do not assume that same piece of code would work for all devices

## Clean up transpiled .js files

```commandline
tsc --build --clean
```

This will clean up any compiled js file for the corresponding typescript file, and output it to the dist folder as per defined in tsconfig.json

## PR Guidelines

* PR creator needs to attach locally executed test results or test run id
* Once PR is created, domain reviewer to help review script from test case specification perspective
* Code reviewer checks for best practices followed with respect to any code written or python robot specific best practices followed

## Coding Guidelines for Typescript (as per PEP8 compliance)

* Limit the length of code to 500–600 lines in a file and the methods to 20–30 lines.
* Naming convention of variable/method/class names:
  
**Variable Names: camelCase**
```typescript
  const firstNumber = 12
```
  
**Constants: UPPER_CASE with underscore ‘_’ between multiple words**
```typescript
  const FIRST_NUMBER = 18
```

**Method Names: camelCase**
```typescript
  sumOfTwoNumbers()
```

**Class Names: PascalCase**
```typescript
  export class EmployeeDetails {}
```

**File Names: lower-case (Separated by ‘-’ if the name is of two/more words)**
```typescript
  employee-details
```

* Mention data types of variables while declaration and for method parameters.

**Variable Type**
```typescript
  firstNumber: number
```

**Parameter Type**
```typescript
public sumOfTwoNumbers(firstNumber: number, secondNumber: number): number {
    return firstNumber + secondNumber;    
}
```

* Avoid the use of type ‘any’. Create an interface/class instead.
   
  Let’s assume that we need to assign the details of a person to a particular variable. So, we create a variable user of type UserDetails as shown below:
  ```typescript
  user: UserDetails
  ```
  
* Add method documentation for methods as well as parameters passed (Press /** + enter wherever method documentation needs to be added)

```typescript
/**
 * Returns the sum of two numbers
 * @param firstNumber first number for calculating sum
 * @param secondNumber second number for calculating sum
 */
public sumOfTwoNumbers(firstNumber: number, secondNumber: number): number {
    return firstNumber + secondNumber;    
}
```

* Keep method/variable names as informative as possible.

**Method Name**

```typescript
public sumOfTwoNumbers(firstNumber: number, secondNumber: number): number {
  return firstNumber + secondNumber;
}
```

**Variable Name**

```typescript
firstName: string
```

* Use data access specifiers while declaring variables/methods (Like public/private etc)

```typescript
private firstNumber: number
```

* Use TSLint and make sure not to disable any lint rule. TSLint extension should be enabled in order to include lint rules in the project.
* Scope of the variables should be as minimum as possible.
* Avoid using repetitive if else (Use switch case instead)
* Use try catch to handle the error and exceptions. Make sure there is no unhandled exception in your code.
* Always log the errors and relevant information. This helps in debugging the code in case of errors. The following log levels can be used to add logging in your code:

```typescript
console.error('This is an error log')
console.warn('This is a warning log')
console.info('This is an info log')
console.debug('This is a debug log')
console.trace('This is a trace log')
```

* Add TODOs for pending code blocks.
* Reuse the code as much as possible and remove unnecessary code blocks.
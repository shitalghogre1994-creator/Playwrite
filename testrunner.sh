#!/bin/bash
# Set application environment variables to be passed into pipeline
# Turn liveReporting to true if you want to dump results to test dashboard
export liveReporting=true
export productArea=AppIntegration
export product=CaN
export executionType=LeadFlow
export environment=Release
export build=3_4
git clone -b release https://$SYSTEM_ACCESSTOKEN@dwyergroup.visualstudio.com/Main/_git/nbly_automation_can
echo "cloned latest from release branch"
cd nbly_automation_can
echo "moved to nbly_automation_can directory"
pwd
npm install --force
echo "installed npm dependencies"
npx playwright install
echo "installed playwright"
echo "executing CaN Call flow smoke tests on release environment"
TAG=@CaN_Lead_Flow npm run test_can_release_ci
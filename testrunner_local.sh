#!/bin/bash

# Set application environment variables to be passed into pipeline
# Turn liveReporting to true if you want to dump results to test dashboard
export liveReporting=true
export productArea=AppIntegration
export product=CAN
export executionType=Local
export environment=Release
export build=3_4

echo $1
echo $2

# Run from git bash terminal to properly export the shell script variables above -
# cd <nbly_automation_root_directory>
# ./testrunner_local.sh @FSP_Estimate_Smoke_TC001 test_fsp_release_verita_local
TAG=$1 npm run -- $2
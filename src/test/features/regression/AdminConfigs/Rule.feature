@CaN_Regression
Feature: Rule CRUD Operations
    This feature covers rule engine creation, editing, and deletion scenarios.


    @Clone_Rule @Delete_Rule
    Scenario: Verify Rule Cloning Functionality
        Given User logs in to CaN application with "Admin" role
        When User navigates to "Rules Dashboard" tab
        And User creates rule
        Then Action buttons "Clone", "Edit", and "Delete" should be visible for the rule
        When User clicks on "Clone Rule" button for the rule
        Then The cloned rule name should be displayed
        And The cloned rule should populate all fields that an existing rule has
        When User saves the cloned rule
        Then The cloned rule should be set to inactive by default and should be editable
        And The cloned rule should support the same edit and delete functionality as existing rules

    @Delete_Rule
    Scenario:Verify deletion of Rule
        Given User logs in to CaN application with "Admin" role
        When User navigates to "Rules Dashboard" tab
        And User creates rule
        Then User Verifies rule
        And User Deletes the rule

    @Rule_Third_Party_Lead @Delete_RuleGroup
    Scenario: Verify creation of Rule Group and Rule for Lead Context
        Given User logs in to CaN application with "Admin" role
        And User navigates to "Rules Dashboard" tab
        Then User navigates to Rule group tab
        When User creates a Rule group with context "Lead" and save
        Then User verifies the Rule group with context "Lead"
        When User navigates to "Rules Dashboard" tab
        And User selects the Lead Context Rule Group
        And User clicks on the Create Rule button
        And User enters a Rule name and selects the necessary condition
        And User clicks on the Success event dropdown
        Then Execute Rule Group success event should be present
        When User selects the Execute Rule Group success event and clicks on Edit success event
        Then The Send To drop-down should list all Rule Groups with Lead context type
        And User clicks on the Active toggle and saves the Rule

    @Delete_RuleGroup
    Scenario: Verify deletion of Rule Group
        Given User logs in to CaN application with "Admin" role
        And User navigates to "Rules Dashboard" tab
        And User navigates to Rule group tab
        When User creates a Rule group with context "Lead" and save
        Then User verifies the Rule group with context "Lead"
        And User deletes the Rule group created

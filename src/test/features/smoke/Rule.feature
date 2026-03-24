@CaN_Smoke @CaN_Rule @flaky
Feature: Rule CRUD Operations
  This feature covers rule engine creation, editing, and deletion scenarios.

  @CreateUpdateDelete_Rule
  Scenario:Verify creation, update and deletion of Rule
    Given User logs in to CaN application with "Admin" role
    When User navigates to "Rules Dashboard" tab
    And User creates rule
    Then User Verifies rule
    And User Updates the rule
    And User Deletes the rule

  # @Update_Rule @Delete_Rule
  # Scenario:Verify updation of Rule
  #   Given User logs in to CaN application with "Admin" role
  #   When User navigates to "Rules Dashboard" tab
  #   And User creates rule
  #   Then User Verifies rule
  #   And User Updates the rule

  # @Delete_Rule
  # Scenario:Verify deletion of Rule
  #   Given User logs in to CaN application with "Admin" role
  #   When User navigates to "Rules Dashboard" tab
  #   And User creates rule
  #   Then User Verifies rule
  #   And User Deletes the rule

  @CreateUpdateDelete_Rule_Group 
  # @Update_Rule_Group @Delete_RuleGroup
  Scenario: Verify creation, updatation and deletion of Rule Group
    Given User logs in to CaN application with "Admin" role
    And User navigates to "Rules Dashboard" tab
    And User navigates to Rule group tab
    When User creates a Rule group with context "Call" and save
    Then User verifies the Rule group with context "Call"
    And User updates the Rule group
    # Then User verifies the Rule group with context "Call"
    And User deletes the Rule group created

  # @Update_Rule_Group @Delete_RuleGroup
  # Scenario: Verify update of Rule Group
  #   Given User logs in to CaN application with "Admin" role
  #   And User navigates to "Rules Dashboard" tab
  #   And User navigates to Rule group tab
  #   When User creates a Rule group with context "Call" and save
  #   And User updates the Rule group
  #   Then User verifies the Rule group with context "Call"

  # @Delete_RuleGroup
  # Scenario: Verify deletion of Rule Group
  #   Given User logs in to CaN application with "Admin" role
  #   And User navigates to "Rules Dashboard" tab
  #   And User navigates to Rule group tab
  #   When User creates a Rule group with context "Lead" and save
  #   Then User verifies the Rule group with context "Lead"
  #   And User deletes the Rule group created



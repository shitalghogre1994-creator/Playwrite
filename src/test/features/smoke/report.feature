@CaN_Smoke @CaN_Report @flaky
Feature: Verify access for Report with different roles

  Scenario Outline: Verify report visibility with <Role>
    Given User logs in to CaN application with "<Role>" role
    When User navigates to "Report" tab
    Then Verify User can access report viewer
    | Accessible |
    | <Accessible> |
    Then User logs out of CaN application

    Examples:
      | Role | Accessible |
      | Admin| yes         |
      | User |  No         |

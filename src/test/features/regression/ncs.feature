@CaN_Regression @flaky
Feature: NCS Workflows

  Scenario: Verify Franchise owner login to ncs and see the billing tab
    Given User logs in to NCS application with "Franchise" role
    Then Select a brand and franchise
      | brand |The Grounds Guys|
    Then  User should be able to see billing tab

  Scenario Outline: Verify MY Franchise Group can be created and verify the same in dashboard
    Given User logs in to NCS application with "Franchise" role
    Then Select a brand and franchise
      | brand |Dryer Vent Wizard|
    Then Creates franchise group
      | Groupname   | Brand   | FranchiseOne | FranchiseTwo |
      | <Groupname> | <Brand> |<FranchiseOne>|<FranchiseTwo>|
    Then Verify the dashboard for the created group
    |Groupname|
    |<Groupname>|
    Examples:
      | Groupname | Brand |FranchiseOne| FranchiseTwo|
      | Groupname_Automation | Dryer Vent Wizard |The Grounds Guys of Waco|The Grounds Guys Of Edmond|


@CaN_Regression @MOJ_MerchantSettings @flaky
Feature: MOJ CaN Workflows of Merchant settings for World Pay Components
  This feature covers MOJ CaN scenarios of Merchant Settings for World Pay Components

  @MOJ_CaN_TC001
  Scenario: Verify Merchant Settings tab available for MOJ franchise
    Given User logs in to CaN application with "Admin" role
    When User navigates to "Admin Config" tab
    And User clicks on "Franchise Profile" from left side panel
    And User selects Franchise
    | Brand   | LicenseNumber |
    | Mosquito Joe | MOJAL002 |
    Then User verifies "Merchant Settings" tab is available


  @MOJ_CaN_TC002
  Scenario: Verify Merchant Settings fields available for MOJ franchise
    Given User logs in to CaN application with "Admin" role
    When User navigates to "Admin Config" tab
    And User clicks on "Franchise Profile" from left side panel
    And User selects Franchise
    | Brand   | LicenseNumber |
    | Mosquito Joe | MOJAL002 |
    And User navigates to "Merchant Settings" section
    Then User verifies Merchant Settings fields available

# As AccountToken gets expire every time below test cases is not feasible for automation
#  @MOJ_CaN_TC003
#  Scenario Outline: Verify that the user can enter and save Merchant settings
#    Given User logs in to CaN application with "Admin" role
#    When User navigates to "Admin Config" tab
#    And User clicks on "Franchise Profile" from left side panel
#    And User selects Franchise
#    | Brand   | LicenseNumber |
#    | Mosquito Joe | MOJAL002 |
#    And User navigates to "Merchant Settings" section
#    And User enters values into Merchant Settings fields and clicks on save
#      | AccountID   | AcceptorID   | AccountToken   |
#      | <AccountID> | <AcceptorID> | <AccountToken> |
#    Then User verifies Merchant Settings Saved Successfully! alert is visible
#
#    Examples:
#      | AccountID | AcceptorID | AccountToken                                                             |
#      | 1316983   | 364806928  | 6D44BA964A0EBDE3FB6CC308DC4E520B82483ACF3C5012630498C7566F4148143901F001 |
#
#
#  @MOJ_CaN_TC004
#  Scenario Outline: Verify Error Message for Merchant Settings on Save failure
#    Given User logs in to CaN application with "Admin" role
#    When User navigates to "Admin Config" tab
#    And User clicks on "Franchise Profile" from left side panel
#    And User selects Franchise
#    | Brand   | LicenseNumber |
#    | Mosquito Joe | MOJAL002 |
#    And User navigates to "Merchant Settings" section
#    And User edits values with invalid data into Merchant Settings fields and clicks on save
#      | AccountID   | AcceptorID   | AccountToken   |
#      | <AccountID> | <AcceptorID> | <AccountToken> |
#    Then User verifies Error Message for Merchant Settings on Save failure alert is visible
#
#    Examples:
#      | AccountID | AcceptorID | AccountToken                           |
#      | 1234567   | 123456789  | 12343568999876554433121235667789886422 |

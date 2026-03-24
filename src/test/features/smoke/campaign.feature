@CaN_Smoke @CaN_Campaign @flaky
Feature: Campaign CRUD Operations
  This feature covers CaN campaign creation, editing, and deletion scenarios.

  @CreateUpdateDelete_Campaign 
  #  @Update_Campaign  @Delete_Campaign
  Scenario Outline: Verify campaign creation in CaN for <Brand>
    Given User logs in to CaN application with "Admin" role
    When User clicks on "Call Campaign" from left side panel
    And User creates the call campaign
      | Brand   | Franchises   | Country   | Support Type   | Number Type   | Phone Number   | Referral Types   | Referral Source   |
      | <Brand> | <Franchises> | <Country> | <Support Type> | <Number Type> | <Phone Number> | <Referral Types> | <Referral Source> |
    Then the user searches for the created campaign
      | Brand   | Number Type   |
      | <Brand> | <Number Type> |
    And user edits the created campaign
      | Franchises                       |
      | TEST ACCOUNT for DEMO - DVW99999 |
    And user deletes the created campaign

    Examples:
      | Brand             | Franchises                              | Country       | Support Type | Number Type | Phone Number | Referral Types | Referral Source |
      | Dryer Vent Wizard | Canada TEST ACCOUNT for DEMO - DVW99996 | United States | 24/7         | Local       | 8765434533   | Direct Mail    | Mailers         |

  # @Update_Campaign
  # Scenario Outline: Verify campaign update in CaN for <Brand>
  #   Given User logs in to CaN application with "Admin" role
  #   When User clicks on "Call Campaign" from left side panel
  #   And User creates the call campaign
  #     | Brand   | Franchises   | Country   | Support Type   | Number Type   | Referral Types   | Referral Source   |
  #     | <Brand> | <Franchises> | <Country> | <Support Type> | <Number Type> | <Referral Types> | <Referral Source> |
  #   Then the user searches for the created campaign
  #     | Brand   | Number Type   |
  #     | <Brand> | <Number Type> |
  #   And user edits the created campaign
  #     | Franchises                       |
  #     | TEST ACCOUNT for DEMO - DVW99999 |
  #   And user deletes the created campaign

  #   Examples:
  #     | Brand             | Franchises | Country       | Support Type | Number Type | Referral Types | Referral Source |
  #     | Dryer Vent Wizard | DVW99996   | United States | 24/7         | Local       | Direct Mail    | Mailers         |

# @Delete_Campaign
# Scenario Outline: Verify campaign deletion in CaN for <Brand>
#   Given User logs in to CaN application with "Admin" role
#   When User clicks on "Call Campaign" from left side panel
#   And User creates the call campaign
#     | Brand   | Franchises   | Country   | Support Type   | Number Type   | Referral Types   | Referral Source   |
#     | <Brand> | <Franchises> | <Country> | <Support Type> | <Number Type> | <Referral Types> | <Referral Source> |
#   Then the user searches for the created campaign
#     | Brand   | Number Type   |
#     | <Brand> | <Number Type> |
#   And user deletes the created campaign

#   Examples:
#     | Brand             | Franchises | Country       | Support Type | Number Type | Referral Types | Referral Source |
#     | Dryer Vent Wizard | DVW99996   | United States | 24/7         | Local       | Direct Mail    | Mailers         |
@CaN_Smoke @CaN_Billing @flaky
Feature: Billing CRUD Operations
  This feature covers CaN Billing rate card creation, editing, and deletion scenarios.

  @CreateUpdateDelete_RateCard @flaky
  # @Delete_RateCard @Update_RateCard 
  Scenario Outline: Verify User is able to create rate card.
    Given User logs in to CaN application with "Admin" role
    And User navigates to "Billing" tab
    And User clicks on "Rate Cards" from left side panel
    When User creates the rate card
      | Brand   | addService   |
      | <Brand> | <addService> |
    And User clicks on "Rate Cards" from left side panel
    Then User verifies the rate card "Created" successfully
    And User clicks on "Rate Cards" from left side panel
    When User updates the ratecard
    And User clicks on "Rate Cards" from left side panel
    Then User verifies the rate card "Updated" successfully
    And User clicks on "Rate Cards" from left side panel
    And User deletes the ratecard
    Then User verifies the rate card "Deleted" successfully

    Examples:
      | Brand             | addService |
      | Dryer Vent Wizard | false      |

  # @Update_RateCard @Delete_RateCard @flaky
  # Scenario Outline: Verify User is able to update rate card
  #   Given User logs in to CaN application with "Admin" role
  #   And User navigates to "Billing" tab
  #   And User clicks on "Rate Cards" from left side panel
  #   When User creates the rate card
  #     | Brand   | addService   |
  #     | <Brand> | <addService> |
  #   And User clicks on "Rate Cards" from left side panel
  #   When User updates the ratecard
  #   And User clicks on "Rate Cards" from left side panel
  #   Then User verifies the rate card "Updated" successfully

  #   Examples:
  #     | Brand              | addService |
  #     | Dryer Vent Wizard  | false       |

  # @Delete_RateCard
  # Scenario Outline: Verify User is able to delete rate card
  #   Given User logs in to CaN application with "Admin" role
  #   And User navigates to "Billing" tab
  #   And User clicks on "Rate Cards" from left side panel
  #   When User creates the rate card
  #     | Brand   | addService   |
  #     | <Brand> | <addService> |
  #   And User clicks on "Rate Cards" from left side panel
  #   And User deletes the ratecard
  #   Then User verifies the rate card "Deleted" successfully
  #   And User logs out of CaN application

  #   Examples:
  #     | Brand             | addService |
  #     | Dryer Vent Wizard | false      |

  @Create_RateFee @Delete_RateCard
  Scenario Outline: Verify User is able to create rate fee
    Given User logs in to CaN application with "Admin" role
    And User navigates to "Billing" tab
    And User clicks on "Rate Cards" from left side panel
    When User creates the rate card
      | Brand   | addService   |
      | <Brand> | <addService> |
    When User creates the rate fee
      | Brand   | addService   | FeeAmount   | Notes   |
      | <Brand> | <addService> | <FeeAmount> | <Notes> |
    Then User verifies the rate fee "Created" successfully

    Examples:
      | Brand             | addService | FeeAmount | Notes           |
      | Dryer Vent Wizard | false      | 10        | Automation test |


  @Update_RateFee @Delete_RateCard
  Scenario Outline: Verify User is able to update rate fee
    Given User logs in to CaN application with "Admin" role
    And User navigates to "Billing" tab
    And User clicks on "Rate Cards" from left side panel
    When User creates the rate card
      | Brand   | addService   |
      | <Brand> | <addService> |
    And User creates the rate fee
      | Brand   | addService   | FeeAmount   | Notes   |
      | <Brand> | <addService> | <FeeAmount> | <Notes> |
    Then User verifies the rate fee "Created" successfully
    When User updates the rate fee
      | UpdatedNotes   |
      | <UpdatedNotes> |
    Then User verifies the rate fee "Updated" successfully

    Examples:
      | Brand             | addService | FeeAmount | Notes           | UpdatedNotes          |
      | Dryer Vent Wizard | false      | 10        | Automation test | Automation test notes |


  @Delete_RateFee @Delete_RateCard
  Scenario Outline: Verify User is able to delete rate fee
    Given User logs in to CaN application with "Admin" role
    And User navigates to "Billing" tab
    And User clicks on "Rate Cards" from left side panel
    When User creates the rate card
      | Brand   | addService   |
      | <Brand> | <addService> |
    And User creates the rate fee
      | Brand   | addService   | FeeAmount   | Notes   |
      | <Brand> | <addService> | <FeeAmount> | <Notes> |
    Then User verifies the rate fee "Created" successfully
    When User deletes the rate fee
    Then User verifies the rate fee "Deleted" successfully

    Examples:
      | Brand             | addService | FeeAmount | Notes           |
      | Dryer Vent Wizard | false      | 10        | Automation test |

  @CaN_Generate_Billing_DashBoard_Report
  Scenario: Verify User is able to generate billing dashboard report
    Given User logs in to CaN application with "Admin" role
    When User navigates to "Billing" tab
    And User clicks on "Billing Dashboard" from left side panel
    And User able to select brand as "Five Star Painting"
    Then User should able to generate report
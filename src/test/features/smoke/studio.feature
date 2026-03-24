@CaN_Smoke @CaN_Studio @flaky
Feature: Smoke Scenario for create Template
  This feature covers template creation scenario

  @CreateUpdate_Template
  Scenario: Create Template on Studio page with data
    Given User logs in to CaN application with "Admin" role
    And User navigates to "Studio" tab
    When User clicks on "Template Designer" from left side panel
    And User creates a template with below details
      | Template Name | Random              |
      | Context       | Lead                |
      | brand         | All Brands          |
      | disposition   | Appointment Request |
    And User verify the created Template
    And User should update the Template with below details
       | brand       | Five Star Painting |
       | disposition | Left Message       |

  # @Update_Template
  # Scenario: Update Template on Studio page with data
  #   Given User logs in to CaN application with "Admin" role
  #   And User navigates to "Studio" tab
  #   When User clicks on "Template Designer" from left side panel
  #   And User creates a template with below details
  #     | Template Name | Random              |
  #     | Context       | Lead                |
  #     | brand         | All Brands          |
  #     | disposition   | Appointment Request |
  #   And User verify the created Template
  #   And User should update the Template with below details
  #     | brand       | Five Star Painting |
  #     | disposition | Left Message       |

  @TokenDesigner
  Scenario Outline: Create, Update and Delete functionality of Token Designer under Studio tab
    Given User logs in to CaN application with "Admin" role
    And User navigates to "Studio" tab
    When User clicks on "Token Designer" from left side panel
    And User creates token with below details
      | Type   | Entity   | EntitySource   | ContextType   |
      | <Type> | <Entity> | <EntitySource> | <ContextType> |
    Then User verifies "Added" token
    When User updates created token
    Then User verifies "Updated" token
    When User deletes token created
    Then User verifies "Deleted" token

    Examples:
      | Type     | Entity        | EntitySource | ContextType              |
      | JSON     | Responses     | C4Calls      | Lead                     |
      | COMPUTED | Code          |              | Call                     |
      | TABLE    | C4CallCenters |              | Franchise Communications |



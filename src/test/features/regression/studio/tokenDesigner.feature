 @TokenDesigner @flaky
Feature: Token Designer features for CaN application
This feature covers Token Designer related regression scenarios.

@TokenDesigner
Scenario Outline: Create, Update and Delete functionality of Token Designer under Studio tab
    Given User logs in to CaN application with "Admin" role
    When User navigates to "Studio" tab
    And User clicks on "Token Designer" from left side panel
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
      # | JSON     | Responses     | C4Calls      | Lead                     |
      # | COMPUTED | Code          |              | Call                     |
      # | TABLE    | C4CallCenters |              | Franchise Communications |
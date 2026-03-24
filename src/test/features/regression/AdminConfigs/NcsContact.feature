@CaN_Regression @CaN_Admin_Service @CaN_NCS_Contacts @flaky
Feature: NCS Contact features for CaN application
  This feature covers NCS Contact related regression scenarios.

  @CaN_Admin_NCS_Contacts_Verify
  Scenario: Verify NCS Contacts table with filters and action buttons
    Given User logs in to CaN application with "Admin" role
    When User navigates to "Admin Config" tab
    And User clicks on "NCS Contact" from left side panel
    Then User should verify the table with following columns
      | Contact Name  |
      | Contact Email |
      | Phone         |
      | Brands        |
      | Actions       |
    And User should verify filter functionality on "NCS Contact" page

  @CaN_Admin_NCS_Contacts_Create @NCS_Contact_Delete
  Scenario: Create new NCS Contact with all details
    Given User logs in to CaN application with "Admin" role
    When User navigates to "Admin Config" tab
    And User clicks on "NCS Contact" from left side panel
    And User creates NCS Contacts
      | Brand      |
      | Molly Maid |
    Then User verifies NCS Contacts

  @CaN_Admin_NCS_Contacts_Update @NCS_Contact_Delete
  Scenario: Update existing NCS Contact details
    Given User logs in to CaN application with "Admin" role
    When User navigates to "Admin Config" tab
    And User clicks on "NCS Contact" from left side panel
    And User creates NCS Contacts
      | Brand      |
      | Molly Maid |
    Then User updates NCS Contacts
    Then User verifies NCS Contacts

  @CaN_Admin_Job_Types_Residential_Pagination
  Scenario: Verify pagination persistence on Residential tab in Job Types
    Given User logs in to CaN application with "Admin" role
    When User navigates to "Admin Config" tab
    And User clicks on "Job Types" from left side panel
    And User sets pagination on the "Residential" tab
    And User clicks on different tab
    And User navigates back to "Job Types"
    Then User should see applied pagination is maintained on "Residential" tab

  @CaN_Admin_Job_Types_Commercial_Pagination
  Scenario: Verify pagination persistence on Commercial tab in Job Types
    Given User logs in to CaN application with "Admin" role
    When User navigates to "Admin Config" tab
    And User clicks on "Job Types" from left side panel
    And User sets pagination on the "Commercial" tab
    And User clicks on different tab
    And User navigates back to "Job Types"
    Then User should see applied pagination is maintained on "Commercial" tab

  @Delete_NCSContacts_Multibrand
  Scenario: Verify deletion of NCS Contacts with multiple brands
    Given User logs in to CaN application with "Admin" role
    When User navigates to "Admin Config" tab
    And User clicks on "NCS Contact" from left side panel
    And User creates NCS Contacts
      | Brand              |
      | Five Star Painting |
      | Dryer Vent Wizard  |
      | Molly Maid         |
    And User deletes NCS Contacts
    Then User verifies NCS Contacts deleted
    And User logs out of CaN application

  @Create_DIDAssignment
  Scenario Outline: Verify Creation of DID Assignment against <AssociatedWith>
    Given User logs in to CaN application with "Admin" role
    When User navigates to "Admin Config" tab
    And User clicks on "DID Assignments" from left side panel
    And User creates assignment
      | Brand   | AssociatedWith   | ForwardTo   | When   | Notes   |
      | <Brand> | <AssociatedWith> | <ForwardTo> | <When> | <Notes> |
    And User clicks on "DID Assignments" from left side panel
    Then User verifies assignment
    And User deletes assignment

    Examples:
      | Brand             | AssociatedWith | ForwardTo    | When                       | Notes                            |
      | Dryer Vent Wizard | Brand National | Local Office | Dialed During Office Hours | This is note for automation test |




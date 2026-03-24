@CaN_Regression @CaN_Admin_Assignments @flaky
Feature: Assignments features for CaN application
This feature covers assignments related regression scenarios.

@CaN_Admin_Assignments_Create @TC-528176
Scenario Outline: Verify created assignments in Phone Assignments page in Franchise Profile
  Given User logs in to CaN application with "Admin" role
  When User navigates to "Admin Config" tab
  And User clicks on "DID Assignments" from left side panel
  And User creates assignment
    | Brand | AssociatedWith   | LicenseNumber | ForwardTo   | When | Notes   |
    | <Brand> | <AssociatedWith> | <LicenseNumber> | <ForwardTo> | <When> | <Notes> |
  Then User verifies assignment
  When User navigates to "Admin Config" tab
  And User selects Franchise
  | Brand   | LicenseNumber |
  | <Brand> | <LicenseNumber> |
  And User navigates to "Phone Assignments" tab under Franchise Profile
  Then User should be able to verify phone assignments created

  Examples:
    | Brand | AssociatedWith      | LicenseNumber | ForwardTo    | When | Notes                            |
    | Window Genie | Franchise License | WDG1172 | Call Center  | Dialed During Office Hours | This is note for automation test |

@CaN_Admin_Assignments_FranchiseLicense @TC-517439
Scenario: Verify Franchise License fields and Doing Business As dropdown functionality
  Given User logs in to CaN application with "Admin" role
  When User navigates to "Admin Config" tab
  And User clicks on "DID Assignments" from left side panel
  And User selects brand as "Window Genie" 
  And User clicks on "Create New Phone Assignment" button and verify it is functional
  And User selects AssociatedWith as "Franchise License"
  Then User should see below fields
    | Select Franchises |
    | Doing Business As |
  When User selects a license from License Number dropdown
  Then User should see Doing Business As value appeared in the dropdown
  And User should be able to select the corresponding Doing Business As value

@CaN_Admin_Assignments_SpecialCharacters @TC-528179
Scenario: Verify Franchise License fields support special characters
  Given User logs in to CaN application with "Admin" role
  When User navigates to "Admin Config" tab
  And User clicks on "DID Assignments" from left side panel
  And User selects brand as "Mosquito Joe" 
  And User clicks on "Create New Phone Assignment" button and verify it is functional
  And User selects AssociatedWith as "Franchise License"
  Then User should see below fields
    | SelectFranchises |
    | Doing Business As |
  When User selects a license from License Number dropdown
  Then User should see Doing Business As value appeared in the dropdown
  And User should be able to select the corresponding Doing Business As value
  And "Select Franchises" field should accept special characters
  And User should be able to create assignment with special characters in license fields
  | ForwardTo    | When | Notes                            |
  | Call Center  | Dialed During Office Hours | This is note for automation test |

@CaN_Admin_Assignments_Import @TC-449505
Scenario: Verify user is able to import file in DID Assignments
  Given User logs in to CaN application with "Admin" role
  When User navigates to "Admin Config" tab
  And User clicks on "DID Assignments" from left side panel
  Then User should be able to verify import functionality on "DID Assignments" page

  @CaN_Admin_Assignments_Export @TC-449506
Scenario: Verify user is able to export file in DID Assignments
  Given User logs in to CaN application with "Admin" role
  When User navigates to "Admin Config" tab
  And User clicks on "DID Assignments" from left side panel
  Then User should be able to verify export functionality on "DID Assignments" page

  @CaN_Admin_Assignments_Filter @TC-449507
Scenario: Verify user is able to filter assignments in DID Assignments
  Given User logs in to CaN application with "Admin" role
  When User navigates to "Admin Config" tab
  And User clicks on "DID Assignments" from left side panel
  Then User should be able to verify filter functionality on "DID Assignments" page

@CaN_Admin_Assignments_ActionColumn @TC-521738
Scenario: Verify action column visibility in different screen resolutions
  Given User logs in to CaN application with "Admin" role
  When User navigates to "Admin Config" tab
  And User clicks on "DID Assignments" from left side panel
  And User selects brand as "Window Genie"
  Then User should verify action column is visible in "Desktop" resolution
  And User should verify action column is visible in "Tablet" resolution
  And User should verify action column is visible in "Mobile" resolution

@CaN_Admin_Assignments_ActionButtons @TC-521740
Scenario Outline: Verify Edit and Delete buttons functionality in Action column
  Given User logs in to CaN application with "Admin" role
  When User navigates to "Admin Config" tab
  And User clicks on "DID Assignments" from left side panel
  And User creates assignment
    | Brand | AssociatedWith   | LicenseNumber | ForwardTo   | When | Notes   |
    | <Brand> | <AssociatedWith> | <LicenseNumber> | <ForwardTo> | <When> | <Notes> |
  Then User selects brand as "<Brand>"
  And User should verify "Edit" button is available under "Action" column
  And User should verify "Delete" button is available under "Action" column
  And User clicks on "Edit" button and verify it is functional
  And User clicks on "Delete" button and verify it is functional

  Examples:
    | Brand | AssociatedWith      | LicenseNumber | ForwardTo    | When | Notes                            |
    | Window Genie | Franchise License | WDG1172 | Call Center  | Dialed During Office Hours | This is note for automation test |

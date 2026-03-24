@CaN_Smoke @CaN_Admin_Configs @flaky
Feature: NCS Contacts CRUD Operations
  This feature covers NCS contacts create, update, and delete scenarios.

  @CreateUpdateDelete_NCSContacts
  # @Update_NCSContacts @Delete_NCSContacts
  Scenario Outline: Verify creation of NCS Contacts with <Brand> brand and delete the same
    Given User logs in to CaN application with "Admin" role
    When User navigates to "Admin Config" tab
    And User clicks on "NCS Contact" from left side panel
    And User creates NCS Contacts
      | Brand   |
      | <Brand> |
    Then User verifies NCS Contacts
    Then User updates NCS Contacts
    Then User verifies updated NCS Contacts
    And User deletes NCS Contacts
    Then User logs out of CaN application

    Examples:
      | Brand              |
      | Five Star Painting |
      | Dryer Vent Wizard  |

  # @Update_NCSContacts @Delete_NCSContacts
  # Scenario: Verify edit and update of NCS Contacts with single brand
  #   Given User logs in to CaN application with "Admin" role
  #   When User navigates to "Admin Config" tab
  #   And User clicks on "NCS Contact" from left side panel
  #   And User creates NCS Contacts
  #     | Brand              |
  #     | Five Star Painting |
  #   Then User updates NCS Contacts
  #   Then User verifies NCS Contacts


  @PhoneAssignment
  Scenario: Verify Phone  Assignments on Franchise Profile
    Given User logs in to CaN application with "Admin" role
    When User navigates to "Admin Config" tab
    And User clicks on "Franchise Profile" from left side panel
    And User selects Franchise
      | Brand        | LicenseNumber |
      | Window Genie | WDG1172       |
    And User navigates to "Phone Assignments" tab under Franchise Profile
    Then User should verify the table with following columns
      | This Number            |
      | Is A                   |
      | Associated With        |
      | That Forwards To       |
      | Receiving Phone Number |
      | When                   |
      | Actions                |
    And User should be able to verify export functionality on "Phone Assignments" page

  @CreateUpdateDelete_DIDAssignment
  #  @Update_DIDAssignment
  Scenario Outline: Verify Creation,updation and deletion of DID Assignment against <AssociatedWith>
    Given User logs in to CaN application with "Admin" role
    When User navigates to "Admin Config" tab
    And User clicks on "DID Assignments" from left side panel
    And User creates assignment
      | Brand   | AssociatedWith   | ForwardTo   | When   | Notes   |
      | <Brand> | <AssociatedWith> | <ForwardTo> | <When> | <Notes> |
    And User clicks on "DID Assignments" from left side panel
    Then User verifies assignment
    When User updates assignment
      | UpdatedNotes   |
      | <UpdatedNotes> |
    And User clicks on "DID Assignments" from left side panel
    Then User verifies assignment
    And User deletes assignment

   
    Examples:
      | Brand             | AssociatedWith      | ForwardTo   | When                       | Notes                            | UpdatedNotes |
      | Dryer Vent Wizard | Neighborly National | Call Center | Dialed During Office Hours | This is note for automation test | Update Test  |

# @Update_DIDAssignment
# Scenario Outline: Verify Update of DID Assignment against <AssociatedWith>
#   Given User logs in to CaN application with "Admin" role
#   When User navigates to "Admin Config" tab
#   And User clicks on "DID Assignments" from left side panel
#   And User creates assignment
#     | Brand   | AssociatedWith   | ForwardTo   | When     | Notes   |
#     | <Brand> | <AssociatedWith> | <ForwardTo> | <When>   | <Notes> |
#    And User clicks on "DID Assignments" from left side panel
#   Then User verifies assignment
#   When User updates assignment
#     | UpdatedNotes   |
#     | <UpdatedNotes> |
#   And User clicks on "DID Assignments" from left side panel
#   Then User verifies assignment
#   And User deletes assignment

#   Examples:
#     | Brand             | AssociatedWith     | ForwardTo    | When                       | Notes                            | UpdatedNotes                      |
#     | Dryer Vent Wizard |Neighborly National | Call Center  | Dialed During Office Hours | This is note for automation test | Updated notes for automation test |
#     # | Dryer Vent Wizard |Brand National      | Local Office | Dialed During Office Hours | This is note for automation test | Updated notes for automation test |
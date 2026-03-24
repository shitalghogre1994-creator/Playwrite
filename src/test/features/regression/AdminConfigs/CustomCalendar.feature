@CaN_Regression
Feature: Frenchise Calendar CRUD Operations
    This feature covers Frenchise Calendar creation, editing, and deletion scenarios.

    @Another_Custom_Calendar
    Scenario Outline:Verify creation of another Custom Calendar
        Given User logs in to CaN application with "Admin" role
        And User navigates to "Admin Config" tab
        And User creates a custome calendar
            | Brand             | LicenseNumber |
            | Dryer Vent Wizard | DVWTX004      |
        And User navigates to "Admin Config" tab
        And User creates a new frenchise calendar for same frenchise
            | Brand             | LicenseNumber |
            | Dryer Vent Wizard | DVWTX004      |
        And  User selects the new customer
        And User selects the brand
            | Brand   |
            | <Brand> |
        And User enters the extracted ZipCode
        And User enters the notes as "<Notes>" and call type as "<CallType>"
        And User fill the customer details
            | Address   | Email   |
            | <Address> | <Email> |
        And User enters the below details in the Information page
            | PrimaryLeadSource   | SecondaryLeadSource   | CustomerType   | AdditonalServiceType   | AppointmentType   |
            | <PrimaryLeadSource> | <SecondaryLeadSource> | <CustomerType> | <AdditonalServiceType> | <AppointmentType> |
        And Verify the calendar
        And User navigates to "Admin Config" tab
        Then User Delete a Custom Calendar
            | Brand             | LicenseNumber |
            | Dryer Vent Wizard | DVWTX004      |

        Examples:
            | Brand | CallType    | AdditonalServiceType | Notes           | PrimaryLeadSource | SecondaryLeadSource | Address                     | Email           | CustomerType | AppointmentType | Dispositions                 | PoS      |
            | DVW   | New Service | Dryer Vent Repair    | Dryer Delinting | Email             | DescriptionTre      | Capital Boulevard, Raleigh, | dvw@yopmail.com | Residential  |                 | Would Like to Think About It | Onverity |
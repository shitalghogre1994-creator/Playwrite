@CaN_Regression @CaN_Admin_Franchise_Profile @flaky
Feature: Franchise Profile features for CaN application
  This feature covers franchise profile related regression scenarios.

  @CaN_Admin_Franchise_Profile_Pricing @TC-528342
  Scenario: Verify pricing updates in Franchise Profile
    Given User logs in to CaN application with "Admin" role
    When User navigates to "Admin Config" tab
    And User clicks on "Franchise Profiles" from left side panel
    And User selects Franchise
      | Brand        | LicenseNumber |
      | Window Genie | WDG1172       |
    And User navigates to "Pricing" tab under Franchise Profile
    Then User Verifies below radio buttons on Edit service item screen for "HROW" service
      | Fixed    |
      | Standard |
    When User updates pricing for service item and saves
    And User navigates to "Profile History" tab under Franchise Profile
    Then User validates "Pricing" updates under Profile History tab

  @CaN_Admin_Franchise_Profile_Call_Center @TC-528345
  Scenario: Verify call center updates in Franchise Profile
    Given User logs in to CaN application with "Admin" role
    When User navigates to "Admin Config" tab
    And User clicks on "Franchise Profiles" from left side panel
    And User selects Franchise
      | Brand             | LicenseNumber |
      | Dryer Vent Wizard | DVWOH002      |
    And User navigates to "Call Center" tab under Franchise Profile
    And User updates call center for service item and saves
      | CallCenter        |
      | Dwyer Call Center |
    And User navigates to "Profile History" tab under Franchise Profile
    Then User validates "Call Center" updates under Profile History tab

  @CaN_Admin_Franchise_Profile_Pertinent_Notes @TC-528347
  Scenario: Verify pertinent notes updates in Franchise Profile
    Given User logs in to CaN application with "Admin" role
    When User navigates to "Admin Config" tab
    And User clicks on "Franchise Profile" from left side panel
    And User selects Franchise
      | Brand             | LicenseNumber |
      | Dryer Vent Wizard | DVWOH002      |
    And User navigates to "Pertinent Notes" tab under Franchise Profile
    And User updates pertinent notes for service item and saves
      | CallTypes | Notes                                    |
      | General   | Updated pertinent notes for service item |
    And User navigates to "Profile History" tab under Franchise Profile
    Then User validates "Pertinent Notes" updates under Profile History tab

  @CaN_Admin_Franchise_Profile_Vendor_Routing @TC-528348
  Scenario: Verify vendor routing updates in Franchise Profile
    Given User logs in to CaN application with "Admin" role
    When User navigates to "Admin Config" tab
    And User clicks on "Franchise Profile" from left side panel
    And User selects Franchise
      | Brand             | LicenseNumber |
      | Dryer Vent Wizard | DVWOH002      |
    And User navigates to "Vendor Routing" tab under Franchise Profile
    And User updates vendor routing for service item and saves
      | Vendor | RouteDestination |
      | Dwyer  | Call a Neighbor  |
    And User navigates to "Profile History" tab under Franchise Profile
    Then User validates "Vendor Routing" updates under Profile History tab

  @CaN_Admin_Franchise_Profile_Summary @TC-528351
  Scenario: Verify summary updates in Franchise Profile
    Given User logs in to CaN application with "Admin" role
    When User navigates to "Admin Config" tab
    And User clicks on "Franchise Profile" from left side panel
    And User selects Franchise
      | Brand             | LicenseNumber |
      | Dryer Vent Wizard | DVWOH002      |
    And User navigates to "Call Center" tab under Franchise Profile
    And User updates call center for service item and saves
      | CallCenter           |
      | Dwyer Call Center    |
      #| National Call Center |
    And User navigates to "Profile History" tab under Franchise Profile
    Then User validates "Summary" updates under Profile History tab

  @CaN_Admin_Franchise_Profile_PhoneAssignment @TC-359095
  Scenario: Verify phone assignment display in Franchise Profile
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

  @CaN_Admin_Franchise_Profile_HROW_PriceType @TC-486546
  Scenario: Verify price type for HROW service on Edit service line item screen
    Given User logs in to CaN application with "Admin" role
    And User navigates to "Admin Config" tab
    When User clicks on "Franchise Profiles" from left side panel
    And User selects Franchise
      | Brand        | LicenseNumber |
      | Window Genie | WDG1172       |
    And User navigates to "Pricing" tab under Franchise Profile
    Then User Verifies below radio buttons on Edit service item screen for "HROW" service
      | Fixed    |
      | Standard |
    And User verifies error message on clicking save button

  @CaN_Admin_Franchise_Profile_CreateVolumePricing_Fixed @TC-486547 @DeleteVolumePricing
  Scenario: Create the Fixed Volume Pricing at franchise level
    Given User logs in to CaN application with "Admin" role
    And User navigates to "Admin Config" tab
    When User clicks on "Franchise Profiles" from left side panel
    And User selects Franchise
      | Brand        | LicenseNumber |
      | Window Genie | WDG1172       |
    And User navigates to "Pricing" tab under Franchise Profile
    Then User Verifies below radio buttons on Edit service item screen for "HROW" service
      | Fixed    |
      | Standard |
    When User creates the "Fixed" Volume Pricing at franchise level
      | BasePrice | MinQuantity | VolumeStartPrice | VolumeEndPrice |
      | 50        | 10          | 20               | 30             |
    Then User verifies the "Fixed" Volume Pricing at franchise level

  @CaN_Admin_Franchise_Profile_CreateVolumePricing_Standard @TC-486550 @DeleteVolumePricing
  Scenario: Create the Standard Volume Pricing at franchise level
    Given User logs in to CaN application with "Admin" role
    And User navigates to "Admin Config" tab
    When User clicks on "Franchise Profiles" from left side panel
    And User selects Franchise
      | Brand        | LicenseNumber |
      | Window Genie | WDG1172       |
    And User navigates to "Pricing" tab under Franchise Profile
    Then User Verifies below radio buttons on Edit service item screen for "HROW" service
      | Fixed    |
      | Standard |
    When User creates the "Standard" Volume Pricing at franchise level
      | BasePrice | MinQuantity | VolumeStartPrice |
      | 50        | 10          | 20               |
    Then User verifies the "Standard" Volume Pricing at franchise level
    When User updates the "Standard" Volume Pricing at franchise level
      | BasePrice | MinQuantity | VolumeStartPrice |
      | 60        | 20          | 30               |
    Then User verifies the "Standard" Volume Pricing at franchise level

  @CaN_Admin_Update_ServiceBundle_FranchiseLevel @TC-528389
  Scenario: Verify User is able to update Service Bundle at franchise level
    Given User logs in to CaN application with "Admin" role
    When User navigates to "Admin Config" tab
    And User clicks on "Franchise Profiles" from left side panel
    And User selects Franchise
      | Brand        | LicenseNumber |
      | Window Genie | WDG1172       |
    And User navigates to "Pricing" tab under Franchise Profile
    And User clicks on "Service Bundles" tab
    Then User validates bundle status
    When User updates Service Bundle with below details



  @CaN_Admin_Copy_ServiceBundle_FranchiseLevel @TC-528390
  Scenario: Verify User is able to copy Service Bundle at franchise level
    Given User logs in to CaN application with "Admin" role
    When User navigates to "Admin Config" tab
    And User clicks on "Service Items" from left side panel
    And User selects brand as "Window Genie"
    Then User clicks on "Service Bundles" tab
    And User clicks on "Create New Bundle" button
    And User creates Service Bundle with below details
    | Category                     | SubCategory | BundleDescription           | ActiveStatus |
    | TestUAT    | TestUATserv  | Automated Test Bundle       | true       |
    And User clicks on "Franchise Profiles" from left side panel
    And User selects Franchise
      | Brand        | LicenseNumber |
      | Window Genie | WDG1172       |
    And User navigates to "Pricing" tab under Franchise Profile
    And User clicks on "Service Bundles" tab
   # Then User validates bundle status is "Inactive" at franchise level
    When User copies the Service Bundle
      | CopiedWebLocation                    |
      | Window Genie of Northwest New Jersey |
    #Then User verifies Service Bundle copied successfully

  @CaN_Admin_Franchise_Profile_QuantityPricing @TC-439832
  Scenario Outline: Verify User is able to see  Base price, Base Quantity, Quantity Rate on Edit Service Item screen
    Given User logs in to CaN application with "Admin" role
    When User navigates to "Admin Config" tab
    And User clicks on "Service Items" from left side panel
    And User selects brand as "Window Genie"
    And User clicks on "Create New Service Item" button
    And User creates New ServiceItem
      | ServiceItemDescription   | Category   | SubCategory   | PricingModel   | PricingModelV2   | PriceScheme   | BundleOnly   | Active   |
      | <ServiceItemDescription> | <Category> | <SubCategory> | <PricingModel> | <PricingModelV2> | <PriceScheme> | <BundleOnly> | <Active> |
    And User clicks on "Franchise Profiles" from left side panel
    And User selects Franchise
      | Brand        | LicenseNumber |
      | Window Genie | WDG1172       |
    And User navigates to "Pricing" tab under Franchise Profile
    Then User validates below fields on Edit Service Item screen
      | Base price    |
      | Base Quantity |
      | Quantity Rate |
    Then User clicks on "Franchise Profiles" from left side panel
    And User clicks on "Service Items" from left side panel
    And User deletes the ServiceItem

    Examples:
      | ServiceItemDescription | Category         | SubCategory              | PricingModel          | PricingModelV2 | PriceScheme | BundleOnly | Active |
      | Notes                  | Window Cleaning  | Interior Window Cleaning | Price Per Sqft        | Base Quantity  | Each        | Yes        | Yes    |
      | Notes                  | Pressure Washing | House Washing            | Price Per Linear Foot | Base Quantity  | Each        | Yes        | Yes    |

  @CaN_Admin_Update_ServiceCategory_FranchiseLevel @TC-456899
  Scenario: Verify User is able to update Service Category with HROW at franchise level and verify the same
    Given User logs in to CaN application with "Admin" role
    When User clicks on "System Settings" tab
    And User clicks on "Feature Toggle" from left side panel
    And User "enables" Hourly Rate for "Five Star Painting" brand
    And User clicks on "Admin Config" tab
    And User clicks on "Service Categories" from left side panel
    And User selects brand as "Five Star Painting"
    And User clicks on "ADD CATEGORY" button
    And User creates Service Category
      | Rate Of Work |
      | 10           |
    Then User verifies category "added" successfully
    When User clicks on "Add" button
    And User creates Service Sub-Category
      | Rate Of Work |
      | 10           |
    Then User verifies sub-category "added" successfully
    When User clicks on "Franchise Profile" from left side panel
    And User selects Franchise
      | Brand              | LicenseNumber |
      | Five Star Painting | FSP10121      |
    And User navigates to "Pricing" tab under Franchise Profile
    Then User verifies service category is listed under HROW
    When User updates service category with below details under Franchise Profile
      | Rate Of Work |
      | 20           |
    Then User verifies service category under Franchise Profile

  @CaN_Admin_Create_ServiceItem_withNewCategoryAndSubCategory @TC-456900
  Scenario: Verify User is able to create Service Item with new Category and SubCategory and  verify the same in Franchise Profile
    Given User logs in to CaN application with "Admin" role
    When User clicks on "System Settings" tab
    And User clicks on "Feature Toggle" from left side panel
    And User "enables" Hourly Rate for "Five Star Painting" brand
    And User clicks on "Admin Config" tab
    And User clicks on "Service Categories" from left side panel
    And User selects the brand
      | Brand |
      | FSP   |
    And User clicks on "ADD CATEGORY" button
    And User creates Service Category
      | Rate Of Work |
      | 10           |
    Then User verifies category "added" successfully
    When User clicks on "Add" button
    And User creates Service Sub-Category
      | Rate Of Work |
      | 10           |
    Then User verifies sub-category "added" successfully
    When User clicks on "Service Items" from left side panel
    And User selects the brand
      | Brand |
      | FSP   |
    And User clicks on "Create New Service Item" button
    And User creates New Service Item with the following details
      | Brand              | ServiceItemDescription          | Category     | SubCategory     | PricingModel | PricingModelV2 | PriceScheme |
      | Five Star Painting | Test Description                | TestCategory | TestSubCategory | Flat Rate    | Base Quantity  | Each        |
    Then User verifies service item is created successfully
    When User clicks on "Franchise Profile" from left side panel
    And User selects Franchise
      | Brand              | LicenseNumber |
      | Five Star Painting | FSP10121      |
    And User navigates to "Pricing" tab under Franchise Profile
    Then User verifies service category is listed under HROW
    And User verifies service sub-category is listed under HROW
    # And User verifies service item is listed under service items tab
    And User clicks on "Admin Config" tab
    And User clicks on "Service Items" from left side panel
    And User deletes the ServiceItem





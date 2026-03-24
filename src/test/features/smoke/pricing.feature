@CaN_Smoke @flaky @CaN_Pricing
Feature: Smoke Scenario for HROW at Franchise level for categories and subcategories
  This feature covers HROW at Franchise level for categories and subcategories

  @Pricing
  Scenario:Verify HROW at Franchise level for categories and subcategories
    Given User logs in to CaN application with "Admin" role
    And User navigates to "Admin Config" tab
    When User clicks on "Franchise Profiles" from left side panel
    And User selects Franchise
      | Brand        | LicenseNumber |
      | Window Genie | WDG1172       |
    And User navigates to "Pricing" tab under Franchise Profile
    Then User verifies the HROW at Franchise level

  @Volume
  Scenario:Verify Franchise Profile Pricing Tab Volume Pricing
    Given User logs in to CaN application with "Admin" role
    When User navigates to "Admin Config" tab
    And User clicks on "Franchise Profiles" from left side panel
    And User selects Franchise
      | Brand        | LicenseNumber |
      | Mosquito Joe | MOJAL002      |
    And User navigates to "Pricing" tab under Franchise Profile
    Then User update verify and delete volume pricing

  @CreateUpdatesDelete_ServiceItem
  Scenario:Verify Service Item Create Update Delete
    Given User logs in to CaN application with "Admin" role
    When User navigates to "Admin Config" tab
    And User clicks on "Service Items" from left side panel
    And User selects brand as "Mosquito Joe"
    And User clicks on "Create New Service Item" button
    And User creates New ServiceItem
      | Brand        | ServiceItemDescription | Category                     | SubCategory | PricingModel | PricingModelV2 | PriceScheme | BundleOnly | Active |
      | Mosquito Joe | Notes                  | Mosquito, Flea, Tick Control | Tick Tubes  | Flat Rate    | Base Quantity  | Hour        | Yes        | Yes    |
    Then User verifies ServiceItem
    When User updates the ServiceItem
      | Category       | SubCategory |
      | Rodent Control | Stand Alone |
    # Then User verifies ServiceItem
    And User deletes the ServiceItem


  @fixedVolume 
  Scenario:Verify Create a fixed volume pricing at franchise level service items 
    Given User logs in to CaN application with "Admin" role
    When User navigates to "Admin Config" tab
    And User clicks on "Franchise Profiles" from left side panel
    And User selects Franchise
      | Brand        | LicenseNumber |
      | Mosquito Joe | MOJAL002      |
    And User navigates to "Pricing" tab under Franchise Profile
    Then User update verify and delete volume pricing




@CaN_Regression @CaN_Admin_ServiceItem @flaky
Feature: Service Item features for CaN application
This feature covers service item related regression scenarios.

 @CaN_Admin_Create_ServiceItem @DeleteServiceItem @TC-449496
 Scenario: Verify User is able to create ServiceItem
    Given User logs in to CaN application with "Admin" role
    And User navigates to "Admin Config" tab
    When User clicks on "Service Items" from left side panel
    And User selects brand as "Mosquito Joe"
    And User clicks on "Create New Service Item" button
    And User creates New ServiceItem 
    | ServiceItemDescription | Category                     | SubCategory | PricingModel | PricingModelV2 | PriceScheme |
    | Notes                  | Mosquito, Flea, Tick Control | Tick Tubes  | Flat rate    | Flat rate      | Sq ft.      |
    Then User verifies ServiceItem 
    And User deletes the ServiceItem

 @CaN_Admin_Update_ServiceItem @DeleteServiceItem @TC-449497
 Scenario:  Verify User is able to update ServiceItem
    Given User logs in to CaN application with "Admin" role
    And User navigates to "Admin Config" tab
    When User clicks on "Service Items" from left side panel
    And User selects brand as "Mosquito Joe"
    And User clicks on "Create New Service Item" button
    And User creates New ServiceItem 
    | ServiceItemDescription | Category                     | SubCategory | PricingModel | PricingModelV2 | PriceScheme |
    | Notes                  | Mosquito, Flea, Tick Control | Tick Tubes  | Flat rate    | Flat rate      | Sq ft.      |
    Then User verifies ServiceItem 
    When User updates the ServiceItem
    | Category        | SubCategory |
    | Rodent Control  | Stand Alone |
    Then User verifies ServiceItem  

 @CaN_Admin_ServiceItemList @TC-449497
 Scenario:  Verify User is able to see ServiceItem on the ServiceItem List
    Given User logs in to CaN application with "Admin" role
    And User navigates to "Admin Config" tab
    When User clicks on "Service Items" from left side panel
    And User selects brand as "Mosquito Joe"
    Then User verifies ServiceItem list

 @CaN_Admin_Delete_ServiceItem @TC-528381
 Scenario: Verify User is able to delete ServiceItem
    Given User logs in to CaN application with "Admin" role
    When User navigates to "Admin Config" tab
    And User clicks on "Service Items" from left side panel
    And User selects brand as "Mosquito Joe"
    And User clicks on "Create New Service Item" button
    And User creates New ServiceItem 
    | ServiceItemDescription | Category                     | SubCategory | PricingModel | PricingModelV2 | PriceScheme |
    | Notes                  | Mosquito, Flea, Tick Control | Tick Tubes  | Flat rate    | Flat rate      | Sq ft.      |
    Then User verifies ServiceItem 
    And User deletes the ServiceItem

 @CaN_Admin_Create_ServiceBundle_BrandLevel @DeleteServiceBundle @TC-528353
 Scenario: Verify User is able to create Service Bundle at brand level
    Given User logs in to CaN application with "Admin" role
    When User navigates to "Admin Config" tab
    And User clicks on "Service Items" from left side panel
    And User selects brand as "Mosquito Joe"
    Then User clicks on "Service Bundles"
    And User clicks on "Create New Bundle" button
    And User creates Service Bundle with below details
    | Category                     | SubCategory | BundleDescription           | ActiveStatus |
    | Mosquito, Flea, Tick Control | Tick Tubes  | Automated Test Bundle       | false        |
    Then User verifies Service Bundle "Created" successfully
    And User validates Service Bundle is "Available" at brand level
    When User clicks on "Franchise Profiles" from left side panel
    And User selects Franchise
    | Brand        | LicenseNumber |
    | Mosquito Joe | MOJAL002      |
    And User navigates to "Pricing" tab under Franchise Profile
    Then User validates Service Bundle is "Not Available" at franchise level
    When User deletes the Service Bundle
    Then User verifies Service Bundle "Deleted" successfully

 @CaN_Admin_Update_ServiceBundle_BrandLevel @DeleteServiceBundle @TC-528354
 Scenario: Verify User is able to update Service Bundle at brand level
    Given User logs in to CaN application with "Admin" role
    When User navigates to "Admin Config" tab
    And User clicks on "Service Items" from left side panel
    And User selects brand as "Mosquito Joe"
    Then User clicks on "Service Bundles"
    And User clicks on "Create New Bundle" button
    And User creates Service Bundle with below details
    | Category                     | SubCategory | BundleDescription           | ActiveStatus |
    | Mosquito, Flea, Tick Control | Tick Tubes  | Automated Test Bundle       | false        |
    Then User verifies Service Bundle "Created" successfully
    When User updates Service Bundle with below details
    | Category       | SubCategory | BundleDescription              | ActiveStatus |
    | Rodent Control | Stand Alone | Updated Automated Test Bundle  | true         |
    Then User verifies Service Bundle "Updated" successfully
    And User validates Service Bundle is "Available" at brand level
    When User deletes the Service Bundle
    Then User verifies Service Bundle "Deleted" successfully

 @CaN_Admin_Delete_ServiceBundle_BrandLevel @TC-528357
 Scenario: Verify User is able to delete Service Bundle at brand level
    Given User logs in to CaN application with "Admin" role
    When User navigates to "Admin Config" tab
    And User clicks on "Service Items" from left side panel
    And User selects brand as "Mosquito Joe"
    Then User clicks on "Service Bundles"
    And User clicks on "Create New Bundle" button
    And User creates Service Bundle with below details
    | Category                     | SubCategory | BundleDescription           | ActiveStatus |
    | Mosquito, Flea, Tick Control | Tick Tubes  | Automated Test Bundle       | false        |
    Then User verifies Service Bundle "Created" successfully
    When User deletes the Service Bundle
    Then User verifies Service Bundle "Deleted" successfully
   

    

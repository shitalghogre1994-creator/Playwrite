
@CaN_Regression @CaN_Admin_ServiceCategory @flaky
Feature: Service Category Feature for CaN application
This feature covers service category related regression scenarios including HROW functionality.

Background: Enable Feature Toggle for HROW
    Given User logs in to CaN application with "Admin" role
    When User navigates to "System Settings" tab
    And User clicks on "Feature Toggle" from left side panel
    And User "enables" Hourly Rate for "Five Star Painting" brand

@CaN_Admin_ServiceCategory_HROW_Category
Scenario: Verify Rate of Work for Service Category
    When User navigates to "Admin Configs" tab
    And User clicks on "Service Categories" from left side panel
    And User selects brand as "Five Star Painting"
    And User clicks on "ADD CATEGORY" button
    Then User verifies "Rate Of Work" is enabled and mandatory
   
@CaN_Admin_ServiceCategory_HROW_SubCategory
Scenario: Verify Rate of Work for Service Sub-Category
    When User navigates to "Admin Configs" tab
    And User clicks on "Service Categories" from left side panel
    And User selects brand as "Five Star Painting"
    And User clicks on "ADD CATEGORY" button
    And User creates Service Category
    | Rate Of Work |
    | 10           |
    Then User verifies category "added" successfully
    When User clicks on Add Sub Category icon
    Then User verifies "Rate Of Work" is enabled and mandatory

@CaN_Admin_Create_ServiceCategory_BrandLevel @TC-398771 @Delete_ServiceCategory
Scenario: Verify User is able to create Service Category with HROW at brand level and verify the same in Franchise Profile
    When User navigates to "Admin Config" tab
    And User clicks on "Service Categories" from left side panel
    And User selects brand as "Five Star Painting"
    And User clicks on "ADD CATEGORY" button
    And User creates Service Category
    | Rate Of Work |
    | 10           |
    Then User verifies category "added" successfully
    When User clicks on "Franchise Profile" from left side panel
    And User selects Franchise
    | Brand              | LicenseNumber |
    | Five Star Painting | FSP10121 |
    And User navigates to "Pricing" tab under Franchise Profile
    Then User verifies service category is listed under HROW
   
@CaN_Admin_Create_ServiceSubCategory_BrandLevel @TC-456899
Scenario: Verify User is able to create Service Sub-Category with HROW at brand level and verify the same in Franchise Profile
    When User navigates to "Admin Config" tab
    And User clicks on "Service Categories" from left side panel
    And User selects brand as "Five Star Painting"
    And User clicks on "ADD CATEGORY" button
    And User creates Service Category
    | Rate Of Work |
    | 10           |
    Then User verifies category "added" successfully
    And User clicks on "Add" button
    And User creates Service Sub-Category
    | Rate Of Work |
    | 10           |
    When User clicks on "Franchise Profile" from left side panel
    And User selects Franchise
    | Brand              | LicenseNumber |
    | Five Star Painting | FSP10121      |
    And User navigates to "Pricing" tab under Franchise Profile
    Then User verifies service category is listed under HROW
    And User verifies service sub-category is listed under HROW

    
    

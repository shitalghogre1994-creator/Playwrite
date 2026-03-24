@CaN_Regression @TemplateDesigner @flaky
Feature: CaN Workflows of template Components
  This feature covers Template components
 
 @Update_Template @templateRegrssion
  Scenario: Update Template on Studio page with data
    Given User logs in to CaN application with "Admin" role
    And User navigates to "Studio" tab
    And User clicks on "Template Designer" from left side panel
    And User creates a template with below details
      | Template Name | Random              |
      | Context       | Lead                |
      | brand         | All Brands          |
      | disposition   | Appointment Request |
    And User verify the created Template
    And User should update the Template with below details
      | brand       | Five Star Painting |
      | disposition | Left Message       |
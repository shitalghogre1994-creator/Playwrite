@CaN_Regression @flaky
Feature: Radius Search for Office FollowUp
  This feature covers Radius search scenario for Office Follow Up
 @CaN_Regression_Office_FollowUp_Radius_Search
  Scenario Outline: Verify OfficeFollowUp request for brand <Brand>
    Given User logs in to CaN application with "Admin" role
  #  And User navigates to "System Settings" tab
  #  And User clicks on "Feature Toggle" from left side panel
  #  And User set Rule Engine "enable"
    And User navigates to "Call A Neighbor" tab
    When User selects the campaign
      | Brand   | DialedNumber   |
      | <Brand> | <DialedNumber> |
    And User enters the radiusSearch ZipCode
      | ZipCode   | Brand |
      | <ZipCode> | <Brand>|
    And User enters the notes as "<Notes>" and call type as "<CallType>"
    And User fill the following detail
      | FirstName | Test       |
      | LastName  | Automation<Brand> |
    Then User submit the FollowUp request
      | Dispositions   | PoS   |
      | <Dispositions> | <PoS> |
    And User logs out of CaN application

    #Examples:
      #| Brand | CallType         | Notes                           | DialedNumber |ZipCode| Dispositions| PoS|
      #| FSP   | Office Follow Up | Radius Search FSP office follow up |(844) 755-8688  |23234  | Office Follow Up|Core|

    Examples:
      | Brand | CallType         | Notes                           |  DialedNumber |ZipCode| Dispositions| PoS|
      | DVW   | Office Follow Up | Radius Search DVW office follow up |(833) 543-0720| 65641 | Office Follow Up|FSM - Release|

    #Examples:
      #| Brand | CallType         | Notes                           |  DialedNumber |ZipCode| Dispositions| PoS|
      #| MDG   | Office Follow Up | Radius Search MDG office follow up |(888) 224-9489| 18034 | Office Follow Up| ServiceTitan|






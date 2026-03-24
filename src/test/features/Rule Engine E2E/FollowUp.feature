@CaN_Rule_Engine_E2E @CaN_Rule_Engine_FollowUp_E2E @flaky
Feature: This feature validates that the email is getting triggered or not after a FollowUp call is placed, and the rule engine is enabled, provided every condition in the rule is satisfied

  @CaN_Rule_Engine_FollowUp
  Scenario Outline: Verify OfficeFollowUp request for brand <Brand> and validate that email is sent and verify its contents
    Given User logs in to CES application with "Admin" role
    When User selects WebLocation
      | Brand   | WebLocationID   |
      | <Brand> | <WebLocationID> |
    Then User sets hours of operation
      | HoursOfOperation   |
      | <HoursOfOperation> |
    And User configures contact details and email
      | BookingType   | ContactFlag   | EmailFlag   |
      | <BookingType> | <ContactFlag> | <EmailFlag> |
    When User configures the Rule Group
      | RuleGroupName  |
      | <RuleGroupName>|
    Given User logs in to CaN application with "Admin" role
   # When User set Rule Engine "enable"
    When User selects the new customer
    And User selects the brand
      | Brand   |
      | <Brand> |
    And User enters the ZipCode and UserName
    And Get the callId from URL
    And User enters the notes as "<Notes>" and call type as "<CallType>"
    Then User submit the FollowUp request
      | Dispositions   | PoS   |
      | <Dispositions> | <PoS> |
    Then User should see notification details in CAN UI
      | BookingType   |
      | <BookingType> |
    Then User logs out of CaN application
    And Queue email validation for bulk processing
      | EmailValidation   |
      | <EmailValidation> |

    Examples:
      | Brand | CallType         | Notes                           | Dispositions     | PoS           | BookingType | WebLocationID | HoursOfOperation | ContactFlag | EmailFlag | EmailValidation | RuleGroupName |
      | DVW   | Office Follow Up | Residential Customer - Onverity | Office Follow Up | FSM - Release | FollowUp    | 27661         | BusinessHours    | true        | true      | Success         | Automation    |


  @CaN_Rule_Engine_FollowUp_NoContactsConfigured
  Scenario Outline: Verify OfficeFollowUp request for brand <Brand> when no contact is configured for the Franchise Profile, validate that email is not sent
    Given User logs in to CES application with "Admin" role
    When User configures the Rule Group
      | RuleGroupName  |
      | <RuleGroupName>|
    Given User logs in to CaN application with "Admin" role
  #  And User navigates to "System Settings" tab
#    And User clicks on "Feature Toggle" from left side panel
  #  And User set Rule Engine "enable"
    And User navigates to "Call A Neighbor" tab
    When User selects the new customer
    And User selects the brand
      | Brand   |
      | <Brand> |
    Then User enters the no-contacts ZipCode
    And User enters the FirstName and LastName
    And User enters the notes as "<Notes>" and call type as "<CallType>"
    Then User submit the FollowUp request
      | Dispositions   | PoS   |
      | <Dispositions> | <PoS> |
    And Get the callId from URL
    And Validate no email is present in the UI notification section
    Then User logs out of CaN application

    Examples:
      | Brand | CallType         | Notes                           | Dispositions     | PoS           | RuleGroupName |
      | DVW   | Office Follow Up | Residential Customer - Onverity | Office Follow Up | FSM - Release | NoRules    |

  @CaN_RE_FollowUp_POS_NotMatch
  Scenario Outline: Create an Office Follow Up Request for <Brand> where PoS <PoS> is not accepting request
    Given User logs in to CES application with "Admin" role
    When User configures the Rule Group
      | RuleGroupName  |
      | <RuleGroupName>|
    Given User logs in to CaN application with "Admin" role
 #   And User navigates to "System Settings" tab
 #   And User clicks on "Feature Toggle" from left side panel
  #  And User set Rule Engine "enable"
    And User navigates to "Call A Neighbor" tab
    When User selects the new customer
    And User selects the brand
      | Brand   |
      | <Brand> |
    And User enters the ZipCode and UserName
    And User enters the notes as "<Notes>" and call type as "<CallType>"
    Then User submit the FollowUp request
      | Dispositions   | PoS   |
      | <Dispositions> | <PoS> |
    Then User should see notification details in CAN UI
      | BookingType   |
      | <BookingType> |
    Then User logs out of CaN application
    And Queue email validation for bulk processing
      | EmailValidation   |
      | <EmailValidation> |

    Examples:
      | Brand | BookingType | CallType         |  Notes               | Dispositions     | PoS       | EmailValidation | RuleGroupName |
      | MRA   | FollowUp    | Office Follow Up | Dryer Vent Cleaning  | Office Follow Up | SmartWare | Fail            | NoRules       |


  @CaN_RE_FollowUp_NoCampaignAssociated
  Scenario Outline: Create an Office Follow Up Request for <Brand> with No Campaign associated and ContactConfigured as <ContactFlag> and EmailConfigured as <EmailFlag> flags and Operation as <HoursOfOperation> and verify email notification
    Given User logs in to CES application with "Admin" role
    When User selects WebLocation
      | Brand   | WebLocationID   |
      | <Brand> | <WebLocationID> |
    Then User sets hours of operation
      | HoursOfOperation   |
      | <HoursOfOperation> |
    And User configures contact details and email
      | BookingType   | ContactFlag   | EmailFlag   |
      | <BookingType> | <ContactFlag> | <EmailFlag> |
    When User configures the Rule Group
      | RuleGroupName  |
      | <RuleGroupName>|
    Given User logs in to CaN application with "Admin" role
 #   And User navigates to "System Settings" tab
 #   And User clicks on "Feature Toggle" from left side panel
 #   And User set Rule Engine "enable"
    And User navigates to "Call A Neighbor" tab
    When User selects the new customer
    And User selects the brand
      | Brand   |
      | <Brand> |
    And User enters the ZipCode and UserName
    And User enters the notes as "<Notes>" and call type as "<CallType>"
    Then User submit the FollowUp request
      | Dispositions   | PoS   |
      | <Dispositions> | <PoS> |
    Then User should see notification details in CAN UI
      | BookingType   |
      | <BookingType> |
    Then User logs out of CaN application
    And Queue email validation for bulk processing
      | EmailValidation   |
      | <EmailValidation> |

    Examples:
      | Brand | WebLocationID | HoursOfOperation | BookingType | ContactFlag | EmailFlag | CallType         | Notes               | Dispositions     | PoS             | EmailValidation | RuleGroupName |
      | DVW   | 27661         | BusinessHours    | FollowUp    | true        | true      | Office Follow Up | Dryer Vent Cleaning | Office Follow Up | FSM - Release   | Success         | Automation    |
      | DVW   | 27661         | AfterHours       | FollowUp    | true        | true      | Office Follow Up | Dryer Vent Cleaning | Office Follow Up | FSM - Release   | Success         | Automation    |
      | DVW   | 27661         | BusinessHours    | FollowUp    | false       | false     | Office Follow Up | Dryer Vent Cleaning | Office Follow Up | FSM - Release   | Fail            | NoRules       |
      | DVW   | 27661         | AfterHours       | FollowUp    | false       | false     | Office Follow Up | Dryer Vent Cleaning | Office Follow Up | FSM - Release   | Fail            | NoRules       |

  @CaN_RE_FollowUp_CampaignAssociated_Yes
  Scenario Outline: Create an Office Follow Up Request for <Brand> which is associated with a Campaign and ContactConfigured as <ContactFlag> and EmailConfigured as <EmailFlag> flags and Operation as <HoursOfOperation> and verify email notification
    Given User logs in to CES application with "Admin" role
    When User selects WebLocation
      | Brand   | WebLocationID   |
      | <Brand> | <WebLocationID> |
    Then User sets hours of operation
      | HoursOfOperation   |
      | <HoursOfOperation> |
    And User configures contact details and email
      | BookingType   | ContactFlag   | EmailFlag   |
      | <BookingType> | <ContactFlag> | <EmailFlag> |
    When User configures the Rule Group
      | RuleGroupName  |
      | <RuleGroupName>|
    Given User logs in to CaN application with "Admin" role
  #  And User navigates to "System Settings" tab
   # And User clicks on "Feature Toggle" from left side panel
    #And User set Rule Engine "enable"
    And User navigates to "Call A Neighbor" tab
    When User selects the campaign
      | Brand   | DialedNumber   |
      | <Brand> | <DialedNumber> |
    And User enters the campaign ZipCode
      | ZipCode   |
      | <ZipCode> |
    And User enters the FirstName and LastName
    And User enters the notes as "<Notes>" and call type as "<CallType>"
    Then User submit the FollowUp request
      | Dispositions   | PoS   |
      | <Dispositions> | <PoS> |
    Then User should see notification details in CAN UI
      | BookingType   |
      | <BookingType> |
    Then User logs out of CaN application
    And Queue email validation for bulk processing
      | EmailValidation   |
      | <EmailValidation> |

    Examples:
      | Brand | WebLocationID | HoursOfOperation | BookingType | ContactFlag | EmailFlag | CallType        | Notes               | Dispositions     | PoS             | EmailValidation    | DialedNumber | ZipCode   | RuleGroupName |
      | DVW   | 29680         | BusinessHours    | FollowUp    | true        | true     | Office Follow Up | Dryer Vent Cleaning | Office Follow Up | FSM - Release   | Success            | 8080808080   | 02151     | Automation    |
      | DVW   | 29680         | AfterHours       | FollowUp    | true        | true     | Office Follow Up | Dryer Vent Cleaning | Office Follow Up | FSM - Release   | Success            | 8080808080   | 02151     | Automation    |

  @CaN_RE_FollowUp_NationalCampaign_OutOfAreaZipCode
  Scenario Outline: Create an Office Follow Up Request for <Brand> which is associated with a National Campaign, with an Out of Office Area Zipcode
    Given User logs in to CES application with "Admin" role
    When User selects WebLocation
      | Brand   | WebLocationID   |
      | <Brand> | <WebLocationID> |
    Then User sets hours of operation
      | HoursOfOperation   |
      | <HoursOfOperation> |
    And User configures contact details and email
      | BookingType   | ContactFlag   | EmailFlag   |
      | <BookingType> | <ContactFlag> | <EmailFlag> |
    When User configures the Rule Group
      | RuleGroupName  |
      | <RuleGroupName>|
    Given User logs in to CaN application with "Admin" role
   # And User navigates to "System Settings" tab
    #And User clicks on "Feature Toggle" from left side panel
    #And User set Rule Engine "enable"
    And User navigates to "Call A Neighbor" tab
    When User selects the campaign
      | Brand   | DialedNumber   |
      | <Brand> | <DialedNumber> |
    And User enters the Out of Area ZipCode
      | ZipCode   | Campaign |
      | <ZipCode> | <Campaign> |
    And User enters the FirstName and LastName
    And User enters the notes as "<Notes>" and call type as "<CallType>"
    And Get the callId from URL
    Then User submit the FollowUp request
      | Dispositions   | PoS   |
      | <Dispositions> | <PoS> |
    Then User should see notification details in CAN UI
      | BookingType   |
      | <BookingType> |
    Then User logs out of CaN application
    And Queue email validation for bulk processing
      | EmailValidation   |
      | <EmailValidation> |

    Examples:
      | Brand | CallType         | Notes                              | DialedNumber   | ZipCode | Dispositions     | PoS        | Campaign | WebLocationID | HoursOfOperation | ContactFlag | EmailFlag | EmailValidation | RuleGroupName |
      | GUY   | Office Follow Up | Radius Search GUY office follow up |(800) 638-9851  | 80403   | Office Follow Up | Groundsnet | National | 30266         | BusinessHours    | true        | true      | Success         | Automation    |

  @CaN_RE_FollowUp_LocalCampaign_OutOfAreaZipCode
  Scenario Outline: Create an Office Follow Up Request for <Brand> which is associated with a Local Campaign, with an Out of Office Area Zipcode
    Given User logs in to CES application with "Admin" role
    When User selects WebLocation
      | Brand   | WebLocationID   |
      | <Brand> | <WebLocationID> |
    Then User sets hours of operation
      | HoursOfOperation   |
      | <HoursOfOperation> |
    And User configures contact details and email
      | BookingType   | ContactFlag   | EmailFlag   |
      | <BookingType> | <ContactFlag> | <EmailFlag> |
    When User configures the Rule Group
      | RuleGroupName  |
      | <RuleGroupName>|
    Given User logs in to CaN application with "Admin" role
  #  And User navigates to "System Settings" tab
  #  And User clicks on "Feature Toggle" from left side panel
   # And User set Rule Engine "enable"
    And User navigates to "Call A Neighbor" tab
    When User selects the campaign
      | Brand   | DialedNumber   |
      | <Brand> | <DialedNumber> |
    And User enters the Out of Area ZipCode
      | ZipCode   | Campaign  |
      | <ZipCode> | <Campaign>|
    And User enters the FirstName and LastName
    And User enters the notes as "<Notes>" and call type as "<CallType>"
    And Get the callId from URL
    Then User submit the FollowUp request
      | Dispositions   | PoS   |
      | <Dispositions> | <PoS> |
    Then User should see notification details in CAN UI
      | BookingType   |
      | <BookingType> |
    Then User logs out of CaN application
    And Queue email validation for bulk processing
      | EmailValidation   |
      | <EmailValidation> |

    Examples:
      | Brand | CallType         | Notes                              | DialedNumber   | ZipCode | Dispositions     | PoS        | Campaign | WebLocationID | HoursOfOperation | ContactFlag | EmailFlag | EmailValidation | RuleGroupName |
      | GUY   | Office Follow Up | Radius Search GUY office follow up |(337) 214-0125  | 60630   | Office Follow Up | Groundsnet | Local    | 18588         | BusinessHours    | true        | true      | Success         | Automation    |

  @CaN_RE_FollowUp_OutboundCall
  Scenario Outline: Take an Outbound Call from CaN for <Brand> with Email Flag as <EmailFlag> in <HoursOfOperation> and submit follow up request and verify Email Notification for the same
    Given User logs in to CES application with "Admin" role
    When User selects WebLocation
      | Brand   | WebLocationID   |
      | <Brand> | <WebLocationID> |
    Then User sets hours of operation
      | HoursOfOperation   |
      | <HoursOfOperation> |
    And User configures contact details and email
      | BookingType   | ContactFlag   | EmailFlag   |
      | <BookingType> | <ContactFlag> | <EmailFlag> |
    When User configures the Rule Group
      | RuleGroupName  |
      | <RuleGroupName>|
    And User logs in to CaN application with "Admin" role
    #And User navigates to "System Settings" tab
    #And User clicks on "Feature Toggle" from left side panel
    #And User set Rule Engine "enable"
    And User navigates to "Call A Neighbor" tab
    And User clicks on "Outbound Calls" from left side panel
    And User clicks on "New Outbound Call" button
    And User selects the brand
      | Brand   |
      | <Brand> |
    And User enters the ZipCode
    And User edits customer information
    And User enters the notes as "<Notes>" and call type as "<CallType>"
    Then User submit the FollowUp request
      | Dispositions   | PoS   |
      | <Dispositions> | <PoS> |
    When User clicks on "Call History" from left side panel
    Then User should see notification details in CAN UI
      | BookingType   |
      | <BookingType> |
    Then User logs out of CaN application
    And Queue email validation for bulk processing
      | EmailValidation   |
      | <EmailValidation> |

    Examples:
      | Brand | WebLocationID | BookingType | ContactFlag | EmailFlag | HoursOfOperation | CallType         | Notes                    | Dispositions     | PoS  | EmailValidation | RuleGroupName |
      | FSP   | 9511          | FollowUp    | true        | true      | BusinessHours    | Office Follow Up | Acoustic Ceiling Removal | Office Follow Up | Core | Success         | Automation    |
      | FSP   | 9511          | FollowUp    | true        | true      | AfterHours       | Office Follow Up | Acoustic Ceiling Removal | Office Follow Up | Core | Success         | Automation    |

  @CaN_RE_FollowUp_Campaign_DiffZipCode
  Scenario Outline: Select a campaign for a Follow up and submit it from CaN with a ZipCode outside of campaign for <Brand> and ContactConfigured as <ContactFlag> and EmailConfigured as <EmailFlag> flags and Operation as <HoursOfOperation>
  verify email notification
    Given User logs in to CES application with "Admin" role
    When User selects WebLocation
      | Brand   | WebLocationID   |
      | <Brand> | <WebLocationID> |
    Then User sets hours of operation
      | HoursOfOperation   |
      | <HoursOfOperation> |
    And User configures contact details and email
      | BookingType   | ContactFlag   | EmailFlag   |
      | <BookingType> | <ContactFlag> | <EmailFlag> |
    When User configures the Rule Group
      | RuleGroupName  |
      | <RuleGroupName>|
    And User logs in to CaN application with "Admin" role
    #And User navigates to "System Settings" tab
    #And User clicks on "Feature Toggle" from left side panel
    #And User set Rule Engine "enable"
    And User navigates to "Call A Neighbor" tab
    When User selects the campaign
      | Brand   | DialedNumber   |
      | <Brand> | <DialedNumber> |
    And User enters the ZipCode
    And User enters the FirstName and LastName
    And User enters the notes as "<Notes>" and call type as "<CallType>"
    Then User submit the FollowUp request
      | Dispositions   | PoS   |
      | <Dispositions> | <PoS> |
    When User clicks on "Call History" from left side panel
    Then User should see notification details in CAN UI
      | BookingType   |
      | <BookingType> |
    Then User logs out of CaN application
    And Queue email validation for bulk processing
      | EmailValidation   |
      | <EmailValidation> |

    Examples:
      | Brand | WebLocationID | BookingType | ContactFlag | EmailFlag | HoursOfOperation | DialedNumber | CallType         | Notes                       | Dispositions        | PoS   | EmailValidation | RuleGroupName |
      | GUY   | 28275         | FollowUp    | true        | true      | BusinessHours    | 6037274711   | Office Follow Up | Aquatic and Pond Management | Office Follow Up    | GGPro | Success         | Automation    |
      | GUY   | 28275         | FollowUp    | true        | true      | AfterHours       | 6037274711   | Office Follow Up | Aquatic and Pond Management | Office Follow Up    | GGPro | Success         | Automation    |


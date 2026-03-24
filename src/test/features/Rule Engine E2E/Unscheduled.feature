@CaN_Rule_Engine_E2E @CaN_RE_UnscheduledService @flaky
Feature: This feature validates that the email is getting triggered or not after a call is placed for Lead

  @CaN_RE_Unscheduled_No_CampaignAssociated
  Scenario Outline: Create Lead from CaN for <Brand> with No Campaign associated and ContactConfigured as <ContactFlag> and EmailConfigured as <EmailFlag> flags and Operation as <HoursOfOperation>
  verify email notification
    Given User logs in to CES application with "Admin" role
    When User selects WebLocation
      | Brand   | WebLocationID   |
      | <Brand> | <WebLocationID> |
    Then User sets hours of operation
      | HoursOfOperation   |
      | <HoursOfOperation> |
    And User configures contact details and email
      | BookingType | ContactFlag   | EmailFlag   |
      | <BookingType> | <ContactFlag> | <EmailFlag> |
    When User configures the Rule Group
      | RuleGroupName   |
      | <RuleGroupName> |
    And User logs in to CaN application with "Admin" role
  #  And User navigates to "System Settings" tab
  #  And User clicks on "Feature Toggle" from left side panel
  #  And User set Rule Engine "enable"
    And User navigates to "Call A Neighbor" tab
    When User selects the new customer
    And User selects the brand
      | Brand   |
      | <Brand> |
    And User enters the ZipCode and UserName
    And User enters the notes as "<Notes>" and call type as "<CallType>"
    And User fill the customer details
      | Address   | Email   |
      | <Address> | <Email> |
    And User enters the below details in the Information page
      | PrimaryLeadSource   | SecondaryLeadSource   | CustomerType   | AdditonalServiceType   | AppointmentType   |
      | <PrimaryLeadSource> | <SecondaryLeadSource> | <CustomerType> | <AdditonalServiceType> | <AppointmentType> |
    And User generate quotes
    Then User submit the Lead from CaN
      | Dispositions   | PoS   |
      | <Dispositions> | <PoS> |
    Then User should see notification details in CAN UI
      | BookingType   |
      | <BookingType> |
    And User logs out of CaN application
    And Queue email validation for bulk processing
      | EmailValidation   |
      | <EmailValidation> |

    Examples:
      | Brand | WebLocationID | BookingType | ContactFlag | EmailFlag | HoursOfOperation | CallType    | AdditonalServiceType        | Notes                       | PrimaryLeadSource | SecondaryLeadSource | Address                             | Email           | CustomerType | AppointmentType | Dispositions        | PoS   | EmailValidation | RuleGroupName |
      | GUY   | 19656         | Unscheduled | true        | true      | BusinessHours    | New Service | Aquatic and Pond Management | Aquatic and Pond Management | Email             | DescriptionTre      | Capital Boulevard, Raleigh, NC, USA | guy@yopmail.com | Residential  |                 | Appointment Request | GGPro | Success         | Automation    |
      | GUY   | 19656         | Unscheduled | true        | true      | AfterHours       | New Service | Aquatic and Pond Management | Aquatic and Pond Management | Email             | DescriptionTre      | Capital Boulevard, Raleigh, NC, USA | guy@yopmail.com | Residential  |                 | Appointment Request | GGPro | Success         | Automation    |
      | GUY   | 19656         | Unscheduled | true        | false     | BusinessHours    | New Service | Aquatic and Pond Management | Aquatic and Pond Management | Email             | DescriptionTre      | Capital Boulevard, Raleigh, NC, USA | guy@yopmail.com | Residential  |                 | Appointment Request | GGPro | Fail            | NoRules       |
      | GUY   | 19656         | Unscheduled | true        | false     | AfterHours       | New Service | Aquatic and Pond Management | Aquatic and Pond Management | Email             | DescriptionTre      | Capital Boulevard, Raleigh, NC, USA | guy@yopmail.com | Residential  |                 | Appointment Request | GGPro | Fail            | NoRules       |
      | GUY   | 19656         | Unscheduled | false       | false     | BusinessHours    | New Service | Aquatic and Pond Management | Aquatic and Pond Management | Email             | DescriptionTre      | Capital Boulevard, Raleigh, NC, USA | guy@yopmail.com | Residential  |                 | Appointment Request | GGPro | Fail            | NoRules       |
      | GUY   | 19656         | Unscheduled | false       | false     | AfterHours       | New Service | Aquatic and Pond Management | Aquatic and Pond Management | Email             | DescriptionTre      | Capital Boulevard, Raleigh, NC, USA | guy@yopmail.com | Residential  |                 | Appointment Request | GGPro | Fail            | NoRules       |

  @CaN_RE_Unscheduled_POS_NotMatch
  Scenario Outline: Create a Lead for <Brand> where PoS <PoS> is not accepting request
    Given User logs in to CES application with "Admin" role
    When User configures the Rule Group
      | RuleGroupName  |
      | <RuleGroupName>|
    Given User logs in to CaN application with "Admin" role
  #  And User navigates to "System Settings" tab
  #  And User clicks on "Feature Toggle" from left side panel
  #  And User set Rule Engine "enable"
    And User navigates to "Call A Neighbor" tab
    When User selects the new customer
    And User selects the brand
      | Brand   |
      | <Brand> |
    And User enters the ZipCode and UserName
    And User enters the notes as "<Notes>" and call type as "<CallType>"
    And User fill the customer details
      | Address   | Email   |
      | <Address> | <Email> |
    And User enters the below details in the Information page
      | PrimaryLeadSource   | SecondaryLeadSource   | CustomerType   | AdditonalServiceType   | AppointmentType   |
      | <PrimaryLeadSource> | <SecondaryLeadSource> | <CustomerType> | <AdditonalServiceType> | <AppointmentType> |
    And User generate quotes
    Then User submit the Lead from CaN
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
      | Brand | BookingType | CallType    | AdditonalServiceType | Notes               | PrimaryLeadSource | SecondaryLeadSource | Address                             | Email           | CustomerType | AppointmentType | Dispositions           | PoS       | EmailValidation | RuleGroupName |
      | MRA   | Unscheduled | New Service | Dryer Vent Cleaning  | Dryer Vent Cleaning | Email             | DescriptionTre      | Capital Boulevard, Raleigh, NC, USA | mra@yopmail.com | Residential  | Interior        | Dispatch Fee / Minimum | SmartWare | Fail            | NoRules       |

  @CaN_RE_Unscheduled_CampaignAssociated
  Scenario Outline: Create Lead from CaN for <Brand> with Campaign associated and ContactConfigured as <ContactFlag> and EmailConfigured as <EmailFlag> flags and Operation as <HoursOfOperation>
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
  #  And User navigates to "System Settings" tab
  #  And User clicks on "Feature Toggle" from left side panel
  #  And User set Rule Engine "enable"
    And User navigates to "Call A Neighbor" tab
    When User selects the campaign
      | Brand   | DialedNumber   |
      | <Brand> | <DialedNumber> |
    And User enters the ZipCode and UserName
    And User enters the notes as "<Notes>" and call type as "<CallType>"
    And User fill the customer details
      | Address   | Email   |
      | <Address> | <Email> |
    And User enters the below details in the Information page
      | PrimaryLeadSource   | SecondaryLeadSource   | CustomerType   | AdditonalServiceType   | AppointmentType   |
      | <PrimaryLeadSource> | <SecondaryLeadSource> | <CustomerType> | <AdditonalServiceType> | <AppointmentType> |
    And User generate quotes
    Then User submit the Lead from CaN
      | Dispositions   | PoS   |
      | <Dispositions> | <PoS> |
    Then User should see notification details in CAN UI
      | BookingType   |
     | <BookingType> |
    And User logs out of CaN application
    And Queue email validation for bulk processing
      | EmailValidation   |
      | <EmailValidation> |

    Examples:
      | Brand | WebLocationID | BookingType | ContactFlag | EmailFlag | HoursOfOperation | DialedNumber | CallType    | AdditonalServiceType        | Notes                       | PrimaryLeadSource | SecondaryLeadSource | Address                             | Email           | CustomerType | AppointmentType | Dispositions        | PoS   | EmailValidation | RuleGroupName |
      | GUY   | 9107          | Unscheduled | true        | true      | BusinessHours    | 6039327646   | New Service | Aquatic and Pond Management | Aquatic and Pond Management | Email             | DescriptionTre      | Capital Boulevard, Raleigh, NC, USA | guy@yopmail.com | Residential  |                 | Appointment Request | GGPro | Success         | Automation    |
      | GUY   | 9107          | Unscheduled | true        | true      | AfterHours       | 6039327646   | New Service | Aquatic and Pond Management | Aquatic and Pond Management | Email             | DescriptionTre      | Capital Boulevard, Raleigh, NC, USA | guy@yopmail.com | Residential  |                 | Appointment Request | GGPro | Success         | Automation    |
      | GUY   | 9107          | Unscheduled | true        | false     | BusinessHours    | 6039327646   | New Service | Aquatic and Pond Management | Aquatic and Pond Management | Email             | DescriptionTre      | Capital Boulevard, Raleigh, NC, USA | guy@yopmail.com | Residential  |                 | Appointment Request | GGPro | Fail            | NoRules       |
      | GUY   | 9107          | Unscheduled | true        | false     | AfterHours       | 6039327646   | New Service | Aquatic and Pond Management | Aquatic and Pond Management | Email             | DescriptionTre      | Capital Boulevard, Raleigh, NC, USA | guy@yopmail.com | Residential  |                 | Appointment Request | GGPro | Fail            | NoRules       |

  @CaN_RE_Unscheduled_NoTime
  Scenario Outline: Create Lead from CaN for <Brand> with ContactConfigured as <ContactFlag> and EmailConfigured as <EmailFlag> and Operation as <HoursOfOperation> but against Blackout Date/No Time configured and verify email notification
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
    And User sets day as blackout date
    And User logs in to CaN application with "Admin" role
  #  And User navigates to "System Settings" tab
  #  And User clicks on "Feature Toggle" from left side panel
  #  And User set Rule Engine "enable"
    And User navigates to "Call A Neighbor" tab
    When User selects the new customer
    And User selects the brand
      | Brand   |
      | <Brand> |
    And User enters the ZipCode and UserName
    And User enters the notes as "<Notes>" and call type as "<CallType>"
    And User fill the customer details
      | Address   | Email   |
      | <Address> | <Email> |
    And User enters the below details in the Information page
      | PrimaryLeadSource   | SecondaryLeadSource   | CustomerType   | AdditonalServiceType   | AppointmentType   |
      | <PrimaryLeadSource> | <SecondaryLeadSource> | <CustomerType> | <AdditonalServiceType> | <AppointmentType> |
    And User generate quotes
    Then User submit the Lead from CaN
      | Dispositions   | PoS   |
      | <Dispositions> | <PoS> |
    Then User should see notification details in CAN UI
      | BookingType   |
      | <BookingType> |
    And User logs out of CaN application
    And Queue email validation for bulk processing
      | EmailValidation   |
      | <EmailValidation> |

    Examples:
      | Brand | WebLocationID | BookingType | ContactFlag | EmailFlag | HoursOfOperation | CallType    | AdditonalServiceType     | Notes                    | PrimaryLeadSource | SecondaryLeadSource | Address                             | Email           | CustomerType | AppointmentType | Dispositions                 | PoS  | EmailValidation | RuleGroupName |
      | FSP   | 9511          | Unscheduled | true        | true      | BusinessHours    | New Service | Acoustic Ceiling Removal | Acoustic Ceiling Removal | Email             | DescriptionTre      | Capital Boulevard, Raleigh, NC, USA | fsp@yopmail.com | Residential  | Interior        | Would Like to Think About It | Core | Success         | Automation    |
      | FSP   | 9511          | Unscheduled | true        | true      | AfterHours       | New Service | Acoustic Ceiling Removal | Acoustic Ceiling Removal | Email             | DescriptionTre      | Capital Boulevard, Raleigh, NC, USA | fsp@yopmail.com | Residential  | Interior        | Would Like to Think About It | Core | Success         | Automation    |


  @CaN_RE_Unscheduled_NoContact
  Scenario Outline: Create Lead from CaN for <Brand> with a franchise having no contact configured and verify no notification should get triggered
    Given User logs in to CES application with "Admin" role
    When User selects WebLocation and ensure there is no contact configured
      | Brand   | WebLocationID   |
      | <Brand> | <WebLocationID> |
    When User configures the Rule Group
      | RuleGroupName  |
      | <RuleGroupName>|
    And User logs in to CaN application with "Admin" role
  #  And User navigates to "System Settings" tab
  #  And User clicks on "Feature Toggle" from left side panel
  #  And User set Rule Engine "enable"
    And User navigates to "Call A Neighbor" tab
    When User selects the new customer
    And User selects the brand
      | Brand   |
      | <Brand> |
    And User enters the no-contacts ZipCode
    And User enters the FirstName and LastName
    And User enters the notes as "<Notes>" and call type as "<CallType>"
    And User fill the customer details
      | Address   | Email   |
      | <Address> | <Email> |
    And User enters the below details in the Information page
      | PrimaryLeadSource   | SecondaryLeadSource   | CustomerType   | AdditonalServiceType   | AppointmentType   |
      | <PrimaryLeadSource> | <SecondaryLeadSource> | <CustomerType> | <AdditonalServiceType> | <AppointmentType> |
    Then User submits the lead
    When User clicks on "Call History" from left side panel
    Then User should see notification details in CAN UI
      | BookingType   |
      | <BookingType> |
    #And User logs out of CaN application

    Examples:
      | Brand | WebLocationID | BookingType | CallType    | AdditonalServiceType | Notes           | PrimaryLeadSource | SecondaryLeadSource  | Address                             | Email           | CustomerType | AppointmentType | Dispositions                 | PoS      | RuleGroupName |
      | DVW   | 27716         | Unscheduled | New Service | Dryer Vent Repair    | Dryer Delinting | Email             | DescriptionTre       | Capital Boulevard, Raleigh, NC, USA | dvw@yopmail.com | Residential  |                 | Would Like to Think About It | Onverity | NoRules       |


  @CaN_RE_Unscheduled_Booking_NoCustomer
  Scenario Outline: Create a Lead from CaN for <Brand> without customer details and verify Email Notification for the same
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
  #  And User navigates to "System Settings" tab
  #  And User clicks on "Feature Toggle" from left side panel
  #  And User set Rule Engine "enable"
    And User navigates to "Call A Neighbor" tab
    When User selects the new customer
    And User selects the brand
      | Brand   |
      | <Brand> |
    And User enters the ZipCode and UserName
    Then User submits Lead without customer details
      | CallType   | Notes      | Dispositions   | PoS   |
      | <CallType> | <Notes>    | <Dispositions> | <PoS> |
    When User clicks on "Call History" from left side panel
    Then User should see notification details in CAN UI
      | BookingType   |
      | <BookingType> |
    And User logs out of CaN application

    Examples:
      | Brand | WebLocationID | BookingType | ContactFlag | EmailFlag | HoursOfOperation | CallType     | Notes                    | Dispositions                 | PoS  | RuleGroupName |
      | FSP   | 9511          | Unscheduled | true        | true      | BusinessHours    | New Service  | Acoustic Ceiling Removal | Would Like to Think About It | Core | NoRules    |


  @CaN_RE_Unscheduled_Outbound_Call
  Scenario Outline: Take an Outbound Call from CaN for <Brand> with Email Flag as <EmailFlag> in <HoursOfOperation> and submit lead and verify Email Notification for the same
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
  #  And User navigates to "System Settings" tab
   # And User clicks on "Feature Toggle" from left side panel
  #  And User set Rule Engine "enable"
    And User navigates to "Call A Neighbor" tab
    And User clicks on "Outbound Calls" from left side panel
    And User clicks on "New Outbound Call" button
    And User selects the brand
      | Brand   |
      | <Brand> |
    And User enters the ZipCode
    And User edits customer information
    And User enters the notes as "<Notes>" and call type as "<CallType>"
    And User fill the customer details
      | Address   | Email   |
      | <Address> | <Email> |
    And User enters the below details in the Information page
      | PrimaryLeadSource   | SecondaryLeadSource   | CustomerType   | AdditonalServiceType   | AppointmentType   |
      | <PrimaryLeadSource> | <SecondaryLeadSource> | <CustomerType> | <AdditonalServiceType> | <AppointmentType> |
    And User generate quotes
    Then User submit the Lead from CaN
      | Dispositions   | PoS   |
      | <Dispositions> | <PoS> |
    #When User clicks on "Call History" from left side panel
    Then User should see notification details in CAN UI
      | BookingType   |
      | <BookingType> |
    And User logs out of CaN application
    And Queue email validation for bulk processing
      | EmailValidation   |
      | <EmailValidation> |

    Examples:
      | Brand | WebLocationID | BookingType | ContactFlag | EmailFlag | HoursOfOperation | CallType    | AdditonalServiceType     | Notes                    | PrimaryLeadSource | SecondaryLeadSource | Address                             | Email           | CustomerType | AppointmentType | Dispositions                 | PoS  | EmailValidation | RuleGroupName |
      | FSP   | 9511          | Unscheduled | true        | true      | BusinessHours    | New Service | Acoustic Ceiling Removal | Acoustic Ceiling Removal | Email             | DescriptionTre      | Capital Boulevard, Raleigh, NC, USA | fsp@yopmail.com | Residential  | Interior        | Would Like to Think About It | Core | Success         | Automation    |
      | FSP   | 9511          | Unscheduled | true        | true      | AfterHours       | New Service | Acoustic Ceiling Removal | Acoustic Ceiling Removal | Email             | DescriptionTre      | Capital Boulevard, Raleigh, NC, USA | fsp@yopmail.com | Residential  | Interior        | Would Like to Think About It | Core | Success         | Automation    |
      | FSP   | 9511          | Unscheduled | true        | false     | BusinessHours    | New Service | Acoustic Ceiling Removal | Acoustic Ceiling Removal | Email             | DescriptionTre      | Capital Boulevard, Raleigh, NC, USA | fsp@yopmail.com | Residential  | Interior        | Would Like to Think About It | Core | Fail            | NoRules       |
      | FSP   | 9511          | Unscheduled | true        | false     | AfterHours       | New Service | Acoustic Ceiling Removal | Acoustic Ceiling Removal | Email             | DescriptionTre      | Capital Boulevard, Raleigh, NC, USA | fsp@yopmail.com | Residential  | Interior        | Would Like to Think About It | Core | Fail            | NoRules       |

  @CaN_RE_Unscheduled_Campaign_DiffZipCode
  Scenario Outline: Select a campaign for a Lead and submit it from CaN with a ZipCode outside of campaign for <Brand> and ContactConfigured as <ContactFlag> and EmailConfigured as <EmailFlag> flags and Operation as <HoursOfOperation>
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
  #  And User navigates to "System Settings" tab
  #  And User clicks on "Feature Toggle" from left side panel
  #  And User set Rule Engine "enable"
    And User navigates to "Call A Neighbor" tab
    When User selects the campaign
      | Brand   | DialedNumber   |
      | <Brand> | <DialedNumber> |
    And User enters the ZipCode
    And User enters the FirstName and LastName
    And User enters the notes as "<Notes>" and call type as "<CallType>"
    And User fill the customer details
      | Address   | Email   |
      | <Address> | <Email> |
    And User enters the below details in the Information page
      | PrimaryLeadSource   | SecondaryLeadSource   | CustomerType   | AdditonalServiceType   | AppointmentType   |
      | <PrimaryLeadSource> | <SecondaryLeadSource> | <CustomerType> | <AdditonalServiceType> | <AppointmentType> |
    And User generate quotes
    Then User submit the Lead from CaN
      | Dispositions   | PoS   |
      | <Dispositions> | <PoS> |
    Then User should see notification details in CAN UI
      | BookingType   |
      | <BookingType> |
    And User logs out of CaN application
    And Queue email validation for bulk processing
      | EmailValidation   |
      | <EmailValidation> |

    Examples:
      | Brand | WebLocationID | BookingType | ContactFlag | EmailFlag | HoursOfOperation | DialedNumber | CallType    | AdditonalServiceType        | Notes                       | PrimaryLeadSource | SecondaryLeadSource | Address                             | Email           | CustomerType | AppointmentType | Dispositions        | PoS   | EmailValidation | RuleGroupName |
      | GUY   | 19656         | Unscheduled | true        | true      | BusinessHours    | 6037274711   | New Service | Aquatic and Pond Management | Aquatic and Pond Management | Email             | DescriptionTre      | Capital Boulevard, Raleigh, NC, USA | guy@yopmail.com | Residential  |                 | Appointment Request | GGPro | Success         | Automation    |
      | GUY   | 19656         | Unscheduled | true        | true      | AfterHours       | 6037274711   | New Service | Aquatic and Pond Management | Aquatic and Pond Management | Email             | DescriptionTre      | Capital Boulevard, Raleigh, NC, USA | guy@yopmail.com | Residential  |                 | Appointment Request | GGPro | Success         | Automation    |
      | GUY   | 19656         | Unscheduled | true        | false     | BusinessHours    | 6037274711   | New Service | Aquatic and Pond Management | Aquatic and Pond Management | Email             | DescriptionTre      | Capital Boulevard, Raleigh, NC, USA | guy@yopmail.com | Residential  |                 | Appointment Request | GGPro | Fail            | NoRules       |
      | GUY   | 19656         | Unscheduled | true        | false     | AfterHours       | 6037274711   | New Service | Aquatic and Pond Management | Aquatic and Pond Management | Email             | DescriptionTre      | Capital Boulevard, Raleigh, NC, USA | guy@yopmail.com | Residential  |                 | Appointment Request | GGPro | Fail            | NoRules       |

  @CaN_RE_Unscheduled_CallQueue
  Scenario Outline: Take Call from Call Queue and create Lead for <Brand> with customer and verify email notification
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
  #  And User navigates to "System Settings" tab
   # And User clicks on "Feature Toggle" from left side panel
  #  And User set Rule Engine "enable"
    And User navigates to "Call A Neighbor" tab
    And User creates call queue for "<Brand>"
      | DialedNumber   |
      | <DialedNumber> |
    When User clicks on "Call Queue" from left side panel
    And User takes a call from Call Queue
    And User enters the FirstName and LastName
    And User enters the notes as "<Notes>" and call type as "<CallType>"
    And User fill the customer details
      | Address   | Email   |
      | <Address> | <Email> |
    And User enters the below details in the Information page
      | PrimaryLeadSource   | SecondaryLeadSource   | CustomerType   | AdditonalServiceType   | AppointmentType   |
      | <PrimaryLeadSource> | <SecondaryLeadSource> | <CustomerType> | <AdditonalServiceType> | <AppointmentType> |
    And User generate quotes
    Then User submit the Lead from CaN
      | Dispositions   | PoS   |
      | <Dispositions> | <PoS> |
    When User clicks on "Call History" from left side panel
    And User should see notification details in CAN UI
      | BookingType   |
      | <BookingType> |
    And User logs out of CaN application
    And Queue email validation for bulk processing
      | EmailValidation   |
      | <EmailValidation> |

    Examples:
      | Brand | WebLocationID | BookingType | ContactFlag | EmailFlag | HoursOfOperation | DialedNumber| CallType    | AdditonalServiceType | Notes           | PrimaryLeadSource | SecondaryLeadSource  | Address                             | Email           | CustomerType | AppointmentType | Dispositions                 | PoS      | EmailValidation | RuleGroupName |
      | DVW   | 27713         | Unscheduled | true        | true      | BusinessHours    | 8335871263  | New Service | Dryer Vent Repair    | Dryer Delinting | Email             | DescriptionTre       | Capital Boulevard, Raleigh, NC, USA | dvw@yopmail.com | Residential  |                 | Would Like to Think About It | Onverity | Success         | Automation    |
      | DVW   | 27713         | Unscheduled | true        | false     | BusinessHours    | 8335871263  | New Service | Dryer Vent Repair    | Dryer Delinting | Email             | DescriptionTre       | Capital Boulevard, Raleigh, NC, USA | dvw@yopmail.com | Residential  |                 | Would Like to Think About It | Onverity | Fail            | NoRules       |
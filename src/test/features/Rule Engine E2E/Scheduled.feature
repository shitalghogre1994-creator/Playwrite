@CaN_Rule_Engine_E2E @CaN_RE_ScheduledService @flaky
Feature: This feature validates that the email is getting triggered or not after a Scheduled Service call is placed, and the rule engine is enabled, provided every condition in the rule is satisfied

  @CaN_Schedule_Appointment_WhenNoContactConfigured
  Scenario Outline: Booking new appointment for <Brand> from CaN, for a zipcode with no contacts configured. Validate an error while booking an appointment, and also verify that email is not triggered
    Given User logs in to CES application with "Admin" role
    When User configures the Rule Group
      | RuleGroupName   |
      | <RuleGroupName> |
    Given User logs in to CaN application with "Admin" role
  #  When User set Rule Engine "enable"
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
    And User generate quotes
    And Get the callId from URL
    Then User selects the appointment
    Then User submit the Schedule for NoContacts configured from CaN
      | Dispositions   | PoS   |
      | <Dispositions> | <PoS> |
    Then Generate the subject line and validate that it is not present in the Notification section
    And User logs out of CaN application
    Given User has a valid access token
    Then User should not find the email in the target mailbox

    Examples:
      | Brand | CallType    | AdditonalServiceType     | Notes                    | PrimaryLeadSource | SecondaryLeadSource | Address                     | Email           | CustomerType | AppointmentType | Dispositions          | PoS  | RuleGroupName |
      | FSP   | New Service | Acoustic Ceiling Removal | Acoustic Ceiling Removal | Email             | DescriptionTre      | Capital Boulevard, Raleigh, | fsp@yopmail.com | Residential  | Interior        | Scheduled Appointment | Core | NoRules       |

  @CaN_RE_Scheduled_PoS_NotMatch
  Scenario Outline: Create a scheduled appointment for <Brand> where PoS <PoS> is not accepting request
    Given User logs in to CES application with "Admin" role
    When User configures the Rule Group
      | RuleGroupName   |
      | <RuleGroupName> |
    Given User logs in to CaN application with "Admin" role
 #   And User navigates to "System Settings" tab
  #  And User clicks on "Feature Toggle" from left side panel
   # And User set Rule Engine "enable"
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
    And User selects the appointment
    Then User submit the Schedule from CaN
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
      | Brand | BookingType | CallType    | AdditonalServiceType | Notes               | PrimaryLeadSource | SecondaryLeadSource | Address                     | Email           | CustomerType | AppointmentType | Dispositions          | PoS       | EmailValidation | RuleGroupName |
      | MRA   | Scheduled   | New Service | Dryer Vent Cleaning  | Dryer Vent Cleaning | Email             | DescriptionTre      | Capital Boulevard, Raleigh, | mra@yopmail.com | Residential  | Interior        | Scheduled Appointment | SmartWare | Fail            | NoRules       |


  @CaN_Schedule_Appointment_CallAssociatedWithACampaign_True
  Scenario Outline: Create Appointment from CaN for <Brand> which is associated with a Campaign - Yes and ContactConfigured as <ContactFlag> and EmailConfigured as <EmailFlag> flags and Operation as <HoursOfOperation> and verify email notification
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
      | RuleGroupName   |
      | <RuleGroupName> |
   # And User logs in to CaN application with "Admin" role
   # And User navigates to "System Settings" tab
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
    And User fill the customer details
      | Address   | Email   |
      | <Address> | <Email> |
    And User enters the below details in the Information page for a campaign
      | CustomerType   | ServiceType   | AppointmentType   |
      | <CustomerType> | <ServiceType> | <AppointmentType> |
    Then User selects the appointment
    Then User submit the Schedule from CaN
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
      | Brand | WebLocationID | BookingType | ContactFlag | EmailFlag | HoursOfOperation | CallType    | ServiceType                 | Notes                       | Address                     | Email           | CustomerType | AppointmentType | Dispositions          | PoS   | EmailValidation | DialedNumber | ZipCode | RuleGroupName |
      | GUY   | 19614         | Scheduled   | true        | true      | BusinessHours    | New Service | Aquatic and Pond Management | Aquatic and Pond Management | Capital Boulevard, Raleigh, | guy@yopmail.com | Residential  |                 | Scheduled Appointment | GGPro | Success         | 9193724622   | 45224   | Automation    |

  @CaN_RE_Scheduled_No_CampaignAssociated
  Scenario Outline: Create Appointment from CaN for <Brand> with No Campaign associated and ContactConfigured as <ContactFlag> and EmailConfigured as <EmailFlag> flags and Operation as <HoursOfOperation> and verify email notification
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
      | RuleGroupName   |
      | <RuleGroupName> |
    And User logs in to CaN application with "Admin" role
 #   And User navigates to "System Settings" tab
  #  And User clicks on "Feature Toggle" from left side panel
   # And User set Rule Engine "enable"
    And User set Service Item Bundles "enable"
    And User navigates to "Call A Neighbor" tab
    When User selects the new customer
    And User selects the brand
      | Brand   |
      | <Brand> |
    And User enters the ZipCode
    And User enters the notes as "<Notes>" and call type as "<CallType>"
    And User fill the customer details
      | Address   | Email   |
      | <Address> | <Email> |
    And User enters the below details in the Information page
      | PrimaryLeadSource   | SecondaryLeadSource   | CustomerType   | AdditonalServiceType   | AppointmentType   |
      | <PrimaryLeadSource> | <SecondaryLeadSource> | <CustomerType> | <AdditonalServiceType> | <AppointmentType> |
    And User generate quotes
    Then User selects the appointment
    Then User submit the Schedule from CaN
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
      | Brand | WebLocationID | HoursOfOperation | BookingType | ContactFlag | EmailFlag | CallType    | AdditonalServiceType | Notes       | PrimaryLeadSource | SecondaryLeadSource | Address                     | Email           | CustomerType | AppointmentType | Dispositions     | PoS       | EmailValidation | RuleGroupName |
      | MOJ   | 22728         | BusinessHours    | Scheduled   | true        | true      | New Service | Fly Control          | Fly Control | Email             | DescriptionTre      | Capital Boulevard, Raleigh, | moj@yopmail.com | Commercial   |                 | Customer Sign Up | ServSuite | Success         | Automation    |
      | MOJ   | 22728         | AfterHours       | Scheduled   | true        | true      | New Service | Fly Control          | Fly Control | Email             | DescriptionTre      | Capital Boulevard, Raleigh, | moj@yopmail.com | Commercial   |                 | Customer Sign Up | ServSuite | Success         | Automation    |
      | MOJ   | 22728         | BusinessHours    | Scheduled   | true        | false     | New Service | Fly Control          | Fly Control | Email             | DescriptionTre      | Capital Boulevard, Raleigh, | moj@yopmail.com | Commercial   |                 | Customer Sign Up | ServSuite | Fail            | NoRules       |
      | MOJ   | 22728         | AfterHours       | Scheduled   | true        | false     | New Service | Fly Control          | Fly Control | Email             | DescriptionTre      | Capital Boulevard, Raleigh, | moj@yopmail.com | Commercial   |                 | Customer Sign Up | ServSuite | Fail            | NoRules       |

  @CaN_RE_Scheduled_CampaignAssociated_Yes_ContactsConfigured_No
  Scenario Outline: Create Appointment from CaN for <Brand> which is associated with a Campaign - Yes and ContactConfigured as <ContactFlag> and EmailConfigured as <EmailFlag> flags and Operation as <HoursOfOperation> and verify email notification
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
      | RuleGroupName   |
      | <RuleGroupName> |
    And User logs in to CaN application with "Admin" role
  #  And User navigates to "System Settings" tab
   # And User clicks on "Feature Toggle" from left side panel
   # And User set Rule Engine "enable"
    And User navigates to "Call A Neighbor" tab
    When User selects the campaign
      | Brand   | DialedNumber   |
      | <Brand> | <DialedNumber> |
    And User enters the campaign ZipCode
      | ZipCode   |
      | <ZipCode> |
    And User enters the FirstName and LastName
    And User enters the notes as "<Notes>" and call type as "<CallType>"
    And User fill the customer details
      | Address   | Email   |
      | <Address> | <Email> |
    And User enters the below details in the Information page for a campaign
      | CustomerType   | ServiceType   | AppointmentType   |
      | <CustomerType> | <ServiceType> | <AppointmentType> |
    Then User selects the appointment
    Then User submit the Schedule from CaN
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
      | Brand | WebLocationID | BookingType | ContactFlag | EmailFlag | HoursOfOperation | CallType    | ServiceType                 | Notes                       | Address                     | Email           | CustomerType | AppointmentType | Dispositions          | PoS   | EmailValidation | DialedNumber | ZipCode | RuleGroupName |
      | GUY   | 19614         | Scheduled   | true        | false     | BusinessHours    | New Service | Aquatic and Pond Management | Aquatic and Pond Management | Capital Boulevard, Raleigh, | guy@yopmail.com | Residential  |                 | Scheduled Appointment | GGPro | Fail            | 9193724622   | 45224   | NoRules       |
      | GUY   | 19614         | Scheduled   | true        | false     | AfterHours       | New Service | Aquatic and Pond Management | Aquatic and Pond Management | Capital Boulevard, Raleigh, | guy@yopmail.com | Residential  |                 | Scheduled Appointment | GGPro | Fail            | 9193724622   | 45224   | NoRules       |
      | GUY   | 19614         | Scheduled   | true        | true      | AfterHours       | New Service | Aquatic and Pond Management | Aquatic and Pond Management | Capital Boulevard, Raleigh, | guy@yopmail.com | Residential  |                 | Scheduled Appointment | GGPro | Success         | 9193724622   | 45224   | Automation    |

  @CaN_Schedule_Appointment_RE_CampaignAssociated_No_BrandExcludedInRule
  Scenario Outline: Booking new appointment for <Brand> from CaN, which is not associated with a Campaign, and brand not included in the Rule For Scheduled Service, validate that Rule does not match and email is NOT triggered
    Given User logs in to CES application with "Admin" role
    When User configures the Rule Group
      | RuleGroupName   |
      | <RuleGroupName> |
    Given User logs in to CaN application with "Admin" role
#    When User set Rule Engine "enable"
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
    And Get the callId from URL
    Then User selects the appointment
    Then User submit the Schedule from CaN
      | Dispositions   | PoS   |
      | <Dispositions> | <PoS> |
    Then Generate the subject line and validate that it is not present in the Notification section
    And User logs out of CaN application
    Given User has a valid access token
    Then User should not find the email in the target mailbox

    Examples:
      | Brand | CallType    | AdditonalServiceType | Notes                 | PrimaryLeadSource | SecondaryLeadSource | Address                     | Email           | CustomerType | AppointmentType | Dispositions          | PoS       | RuleGroupName |
      | MRA   | New Service | Dryer Vent Cleaning  | MRA fixing Appliances | Email             | DescriptionTre      | Capital Boulevard, Raleigh, | mra@yopmail.com | Residential  | Interior        | Scheduled Appointment | SmartWare | NoRules       |

  @CaN_Schedule_Appointment_RE_CallIncludesDispositionOfLeadOnly_False
  Scenario Outline: Booking new appointment for <Brand> from CaN, which has Call Includes disposition of Lead as false, validate that Rule Matches and email is sent out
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
      | RuleGroupName   |
      | <RuleGroupName> |
    Given User logs in to CaN application with "Admin" role
 #   When User set Rule Engine "enable"
    When User selects the new customer
    And User selects the brand
      | Brand   |
      | <Brand> |
    And User enters the ZipCode and UserName
    And User enters the notes as "<Notes>" and call type as "<CallType>"
    And User enters the below details in the Information page
      | PrimaryLeadSource   | SecondaryLeadSource   | CustomerType   | AdditonalServiceType   | AppointmentType   | Address   | Email   |
      | <PrimaryLeadSource> | <SecondaryLeadSource> | <CustomerType> | <AdditonalServiceType> | <AppointmentType> | <Address> | <Email> |
    And Get the callId from URL
    Then User selects the appointment
    Then User submit the Schedule from CaN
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
      | Brand | CallType    | AdditonalServiceType | Notes          | PrimaryLeadSource | SecondaryLeadSource | Address                     | Email           | CustomerType | AppointmentType | Dispositions          | PoS          | BookingType | EmailValidation | ContactFlag | EmailFlag | WebLocationID | HoursOfOperation | RuleGroupName |
      | ASV   | New Service | Dryer Vent Cleaning  | ASV Appliances | Email             | DescriptionTre      | Capital Boulevard, Raleigh, | asv@yopmail.com | Residential  | Interior        | Scheduled Appointment | ServiceTitan | Scheduled   | Success         | true        | true      | 10435         | BusinessHours    | Automation    |

  @CaN_Schedule_Appointment_RE_CallIncludesDispositionOfLeadOnly_True
  Scenario Outline: Booking new appointment for <Brand> from CaN (Lead flow), which has Call Includes disposition of Lead as true, validate that Rule Matches and email is sent out for an Appointment not made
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
      | RuleGroupName   |
      | <RuleGroupName> |
    Given User logs in to CaN application with "Admin" role
  #  When User set Rule Engine "enable"
    When User selects the new customer
    And User selects the brand
      | Brand   |
      | <Brand> |
    And User enters the ZipCode and UserName
    And User enters the notes as "<Notes>" and call type as "<CallType>"
    And User enters the below details in the Information page
      | PrimaryLeadSource   | SecondaryLeadSource   | CustomerType   | AdditonalServiceType   | AppointmentType   | Address   | Email   |
      | <PrimaryLeadSource> | <SecondaryLeadSource> | <CustomerType> | <AdditonalServiceType> | <AppointmentType> | <Address> | <Email> |
    And Get the callId from URL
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
      | Brand | CallType    | AdditonalServiceType | Notes          | PrimaryLeadSource | SecondaryLeadSource | Address                     | Email           | CustomerType | AppointmentType | Dispositions                          | PoS          | BookingType | ContactFlag | EmailFlag | WebLocationID | HoursOfOperation | RuleGroupName    |
      | ASV   | New Service | Dryer Vent Cleaning  | ASV Appliances | Email             | DescriptionTre      | Capital Boulevard, Raleigh, | asv@yopmail.com | Residential  | Interior        | Appointment Date / Time Not Available | ServiceTitan | Scheduled   | true        | true      | 19536         | BusinessHours    | AutoFollowTempUp |

  @CaN_RE_Scheduled_Outbound_Call
  Scenario Outline: Take an Outbound Call from CaN for <Brand> and EmailConfigured as <EmailFlag> in <HoursOfOperation> and add slot for appointment and verify Email Notification for the same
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
      | RuleGroupName   |
      | <RuleGroupName> |
    And User logs in to CaN application with "Admin" role
  #  And User navigates to "System Settings" tab
  #  And User clicks on "Feature Toggle" from left side panel
   # And User set Rule Engine "enable"
    And User navigates to "Call A Neighbor" tab
    And User clicks on "Outbound Calls" from left side panel
    And User clicks on "New Outbound Call" button
    And User selects the brand for Outbound Call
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
    Then User selects the appointment
    And User submit the Schedule from CaN
      | Dispositions   | PoS   |
      | <Dispositions> | <PoS> |
    When User clicks on "Call History" from left side panel
    Then User should see notification details in CAN UI
      | BookingType   |
      | <BookingType> |
    And User logs out of CaN application
    And Queue email validation for bulk processing
      | EmailValidation   |
      | <EmailValidation> |

    Examples:
      | Brand | WebLocationID | BookingType | ContactFlag | EmailFlag | HoursOfOperation | CallType    | AdditonalServiceType     | Notes                    | PrimaryLeadSource | SecondaryLeadSource | Address                     | Email           | CustomerType | AppointmentType | Dispositions          | PoS  | EmailValidation | RuleGroupName |
      | FSP   | 9511          | Scheduled   | true        | true      | BusinessHours    | New Service | Acoustic Ceiling Removal | Acoustic Ceiling Removal | Email             | DescriptionTre      | Capital Boulevard, Raleigh, | fsp@yopmail.com | Residential  | Interior        | Scheduled Appointment | Core | Success         | Automation    |
      | FSP   | 9511          | Scheduled   | true        | true      | AfterHours       | New Service | Acoustic Ceiling Removal | Acoustic Ceiling Removal | Email             | DescriptionTre      | Capital Boulevard, Raleigh, | fsp@yopmail.com | Residential  | Interior        | Scheduled Appointment | Core | Success         | Automation    |
      | FSP   | 9511          | Scheduled   | true        | false     | BusinessHours    | New Service | Acoustic Ceiling Removal | Acoustic Ceiling Removal | Email             | DescriptionTre      | Capital Boulevard, Raleigh, | fsp@yopmail.com | Residential  | Interior        | Scheduled Appointment | Core | Fail            | NoRules       |
      | FSP   | 9511          | Scheduled   | true        | false     | AfterHours       | New Service | Acoustic Ceiling Removal | Acoustic Ceiling Removal | Email             | DescriptionTre      | Capital Boulevard, Raleigh, | fsp@yopmail.com | Residential  | Interior        | Scheduled Appointment | Core | Fail            | NoRules       |

  @CaN_RE_Scheduled_Campaign_DiffZipCode
  Scenario Outline: Select a campaign for an Appointment and submit it from CaN with a ZipCode outside of campaign for <Brand> and ContactConfigured as <ContactFlag> and EmailConfigured as <EmailFlag> flags and Operation as <HoursOfOperation>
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
      | RuleGroupName   |
      | <RuleGroupName> |
    And User logs in to CaN application with "Admin" role
  #  And User navigates to "System Settings" tab
   # And User clicks on "Feature Toggle" from left side panel
    #And User set Rule Engine "enable"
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
    And User selects the appointment
    Then User submit the Schedule from CaN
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
      | Brand | WebLocationID | BookingType | ContactFlag | EmailFlag | HoursOfOperation | DialedNumber | CallType    | AdditonalServiceType        | Notes                       | PrimaryLeadSource | SecondaryLeadSource | Address                     | Email           | CustomerType | AppointmentType | Dispositions          | PoS   | EmailValidation | RuleGroupName |
      | GUY   | 9107          | Scheduled   | true        | true      | BusinessHours    | 6037274711   | New Service | Aquatic and Pond Management | Aquatic and Pond Management | Email             | DescriptionTre      | Capital Boulevard, Raleigh, | guy@yopmail.com | Residential  |                 | Scheduled Appointment | GGPro | Success         | Automation    |
      | GUY   | 9107          | Scheduled   | true        | false     | BusinessHours    | 6037274711   | New Service | Aquatic and Pond Management | Aquatic and Pond Management | Email             | DescriptionTre      | Capital Boulevard, Raleigh, | guy@yopmail.com | Residential  |                 | Scheduled Appointment | GGPro | Fail            | NoRules       |
      | GUY   | 9107          | Scheduled   | true        | true      | AfterHours       | 6037274711   | New Service | Aquatic and Pond Management | Aquatic and Pond Management | Email             | DescriptionTre      | Capital Boulevard, Raleigh, | guy@yopmail.com | Residential  |                 | Scheduled Appointment | GGPro | Success         | Automation    |
      | GUY   | 9107          | Scheduled   | true        | false     | AfterHours       | 6037274711   | New Service | Aquatic and Pond Management | Aquatic and Pond Management | Email             | DescriptionTre      | Capital Boulevard, Raleigh, | guy@yopmail.com | Residential  |                 | Scheduled Appointment | GGPro | Fail            | NoRules       |

  @CaN_RE_Scheduled_EmergencyCall
  Scenario Outline: Create an Emergency call request from CaN for <Brand>, which has ContactConfigured as <ContactFlag> and EmailConfigured as <EmailFlag> flags and Operation as <HoursOfOperation> and verify email notification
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
      | RuleGroupName   |
      | <RuleGroupName> |
    And User logs in to CaN application with "Admin" role
  #  And User navigates to "System Settings" tab
   # And User clicks on "Feature Toggle" from left side panel
    #And User set Rule Engine "enable"
    And User navigates to "Call A Neighbor" tab
    When User selects the new customer
    And User selects the brand
      | Brand   |
      | <Brand> |
    And User enters the campaign ZipCode
      | ZipCode   |
      | <ZipCode> |
    #And User enters the FirstName and LastName
    And User enters the notes as "<Notes>" and call type as "<CallType>"
    And User fill the customer details
      | Address   | Email   |
      | <Address> | <Email> |
    And User enters the below details in the information page and submits appointment
      | PrimaryLeadSource   | CustomerType   | AppointmentType   | Dispositions   | PoS   | ServiceType   |
      | <PrimaryLeadSource> | <CustomerType> | <AppointmentType> | <Dispositions> | <PoS> | <ServiceType> |
    And User selects the appointment
    Then User submit the Schedule from CaN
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
      | Brand | WebLocationID | HoursOfOperation | BookingType | ContactFlag | EmailFlag | CallType  | Notes       | PrimaryLeadSource | Address                     | Email           | CustomerType | AppointmentType | Dispositions          | PoS          | EmailValidation | ZipCode | ServiceType                    | RuleGroupName |
      | MRR   | 9120          | BusinessHours    | Emergency   | true        | false     | Emergency | Fly Control | Email             | Capital Boulevard, Raleigh, | moj@yopmail.com | Commercial   |                 | Scheduled Appointment | ServiceTitan | Fail            | 76712   | Bathtub Repair and Replacement | NoRules       |
      | MRR   | 9120          | AfterHours       | Emergency   | true        | false     | Emergency | Fly Control | Email             | Capital Boulevard, Raleigh, | moj@yopmail.com | Commercial   |                 | Scheduled Appointment | ServiceTitan | Fail            | 76712   | Bathtub Repair and Replacement | NoRules       |
      | MRR   | 9120          | BusinessHours    | Emergency   | true        | true      | Emergency | Fly Control | Email             | Capital Boulevard, Raleigh, | moj@yopmail.com | Commercial   |                 | Scheduled Appointment | ServiceTitan | Success         | 76712   | Bathtub Repair and Replacement | Automation    |
      | MRR   | 9120          | AfterHours       | Emergency   | true        | true      | Emergency | Fly Control | Email             | Capital Boulevard, Raleigh, | moj@yopmail.com | Commercial   |                 | Scheduled Appointment | ServiceTitan | Success         | 76712   | Bathtub Repair and Replacement | Automation    |

  @CaN_RE_Scheduled_CallQueue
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
      | RuleGroupName   |
      | <RuleGroupName> |
    And User logs in to CaN application with "Admin" role
   # And User navigates to "System Settings" tab
    #And User clicks on "Feature Toggle" from left side panel
    #And User set Rule Engine "enable"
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
    And User selects the appointment
    Then User submit the Schedule from CaN
      | Dispositions   | PoS   |
      | <Dispositions> | <PoS> |
    When User clicks on "Call History" from left side panel
    Then User should see notification details in CAN UI
      | BookingType   |
      | <BookingType> |
    And User logs out of CaN application
    And Queue email validation for bulk processing
      | EmailValidation   |
      | <EmailValidation> |

    Examples:
      | Brand | WebLocationID | BookingType | ContactFlag | EmailFlag | HoursOfOperation | DialedNumber | CallType    | AdditonalServiceType | Notes           | PrimaryLeadSource | SecondaryLeadSource | Address                     | Email           | CustomerType | AppointmentType | Dispositions          | PoS      | EmailValidation | RuleGroupName |
      | DVW   | 27713         | Unscheduled | true        | true      | BusinessHours    | 8335871263   | New Service | Dryer Vent Repair    | Dryer Delinting | Email             | DescriptionTre      | Capital Boulevard, Raleigh, | dvw@yopmail.com | Residential  |                 | Scheduled Appointment | Onverity | Success         | Automation    |
      | DVW   | 27713         | Unscheduled | true        | false     | BusinessHours    | 8335871263   | New Service | Dryer Vent Repair    | Dryer Delinting | Email             | DescriptionTre      | Capital Boulevard, Raleigh, | dvw@yopmail.com | Residential  |                 | Scheduled Appointment | Onverity | Fail            | NoRules       |

  @CaN_RE_Scheduled_OptInOptions
  Scenario Outline: Place a call for scheduled service for <Brand>, when an appointment is not made and disposition is Not in Service Area, and When Opt in Option is <OutOfAreaNotification>, and validate email notification
    Given User logs in to CES application with "Admin" role
    When User configures the Rule Group
      | RuleGroupName   |
      | <RuleGroupName> |
    Given User logs in to CES application with "Admin" role
    When User sets opt-in options with optInForOutOfAreaNotification
      | OutOfAreaNotification   |
      | <OutOfAreaNotification> |
    And User logs in to CaN application with "Admin" role
   # And User navigates to "System Settings" tab
    #And User clicks on "Feature Toggle" from left side panel
    #And User set Rule Engine "enable"
    And User navigates to "Call A Neighbor" tab
    When User selects the campaign
      | Brand   | DialedNumber   |
      | <Brand> | <DialedNumber> |
    And User enters the campaign ZipCode
      | ZipCode   |
      | <ZipCode> |
    And User enters the FirstName and LastName
    And User enters the notes and call type for End Call
      | Notes   | CallType   |
      | <Notes> | <CallType> |
    Then User selects disposition and submits for End Call
      | Dispositions   |
      | <Dispositions> |
    And Get the callId from URL
    And Validate no email is present in the UI notification section
    Then User logs out of CaN application

    Examples:
      | Brand | DialedNumber | CallType    | Notes                       | Dispositions        | OutOfAreaNotification | ZipCode | RuleGroupName |
      | GUY   | 3372140125   | New Service | Aquatic and Pond Management | Not in Service Area | false                 | 60630   | NoRules       |


  @CaN_RE_Scheduled_OptInOptionsTrue
  Scenario Outline: Place a call for scheduled service for <Brand>, when an appointment is not made and disposition is Not in Service Area, and When Opt in Option is true, and validate email notification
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
      | RuleGroupName   |
      | <RuleGroupName> |
    When User sets opt-in options with optInForOutOfAreaNotification
      | OutOfAreaNotification   |
      | <OutOfAreaNotification> |
    And User logs in to CaN application with "Admin" role
      # And User navigates to "System Settings" tab
    #And User clicks on "Feature Toggle" from left side panel
    #And User set Rule Engine "enable"
    And User navigates to "Call A Neighbor" tab
    When User selects the campaign
      | Brand   | DialedNumber   |
      | <Brand> | <DialedNumber> |
    And User enters the campaign ZipCode
      | ZipCode   |
      | <ZipCode> |
    And User enters the FirstName and LastName
    And User enters the notes and call type for End Call
      | Notes   | CallType   |
      | <Notes> | <CallType> |
    Then User selects disposition and submits for End Call
      | Dispositions   |
      | <Dispositions> |
    Then User should see notification details in CAN UI
      | BookingType   |
      | <BookingType> |
    And User logs out of CaN application
    And Queue email validation for bulk processing
      | EmailValidation   |
      | <EmailValidation> |

    Examples:
      | Brand | DialedNumber | CallType    | Notes                       | Dispositions        | OutOfAreaNotification | ZipCode | EmailValidation | BookingType | WebLocationID | HoursOfOperation | BookingType | ContactFlag | EmailFlag | RuleGroupName |
      | GUY   | 3372140125   | New Service | Aquatic and Pond Management | Not in Service Area | true                  | 60630   | Success         | Unscheduled | 18588         | BusinessHours    | Unscheduled | true        | true      | Automation    |

  @CaN_RE_Scheduled_Franchise_Associated_with_Campaign_False
  Scenario Outline: Create a call for <Brand>, which is associated with a campaign and has Franchise Associated with a Campaign checkbox enabled in the Rule validate that email is sent to the Franchise_Associated_with_Campaign contact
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
      | RuleGroupName   |
      | <RuleGroupName> |
    Given User logs in to CaN application with "Admin" role
    When User selects the campaign
      | Brand   | DialedNumber   |
      | <Brand> | <DialedNumber> |
    And User enters the campaign ZipCode
      | ZipCode   |
      | <ZipCode> |
    And User enters the FirstName and LastName
    And User enters the notes as "<Notes>" and call type as "<CallType>"
    And User enters the below details in the Information page
      | PrimaryLeadSource   | SecondaryLeadSource   | CustomerType   | AdditonalServiceType   | AppointmentType   | Address   | Email   |
      | <PrimaryLeadSource> | <SecondaryLeadSource> | <CustomerType> | <AdditonalServiceType> | <AppointmentType> | <Address> | <Email> |
    And User generate quotes
    Then User selects the appointment
    Then User submit the Schedule from CaN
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
      | Brand | CallType    | AdditonalServiceType | Notes             | PrimaryLeadSource | SecondaryLeadSource | Address                     | Email           | CustomerType | AppointmentType | Dispositions          | PoS          | DialedNumber | ZipCode | WebLocationID | BookingType | ContactFlag | EmailFlag | HoursOfOperation | EmailValidation | RuleGroupName |
      | ASV   | New Service | Air Duct Cleaning    | Air Duct Cleaning | Email             | DescriptionTre      | Capital Boulevard, Raleigh, | asv@yopmail.com | Residential  |                 | Scheduled Appointment | ServiceTitan | 9880041780   | 44667   | 30072         | Scheduled   | true        | true      | BusinessHours    | Success         | Automation    |

  @CaN_RE_Scheduled_Franchise_Associated_with_Campaign_True
  Scenario Outline: Create a call for <Brand>, which is associated with a campaign and has Franchise Associated with a Campaign checkbox enabled in the Rule validate that email is sent to the Franchise_Associated_with_Campaign contact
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
      | RuleGroupName   |
      | <RuleGroupName> |
    Given User logs in to CaN application with "Admin" role
    When User selects the campaign
      | Brand   | DialedNumber   |
      | <Brand> | <DialedNumber> |
    And User enters the campaign ZipCode
      | ZipCode   |
      | <ZipCode> |
    And User enters the FirstName and LastName
    And User enters the notes as "<Notes>" and call type as "<CallType>"
    And User enters the below details in the Information page
      | PrimaryLeadSource   | SecondaryLeadSource   | CustomerType   | AdditonalServiceType   | AppointmentType   | Address   | Email   |
      | <PrimaryLeadSource> | <SecondaryLeadSource> | <CustomerType> | <AdditonalServiceType> | <AppointmentType> | <Address> | <Email> |
    And User generate quotes
    Then User selects the appointment
    Then User submit the Schedule from CaN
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
      | Brand | CallType    | AdditonalServiceType | Notes             | PrimaryLeadSource | SecondaryLeadSource | Address                     | Email           | CustomerType | AppointmentType | Dispositions          | PoS          | DialedNumber | ZipCode | WebLocationID | BookingType | ContactFlag | EmailFlag | HoursOfOperation | EmailValidation | RuleGroupName |
      | ASV   | New Service | Air Duct Cleaning    | Air Duct Cleaning | Email             | DescriptionTre      | Capital Boulevard, Raleigh, | asv@yopmail.com | Residential  |                 | Scheduled Appointment | ServiceTitan | 9880041780   | 78703   | 10435         | Scheduled   | true        | true      | BusinessHours    | Success         | Automation    |

  @CaN_Schedule_Appointment_NotTheSameDay
  Scenario Outline: Booking new appointment for <Brand> from CaN which has appointment made not on the same day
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
      | RuleGroupName   |
      | <RuleGroupName> |
    Given User logs in to CaN application with "Admin" role
 #   When User set Rule Engine "enable"
    When User selects the new customer
    And User selects the brand
      | Brand   |
      | <Brand> |
    And User enters the ZipCode
    And User enters the FirstName and LastName
    And User enters the notes as "<Notes>" and call type as "<CallType>"
    And User enters the below details in the Information page
      | PrimaryLeadSource   | SecondaryLeadSource   | CustomerType   | AdditonalServiceType   | AppointmentType   | Address   | Email   |
      | <PrimaryLeadSource> | <SecondaryLeadSource> | <CustomerType> | <AdditonalServiceType> | <AppointmentType> | <Address> | <Email> |
    And Get the callId from URL
    Then User selects the appointment
    Then User submit the Schedule from CaN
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
      | Brand | CallType    | AdditonalServiceType | Notes          | PrimaryLeadSource | SecondaryLeadSource | Address                     | Email           | CustomerType | AppointmentType | Dispositions          | PoS          | BookingType | EmailValidation | ContactFlag | EmailFlag | WebLocationID | HoursOfOperation | RuleGroupName |
      | ASV   | New Service | Dryer Vent Cleaning  | ASV Appliances | Email             | DescriptionTre      | Capital Boulevard, Raleigh, | asv@yopmail.com | Residential  | Interior        | Scheduled Appointment | ServiceTitan | Scheduled   | Success         | true        | true      | 19536         | BusinessHours    | Automation    |

  @CaN_RE_TemplateChange
  Scenario Outline: Create a Follow Up Request for <Brand> use the updated template version, validate rule is matched and an email notification is triggered
    Given User logs in to CES application with "Admin" role
    When User selects WebLocation
      | Brand   | WebLocation   | WebLocationID   |
      | <Brand> | <WebLocation> | <WebLocationID> |
    Then User sets hours of operation
      | HoursOfOperation   |
      | <HoursOfOperation> |
    And User configures contact details and email
      | BookingType   | ContactFlag   | EmailFlag   |
      | <BookingType> | <ContactFlag> | <EmailFlag> |
    When User configures the Rule Group
      | RuleGroupName   |
      | <RuleGroupName> |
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
    And User fill the following detail
      | FirstName | LeadFlowAutoCaN |
      | LastName  | <Brand>CaN      |
    Then User submit the FollowUp request
      | Dispositions   | PoS   |
      | <Dispositions> | <PoS> |
    Then User should see the subject line with the updated template
      | BookingType   |
      | <BookingType> |
    And User navigates to "Call A Neighbor" tab
    Then User should see notification details in CAN UI
      | BookingType   |
      | <BookingType> |
    Then User logs out of CaN application
    And Queue email validation for bulk processing
      | EmailValidation   |
      | <EmailValidation> |

    Examples:
      | Brand | WebLocationID | HoursOfOperation | BookingType | ContactFlag | EmailFlag | CallType         | Notes               | Dispositions     | PoS           | EmailValidation | RuleGroupName    |
      | DVW   | 27661         | BusinessHours    | FollowUp    | true        | true      | Office Follow Up | Dryer Vent Cleaning | Office Follow Up | FSM - Release | Success         | AutoFollowTempUp |


  @CaN_RE_Scheduled_MoJ_NoBundleEnabled
  Scenario Outline: Create Appointment from CaN for <Brand> which has bundle disabled and EmailConfigured as <EmailFlag> flags and Operation as <HoursOfOperation> and verify email notification
    Given User logs in to CES application with "Admin" role
    When User selects WebLocation
      | Brand   | WebLocation   | WebLocationID   |
      | <Brand> | <WebLocation> | <WebLocationID> |
    Then User sets hours of operation
      | HoursOfOperation   |
      | <HoursOfOperation> |
    And User configures contact details and email
      | BookingType   | ContactFlag   | EmailFlag   |
      | <BookingType> | <ContactFlag> | <EmailFlag> |
    When User configures the Rule Group
      | RuleGroupName   |
      | <RuleGroupName> |
    And User logs in to CaN application with "Admin" role
  #  And User navigates to "System Settings" tab
  #  And User clicks on "Feature Toggle" from left side panel
  #  And User set Rule Engine "enable"
    And User set Service Item Bundles "disable"
    And User navigates to "Call A Neighbor" tab
    When User selects the new customer
    And User selects the brand
      | Brand   |
      | <Brand> |
    And User enters the ZipCode
    And User enters the notes as "<Notes>" and call type as "<CallType>"
    And User fill the customer details
      | Address   | Email   |
      | <Address> | <Email> |
    And User enters the below details in the Information page
      | PrimaryLeadSource   | SecondaryLeadSource   | CustomerType   | AdditonalServiceType   | AppointmentType   |
      | <PrimaryLeadSource> | <SecondaryLeadSource> | <CustomerType> | <AdditonalServiceType> | <AppointmentType> |
    Then User clicks on the appointment button
    Then User selects the appointment
    Then User submit the Schedule from CaN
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
      | Brand | WebLocationID | HoursOfOperation | BookingType | ContactFlag | EmailFlag | CallType    | AdditonalServiceType | Notes       | PrimaryLeadSource | SecondaryLeadSource | Address                     | Email           | CustomerType | AppointmentType | Dispositions     | PoS       | EmailValidation | RuleGroupName |
      | MOJ   | 22728         | BusinessHours    | Scheduled   | true        | true      | New Service | Fly Control          | Fly Control | Email             | DescriptionTre      | Capital Boulevard, Raleigh, | moj@yopmail.com | Commercial   |                 | Customer Sign Up | ServSuite | Success         | Automation    |
      | MOJ   | 22728         | AfterHours       | Scheduled   | true        | true      | New Service | Fly Control          | Fly Control | Email             | DescriptionTre      | Capital Boulevard, Raleigh, | moj@yopmail.com | Commercial   |                 | Customer Sign Up | ServSuite | Success         | Automation    |

  @CaN_RE_Scheduled_MoJ_BundleEnabled
  Scenario Outline: Create Appointment from CaN for <Brand> which has bundle enabled, validate the total cost in the Estimate Information section with that shown in the Email notification for appointment falling in <HoursOfOperation>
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
      | RuleGroupName   |
      | <RuleGroupName> |
    And User logs in to CaN application with "Admin" role
 #   And User navigates to "System Settings" tab
 #   And User clicks on "Feature Toggle" from left side panel
 #   And User set Rule Engine "enable"
    And User set Service Item Bundles "enable"
    And User navigates to "Call A Neighbor" tab
    When User selects the new customer
    And User selects the brand
      | Brand   |
      | <Brand> |
    And User enters the ZipCode
    And User enters the notes as "<Notes>" and call type as "<CallType>"
    And User fill the customer details
      | Address   | Email   |
      | <Address> | <Email> |
    And User enters the below details in the Information page
      | PrimaryLeadSource   | SecondaryLeadSource   | CustomerType   | AdditonalServiceType   | AppointmentType   |
      | <PrimaryLeadSource> | <SecondaryLeadSource> | <CustomerType> | <AdditonalServiceType> | <AppointmentType> |
    And User generate quotes
    Then User selects summary button
    Then User should see notification details in CAN UI
      | BookingType   | VerifyTotalCost   |
      | <BookingType> | <VerifyTotalCost> |
    And User logs out of CaN application
    And Queue email validation for bulk processing
      | EmailValidation   |
      | <EmailValidation> |

    Examples:
      | Brand | WebLocationID | HoursOfOperation | BookingType | ContactFlag | EmailFlag | CallType    | AdditonalServiceType | Notes       | PrimaryLeadSource | SecondaryLeadSource | Address                     | Email           | CustomerType | AppointmentType | Dispositions     | PoS       | EmailValidation | VerifyTotalCost | RuleGroupName |
      | MOJ   | 22728         | BusinessHours    | Scheduled   | true        | true      | New Service | Fly Control          | Fly Control | Email             | DescriptionTre      | Capital Boulevard, Raleigh, | moj@yopmail.com | Commercial   |                 | Customer Sign Up | ServSuite | Success         | 200             | Automation    |
      | MOJ   | 22728         | AfterHours       | Scheduled   | true        | true      | New Service | Fly Control          | Fly Control | Email             | DescriptionTre      | Capital Boulevard, Raleigh, | moj@yopmail.com | Commercial   |                 | Customer Sign Up | ServSuite | Success         | 200             | Automation    |

  @CaN_RE_SetBlackOutDates
  Scenario Outline: Create a Scheduled call request for <Brand> which has blackout dates enabled validate that appointment page must not be shown and validate email notification for the same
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
      | RuleGroupName   |
      | <RuleGroupName> |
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
    And User enters the campaign ZipCode
      | ZipCode   |
      | <ZipCode> |
    And User enters the FirstName and LastName
    And User enters the notes as "<Notes>" and call type as "<CallType>"
    And User fill the customer details
      | Address   | Email   |
      | <Address> | <Email> |
    And User enters the below details in the Information page
      | PrimaryLeadSource   | SecondaryLeadSource   | CustomerType   | AdditonalServiceType   | AppointmentType   |
      | <PrimaryLeadSource> | <SecondaryLeadSource> | <CustomerType> | <AdditonalServiceType> | <AppointmentType> |
    Then User submits the lead
    Then User should see notification details in CAN UI
      | BookingType   |
      | <BookingType> |
    And User logs out of CaN application
    Given User logs in to CES application with "Admin" role
    And User resets the blackout date
    And Queue email validation for bulk processing
      | EmailValidation   |
      | <EmailValidation> |

    Examples:
      | Brand | WebLocationID | HoursOfOperation | BookingType | ContactFlag | EmailFlag | CallType    | AdditonalServiceType     | Notes       | PrimaryLeadSource | SecondaryLeadSource | Address                     | Email           | CustomerType | AppointmentType | PoS       | EmailValidation | ZipCode | AdditonalServiceType     | RuleGroupName |
      | DVW   | 27827         | BusinessHours    | Scheduled   | true        | true      | New Service | Booster Fan Installation | Fly Control | Email             | DescriptionTre      | Capital Boulevard, Raleigh, | moj@yopmail.com | Commercial   |                 | ServSuite | Success         | 75235   | Booster Fan Installation | Automation    |
      #| DVW   | 27827         | AfterHours       | Scheduled   | true        | true      | New Service | Booster Fan Installation       | Fly Control | Email          | DescriptionTre      | Capital Boulevard, Raleigh, | moj@yopmail.com | Commercial   |                 | ServSuite   | Success         | 75235   | Booster Fan Installation | Automation    |

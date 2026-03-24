@CaN_Schedule_Service @flaky
Feature: Smoke Scenario for Appointment Workflows
  This feature covers schedule creation, reschedule and cancel schedule scenarios

  @CaN_Schedule_Appointment @CaN_Booking
  Scenario Outline: Booking new appointment for <Brand> from CaN
    Given User logs in to CaN application with "Admin" role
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
    And User logs out of CaN application

    #  @Booking_Prod
    #  Examples:
    #    | Brand | CallType    | AdditonalServiceType     | Notes                    | PrimaryLeadSource | SecondaryLeadSource | Address                     | Email           | CustomerType | AppointmentType | Dispositions          | PoS      |
    #    | DVW   | New Service | Dryer Vent Repair        | Dryer Vent Repair        | Email             | DescriptionTre      | Capital Boulevard, Raleigh, | dvw@yopmail.com | Residential  |                 | Scheduled Appointment | Onverity |

    # @Booking_Prod
    # Examples:
    #   | Brand | CallType    | AdditonalServiceType     | Notes                    | PrimaryLeadSource | SecondaryLeadSource | Address                     | Email           | CustomerType | AppointmentType | Dispositions          | PoS  |
    #   | FSP   | New Service | Acoustic Ceiling Removal | Acoustic Ceiling Removal | Email             | DescriptionTre      | Capital Boulevard, Raleigh, | fsp@yopmail.com | Residential  | Interior        | Scheduled Appointment | Core |



    #Commenting here as the Master script is changed for this brand this test case has been implemented as a separate scenario down
    #  @Booking_Prod
    #  Examples:
    #    | Brand | CallType    | AdditonalServiceType | Notes              | PrimaryLeadSource | SecondaryLeadSource | Address                     | Email           | CustomerType | AppointmentType | Dispositions          | PoS  |
    #    | MLY   | New Service | Recurring Cleaning   | Recurring Cleaning | Email             | DescriptionTre      | Capital Boulevard, Raleigh, | mly@yopmail.com | Residential  |                 | Scheduled Appointment | Cleo |

    # @Booking_Prod
    # Examples:
    #   | Brand | CallType    | AdditonalServiceType        | Notes                       | PrimaryLeadSource | SecondaryLeadSource | Address                     | Email           | CustomerType | AppointmentType | Dispositions          | PoS   |
    #   | GUY   | New Service | Aquatic and Pond Management | Aquatic and Pond Management | Email             | DescriptionTre      | Capital Boulevard, Raleigh, | guy@yopmail.com | Residential  |                 | Scheduled Appointment | GGPro |

    #    Examples:
    #      | Brand | CallType    | AdditonalServiceType              | Notes                             | PrimaryLeadSource | SecondaryLeadSource | Address                     | Email            | CustomerType | AppointmentType | Dispositions          | PoS          |
    #      | JUK   | New Service | Debris Removal                    | Debris Removal                    | Email             | DescriptionTre      | Capital Boulevard, Raleigh, | juk@yopmail.com  | Residential  |                 | Scheduled Appointment | JunkWare     |
     
    Examples:
      | Brand | CallType    | AdditonalServiceType  | Notes                 | PrimaryLeadSource | SecondaryLeadSource | Address                     | Email           | CustomerType | AppointmentType | Dispositions          | PoS         |
      | MDG   | New Service | Custom Glass Shelving | Custom Glass Shelving | Email             | DescriptionTre      | Capital Boulevard, Raleigh, | mdg@yopmail.com | Residential  |                 | Scheduled Appointment | Zware - MDG |


     
    Examples:
      | Brand | CallType    | AdditonalServiceType    | Notes                   | PrimaryLeadSource | SecondaryLeadSource | Address                     | Email           | CustomerType | AppointmentType | Dispositions          | PoS          |
      | MRH   | New Service | Attic Door Installation | Attic Door Installation | Email             | DescriptionTre      | Capital Boulevard, Raleigh, | mrh@yopmail.com | Residential  |                 | Scheduled Appointment | ServiceTitan |


    #    Examples:
    #      | Brand | CallType    | AdditonalServiceType | Notes              | PrimaryLeadSource | SecondaryLeadSource | Address                     | Email            | CustomerType | AppointmentType | Dispositions          | PoS          |
    #      | RBW   | New Service | Contents Cleaning    | Content Processing | Email             | DescriptionTre      | Capital Boulevard, Raleigh, | rbw@yopmail.com  | Residential  |                 | Scheduled Appointment | Fusion       |

    # @Booking_Prod
    # Examples:
    #   | Brand | CallType    | AdditonalServiceType | Notes               | PrimaryLeadSource | SecondaryLeadSource | Address                     | Email           | CustomerType | AppointmentType | Dispositions          | PoS       |
    #   | MRA   | New Service | Dryer Vent Cleaning  | Dryer Vent Cleaning | Email             | DescriptionTre      | Capital Boulevard, Raleigh, | mra@yopmail.com | Residential  | Interior        | Scheduled Appointment | SmartWare |

    #    Examples:
    #      | Brand | CallType    | AdditonalServiceType | Notes              | PrimaryLeadSource | SecondaryLeadSource | Address                     | Email            | CustomerType | AppointmentType | Dispositions           | PoS          |
    #      | PDS   | New Service | Garage Door Openers  | Garage Door Openers | Email             | DescriptionTre      | Capital Boulevard, Raleigh, | pds@yopmail.com  | Residential  | Interior        | Scheduled Appointment | ServiceTitan |

    #    Examples:
    #      | Brand | CallType    | AdditonalServiceType | Notes              | PrimaryLeadSource | SecondaryLeadSource | Address                     | Email            | CustomerType | AppointmentType | Dispositions          | PoS          |
    #      | RPM   | New Service | Lease Compliance     | Lease Compliance   | Email             | DescriptionTre      | Capital Boulevard, Raleigh, | rpm@yopmail.com  | Residential  |                 | Scheduled Appointment | App Folio    |
     
    Examples:
      | Brand | CallType    | AdditonalServiceType     | Notes                    | PrimaryLeadSource | SecondaryLeadSource | Address                     | Email           | CustomerType | AppointmentType | Dispositions          | PoS  |
      | NBLY  | New Service | Acoustic Ceiling Removal | Acoustic Ceiling Removal | Email             | DescriptionTre      | Capital Boulevard, Raleigh, | fsp@yopmail.com | Residential  | Interior        | Scheduled Appointment | Core |
     
    Examples:
      | Brand | CallType    | AdditonalServiceType | Notes              | PrimaryLeadSource | SecondaryLeadSource | Address                    | Email           | CustomerType | AppointmentType | Dispositions          | PoS  |
      | WDG   | New Service | Gutter Cleaning      | Neighborly Service | Email             | DescriptionTre      | Capital Boulevard, Raleigh | wdg@yopmail.com | Commercial   |                 | Scheduled Appointment | BPro |

    # Examples:
    #     | Brand | CallType    | AdditonalServiceType | Notes       | PrimaryLeadSource | SecondaryLeadSource | Address               | Email           | CustomerType | AppointmentType | Dispositions          | PoS |
    #     | LAP   | New Service | Fire Ant Control     | Fly Control | Email             | Commercial          | North Capitol Avenue, | lap@yopmail.com | Residential  |                 | Scheduled Appointment |     |
     
    Examples:
      | Brand | CallType    | AdditonalServiceType  | Notes                 | PrimaryLeadSource | SecondaryLeadSource | Address                     | Email           | CustomerType | AppointmentType | Dispositions          | PoS |
      | HMS   | New Service | Drone Roof Inspection | Drone Roof Inspection | Email             | DescriptionTre      | Capital Boulevard, Raleigh, | hms@yopmail.com | Residential  |                 | Scheduled Appointment | ISN |
     
    Examples:
      | Brand | CallType    | AdditonalServiceType    | Notes                   | PrimaryLeadSource | SecondaryLeadSource | Address              | Email           | CustomerType | AppointmentType | Dispositions          | PoS          |
      | HMC   | New Service | Attic Door Installation | Attic Door Installation | Email             | DescriptionTre      | Bay Street, Toronto, | hmc@yopmail.com | Residential  |                 | Scheduled Appointment | ServiceTitan |

  #  @CaN_Reschedule_Appointment
  #  Scenario Outline: Reschedule of appointment for residential customer from CaN for <Brand>
  #    Given User logs in to CaN application with "Admin" role
  #    When User selects the new customer
  #    And User selects the brand
  #      | Brand   |
  #      | <Brand> |
  #    And User enters the ZipCode
  #    And User enters the notes as "<Notes>" and call type as "<CallType>"
  #    And User fill the customer details
  #      | Address   | Email   |
  #      | <Address> | <Email> |
  #    And User enters the below details in the Information page
  #      | PrimaryLeadSource   | SecondaryLeadSource   | CustomerType   | AdditonalServiceType   | AppointmentType   |
  #      | <PrimaryLeadSource> | <SecondaryLeadSource> | <CustomerType> | <AdditonalServiceType> | <AppointmentType> |
  #    And User generate quotes
  #    Then User selects the appointment
  #    Then User submit the Schedule from CaN
  #      | Dispositions   | PoS   |
  #      | <Dispositions> | <PoS> |
  #    When User selects the customer
  #    And User selects the brand
  #      | Brand   |
  #      | <Brand> |
  #    Then User verifies the ZipCode
  #    And User enters the notes as "<Notes>" and call type as "<RescheduleCallType>"
  #    Then User reschedule the appointment
  #    And User logs out of CaN application

  #   Examples:
  #     | Brand | CallType    | AdditonalServiceType | Notes           | PrimaryLeadSource | SecondaryLeadSource | Address                     | Email            | CustomerType | AppointmentType | Dispositions          | PoS      | RescheduleCallType |
  #     | DVW   | New Service | Dryer Delinting      | Dryer Delinting | Email             | DescriptionTre      | Capital Boulevard, Raleigh, | test@yopmail.com | Residential  |                 | Scheduled Appointment | Onverity | Reschedule Service |

  #    Examples:
  #      | Brand | CallType    | AdditonalServiceType       | Notes                      | PrimaryLeadSource | SecondaryLeadSource | Address                     | Email            | CustomerType | AppointmentType | Dispositions          | PoS  | RescheduleCallType |
  #      | FSP   | New Service | Interior Painting Services | Interior Painting Services | Email             | DescriptionTre      | Capital Boulevard, Raleigh, | test@yopmail.com | Residential  | Interior        | Scheduled Appointment | Core | Reschedule Service |

  #    Examples:
  #      | Brand | CallType    | AdditonalServiceType | Notes             | PrimaryLeadSource | SecondaryLeadSource | Address                     | Email           | CustomerType | AppointmentType | Dispositions          | PoS          | RescheduleCallType |
  #      | ASV   | New Service | Air Duct Cleaning    | Air Duct Cleaning | Email             | DescriptionTre      | Capital Boulevard, Raleigh, | asv@yopmail.com | Residential  |                 | Scheduled Appointment | ServiceTitan | Reschedule Service |

  #    Examples:
  #      | Brand | CallType    | AdditonalServiceType              | Notes                             | PrimaryLeadSource | SecondaryLeadSource | Address                     | Email           | CustomerType | AppointmentType | Dispositions          | PoS          | RescheduleCallType |
  #      | MRE   | New Service | Attic Fan Installation and Repair | Attic Fan Installation and Repair | Email             | DescriptionTre      | Capital Boulevard, Raleigh, | mre@yopmail.com | Residential  |                 | Scheduled Appointment | ServiceTitan | Reschedule Service |

  #    Examples:
  #      | Brand | CallType    | AdditonalServiceType    | Notes                   | PrimaryLeadSource | SecondaryLeadSource | Address                     | Email           | CustomerType | AppointmentType | Dispositions          | PoS        | RescheduleCallType |
  #      | SHG   | New Service | Baking Pan Organization | Baking Pan Organization | Email             | DescriptionTre      | Capital Boulevard, Raleigh, | shg@yopmail.com | Residential  |                 | Scheduled Appointment | WishPortal | Reschedule Service |

  #   Examples:
  #     | Brand | CallType    | AdditonalServiceType           | Notes                          | PrimaryLeadSource | SecondaryLeadSource | Address                     | Email           | CustomerType | AppointmentType | Dispositions          | PoS          | RescheduleCallType |
  #     | MRR   | New Service | Bathtub Repair and Replacement | Bathtub Repair and Replacement | Email             | DescriptionTre      | Capital Boulevard, Raleigh, | mrr@yopmail.com | Residential  |                 | Scheduled Appointment | ServiceTitan | Reschedule Service |

  @CaN_Cancel_Appointment @CaN_Booking
  Scenario Outline: Cancellation of appointment for residential customer from CaN for <Brand>
    Given User logs in to CaN application with "Admin" role
    When User selects the new customer
    And User selects the brand
      | Brand   |
      | <Brand> |
    And User enters the ZipCode
    Then User verifies the ZipCode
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
    When User selects the customer
    And User selects the brand
      | Brand   |
      | <Brand> |
    Then User verifies the ZipCode
    And User enters the notes as "<Notes>" and call type as "<CancelCallType>"
    Then User cancels the schedule

    Examples:
      | Brand | CallType | AdditonalServiceType | Notes | PrimaryLeadSource | SecondaryLeadSource | Address | Email | CustomerType | AppointmentType | Dispositions | PoS | CancelCallType |
  #      | DVW   | New Service | Dryer Delinting            | Dryer Delinting            | Email             | DescriptionTre      | Capital Boulevard, Raleigh, | dvw@yopmail.com | Residential  |                 | Scheduled Appointment | Onverity   | Cancel Service |
  #     | FSP   | New Service | Interior Painting Services | Interior Painting Services | Email             | DescriptionTre      | Capital Boulevard, Raleigh, | fsp@yopmail.com | Residential  | Interior        | Scheduled Appointment | Core       | Cancel Service |
  #     | SHG   | New Service | Baking Pan Organization    | Baking Pan Organization    | Email             | DescriptionTre      | Capital Boulevard, Raleigh, | shg@yopmail.com | Residential  |                 | Scheduled Appointment | WishPortal | Cancel Service |
  #      | ASV   | New Service | Air Duct Cleaning                 | Air Duct Cleaning                 | Email             | DescriptionTre      | Capital Boulevard, Raleigh, | asv@yopmail.com  | Residential  |                 | Scheduled Appointment | ServiceTitan | Cancel Service |
  #      | MLY   | New Service | Recurring Cleaning                | Recurring Cleaning                | Email             | DescriptionTre      | Capital Boulevard, Raleigh, | mly@yopmail.com  | Residential  |                 | Scheduled Appointment | Cleo         | Cancel Service |
  #      | GUY   | New Service | Lawn Aeration                     | Lawn Aeration                     | Email             | DescriptionTre      | Capital Boulevard, Raleigh, | guy@yopmail.com  | Residential  |                 | Scheduled Appointment | GGPro        | Cancel Service |
  #      | JUK   | New Service | Debris Removal                    | Debris Removal                    | Email             | DescriptionTre      | Capital Boulevard, Raleigh, | juk@yopmail.com  | Residential  |                 | Scheduled Appointment | JunkWare     | Cancel Service |
  #      | MDG   | New Service | Custom Glass Shelving             | Custom Glass Shelving             | Email             | DescriptionTre      | Capital Boulevard, Raleigh, | mdg@yopmail.com  | Residential  |                 | Scheduled Appointment | Zware - MDG  | Cancel Service |
  #      | MRE   | New Service | Attic Fan Installation and Repair | Attic Fan Installation and Repair | Email             | DescriptionTre      | Capital Boulevard, Raleigh, | mre@yopmail.com  | Residential  |                 | Scheduled Appointment | ServiceTitan | Cancel Service |
  #      | MRH   | New Service | Attic Door Installation           | Attic Door Installation           | Email             | DescriptionTre      | Capital Boulevard, Raleigh, | mrh@yopmail.com  | Residential  |                 | Scheduled Appointment | ServiceTitan | Cancel Service |
  #      | MRR   | New Service | Bathtub Repair and Replacement    | Bathtub Repair and Replacement    | Email             | DescriptionTre      | Capital Boulevard, Raleigh, | mrr@yopmail.com  | Residential  |                 | Scheduled Appointment | ServiceTitan | Cancel Service |
  #      | MOJ   | New Service | Mosquito Control                  | Mosquito Control                  | Email             | DescriptionTre      | Capital Boulevard, Raleigh, | moj@yopmail.com  | Commercial   |                 | Scheduled Appointment | FranConnect  | Cancel Service |
  #      | RBW   | New Service | Contents Cleaning                 | Content Processing                | Email             | DescriptionTre      | Capital Boulevard, Raleigh, | rbw@yopmail.com  | Residential  |                 | Scheduled Appointment | Fusion       | Cancel Service |
  #      | MRA   | New Service | Dryer Vent Cleaning               | Dryer Vent Cleaning               | Email             | DescriptionTre      | Capital Boulevard, Raleigh, | mra@yopmail.com  | Residential  | Interior        | Scheduled Appointment | SmartWare    | Cancel Service |
  #      | PDS   | New Service | Garage Door Openers               | Garage Door Openers               | Email             | DescriptionTre      | Capital Boulevard, Raleigh, | pds@yopmail.com  | Residential  | Interior        | Scheduled Appointment | ServiceTitan | Cancel Service |
  #      | RPM   | New Service | Lease Compliance                  | Lease Compliance                  | Email             | DescriptionTre      | Capital Boulevard, Raleigh, | rpm@yopmail.com  | Residential  |                 | Scheduled Appointment | App Folio    | Cancel Service |
  #      | NBLY  | New Service | Interior                          | Neighborly Service                |                   |                     |                             | mbly@yopmail.com |              |                 | Scheduled Appointment |              | Cancel Service |
  #      | WDG   | New Service | Gutter Cleaning                   | Neighborly Service                | Email             | DescriptionTre      | Capital Boulevard, Raleigh  | wdg@yopmail.com  | Commercial   |                 | Scheduled Appointment | BPro         | Cancel Service |
  #      | LAP   | New Service | Fire Ant Control                  | Fly Control                       | Email             | Commercial          | North Capitol Avenue,       | lap@yopmail.com  | Residential  |                 | Scheduled Appointment |              | Cancel Service |

  @CaN_Schedule_Appointment
  Scenario Outline: Booking new appointment for <Brand> from CaN which are having different master script flow
    Given User logs in to CaN application with "Admin" role
    When User selects the new customer
    And User selects the brand
      | Brand   |
      | <Brand> |
    And User enters the ZipCode and UserName
    And User enters the notes as "<Notes>" and call type as "<CallType>"
    And User fill the customer details without Name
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
    And User logs out of CaN application

    @CaN_Booking
    Examples:
      | Brand | CallType    | AdditonalServiceType | Notes              | PrimaryLeadSource | SecondaryLeadSource | Address                     | Email           | CustomerType | AppointmentType | Dispositions          | PoS  |
      | MLY   | New Service | Recurring Cleaning   | Recurring Cleaning | Email             | DescriptionTre      | Capital Boulevard, Raleigh, | mly@yopmail.com | Residential  |                 | Scheduled Appointment | Cleo |
    @Booking_Prod @CaN_Booking
    Examples:
      | Brand | CallType    | AdditonalServiceType | Notes             | PrimaryLeadSource | SecondaryLeadSource | Address                     | Email           | CustomerType | AppointmentType | Dispositions          | PoS      |
      | DVW   | New Service | Dryer Vent Repair    | Dryer Vent Repair | Email             | DescriptionTre      | Capital Boulevard, Raleigh, | dvw@yopmail.com | Residential  |                 | Scheduled Appointment | Onverity |
    @Booking_Prod @CaN_Booking
    Examples:
      | Brand | CallType    | AdditonalServiceType     | Notes                    | PrimaryLeadSource | SecondaryLeadSource | Address                     | Email           | CustomerType | AppointmentType | Dispositions          | PoS  |
      | FSP   | New Service | Acoustic Ceiling Removal | Acoustic Ceiling Removal | Email             | DescriptionTre      | Capital Boulevard, Raleigh, | fsp@yopmail.com | Residential  | Interior        | Scheduled Appointment | Core |
    @Booking_Prod @CaN_Booking
    Examples:
      | Brand | CallType    | AdditonalServiceType        | Notes                       | PrimaryLeadSource | SecondaryLeadSource | Address                     | Email           | CustomerType | AppointmentType | Dispositions          | PoS   |
      | GUY   | New Service | Aquatic and Pond Management | Aquatic and Pond Management | Email             | DescriptionTre      | Capital Boulevard, Raleigh, | guy@yopmail.com | Residential  |                 | Scheduled Appointment | GGPro |
    @Booking_Prod @CaN_Booking
    Examples:
      | Brand | CallType    | AdditonalServiceType | Notes               | PrimaryLeadSource | SecondaryLeadSource | Address                     | Email           | CustomerType | AppointmentType | Dispositions          | PoS       |
      | MRA   | New Service | Dryer Vent Cleaning  | Dryer Vent Cleaning | Email             | DescriptionTre      | Capital Boulevard, Raleigh, | mra@yopmail.com | Residential  | Interior        | Scheduled Appointment | SmartWare |
    @Booking_Prod
    Examples:
      | Brand | CallType    | AdditonalServiceType | Notes       | PrimaryLeadSource | SecondaryLeadSource | Address                     | Email           | CustomerType | AppointmentType | Dispositions     | PoS         |
      | MOJ   | New Service | Fly Control          | Fly Control | Email             | DescriptionTre      | Capital Boulevard, Raleigh, | moj@yopmail.com | Commercial   |                 | Customer Sign Up | FranConnect |



  @CaN_Schedule_Appointment
  Scenario Outline: Booking new appointment for <Brand> from CaN_Prod
    Given User logs in to CaN application with "Admin" role
    When User selects the new customer
    And User selects the brand
      | Brand   |
      | <Brand> |
    And User enters the ZipCode
    And User enters the notes as "<Notes>" and call type as "<CallType>" in Prod
      | Brand   | Address   | Email   |
      | <Brand> | <Address> | <Email> |
    # And User fill the customer details
    #   | Address   | Email   |
    #   | <Address> | <Email> |
    And User enters the below details in the Information page
      | PrimaryLeadSource   | SecondaryLeadSource   | CustomerType   | AdditonalServiceType   | AppointmentType   | Address   | Email   | Brand   |
      | <PrimaryLeadSource> | <SecondaryLeadSource> | <CustomerType> | <AdditonalServiceType> | <AppointmentType> | <Address> | <Email> | <Brand> |
    And User generate quotes
    Then User selects the appointment
    Then User submit the Schedule from CaN
      | Dispositions   | PoS   |
      | <Dispositions> | <PoS> |
    And User logs out of CaN application

    @Booking_Prod 
    Examples:
      | Brand | CallType    | AdditonalServiceType | Notes             | PrimaryLeadSource | SecondaryLeadSource | Address                     | Email           | CustomerType | AppointmentType | Dispositions          | PoS          |
      | ASV   | New Service | Air Duct Cleaning    | Air Duct Cleaning | Email             | DescriptionTre      | Capital Boulevard, Raleigh, | asv@yopmail.com | Residential  |                 | Scheduled Appointment | ServiceTitan |


    @Booking_Prod
    Examples:
      | Brand | CallType    | AdditonalServiceType              | Notes                             | PrimaryLeadSource | SecondaryLeadSource | Address                     | Email           | CustomerType | AppointmentType | Dispositions          | PoS          |
      | MRE   | New Service | Attic Fan Installation and Repair | Attic Fan Installation and Repair | Email             | DescriptionTre      | Capital Boulevard, Raleigh, | mre@yopmail.com | Residential  |                 | Scheduled Appointment | ServiceTitan |

    @Booking_Prod
    Examples:
      | Brand | CallType    | AdditonalServiceType           | Notes                          | PrimaryLeadSource | SecondaryLeadSource | Address                     | Email           | CustomerType | AppointmentType | Dispositions          | PoS          |
      | MRR   | New Service | Bathtub Repair and Replacement | Bathtub Repair and Replacement | Email             | DescriptionTre      | Capital Boulevard, Raleigh, | mrr@yopmail.com | Residential  |                 | Scheduled Appointment | ServiceTitan |


#    @Booking_Prod @ReTest
#    Examples:
#      | Brand | CallType    | AdditonalServiceType | Notes       | PrimaryLeadSource | SecondaryLeadSource | Address                     | Email           | CustomerType | AppointmentType | Dispositions     | PoS         |
#      | MOJ   | New Service | Fly Control          | Fly Control | Email             | DescriptionTre      | Capital Boulevard, Raleigh, | moj@yopmail.com | Commercial   |                 | Customer Sign Up | FranConnect |

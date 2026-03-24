@flaky
Feature: Smoke Scenario for Lead Workflows
  This feature covers lead creation scenario

  @CaN_Create_Lead @CaN_Booking
  Scenario Outline: Create Lead from CaN for <Brand> with <CallType> <CustomerType> customer and verify booking successful
    Given User logs in to CaN application with "Admin" role
    And  User selects the new customer
    And User selects the brand
      | Brand   |
      | <Brand> |
    And User enters the ZipCode
    And User enters the notes as "<Notes>" and call type as "<CallType>"
    And User fill the customer details
      | Brand   | Address   | Email   |
      | <Brand> | <Address> | <Email> |
    And User enters the below details in the Information page
      | PrimaryLeadSource   | SecondaryLeadSource   | CustomerType   | AdditonalServiceType   | AppointmentType   | Address   | Email   | Brand   |
      | <PrimaryLeadSource> | <SecondaryLeadSource> | <CustomerType> | <AdditonalServiceType> | <AppointmentType> | <Address> | <Email> | <Brand> |
    And User generate quotes
    Then User submit the Lead from CaN
      | Dispositions   | PoS   |
      | <Dispositions> | <PoS> |
    And User logs out of CaN application


    #  @TC-486563 @Booking_Prod
    #  Examples:
    #    | Brand | CallType    | AdditonalServiceType | Notes           | PrimaryLeadSource | SecondaryL eadSource | Address                     | Email           | CustomerType | AppointmentType | Dispositions                 | PoS      |
    #    | DVW   | New Service | Dryer Vent Repair    | Dryer Delinting | Email             | DescriptionTre       | Capital Boulevard, Raleigh, | dvw@yopmail.com | Residential  |                 | Would Like to Think About It | Onverity |

    #   @TC-486564 @Booking_Prod
    #   Examples:
    #     | Brand | CallType    | AdditonalServiceType     | Notes                    | PrimaryLeadSource | SecondaryLeadSource | Address                     | Email           | CustomerType | AppointmentType | Dispositions                 | PoS  |
    #     | FSP   | New Service | Acoustic Ceiling Removal | Acoustic Ceiling Removal | Email             | DescriptionTre      | Capital Boulevard, Raleigh, | fsp@yopmail.com | Residential  | Interior        | Would Like to Think About It | Core |

    #   #Commenting here as the Master script is changed for this brand this test case has been implemented as a separate scenario down
    #  @TC-496442
    #    Examples:
    #    | Brand | CallType    | AdditonalServiceType | Notes              | PrimaryLeadSource | SecondaryLeadSource | Address                     | Email           | CustomerType | AppointmentType | Dispositions                 | PoS  |
    #      | MLY   | New Service | Recurring Cleaning   | Recurring Cleaning | Email             | DescriptionTre      | Capital Boulevard, Raleigh, | mly@yopmail.com | Residential  |                 | Would Like to Think About It | Cleo |

    @TC-496443  
    Examples:
      | Brand | CallType    | AdditonalServiceType  | Notes                 | PrimaryLeadSource | SecondaryLeadSource | Address                     | Email           | CustomerType | AppointmentType | Dispositions  | PoS         |
      | MDG   | New Service | Custom Glass Shelving | Custom Glass Shelving | Email             | DescriptionTre      | Capital Boulevard, Raleigh, | mdg@yopmail.com | Residential  |                 | Pricing Issue | Zware - MDG |

    @TC-495794   
    Examples:
      | Brand | CallType    | AdditonalServiceType              | Notes                             | PrimaryLeadSource | SecondaryLeadSource | Address                     | Email           | CustomerType | AppointmentType | Dispositions         | PoS          |
      | MRE   | New Service | Attic Fan Installation and Repair | Attic Fan Installation and Repair | Email             | DescriptionTre      | Capital Boulevard, Raleigh, | mre@yopmail.com | Residential  |                 | Service Not Provided | ServiceTitan |

    @TC-496452   
    Examples:
      | Brand | CallType    | AdditonalServiceType    | Notes                   | PrimaryLeadSource | SecondaryLeadSource | Address                     | Email           | CustomerType | AppointmentType | Dispositions  | PoS          |
      | MRH   | New Service | Attic Door Installation | Attic Door Installation | Email             | DescriptionTre      | Capital Boulevard, Raleigh, | mrh@yopmail.com | Residential  |                 | Pricing Issue | ServiceTitan |

    @TC-495812    
    Examples:
      | Brand | CallType    | AdditonalServiceType           | Notes                          | PrimaryLeadSource | SecondaryLeadSource | Address                     | Email           | CustomerType | AppointmentType | Dispositions         | PoS          |
      | MRR   | New Service | Bathtub Repair and Replacement | Bathtub Repair and Replacement | Email             | DescriptionTre      | Capital Boulevard, Raleigh, | mrr@yopmail.com | Residential  |                 | Service Not Provided | ServiceTitan |

    @TC-495782    
    Examples:
      | Brand | CallType    | AdditonalServiceType    | Notes                   | PrimaryLeadSource | SecondaryLeadSource | Address                     | Email           | CustomerType | AppointmentType | Dispositions  | PoS        |
      | SHG   | New Service | Baking Pan Organization | Baking Pan Organization | Email             | DescriptionTre      | Capital Boulevard, Raleigh, | shg@yopmail.com | Residential  |                 | Pricing Issue | WishPortal |

    @TC-495733
    Examples:
      | Brand | CallType    | AdditonalServiceType | Notes       | PrimaryLeadSource | SecondaryLeadSource | Address                     | Email           | CustomerType | AppointmentType | Dispositions                          | PoS         |
      | MOJ   | New Service | Fly Control          | Fly Control | Email             | DescriptionTre      | Capital Boulevard, Raleigh, | moj@yopmail.com | Commercial   |                 | Appointment Date / Time Not Available | FranConnect |

    # @TC-495783 @Booking_Prod
    # Examples:
    #   | Brand | CallType    | AdditonalServiceType | Notes         | PrimaryLeadSource | SecondaryLeadSource | Address                     | Email           | CustomerType | AppointmentType | Dispositions        | PoS   |
    #   | GUY   | New Service | Lawn Aeration        | Lawn Aeration | Email             | DescriptionTre      | Capital Boulevard, Raleigh, | guy@yopmail.com | Commercial   |                 | Appointment Request | GGPro |

    @TC-495703   
    Examples:
      | Brand | CallType    | AdditonalServiceType | Notes             | PrimaryLeadSource | SecondaryLeadSource | Address                     | Email           | CustomerType | AppointmentType | Dispositions  | PoS          |
      | ASV   | New Service | Air Duct Cleaning    | Air Duct Cleaning | Email             | DescriptionTre      | Capital Boulevard, Raleigh, | asv@yopmail.com | Residential  |                 | Pricing Issue | ServiceTitan |

    #  @TC-495777
    #  Examples:
    #    | Brand | CallType    | AdditonalServiceType | Notes       | PrimaryLeadSource | CustomerType | Address               | Email           | Dispositions  | AppointmentType | PoS       |
    #    | LAP   | New Service | Fire Ant Control     | Fly Control | Email             | Commercial   | North Capitol Avenue, | lap@yopmail.com | Pricing Issue |                 | RealGreen |

    #  @TC-500577
    #  Examples:
    #      | Brand | CallType    | AdditonalServiceType | Notes              | PrimaryLeadSource | SecondaryLeadSource | Address                     | Email            | CustomerType | AppointmentType | Dispositions                | PoS    |
    #      | RBW   | New Service | Contents Cleaning    | Content Processing | Email             | DescriptionTre      | Capital Boulevard, Raleigh, | rbw@yopmail.com | Residential  |                 | Appointment Date / Time Not | Fusion |

    # @TC-501230 @Booking_Prod @Test_Phani
    #  Examples:
    #     | Brand | CallType    | AdditonalServiceType | Notes               | PrimaryLeadSource | SecondaryLeadSource | Address                     | Email           | CustomerType | AppointmentType | Dispositions           | PoS       |
    #     | MRA   | New Service | Dryer Vent Cleaning  | Dryer Vent Cleaning | Email             | DescriptionTre      | Capital Boulevard, Raleigh, | mra@yopmail.com | Residential  | Interior        | Dispatch Fee / Minimum | SmartWare |

    #    @TC-501324
    #    Examples:
    #      | Brand | CallType    | AdditonalServiceType | Notes               | PrimaryLeadSource | SecondaryLeadSource | Address                     | Email            | CustomerType | AppointmentType | Dispositions  | PoS          |
    #      | PDS   | New Service | Garage Door Openers  | Garage Door Openers | Email             | DescriptionTre      | Capital Boulevard, Raleigh, | pds@yopmail.com | Residential  | Interior        | Pricing Issue | ServiceTitan |
    #
    #    @TC-502026
    #    Examples:
    #      | Brand | CallType    | AdditonalServiceType | Notes          | PrimaryLeadSource | SecondaryLeadSource | Address                     | Email            | CustomerType | AppointmentType | Dispositions         | PoS      |
    #      | JUK   | New Service | Debris Removal       | Debris Removal | Email             | DescriptionTre      | Capital Boulevard, Raleigh, | juk@yopmail.com | Residential  |                 | Service Not Provided | JunkWare |

    #    @TC-501317
    #    Examples:
    #      | Brand | CallType    | AdditonalServiceType | Notes            | PrimaryLeadSource | SecondaryLeadSource | Address                     | Email            | CustomerType | AppointmentType | Dispositions           | PoS       |
    #      | RPM   | New Service | Lease Compliance     | Lease Compliance | Email             | DescriptionTre      | Capital Boulevard, Raleigh, | rpm@yopmail.com | Residential  |                 | Dispatch Fee / Minimum | App Folio |

    @TC-502038   
    Examples:
      | Brand | CallType    | AdditonalServiceType     | Notes                    | PrimaryLeadSource | SecondaryLeadSource | Address                     | Email           | CustomerType | AppointmentType | Dispositions                 | PoS  |
      | NBLY  | New Service | Acoustic Ceiling Removal | Acoustic Ceiling Removal | Email             | DescriptionTre      | Capital Boulevard, Raleigh, | fsp@yopmail.com | Residential  | Interior        | Would Like to Think About It | Core |

    @TC-501245   
    Examples:
      | Brand | CallType    | AdditonalServiceType | Notes              | PrimaryLeadSource | SecondaryLeadSource | Address                    | Email           | CustomerType | AppointmentType | Dispositions           | PoS  |
      | WDG   | New Service | Gutter Cleaning      | Neighborly Service | Email             |                     | Capital Boulevard, Raleigh | wdg@yopmail.com | Commercial   |                 | Dispatch Fee / Minimum | BPro |

    @TC-508297   
    Examples:
      | Brand | CallType    | AdditonalServiceType  | Notes                 | PrimaryLeadSource | SecondaryLeadSource | Address                     | Email           | CustomerType | AppointmentType | Dispositions  | PoS |
      | HMS   | New Service | Drone Roof Inspection | Drone Roof Inspection | Email             | DescriptionTre      | Capital Boulevard, Raleigh, | hms@yopmail.com | Residential  |                 | Pricing Issue | ISN |

      
    Examples:
      | Brand | CallType    | AdditonalServiceType    | Notes                   | PrimaryLeadSource | SecondaryLeadSource | Address              | Email           | CustomerType | AppointmentType | Dispositions  | PoS          |
      | HMC   | New Service | Attic Door Installation | Attic Door Installation | Email             | DescriptionTre      | Bay Street, Toronto, | hmc@yopmail.com | Residential  |                 | Pricing Issue | ServiceTitan |

  @CaN_Call_Queue @CaN_Booking
  Scenario Outline: Create Lead from CaN Call Queue for <Brand> with customer and verify booking successful
    Given User logs in to CaN application with "Admin" role
    And User creates call queue for "<Brand>"
      | DialedNumber   |
      | <DialedNumber> |
    When User clicks on "Call Queue" from left side panel
    And User takes a call from Call Queue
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
    And User logs out of CaN application

    Examples:
      | Brand | DialedNumber | CallType    | AdditonalServiceType     | Notes                    | PrimaryLeadSource | SecondaryLeadSource | Address                     | Email           | CustomerType | AppointmentType | Dispositions                 | PoS        |
      | DVW   | 8335871263   | New Service | Dryer Vent Repair        | Dryer Delinting          | Email             | DescriptionTre      | Capital Boulevard, Raleigh, | dvw@yopmail.com | Residential  |                 | Would Like to Think About It | Onverity   |
      | FSP   | 8482430175   | New Service | Acoustic Ceiling Removal | Acoustic Ceiling Removal | Email             | DescriptionTre      | Capital Boulevard, Raleigh, | fsp@yopmail.com | Residential  | Interior        | Would Like to Think About It | Core       |
      | SHG   | 9986437337   | New Service | Baking Pan Organization  | Baking Pan Organization  | Email             | DescriptionTre      | Capital Boulevard, Raleigh, | shg@yopmail.com | Residential  |                 | Pricing Issue                | WishPortal |

  @Outlook @CaN_Booking
  Scenario: Verify Outlook request sent an email
    Given User logs in to CaN application with "Admin" role
    And  User selects the new customer
    And User selects the brand
      | Brand |
      | DVW   |
    And Login to Outlook


  Scenario Outline: Create Lead from CaN for <Brand> with <CallType> <CustomerType> customer and verify booking successful which are having different master script flow
    Given User logs in to CaN application with "Admin" role
    And  User selects the new customer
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
    Then User submit the Lead from CaN
      | Dispositions   | PoS   |
      | <Dispositions> | <PoS> |
    And User logs out of CaN application

    @TC-496442  @CaN_Booking
    Examples:
      | Brand | CallType    | AdditonalServiceType | Notes              | PrimaryLeadSource | SecondaryLeadSource | Address                     | Email           | CustomerType | AppointmentType | Dispositions                 | PoS  |
      | MLY   | New Service | Recurring Cleaning   | Recurring Cleaning | HouseCall App             | DescriptionTre      | Capital Boulevard, Raleigh, | mly@yopmail.com | Residential  |                 | Would Like to Think About It | Cleo |

    @TC-486563 @Booking_Prod @CaN_Booking
    Examples:
      | Brand | CallType    | AdditonalServiceType | Notes           | PrimaryLeadSource | SecondaryL eadSource | Address                     | Email           | CustomerType | AppointmentType | Dispositions                 | PoS      |
      | DVW   | New Service | Dryer Vent Repair    | Dryer Delinting | Email             | DescriptionTre       | Capital Boulevard, Raleigh, | dvw@yopmail.com | Residential  |                 | Would Like to Think About It | Onverity |

    @TC-486564 @Booking_Prod @CaN_Booking
    Examples:
      | Brand | CallType    | AdditonalServiceType     | Notes                    | PrimaryLeadSource | SecondaryLeadSource | Address                     | Email           | CustomerType | AppointmentType | Dispositions                 | PoS  |
      | FSP   | New Service | Acoustic Ceiling Removal | Acoustic Ceiling Removal | Email             | DescriptionTre      | Capital Boulevard, Raleigh, | fsp@yopmail.com | Residential  | Interior        | Would Like to Think About It | Core |

    @TC-495783 @Booking_Prod @CaN_Booking
    Examples:
      | Brand | CallType    | AdditonalServiceType | Notes         | PrimaryLeadSource | SecondaryLeadSource | Address                     | Email           | CustomerType | AppointmentType | Dispositions        | PoS   |
      | GUY   | New Service | Lawn Aeration        | Lawn Aeration | Email             | DescriptionTre      | Capital Boulevard, Raleigh, | guy@yopmail.com | Commercial   |                 | Appointment Request | GGPro |

    @TC-501230 @Booking_Prod @CaN_Booking
    Examples:
      | Brand | CallType    | AdditonalServiceType | Notes               | PrimaryLeadSource | SecondaryLeadSource | Address                     | Email           | CustomerType | AppointmentType | Dispositions           | PoS       |
      | MRA   | New Service | Dryer Vent Cleaning  | Dryer Vent Cleaning | Email             | DescriptionTre      | Capital Boulevard, Raleigh, | mra@yopmail.com | Residential  | Interior        | Dispatch Fee / Minimum | SmartWare |
    @Booking_Prod
    Examples:
      | Brand | CallType    | AdditonalServiceType | Notes       | PrimaryLeadSource | SecondaryLeadSource | Address                     | Email           | CustomerType | AppointmentType | Dispositions                          | PoS         |
      | MOJ   | New Service | Fly Control          | Fly Control | Email             | DescriptionTre      | Capital Boulevard, Raleigh, | moj@yopmail.com | Commercial   |                 | Appointment Date / Time Not Available | FranConnect |


  @CaN_Create_Lead
  Scenario Outline: Create Lead from CaN for <Brand> with <CallType> <CustomerType> customer and verify booking successful in Prod
    Given User logs in to CaN application with "Admin" role
    And  User selects the new customer
    And User selects the brand
      | Brand   |
      | <Brand> |
    And User enters the ZipCode
    And User enters the notes as "<Notes>" and call type as "<CallType>" in Prod
      | Brand   | Address   | Email   |
      | <Brand> | <Address> | <Email> |
    # And User fill the customer details
    #   | Brand   | Address   | Email   |
    #   | <Brand> | <Address> | <Email> |
    And User enters the below details in the Information page
      | PrimaryLeadSource   | SecondaryLeadSource   | CustomerType   | AdditonalServiceType   | AppointmentType   | Address   | Email   | Brand   |
      | <PrimaryLeadSource> | <SecondaryLeadSource> | <CustomerType> | <AdditonalServiceType> | <AppointmentType> | <Address> | <Email> | <Brand> |
    And User generate quotes
    Then User submit the Lead from CaN
      | Dispositions   | PoS   |
      | <Dispositions> | <PoS> |
    And User logs out of CaN application


    @Booking_Prod
    Examples:
      | Brand | CallType    | AdditonalServiceType              | Notes                             | PrimaryLeadSource | SecondaryLeadSource | Address                     | Email           | CustomerType | AppointmentType | Dispositions         | PoS          |
      | MRE   | New Service | Attic Fan Installation and Repair | Attic Fan Installation and Repair | Email             | DescriptionTre      | Capital Boulevard, Raleigh, | mre@yopmail.com | Residential  |                 | Service Not Provided | ServiceTitan |
    @Booking_Prod
    Examples:
      | Brand | CallType    | AdditonalServiceType           | Notes                          | PrimaryLeadSource | SecondaryLeadSource | Address                     | Email           | CustomerType | AppointmentType | Dispositions         | PoS          |
      | MRR   | New Service | Bathtub Repair and Replacement | Bathtub Repair and Replacement | Email             | DescriptionTre      | Capital Boulevard, Raleigh, | mrr@yopmail.com | Residential  |                 | Service Not Provided | ServiceTitan |

#    @Booking_Prod @ReTest1
#    Examples:
#      | Brand | CallType    | AdditonalServiceType | Notes       | PrimaryLeadSource | SecondaryLeadSource | Address                     | Email           | CustomerType | AppointmentType | Dispositions                          | PoS         |
#      | MOJ   | New Service | Fly Control          | Fly Control | Email             | DescriptionTre      | Capital Boulevard, Raleigh, | moj@yopmail.com | Commercial   |                 | Appointment Date / Time Not Available | FranConnect |
    @Booking_Prod
    Examples:
      | Brand | CallType    | AdditonalServiceType | Notes             | PrimaryLeadSource | SecondaryLeadSource | Address                     | Email           | CustomerType | AppointmentType | Dispositions  | PoS          |
      | ASV   | New Service | Air Duct Cleaning    | Air Duct Cleaning | Email             | DescriptionTre      | Capital Boulevard, Raleigh, | asv@yopmail.com | Residential  |                 | Pricing Issue | ServiceTitan |

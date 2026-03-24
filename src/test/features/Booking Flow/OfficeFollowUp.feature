@flaky
Feature: Smoke Scenario for Office FollowUp
  This feature covers Office Follow Up creation scenario

  @DVW_Create_Office_FollowUp_With_Flag_off @CaN_Booking
  Scenario Outline: Verify OfficeFollowUp request sent an email notification when Rule Engine <flag>

    Given User logs in to CaN application with "Admin" role
  #  And User set Rule Engine "<flag>"
    When User selects the new customer
    And User selects the brand
      | Brand   |
      | <Brand> |
    Then User enters the ZipCode
    And User enters the notes as "<Notes>" and call type as "<CallType>"
    And User logs out of CaN application

    Examples:
      | CallType         | Notes                           | flag    | Brand |
 #     | Office follow Up | Residential Customer - Onverity | disable | DVW   |
      | Office follow Up | Residential Customer - Onverity | enable  | DVW   |


  @CaN_Office_Follow_Up @CaN_Booking @flaky
  Scenario Outline: Verify OfficeFollowUp request for brand <Brand>
    Given User logs in to CaN application with "Admin" role
    When User selects the new customer
    And User selects the brand
      | Brand   |
      | <Brand> |
    Then User enters the ZipCode
    And User enters the notes as "<Notes>" and call type as "<CallType>"
    And User fill the following detail
      | FirstName | LeadFlowAutoCaN |
      | LastName  | <Brand>         |
    Then User submit the FollowUp request
      | Dispositions   | PoS   |
      | <Dispositions> | <PoS> |
    And User logs out of CaN application

    # @Booking_Prod
    # Examples:
    #   | Brand | CallType         | Notes                           | Dispositions     | PoS      |
    #   | DVW   | Office Follow Up | Residential Customer - Onverity | Office Follow Up | Onverity |

    # @Booking_Prod
    # Examples:
    #   | Brand | CallType         | Notes                           | Dispositions     | PoS  |
    #   | FSP   | Office Follow Up | Residential Customer - Onverity | Office Follow Up | Core |



    # @Booking_Prod
    # Examples:
    #   | Brand | CallType         | Notes                           | Dispositions     | PoS   |
    #   | GUY   | Office Follow Up | Residential Customer - Onverity | Office Follow Up | GGPro |

    # @Booking_Prod
    # Examples:
    #   | Brand | CallType         | Notes                           | Dispositions     | PoS         |
    #   | MRA   | Office Follow Up | Residential Customer - Onverity | Office Follow Up | ServiceTitan|

    Examples:
      | Brand | CallType         | Notes                           | Dispositions     | PoS |
      | HMS   | Office Follow Up | Residential Customer - Onverity | Office Follow Up | ISN |



    #    Examples:
    #      | Brand | CallType         | Notes                           | Dispositions     | PoS         |
    #      | JUK   | Office Follow Up | Residential Customer - Onverity | Office Follow Up | JunkWare    |

    #    Examples:
    #      | Brand | CallType         | Notes                           | Dispositions     | PoS         |
    #      | RPM   | Office Follow Up | Residential Customer - Onverity | Office Follow Up | App Folio   |

    Examples:
      | Brand | CallType         | Notes                           | Dispositions     | PoS   |
      | WDG   | Office Follow Up | Residential Customer - Onverity | Office Follow Up | BBPro |

    #    Examples:
    #      | Brand | CallType         | Notes                           | Dispositions     | PoS   |
    #      | RBW   | Office Follow Up | Residential Customer - Onverity | Office Follow Up | Fusion |

    Examples:
      | Brand | CallType         | Notes                           | Dispositions     | PoS          |
      | MRH   | Office Follow Up | Residential Customer - Onverity | Office Follow Up | ServiceTitan |

    Examples:
      | Brand | CallType         | Notes                           | Dispositions     | PoS        |
      | SHG   | Office Follow Up | Residential Customer - Onverity | Office Follow Up | WishPortal |


    Examples:
      | Brand | CallType         | Notes                           | Dispositions     | PoS          |
      | HMC   | Office Follow Up | Residential Customer - Onverity | Office Follow Up | ServiceTitan |

  # @CaN_Office_Follow_Up @CaN_Booking @flaky
  # Scenario Outline: Verify OfficeFollowUp request for brand <Brand>
  #   Given User logs in to CaN application with "Admin" role
  #   When User selects the new customer
  #   And User selects the brand
  #     | Brand   |
  #     | <Brand> |
  #   And User enters the ZipCode and UserName
  #   And User enters the notes as "<Notes>" and call type as "<CallType>"
  #   And User fill the following detail
  #     | FirstName | LeadFlowAutoCaN |
  #     | LastName  | <Brand>         |
  #   Then User submit the FollowUp request
  #     | Dispositions   | PoS   |
  #     | <Dispositions> | <PoS> |
  #   And User logs out of CaN application


  @CaN_Office_Follow_Up @flaky
  Scenario Outline: Verify OfficeFollowUp request for brand <Brand> in Prod
    Given User logs in to CaN application with "Admin" role
    When User selects the new customer
    And User selects the brand
      | Brand   |
      | <Brand> |
    Then User enters the ZipCode
    And User enters the notes as "<Notes>" and call type as "<CallType>" in Prod
      | Brand   | Address   | Email   |
      | <Brand> | <Address> | <Email> |
    # And User fill the following detail
    #   | FirstName | LeadFlowAutoCaN |
    #   | LastName  | <Brand>         |
    Then User submit the FollowUp request
      | Dispositions   | PoS   |
      | <Dispositions> | <PoS> |
    And User logs out of CaN application

    @Booking_Prod 
    Examples:
      | Brand | CallType         | Notes                           | Dispositions     | PoS  |
      | MLY   | Office Follow Up | Residential Customer - Onverity | Office Follow Up | Cleo |

    @Booking_Prod 
    Examples:
      | Brand | CallType         | Notes                           | Dispositions     | PoS         |
      | MDG   | Office Follow Up | Residential Customer - Onverity | Office Follow Up | Zware - MDG |

    @Booking_Prod 
    Examples:
      | Brand | CallType         | Notes                           | Dispositions     | PoS          |
      | MRE   | Office Follow Up | Residential Customer - Onverity | Office Follow Up | ServiceTitan |

    @Booking_Prod 
    Examples:
      | Brand | CallType         | Notes                           | Dispositions     | PoS          |
      | MRR   | Office Follow Up | Residential Customer - Onverity | Office Follow Up | ServiceTitan |

    @Booking_Prod 
    Examples:
      | Brand | CallType         | Notes                           | Dispositions     | PoS       |
      | MOJ   | Office Follow Up | Residential Customer - Onverity | Office Follow Up | ServSuite |

    @Booking_Prod 
    Examples:
      | Brand | CallType         | Notes                           | Dispositions     | PoS       |
      | LAP   | Office Follow Up | Residential Customer - Onverity | Office Follow Up | RealGreen |

    @Booking_Prod 
    Examples:
      | Brand | CallType         | Notes                           | Dispositions     | PoS          |
      | PDS   | Office Follow Up | Residential Customer - Onverity | Office Follow Up | ServiceTitan |

    @Booking_Prod 
    Examples:
      | Brand | CallType         | Notes                           | Dispositions     | PoS          |
      | ASV   | Office Follow Up | Residential Customer - Onverity | Office Follow Up | ServiceTitan |


    @Booking_Prod 
    Examples:
      | Brand | CallType         | Notes                           | Dispositions     | PoS      |
      | DVW   | Office Follow Up | Residential Customer - Onverity | Office Follow Up | Onverity |

    @Booking_Prod 
    Examples:
      | Brand | CallType         | Notes                           | Dispositions     | PoS  |
      | FSP   | Office Follow Up | Residential Customer - Onverity | Office Follow Up | Core |

    @Booking_Prod 
    Examples:
      | Brand | CallType         | Notes                           | Dispositions     | PoS   |
      | GUY   | Office Follow Up | Residential Customer - Onverity | Office Follow Up | GGPro |

    @Booking_Prod 
    Examples:
      | Brand | CallType         | Notes                           | Dispositions     | PoS          |
      | MRA   | Office Follow Up | Residential Customer - Onverity | Office Follow Up | ServiceTitan |








@MOJ_ServiceMinder
Feature: Service Minder flow for MOJ franchise
  This feature covers Service Minder flow for MOJ franchise

  @MOJ_ServiceMinder_TC001
  Scenario Outline: Verify Service Minder iframe visibility
    Given User logs in to CaN application with "Admin" role
    And  User selects the new customer
    And User selects the brand
      | Brand   |
      | <Brand> |
    And User enters the ZipCode as "<ZipCode>"
    And User enters the notes as "<Notes>" and call type as "<CallType>"
    And User fill the customer details
      | Address   | Email   |
      | <Address> | <Email> |
    And User enters the below details in the CustomerType step
      | PrimaryLeadSource   | CustomerType   | AdditonalServiceType |
      | <PrimaryLeadSource> | <CustomerType> | Fly Control          |
    Then User verifies the iframe or Service Minder is visible
    And User logs out of CaN application

    Examples:
      | Brand | ZipCode | Notes | Address                       | Email       | PrimaryLeadSource | CustomerType | CallType    |
      | MOJ   | 99749   | test  | Tester Drive, Fort Washington | test@me.com | Email             | Commercial   | New Service |


  @MOJ_ServiceMinder_TC002
  Scenario Outline: Verify Service Minder isRequired message when Service Minder component Is Required
    Given User logs in to CaN application with "Admin" role
    And User navigates to "Studio" tab
    Then User navigates to Service Minder component for "Automation - MOJ-SM - call Type DND"
    And User verifies Service Minder component is Required
    And  User selects the new customer
    And User selects the brand
      | Brand   |
      | <Brand> |
    And User enters the ZipCode as "<ZipCode>"
    And User enters the notes as "<Notes>" and call type as "<CallType>"
    And User fill the customer details
      | Address   | Email   |
      | <Address> | <Email> |
    And User enters the below details in the CustomerType step
      | PrimaryLeadSource   | CustomerType   | AdditonalServiceType |
      | <PrimaryLeadSource> | <CustomerType> | Fly Control          |
    And User verifies Service Minder isRequired warning message
    And User logs out of CaN application

    Examples:
      | Brand | ZipCode | Notes | Address                       | Email       | PrimaryLeadSource | CustomerType | CallType    |
      | MOJ   | 99749   | test  | Tester Drive, Fort Washington | test@me.com | Email             | Commercial   | New Service |


  @MOJ_ServiceMinder_TC003
  Scenario Outline: Verify Service Minder not Required message when Service Minder component is not Required
    Given User logs in to CaN application with "Admin" role
    And User navigates to "Studio" tab
    Then User navigates to Service Minder component for "Automation - MOJ-SM - call Type DND"
   # And User verifies Service Minder component is not Required
    And User verifies Service Minder component isRequired is "false"
    And  User selects the new customer
    And User selects the brand
      | Brand   |
      | <Brand> |
    And User enters the ZipCode as "<ZipCode>"
    And User enters the notes as "<Notes>" and call type as "<CallType>"
    And User fill the customer details
      | Address   | Email   |
      | <Address> | <Email> |
    And User enters the below details in the CustomerType step
      | PrimaryLeadSource   | CustomerType   | AdditonalServiceType |
      | <PrimaryLeadSource> | <CustomerType> | Fly Control          |
    And User verifies Service Minder is not Required warning message
    And User logs out of CaN application

    Examples:
      | Brand | ZipCode | Notes | Address                       | Email       | PrimaryLeadSource | CustomerType | CallType    |
      | MOJ   | 99749   | test  | Tester Drive, Fort Washington | test@me.com | Email             | Commercial   | New Service |


  @MOJ_ServiceMinder_TC004
  Scenario Outline: Verify User can enter Credit card details when Service Minder component is Required
    Given User logs in to CaN application with "Admin" role
    And User navigates to "Studio" tab
    Then User navigates to Service Minder component for "Automation - MOJ-SM - call Type DND"
    And User verifies Service Minder component is Required
    And  User selects the new customer
    And User selects the brand
      | Brand   |
      | <Brand> |
    And User enters the ZipCode as "<ServiceZipCode>"
    And User enters the notes as "<Notes>" and call type as "<CallType>"
    And User fill the customer details
      | Address   | Email   |
      | <Address> | <Email> |
    And User enters the below details in the CustomerType step
      | PrimaryLeadSource   | CustomerType   | AdditonalServiceType |
      | <PrimaryLeadSource> | <CustomerType> | Fly Control          |
    And User verifies the skip credit card details warning message
    And User enters the Service Minder credit card information with below details
      | CardNumber   | ExpiryDate   | CVV   | NameOnAccount   | BillingAddress   | Address2   | City   | State   | BillingZipCode    |
      | <CardNumber> | <ExpiryDate> | <CVV> | <NameOnAccount> | <BillingAddress> | <Address2> | <City> | <State> | <BillingZipCode> |
    And User verifies Last 4 digit of Saved Card
    And User logs out of CaN application

    Examples:
      | Brand | ServiceZipCode | Notes | Address                       | Email       | PrimaryLeadSource | CustomerType | CallType    | CardNumber       | ExpiryDate | CVV | NameOnAccount | BillingAddress | Address2     | City  | State | BillingZipCode |
      | MOJ   | 99749          | test  | Tester Drive, Fort Washington | test@me.com | Email             | Commercial   | New Service | 4111111111111111 | 12/2029    | 222 | Test          | Howdy street   | Howdy street | Logan | OH    | 28803          |


  @MOJ_ServiceMinder_TC005
  Scenario Outline: Verify User can skip the Credit card details when Service Minder component is Required
    Given User logs in to CaN application with "Admin" role
    And User navigates to "Studio" tab
    Then User navigates to Service Minder component for "Automation - MOJ-SM - call Type DND"
    And User verifies Service Minder component is Required
    And  User selects the new customer
    And User selects the brand
      | Brand   |
      | <Brand> |
    And User enters the ZipCode as "<ZipCode>"
    And User enters the notes as "<Notes>" and call type as "<CallType>"
    And User fill the customer details
      | Address   | Email   |
      | <Address> | <Email> |
    And User enters the below details in the CustomerType step
      | PrimaryLeadSource   | CustomerType   | AdditonalServiceType |
      | <PrimaryLeadSource> | <CustomerType> | Fly Control          |
    And User verifies the skip credit card details warning message
    And User skips the Credit card details
    And User logs out of CaN application

    Examples:
      | Brand | ZipCode | Notes | Address                       | Email       | PrimaryLeadSource | CustomerType | CallType    |
      | MOJ   | 99749   | test  | Tester Drive, Fort Washington | test@me.com | Email             | Commercial   | New Service |


  @MOJ_ServiceMinder_TC006
  Scenario Outline: Verify User can skip the Credit card details when Service Minder component is not Required
    Given User logs in to CaN application with "Admin" role
    And User navigates to "Studio" tab
    Then User navigates to Service Minder component for "Automation - MOJ-SM - call Type DND"
   # And User verifies Service Minder component is not Required
    And User verifies Service Minder component isRequired is "false"
    And  User selects the new customer
    And User selects the brand
      | Brand   |
      | <Brand> |
    And User enters the ZipCode as "<ZipCode>"
    And User enters the notes as "<Notes>" and call type as "<CallType>"
    And User fill the customer details
      | Address   | Email   |
      | <Address> | <Email> |
    And User enters the below details in the CustomerType step
      | PrimaryLeadSource   | CustomerType   | AdditonalServiceType |
      | <PrimaryLeadSource> | <CustomerType> | Fly Control          |
    And User skips the Credit card details for not required
    And User logs out of CaN application

    Examples:
      | Brand | ZipCode | Notes | Address                       | Email       | PrimaryLeadSource | CustomerType | CallType    |
      | MOJ   | 99749   | test  | Tester Drive, Fort Washington | test@me.com | Email             | Commercial   | New Service |


  @MOJ_ServiceMinder_TC007
  Scenario Outline: Verify for an existing customer, if User doesn't change the zipcode then there will be no customer created
    Given User logs in to CaN application with "Admin" role
    Then User selects the existing customer
      | CallerNumber   |
      | <CallerNumber> |
    And User selects the brand
      | Brand   |
      | <Brand> |
    And User enters the notes as "<Notes>" and call type as "<CallType>"
    And User enters the below details in the CustomerType step
      | PrimaryLeadSource   | CustomerType   | AdditonalServiceType |
      | <PrimaryLeadSource> | <CustomerType> | Fly Control          |
    And User verifies Last 4 digit of Saved Card
    And User logs out of CaN application

    Examples:
      | Brand | Notes  | CallType    | CallerNumber | PrimaryLeadSource | CustomerType |
      | MOJ   | test  | New Service | 0925347497   | Email             | Commercial   |

  #Commenting below test cases as currently different location test zipcode is not available.
#  @MOJ_ServiceMinder_TC008
#  Scenario Outline: Verify for an existing customer, if User changes the zipcode then there will be a new customer created
#    Given User logs in to CaN application with "Admin" role
#    Then User selects the existing customer
#      | CallerNumber   |
#      | <CallerNumber> |
#    And User selects the brand
#      | Brand   |
#      | <Brand> |
#    And User enters the ZipCode as "<ZipCode>"
#    And User enters the notes as "<Notes>" and call type as "<CallType>"
#    And User fill the customer details
#      | Address   | Email   |
#      | <Address> | <Email> |
#    And User enters the below details in the CustomerType step
#      | PrimaryLeadSource   | CustomerType   | AdditonalServiceType |
#      | <PrimaryLeadSource> | <CustomerType> | Fly Control          |
#    And User verifies the Hosted Payment Page visibility
#    And User logs out of CaN application
#
#    Examples:
#      | Brand | ZipCode | Notes | Address                       | Email       | CallType    | CallerNumber | PrimaryLeadSource | CustomerType |
#      | MOJ   | 99749   | test  | Tester Drive, Fort Washington | test@me.com | New Service | 9876578543   | Email             | Commercial   |


  @MOJ_ServiceMinder_TC009
  Scenario: Verify error messages, for wrong credit card information
    Given User logs in to CaN application with "Admin" role
    And User selects the new customer
    And User selects the brand
      | Brand |
      | MOJ   |
    And User enters the ZipCode as "99749"
    And User enters the notes as "test" and call type as "New Service"
    And User fill the customer details
      | Address                       | Email       |
      | Tester Drive, Fort Washington | test@me.com |
    And User enters the below details in the CustomerType step
      | PrimaryLeadSource | CustomerType | AdditonalServiceType |
      | Email             | Commercial   | Fly Control          |
    And User validates Service Minder credit card errors for invalid credit card information with below details
      | CardNumber       | ExpiryDate | CVV  | NameOnAccount | BillingAddress | Address2     | City  | State | ZipCode |
      | 6982542983849832 | 12/2029    | 222  | Test          | Howdy street   | Howdy street | Logan | OH    | 28803   |
      | 4111111111111111 | 12/2023    | 222  | Test          | Howdy street   | Howdy street | Logan | OH    | 28803   |
      | 4111111111111111 | 12/2029    | 2222 | Test          | Howdy street   | Howdy street | Logan | OH    | 28803   |


  @CaN_Create_Lead
  Scenario Outline: Create Lead from CaN for <Brand> with <CallType> <CustomerType> customer and verify booking successful
    Given User logs in to CaN application with "Admin" role
    And  User selects the new customer
    And User selects the brand
      | Brand   |
      | <Brand> |
    And User enters the ZipCode as "<ZipCode>"
    And User enters the notes as "<Notes>" and call type as "<CallType>"
    And User fill the customer details
      | Address   | Email   |
      | <Address> | <Email> |
    And User enters the below details in the CustomerType step
      | PrimaryLeadSource   | CustomerType   | AdditonalServiceType |
      | <PrimaryLeadSource> | <CustomerType> | Fly Control          |
    And User enters the Service Minder credit card information with below details
      | CardNumber   | ExpiryDate   | CVV   | NameOnAccount   | BillingAddress   | Address2   | City   | State   | BillingZipCode    |
      | <CardNumber> | <ExpiryDate> | <CVV> | <NameOnAccount> | <BillingAddress> | <Address2> | <City> | <State> | <BillingZipCode> |
    And User verifies Last 4 digit of Saved Card
    Then User submit the Lead from CaN
      | Dispositions   | PoS   |
      | <Dispositions> | <PoS> |
    And User logs out of CaN application
    When User logs in to "SM" system
    Then Verify contact created in ServiceMinder
    Examples:
      | Brand | ZipCode |CallType     | Notes       | PrimaryLeadSource  | Address                     | Email           | CustomerType  | Dispositions                          | PoS         | CardNumber       | ExpiryDate | CVV | NameOnAccount | BillingAddress | Address2     | City  | State | BillingZipCode |
      | MOJ   |  99749  |New Service  | Test MOJ EnE | Email             | Tester Drive, Fort Washington  | moj@yopmail.com | Commercial   | Appointment Date / Time Not Available | ServiceMinder | 4111111111111111 | 12/2029    | 222 | Test          | Howdy street   | Howdy street | Logan | OH    | 28803          |

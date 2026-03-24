@CaN_Regression @MOJ_Worldpay @flaky
Feature: Worldpay flow for MOJ franchise
  This feature covers Worldpay flow for MOJ franchise

  @MOJ_Worldpay_TC001
 Scenario Outline: Verify Worldpay flow for MOJ franchise
    Given User logs in to CaN application with "Admin" role
    And  User selects the new customer
    And User selects the brand
      | Brand   |
      | <Brand> |
    And User enters the ZipCode as "<zipCode>"
    And User enters the notes as "<Notes>" and call type as "<CallType>"
    And User fill the customer details
      | Address   | Email   |
      | <Address> | <Email> |
    And User enters the below details in the Fee step
      | PrimaryLeadSource   | CustomerType   |
      | <PrimaryLeadSource> | <CustomerType> |
    And User enters the credit card Information
      | CardNumber   | ExpiryMonth   | ExpiryYear   | CVV   | zipCode   |
      | <CardNumber> | <ExpiryMonth> | <ExpiryYear> | <CVV> | <zipCode> |
    And User verifies Card saved successfully message  
    And User logs out of CaN application

    Examples:
      | Brand | CallType    | zipCode | ServiceType      | Notes            | PrimaryLeadSource | Address                     | Email           | CustomerType | Dispositions     | CardNumber       | ExpiryMonth | ExpiryYear | CVV |
      | MOJ   | New Service | 36526   | Mosquito Control | Mosquito Control | Email             | Capital Boulevard, Raleigh, | moj@yopmail.com | Commercial   | Customer Sign Up | 4111111111111111 | 07          | 2031       | 222 |


  @MOJ_Worldpay_TC002
  Scenario Outline: Verify error message for invalid credit card information when worldpay component Is Not Required
    Given User logs in to CaN application with "Admin" role
    When User navigates to "Studio" tab
    Then User navigates to Worldpay component for "MOJ - Call Type Cloned QA test"
    And User verifies Worldpay component is not Required
    And User selects the new customer
    And User selects the brand
      | Brand   |
      | <Brand> |
    And User enters the ZipCode as "<zipCode>"
    And User enters the notes as "<Notes>" and call type as "<CallType>"
    And User fill the customer details
      | Address   | Email   |
      | <Address> | <Email> |
    And User enters the below details in the Fee step
      | PrimaryLeadSource   | CustomerType   |
      | <PrimaryLeadSource> | <CustomerType> |
    And User enters the credit card Information
      | CardNumber   | ExpiryMonth   | ExpiryYear   | CVV   | zipCode   |
      | <CardNumber> | <ExpiryMonth> | <ExpiryYear> | <CVV> | <zipCode> |
    Then User verifies Error Message for invalid credit card information first 2 attempts
      | CardNumber   | ExpiryMonth   | ExpiryYear   | CVV   | zipCode   |
      | <CardNumber> | <ExpiryMonth> | <ExpiryYear> | <CVV> | <zipCode> |
    And User verifies Error Message for invalid credit card information third attempt
    And User logs out of CaN application

    Examples:
      | Brand | CallType    | zipCode | ServiceType      | Notes            | PrimaryLeadSource | Address                     | Email           | CustomerType | Dispositions     | CardNumber       | ExpiryMonth | ExpiryYear | CVV |
      | MOJ   | New Service | 36526   | Mosquito Control | Mosquito Control | Email             | Capital Boulevard, Raleigh, | moj@yopmail.com | Commercial   | Customer Sign Up | 4111111111111111 | 07          | 2031       | 333 |


  @MOJ_Worldpay_TC003
  Scenario Outline: Verify error message for invalid credit card information when worldpay component Is Required
    Given User logs in to CaN application with "Admin" role
    When User navigates to "Studio" tab
    Then User navigates to Worldpay component for "MOJ - Call Type Cloned QA test"
    And User verifies Worldpay component is Required
    And  User selects the new customer
    And User selects the brand
      | Brand   |
      | <Brand> |
    And User enters the ZipCode as "<zipCode>"
    And User enters the notes as "<Notes>" and call type as "<CallType>"
    And User fill the customer details
      | Address   | Email   |
      | <Address> | <Email> |
    And User enters the below details in the Fee step
      | PrimaryLeadSource   | CustomerType   |
      | <PrimaryLeadSource> | <CustomerType> |
    And User enters the credit card Information
      | CardNumber   | ExpiryMonth   | ExpiryYear   | CVV   | zipCode   |
      | <CardNumber> | <ExpiryMonth> | <ExpiryYear> | <CVV> | <zipCode> |
    Then User verifies Error Message for invalid credit card information first 2 attempts
      | CardNumber   | ExpiryMonth   | ExpiryYear   | CVV   | zipCode   |
      | <CardNumber> | <ExpiryMonth> | <ExpiryYear> | <CVV> | <zipCode> |
    And User verifies Error Message for invalid credit card information third attempt
    And User logs out of CaN application

    Examples:
      | Brand | CallType    | zipCode | ServiceType      | Notes            | PrimaryLeadSource | Address                     | Email           | CustomerType | Dispositions     | CardNumber       | ExpiryMonth | ExpiryYear | CVV |
      | MOJ   | New Service | 36526   | Mosquito Control | Mosquito Control | Email             | Capital Boulevard, Raleigh, | moj@yopmail.com | Commercial   | Customer Sign Up | 4111111111111111 | 07          | 2031       | 333 |
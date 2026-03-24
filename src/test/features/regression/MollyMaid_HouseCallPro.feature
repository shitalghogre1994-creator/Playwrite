@MLY_HouseCallPro @flaky
Feature: Service Minder flow for MollyMaid franchise
  This feature covers Service Minder flow for MollyMaid franchise

  @MLY_HouseCallPro_TC001
  Scenario Outline: Verify Lead submission for <Brand> with PoS HouseCallPro
     Given User logs in to CaN application with "Admin" role
    And  User selects the new customer
    And User selects the brand
      | Brand   |
      | <Brand> |
    And User enters the ZipCode and Name
    |  ZipCode  |
    | <ZipCode> |
    And User enters the notes and CallType
    | Notes | CallType |
    | <Notes> | <CallType> |
    And User fill the customer details without Name
      | Address   | Email   |
      | <Address> | <Email> |
    And User enters the below details in the Information page for MollyMaid
      | PrimaryLeadSource   | ServiceType   | CustomerType   | WaterAndElectricity   |
      | <PrimaryLeadSource> | <ServiceType> | <CustomerType> | <WaterAndElectricity> |
    Then User verifies the iframe or HouseCallPro is visible
    Then Add credit card
      | cardHolderName | cardNumber | cardExpiry | cvc | email| Zipcode| Address|
      | Jone Dear        | <creditCardNumber> |09/30|  765   |   <Email>   |  <ZipCode> |<Address>|
    Then User submit the Lead from CaN
      | Dispositions   | PoS   |
      | <Dispositions> | <PoS> |
    And User logs out of CaN application
    When User logs in to "HCP" system
    And Verify customer created in HCP and all details

    Examples:
      | Brand | ZipCode | Notes | Address | Email        | PrimaryLeadSource | CustomerType | CallType    |  ServiceType  |  WaterAndElectricity  | creditCardNumber|Dispositions                 | PoS  |
      | MLY   | 99749   | test  | Tester Drive, Fort Washington    | automationtest@gmail.com  | HouseCall App             | Residential   | New Service | Move In / Move Out Clean  |  Yes - Water and Electricity  |4242424242424242|Would Like to Think About It | HouseCallPro |

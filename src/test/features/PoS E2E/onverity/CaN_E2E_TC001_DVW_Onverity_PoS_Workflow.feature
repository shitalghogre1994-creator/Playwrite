@CaN_E2E
Feature: This feature covers lead submission from CaN for Onverity PoS system and process from PoS and update in Francforce database

  @CaN_E2E_TC001 @flaky
  Scenario Outline: Create Lead from CaN and process from Onverity PoS system

    Given User logs in to CaN application with "Admin" role
    And  User selects the new customer
    And User selects the brand
      | Brand   |
      | <Brand> |
    #And User enters the ZipCode
    And User enters the ZipCode and UserName
    And User enters the notes as "<Notes>" and call type as "<CallType>"
    And User fill the customer details without Name
      | Address   | Email   |
      | <Address> | <Email> |
    And User enters the below details in the Information page
      | PrimaryLeadSource   | SecondaryLeadSource   | CustomerType   | AdditonalServiceType   |
      | <PrimaryLeadSource> | <SecondaryLeadSource> | <CustomerType> | <AdditonalServiceType> |
    And User generate quotes
    Then User submit the Lead from CaN
      | Dispositions   | PoS   |
      | <Dispositions> | <PoS> |
    And User logs out of CaN application
    When User logs in to "Onverity" system
    Then Verify user is able to search lead
    And User converts lead to workorder with the following data
      | Status             | LeadConvertedStatus   |
      | <LeadUpdateStatus> | <LeadConvertedStatus> |
    When User updates workorder with the following data
      | StandardTax | Discount   | Notes   |
      | true        | <Discount> | <Notes> |
    Then User performs Invoice with the following data
      | InitialPaymentStatus   | Tax   | FormOfPayment   | FinalPaymentStatus   | BalanceDue   |
      | <InitialPaymentStatus> | <Tax> | <FormOfPayment> | <FinalPaymentStatus> | <BalanceDue> |
    When User fetches the sync job
    Then User verifies the sync job response
    And User verifies customer details synced
    And User verifies invoice details synced


    Examples:
      | Brand | CallType    | AdditonalServiceType | Notes           | PrimaryLeadSource | SecondaryL eadSource | Address                     | Email           | CustomerType | Dispositions                 | PoS      | LeadUpdateStatus | LeadConvertedStatus | Discount | Notes                                | InitialPaymentStatus | Tax   | FormOfPayment | FinalPaymentStatus | BalanceDue |
      | DVW   | New Service | Dryer Vent Repair    | Dryer Delinting | Email             | DescriptionTre       | Capital Boulevard, Raleigh, | dvw@yopmail.com | Residential  | Would Like to Think About It | Onverity | In Progress      | Converted           | $20.00   | Customer interested in cleaning hous | Unpaid               | $0.00 | Cash          | Paid               | $0.00      |


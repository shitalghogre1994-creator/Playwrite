@CaN_Outboundcalls @CaN_Smoke
Feature: This feature validates Call those are processed through lead Aggregator and Lead Processor

  @CaN_Outboundcalls_processed_through_lead_Aggregator
  Scenario: Verify Outbound calls those are processed through lead Aggregator
    Given User gets access token for email API
    When User composes and sends email from "ra-emailaccess@nbly.com" to "fivestarpaintingtestleads@dwyergroup.com" with subject "Test Mail" and body:
      """
      First Name: Test
      Last Name: Test
      Zip Code: 76707
      Phone: 7634839833
      Email: test@test.com
      Comments: This is a test mail - please ignore the request.
      Are you a new customer?: Yes, I'm a potential new customer
      Sign me up to receive the latest updates, offers, and helpful hints: Yes
      """
    Then User verifies email has moved to processed folder in target mailbox via Outlook
    Then User logs to CaN application with "admin" role
    Then User validates the outbound call in CAN application
    Then User logs out of CaN application

  @CaN_Outboundcalls_processed_through_lead_Processor
  Scenario Outline: Verify Outbound calls those are processed through lead Processor and are posted in CAN Outbound calls page
    Given User request the URL "<url>"
    Then User logs to CaN application with "admin" role
    Then User validates the outbound call in CAN application posted via API
    Then User logs out of CaN application

    Examples:
      | url |
      | https://api2-test.dwyergroup.com/Core/v5/WebhookEvents/98CE6089-9CAC-4B53-8A52-22DDF76E767F/ConceptHook/NBR/VendorLeads |

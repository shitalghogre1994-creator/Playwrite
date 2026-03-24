@CaN_Rule_Engine_E2E
Feature: This feature validates that the email is getting triggered or not after a FollowUp call is placed, and the rule engine is enabled, provided every condition in the rule is satisfied

  @CaN_Rule_Engine_Bulk_Email_Verification
  Scenario Outline: Verify Bulk Email verification after all the Rule Engine tests for <Module>
    Given perform bulk email validation

    @CaN_Rule_Engine_FollowUp_E2E
    Examples:
      | Module   |
      | FollowUp |

    @CaN_RE_ScheduledService
    Examples:
      | Module    |
      | Scheduled |

    @CaN_RE_UnscheduledService
    Examples:
      | Module      |
      | Unscheduled |
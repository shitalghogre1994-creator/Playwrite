import {LoginService} from "./login/LoginService";
import {LoginServiceFactory} from "../../../factory/LoginServiceFactory";
import {LeadService} from "../lead/LeadService";
import {LeadServiceFactory} from "../../../factory/LeadServiceFactory";
import TestContext from "../../../state/TestContext";
import {CustomerService} from "../customer/CustomerService";
import {CustomerServiceFactory} from "../../../factory/CustomerServiceFactory";
import {CommonService} from "../common/CommonService";
import {CommonServiceFactory} from "../../../factory/CommonServiceFactory";
import {CaNServiceFactory} from "../../../factory/CaNServiceFactory";
import {ScheduleService} from "../schedule/ScheduleService";
import {ScheduleServiceFactory} from "../../../factory/ScheduleServiceFactory";
import {CampaignService} from "../campaign/CampaignService";
import {CampaignServiceFactory} from "../../../factory/CampaignServiceFactory";
import {BillingService} from "../billing/BillingService";
import {BillingServiceFactory} from "../../../factory/BillingServiceFactory";
import {AdminService} from "../admin/AdminService";
import {AdminServiceFactory} from "../../../factory/AdminServiceFactory";
import {StudioServiceFactory} from "../../../factory/StudioServiceFactory";
import {StudioService} from "../studio/StudioService";
import {RuleService} from "../rule/RuleService";
import {RuleServiceFactory} from "../../../factory/RuleServiceFactory";
import {PaymentService} from "../payment/PaymentService";
import {PaymentServiceFactory} from "../../../factory/PaymentServiceFactory";
import {PoSService} from "../pos/PoSService";
import {PoSServiceFactory} from "../../../factory/PoSServiceFactory";
import {FrenchiseCalendarServiceFactory} from "../../../factory/FrenchiseCalendarServiceFactory";
import {FrenchiseCalendarService} from "../frenchiseCalendar/FrenchiseCalendarService";
import {CESService} from "../ces/CESService";
import {SettingsService} from "../settings/SettingsService";
import {SettingsServiceFactory} from "../../../factory/SettingsServiceFactory";
import {EmailService} from "../email/EmailService";
import {EmailServiceFactory} from "../../../factory/EmailServiceFactory";
import {ncsService} from "../ncs/ncsService";
import {NCSServiceFactory} from "../../../factory/NCSServiceFactory";
import {serviceMinderService} from "../serviceMinder/serviceMinderService";
import {ServiceMinderServiceFactory} from "../../../factory/ServiceMinderServiceFactory";
import {HouseCallProServiceFactory} from "../../../factory/HouseCallProServiceFactory";
import {houseCallProService} from "../HouseCallPro/HouseCallProService";

export class NblySession {
    getLoginService(testContext: TestContext): LoginService | null {
        return new LoginServiceFactory(testContext).getService();
    }

    getLeadService(testContext: TestContext): LeadService | null {
        return new LeadServiceFactory(testContext).getService();
    }

    getCustomerService(testContext: TestContext): CustomerService | null {
        return new CustomerServiceFactory(testContext).getService();
    }

    getCommonService(testContext: TestContext): CommonService | null {
        return new CommonServiceFactory(testContext).getService();
    }

    getCaNService(testContext: TestContext): LeadService | null {
        return new CaNServiceFactory(testContext).getService();
    }

    getScheduleService(testContext: TestContext): ScheduleService | null {
        return new ScheduleServiceFactory(testContext).getService();
    }

    getCampaignService(testContext: TestContext): CampaignService | null {
        return new CampaignServiceFactory(testContext).getService()
    }

    getBillingService(testContext: TestContext): BillingService | null {
        return new BillingServiceFactory(testContext).getService()
    }

    getStudioService(testContext: TestContext): StudioService | null {
        return new StudioServiceFactory(testContext).getService()
    }

    getAdminService(testContext: TestContext): AdminService | null {
        return new AdminServiceFactory(testContext).getService()
    }

    getRuleService(testContext: TestContext): RuleService | null {
        return new RuleServiceFactory(testContext).getService();
    }

    getPOSService(testContext: TestContext): PoSService | null {
        return new PoSServiceFactory(testContext).getService();
    }

    getPaymentService(testContext: TestContext): PaymentService | null {
        return new PaymentServiceFactory(testContext).getService()
    }

    getFrenchiseCalendarService(testContext: TestContext): FrenchiseCalendarService | null {
        return new FrenchiseCalendarServiceFactory(testContext).getService();
    }

    getCESService(testContext: TestContext): CESService | null {
        return new CESService(testContext);
    }

    getCallIdFromURL(testContext: TestContext): CESService | null {
        return new CESService(testContext);
    }

    getSettingsService(testContext: TestContext): SettingsService | null {
        return new SettingsServiceFactory(testContext).getService();
    }

    getEmailService(testContext: TestContext): EmailService | null {
        return new EmailServiceFactory(testContext).getService();
    }
    //method to get NCS
    getNcsService(testContext: TestContext):ncsService | null{
        return new NCSServiceFactory(testContext).getNcsService()
    }
    getSMService(testContext: TestContext): serviceMinderService| null{
        return new ServiceMinderServiceFactory(testContext).getSMService()
    }
    getHCPService(testContext: TestContext): houseCallProService| null{
        return new HouseCallProServiceFactory(testContext).getHCPService()
    }
}
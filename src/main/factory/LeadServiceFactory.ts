import {LeadService} from "../domain/service/lead/LeadService";
import DVWWebLeadService from "../domain/service/lead/dvw/DVWWebLeadService";
import TestContext from "../state/TestContext";
import FSPWebLeadService from "../domain/service/lead/fsp/FSPWebLeadService";
import DVWApiLeadService from "../domain/service/lead/dvw/DVWApiLeadService";
import FSPApiLeadService from "../domain/service/lead/fsp/FSPApiLeadService";
import MOJApiLeadService from "../domain/service/lead/moj/MOJApiLeadService";
import MOJWebLeadService from "../domain/service/lead/moj/MOJWebLeadService";
import MDGApiLeadService from "../domain/service/lead/mdg/MDGApiLeadService";
import MDGWebLeadService from "../domain/service/lead/mdg/MDGWebLeadService";
import MREWebLeadService from "../domain/service/lead/mre/MREWebLeadService";
import MREApiLeadService from "../domain/service/lead/mre/MREApiLeadService";
import MRHWebLeadService from "../domain/service/lead/mrh/MRHWebLeadService";
import MRHApiLeadService from "../domain/service/lead/mrh/MRHApiLeadService";
import MRRApiLeadService from "../domain/service/lead/mrr/MRRApiLeadService";
import SHGApiLeadService from "../domain/service/lead/shg/SHGApiLeadService";
import SHGWebLeadService from "../domain/service/lead/shg/SHGWebLeadService";
import MLYWebLeadService from "../domain/service/lead/mly/MLYWebLeadService";
import MLYApiLeadService from "../domain/service/lead/mly/MLYApiLeadService";
import GUYWebLeadService from "../domain/service/lead/guy/GUYWebLeadService";
import GUYApiLeadService from "../domain/service/lead/guy/GUYApiLeadService";
import ASVWebLeadService from "../domain/service/lead/asv/ASVWebLeadService";
import ASVApiLeadService from "../domain/service/lead/asv/ASVApiLeadService";
import LAPWebLeadService from "../domain/service/lead/lap/LAPWebLeadService";
import LAPApiLeadService from "../domain/service/lead/lap/LAPApiLeadService";
import MRRWebLeadService from "../domain/service/lead/mrr/MRRWebLeadService";
import RBWWebLeadService from "../domain/service/lead/rbw/RBWWebLeadService";
import RBWApiLeadService from "../domain/service/lead/rbw/RBWApiLeadService";
import MRAApiLeadService from "../domain/service/lead/mra/MRAApiLeadService";
import MRAWebLeadService from "../domain/service/lead/mra/MRAWebLeadService";
import PDSWebLeadService from "../domain/service/lead/pds/PDSWebLeadService";
import PDSApiLeadService from "../domain/service/lead/pds/PDSApiLeadService";
import JUKWebLeadService from "../domain/service/lead/juk/JUKWebLeadService";
import JUKApiLeadService from "../domain/service/lead/juk/JUKApiLeadService";
import RPMWebLeadService from "../domain/service/lead/rpm/RPMWebLeadService";
import WDGWebLeadService from "../domain/service/lead/wdg/WDGWebLeadService";
import NBLYWebLeadService from "../domain/service/lead/nbly/NBLYWebLeadService";
import RPMApiLeadService from "../domain/service/lead/rpm/RPMApiLeadService";
import WDGApiLeadService from "../domain/service/lead/wdg/WDGApiLeadService";
import NBLYApiLeadService from "../domain/service/lead/nbly/NBLYApiLeadService";
import HMCWebLeadService from "../domain/service/lead/hmc/HMCWebLeadService";
import HMSWebLeadService from "../domain/service/lead/hms/HMSWebLeadService";

export class LeadServiceFactory {

    constructor(private world: TestContext) {
        // Constructor (if needed)
    }

    // Method to create and return SettingsService instance
    getService(): LeadService | null {

        let channel = null;
        let brand = null;

        if (this.world.getExecutionPath() !== undefined) {
            channel = this.world.getExecutionPath();
            brand = this.world.getBrand();
        } else {
            channel = this.world.parameters.executionPath;
            brand = this.world.getBrand();
        }

        if (!channel || !brand) {
            return null;
        }

        switch (channel.toUpperCase()) {
            case "WEB":
                switch (brand.toUpperCase()) {
                    case "DVW":
                        return new DVWWebLeadService(this.world);
                    case "FSP":
                        return new FSPWebLeadService(this.world);
                    case "MOJ":
                        return new MOJWebLeadService(this.world)
                    case"MDG":
                        return new MDGWebLeadService(this.world)
                    case"MRE":
                        return new MREWebLeadService(this.world)
                    case"MRH":
                        return new MRHWebLeadService(this.world)
                    case"MRR":
                        return new MRRWebLeadService(this.world)
                    case"SHG":
                        return new SHGWebLeadService(this.world)
                    case"MLY":
                        return new MLYWebLeadService(this.world)
                    case"GUY":
                        return new GUYWebLeadService(this.world)
                    case"ASV":
                        return new ASVWebLeadService(this.world)
                    case "LAP":
                        return new LAPWebLeadService(this.world)
                    case "RBW":
                        return new RBWWebLeadService(this.world)
                    case "MRA":
                        return new MRAWebLeadService(this.world)
                    case "PDS":
                        return new PDSWebLeadService(this.world)
                    case "JUK":
                        return new JUKWebLeadService(this.world);
                    case "RPM":
                        return new RPMWebLeadService(this.world);
                    case "WDG":
                        return new WDGWebLeadService(this.world);
                    case "NBLY":
                        return new NBLYWebLeadService(this.world);
                    case "HMC":
                        return new HMCWebLeadService(this.world);
                    case "HMS":
                        return new HMSWebLeadService(this.world);
                }
                break;
            case "API":
                switch (brand.toUpperCase()) {
                    case "DVW":
                        return new DVWApiLeadService(this.world);
                    case "FSP":
                        return new FSPApiLeadService(this.world);
                    case "MOJ":
                        return new MOJApiLeadService(this.world)
                    case"MDG":
                        return new MDGApiLeadService(this.world)
                    case "MRE":
                        return new MREApiLeadService(this.world);
                    case "MRH":
                        return new MRHApiLeadService(this.world);
                    case "MRR":
                        return new MRRApiLeadService(this.world);
                    case "SHG":
                        return new SHGApiLeadService(this.world);
                    case "MLY":
                        return new MLYApiLeadService(this.world)
                    case "GUY":
                        return new GUYApiLeadService(this.world)
                    case "ASV":
                        return new ASVApiLeadService(this.world)
                    case "LAP":
                        return new LAPApiLeadService(this.world)
                    case "RBW":
                        return new RBWApiLeadService(this.world)
                    case "MRA":
                        return new MRAApiLeadService(this.world)
                    case "PDS":
                        return new PDSApiLeadService(this.world)
                    case "JUK":
                        return new JUKApiLeadService(this.world);
                    case "RPM":
                        return new RPMApiLeadService(this.world);
                    case "WDG":
                        return new WDGApiLeadService(this.world);
                    case "NBLY":
                        return new NBLYApiLeadService(this.world);
                    case "HMC":
                        return new NBLYWebLeadService(this.world);
                    case "HMS":
                        return new NBLYWebLeadService(this.world);
                }
                break;
            default:
                return null;
        }
        return null;
    }
}

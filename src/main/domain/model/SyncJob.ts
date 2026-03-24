export default class SyncJob{

    private posSyncJobResponse: any;
    private posSyncJobId: number;
    private posSyncCustomerId: number;
    private posSyncLocationId: number;
    private posCustomerResponse: any;
    private posContactsResponse: any;
    private posInvoiceResponse: any;
    private posAddressResponse: any;

    getPOSSyncJobResponse(){
        return this.posSyncJobResponse;
    }

    setPOSSyncJobResponse(value){
        this.posSyncJobResponse = value;
    }

    getPOSSyncJobId(): number{
        return this.posSyncJobId;
    }

    setPOSSyncJobId(value: number){
        this.posSyncJobId = value;
    }

    getPOSSyncCustomerId(): number {
        return this.posSyncCustomerId;
    }

    setPOSSyncCustomerId(value: number){
        this.posSyncCustomerId = value;
    }

    getPOSSyncLocationId(): number {
        return this.posSyncLocationId;
    }

    setPOSSyncLocationId(value: number ){
        this.posSyncLocationId = value;
    }

    getPOSCustomerResponse(){
        return this.posCustomerResponse;
    }

    setPOSCustomerResponse(value){
        this.posCustomerResponse = value;
    }

    getPOSContactsResponse(){
        return this.posContactsResponse;
    }

    setPOSContactsResponse(value){
        this.posContactsResponse = value;
    }

    getPOSInvoiceResponse(){
        return this.posInvoiceResponse;
    }

    setPOSInvoiceResponse(value){
        this.posInvoiceResponse = value;
    }

    getPOSAddressResponse(){
        return this.posAddressResponse;
    }

    setPOSAddressResponse(value){
        this.posAddressResponse = value;
    }
}
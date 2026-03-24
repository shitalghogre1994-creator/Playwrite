export default class Customer {

    private customerType: string;
    private customerValue: string;
    private customerName: string;
    private customerFN: string;
    private customerLN: string;
    private customerEmail: string;
    private phoneNumber: string;
    private address: string;
    private customerId: string;
    private pos:string;

    getCustomerValue(): string {
        return this.customerValue;
    }

    setCustomerValue(value: string) {
        this.customerValue = value;
    }
    getCustomerId(): string {
        return this.customerId;
    }

    setCustomerId(value: string) {
        this.customerId = value;
    }

    getCustomerType(): string {
        return this.customerType;
    }

    setCustomerType(value: string) {
        this.customerType = value;
    }

    getCustomerEmail(): string{
        return this.customerEmail;
    }

    setCustomerEmail(value: string) : void{
        this.customerEmail = value;
    }

    getCustomerName(): string {
        return this.customerName;
    }

    setCustomerName(value: string) {
        this.customerName = value;
    }

    getCustomerLN(): string {
        return this.customerLN;
    }

    setCustomerLN(value: string) {
        this.customerLN = value;
    }

    getCustomerFN(): string {
        return this.customerFN;
    }

    setCustomerFN(value: string) {
        this.customerFN = value;
    }

    getPhoneNumber(): string {
        return this.phoneNumber;
    }

    setPhoneNumber(value: string) {
        this.phoneNumber = value;
    }

    getAddress(): string {
        return this.address;
    }

    setAddress(value: string){
        this.address = value;
    }
    setPos(value:string){
        this.pos=value;
    }

    getPos():string{
        return this.pos;
    }

}
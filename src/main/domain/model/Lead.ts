import Customer from "./Customer";

export default class Lead {

    private appointmentType: string;
    private referralType: string;
    private referralName: string;
    private customer: Customer;
    private leadNumber: string;
    private status: string;
    private privateNotes: string;
    private publicNotes: string;
    private contractorNotes: string;
    private floor: string;
    private notes: string;
    private startDate: string;
    private name: string;
    private endDate:string;
    private phoneNumber:string;
    private zipCode:string;
    private serviceType:string;
    private pos:string;
    private description:string;

    getAppointmentType(): string {
        return this.appointmentType;
    }

    setAppointmentType(value: string) {
        this.appointmentType = value;
    }

    getReferralType(): string {
        return this.referralType;
    }

    setReferralType(value: string) {
        this.referralType = value;
    }

    getReferralName(): string {
        return this.referralName;
    }

    setReferralName(value: string) {
        this.referralName = value;
    }

    getCustomer(): Customer {
        return this.customer;
    }

    setCustomer(value: Customer) {
        this.customer = value;
    }

    getLeadNumber(): string {
        return this.leadNumber;
    }

    setLeadNumber(value: string) {
        this.leadNumber = value;
    }

    getStatus(): string {
        return this.status;
    }

    setStatus(value: string) {
        this.status = value;
    }

    getPrivateNotes(): string {
        return this.privateNotes;
    }

    setPrivateNotes(value: string) {
        this.privateNotes = value;
    }

    getPublicNotes(): string {
        return this.publicNotes;
    }

    setPublicNotes(value: string) {
        this.publicNotes = value;
    }

    getContractorNotes(): string {
        return this.contractorNotes;
    }

    setContractorNotes(value: string) {
        this.contractorNotes = value;
    }

    getFloor(): string {
        return this.floor;
    }

    setFloor(value: string) {
        this.floor = value;
    }

    getNotes(): string {
        return this.notes;
    }

    setNotes(value: string) {
        this.notes = value;
    }

    setStartDate(value: string){
        this.startDate = value;
    }

    getStartDate(): string {
        return this.startDate;
    }

    setEndDate(value:string){
        this.endDate=value;
    }

    getEndDate():string{
        return this.endDate;
    }
    setName(value:string){
        this.name=value;
    }

    getName():string{
        return this.name;
    }

    setPhoneNumber(value:string){
        this.phoneNumber=value;
    }

    getPhoneNumber():string{
        return this.phoneNumber
    }

    setZipCode(value:string){
        this.zipCode=value;
    }

    getZipCode():string{
        return this.zipCode
    }

    setServiceType(value:string){
        this.serviceType=value;
    }

    getServiceType():string{
        return this.serviceType
    }

    setPos(value:string){
        this.pos=value;
    }

    getPos():string{
        return this.pos;
    }

    setDescription(value:string){
        this.description=value;
    }

    getDescription():string{
        return this.description;
    }
}
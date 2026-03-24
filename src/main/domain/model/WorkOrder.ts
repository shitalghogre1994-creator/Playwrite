import Customer from "./Customer";

export default class WorkOrder {
    private workOrderNumber;
    private workOrderStatus;
    private paymentStatus;
    private customer: Customer;
    private referralType: string;
    private refrralName: string;
    private floor: string;
    private servicePro: string;
    private futureDate: string;
    private status: string;
    private notes: string;
    private takeDeposit: boolean;
    private isDispatchBoard: boolean;
    private invoiceNumber;
    private taxAmount;
    private discountAmount;
    private subTotalAmount;
    private totalAmount;

    getCustomer(): Customer {
        return this.customer;
    }

    setCustomer(value: Customer) {
        this.customer = value;
    }

    getWorkOrderNumber() {
        return this.workOrderNumber;
    }

    setWorkOrderNumber(value) {
        this.workOrderNumber = value;
    }

    getWorkOrderStatus() {
        return this.workOrderStatus;
    }

    setWorkOrderStatus(value) {
        this.workOrderStatus = value;
    }

    getPaymentStatus() {
        return this.paymentStatus;
    }

    setPaymentStatus(value) {
        this.paymentStatus = value;
    }

    getReferralType(): string {
        return this.referralType;
    }

    setReferralType(value: string) {
        this.referralType = value;
    }

    getTakeDeposit(): boolean {
        return this.takeDeposit;
    }

    setTakeDeposit(value: boolean) {
        this.takeDeposit = value;
    }

    getReferralName(): string {
        return this.refrralName;
    }

    setReferralName(value: string) {
        this.refrralName = value;
    }

    getStatus(): string {
        return this.status;
    }

    setStatus(value: string){
        this.status = value;
    }

    getFloor(): string {
        return this.floor;
    }

    setFloor(value: string) {
        this.floor = value;
    }

    getFutureDate(): string {
        return this.futureDate;
    }

    setFutureDate(value: string) {
        this.futureDate = value;
    }

    getServicePro(): string {
        return this.servicePro;
    }

    setServicePro(value: string){
        this.servicePro = value;
    }

    getNotes(): string {
        return this.notes;
    }

    setNotes(value: string){
        this.notes = value;
    }

    getIsDispatchBoard(): boolean {
        return this.isDispatchBoard;
    }

    setDispatchBoard(value: boolean){
        this.isDispatchBoard = value;
    }

    getInvoiceNumber(){
        return this.invoiceNumber;
    }

    setInvoiceNumber(value){
        this.invoiceNumber= value;
    }

    getTaxAmount(): string {
        return this.taxAmount;
    }

    setTaxAmount(value: string){
        this.taxAmount = value;
    }

    getDiscountAmount(): string {
        return this.discountAmount;
    }

    setDiscountAmount(value: string){
        this.discountAmount = value;
    }

    getSubtotalAmount(): string {
        return this.subTotalAmount;
    }

    setSubTotalAmount(value: string) {
        this.subTotalAmount = value;
    }

    getTotalAmount(): string {
       return this.totalAmount;
    }

    setTotalAmount(value: string){
        this.totalAmount = value;
    }

}
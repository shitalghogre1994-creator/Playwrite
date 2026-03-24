export default class AdminConfigs {
    private assignmentNumber: string;
    private associatedWith: string;
    private franchiseLicense: string;
    private assignmentForwardTo: string;
    private assignmentReceivingNumber: string;
    private assignmentWhen: string;
    private assignmentNotes: string;
    private ncsFirstName: string;
    private ncsLastName: string;
    private ncsEmail: string;
    private ncsPhoneNumber: string;
    private ncsBrand: string[];
    private isNcsContactCreated: boolean;
    private serviceItemName: string;
    private isServiceItemCreated: boolean;
    private bundleName: string;
    private brand: string;
    private category: string;
    private subCategory: string;
    private bundleDescription: string;
    private activeStatus: boolean;
    private isServiceBundleCreated: boolean;
    private rateOfWork: number;
    private copiedWebLocation: string;
   

    getAssignmentNumber(): string {
        return this.assignmentNumber;
    }

    setAssignmentNumber(value: string){
        this.assignmentNumber = value;
    }

    getAssociatedWith(): string {
        return this.associatedWith;
    }

    getFranchiseLicense(): string {
        return this.franchiseLicense;
    }

    setFranchiseLicense(value: string){
        this.franchiseLicense = value;
    }

    setAssociatedWith(value: string){
        this.associatedWith = value;
    }

    getAssignmentForwardTo(): string {
        return this.assignmentForwardTo;
    }

    setAssignmentForwardTo(value: string){
        this.assignmentForwardTo = value;
    }

    getAssignmentReceivingNumber(): string {
        return this.assignmentReceivingNumber;
    }

    setAssignmentReceivingNumber(value: string){
        this.assignmentReceivingNumber = value;
    }

    getAssignmentWhen(): string {
        return this.assignmentWhen;
    }

    setAssignmentWhen(value: string){
        this.assignmentWhen = value;
    }

    getAssignmentNotes(): string {
        return this.assignmentNotes;
    }

    setAssignmentNotes(value: string){
        this.assignmentNotes = value;
    }
    
    getNcsFirstName(): string {
        return this.ncsFirstName;
    }
    
    setNcsFirstName(value: string) {
        this.ncsFirstName = value;
    }
    
    getNcsLastName(): string {
        return this.ncsLastName;
    }
    
    setNcsLastName(value: string) {
        this.ncsLastName = value;
    }
    
    getNcsEmail(): string {
        return this.ncsEmail;
    }
    
    setNcsEmail(value: string) {
        this.ncsEmail = value;
    }
    
    getNcsPhoneNumber(): string {
        return this.ncsPhoneNumber;
    }
    
    setNcsPhoneNumber(value: string) {
        this.ncsPhoneNumber = value;
    }
    
    getNcsBrand(): string {
        return Array.isArray(this.ncsBrand) ? this.ncsBrand[0] : this.ncsBrand;
    }
    
    setNcsBrand(value: string | string[]) {
        this.ncsBrand = Array.isArray(value) ? value : [value];
    }

    getNcsContactName(): string {
        return `${this.ncsFirstName || ''} ${this.ncsLastName || ''}`.trim();
    }
    
    getIsNcsContactCreated(): boolean {
        return this.isNcsContactCreated;
    }
    
    setIsNcsContactCreated(value: boolean) {
        this.isNcsContactCreated = value;
    }
    
    getBundleName(): string {
        return this.bundleName;
    }

    setBundleName(bundleName: string): void {
        this.bundleName = bundleName;
    }

    getBrand(): string {
        return this.brand;
    }

    setBrand(brand: string): void {
        this.brand = brand;
    }

    getCategory(): string {
        return this.category;
    }

    setCategory(category: string): void {
        this.category = category;
    }

    getSubCategory(): string {
        return this.subCategory;
    }

    setSubCategory(subCategory: string): void {
        this.subCategory = subCategory;
    }

    getBundleDescription(): string {
        return this.bundleDescription;
    }

    setBundleDescription(bundleDescription: string): void {
        this.bundleDescription = bundleDescription;
    }

    getActiveStatus(): boolean {
        return this.activeStatus;
    }

    setActiveStatus(activeStatus: boolean): void {
        this.activeStatus = activeStatus;
    }

    getIsServiceBundleCreated(): boolean {
        return this.isServiceBundleCreated;
    }

    setIsServiceBundleCreated(isServiceBundleCreated: boolean): void {
        this.isServiceBundleCreated = isServiceBundleCreated;
    }

    getRateOfWork(): number {
        return this.rateOfWork;
    }

    setRateOfWork(rateOfWork: number): void {
        this.rateOfWork = rateOfWork;
    }

    getServiceItemName(): string {
        return this.serviceItemName;
    }

    setServiceItemName(serviceItemName: string): void {
        this.serviceItemName = serviceItemName;
    }

    getIsServiceItemCreated(): boolean {
        return this.isServiceItemCreated;
    }

    setIsServiceItemCreated(isServiceItemCreated: boolean): void {
        this.isServiceItemCreated = isServiceItemCreated;
    }

    getCopiedWebLocation(): string {
        return this.copiedWebLocation;
    }

    setCopiedWebLocation(copiedWebLocation: string): void {
        this.copiedWebLocation = copiedWebLocation;
    }
}

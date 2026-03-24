export default class Ces {
    private apiResponse: any = null;
    private brand: string = '';
    private webLocationId: string = '';
    private profileId: string = '';
    private contactName: string = '';
    private contactNumber: string = '';
    private contactEmail: string = '';
    private contactFlag: boolean = false;
    private emailFlag: boolean = false;
    private bookingType: string = '';
    private blackoutDate: boolean = false;
    private blackoutDateId: string = '';

    getApiResponse(): any {
        return this.apiResponse;
    }

    setApiResponse(apiResponse: any): void {
        this.apiResponse = apiResponse;
    }   

    getBrand(): string {
        return this.brand;
    }

    setBrand(brand: string): void {
        this.brand = brand;
    }

    getWebLocationId(): string{
        return this.webLocationId;
    }

    setWebLocationId(webLocationId: string): void {
        this.webLocationId = webLocationId;
    }

    getProfileId(): string{
        return this.profileId;
    }

    setProfileId(profileId: string): void {
        this.profileId = profileId;
    }

    getContactName(): string {
        return this.contactName;
    }

    setContactName(contactName: string): void {
        this.contactName = contactName;
    }

    getContactNumber(): string {
        return this.contactNumber;
    }

    setContactNumber(contactNumber: string): void {
        this.contactNumber = contactNumber;
    }

    getContactEmail(): string {
        return this.contactEmail;
    }

    setContactEmail(contactEmail: string): void {
        this.contactEmail = contactEmail;
    }

    getContactFlag(): boolean {
        return this.contactFlag;
    }

    setContactFlag(contactFlag: boolean): void {
        this.contactFlag = contactFlag;
    }

    getEmailFlag(): boolean {
        return this.emailFlag;
    }

    setEmailFlag(emailFlag: boolean): void {
        this.emailFlag = emailFlag;
    }

    getBookingType(): string {
        return this.bookingType;
    }

    setBookingType(bookingType: string): void {
        this.bookingType = bookingType;
    }

    getBlackoutDate(): boolean {
        return this.blackoutDate;
    }

    setBlackoutDate(blackoutDate: boolean): void {
        this.blackoutDate = blackoutDate;
    }

    getBlackoutDateId(): string {
        return this.blackoutDateId;
    }

    setBlackoutDateId(blackoutDateId: string): void {
        this.blackoutDateId = blackoutDateId;
    }
    
}
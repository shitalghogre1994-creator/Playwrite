export default class Billing {
    private rateCardName: string;
    private rateCardDisplayName: string;
    private rateFeeName: string;
    private brand: string;
    private activeDate: string;
    private endDate: string;
    private status: boolean;
    private rateFeeNotes: string;
    private rateFeeActiveStatus: boolean;
    private rateFeeAmount: number;
    private rateFeeStartDate: string;
    private rateFeeEndDate: string;
    private rateFeeDisplayName: string;

    getRateCardName(): string {
        return this.rateCardName;
    }
    setRateCardName(value: string) {
        this.rateCardName = value;
    }
    getRateCardDisplayName(): string {
        return this.rateCardDisplayName;
    }
    setRateCardDisplayName(value: string) {
        this.rateCardDisplayName = value;
    }
    getRateFeeName(): string {
        return this.rateFeeName;
    }
    setRateFeeName(value: string) {
        this.rateFeeName = value;
    }
    getBrand(): string {
        return this.brand;
    }
    setBrand(value: string) {
        this.brand = value;
    }
    getActiveDate(): string {
        return this.activeDate;
    }
    setActiveDate(value: string) {
        this.activeDate = value;
    }
    getEndDate(): string {
        return this.endDate;
    }
    setEndDate(value: string) {
        this.endDate = value;
    }
    getStatus(): boolean {
        return this.status;
    }
    setStatus(value: boolean) {
        this.status = value;
    }
    getRateFeeNotes(): string {
        return this.rateFeeNotes;
    }
    setRateFeeNotes(value: string) {
        this.rateFeeNotes = value;
    }
    getRateFeeActiveStatus(): boolean {
        return this.rateFeeActiveStatus;
    }
    setRateFeeActiveStatus(value: boolean) {
        this.rateFeeActiveStatus = value;
    }
    getRateFeeAmount(): number {
        return this.rateFeeAmount;
    }
    setRateFeeAmount(value: number) {
        this.rateFeeAmount = value;
    }
    getRateFeeStartDate(): string {
        return this.rateFeeStartDate;
    }
    setRateFeeStartDate(value: string) {
        this.rateFeeStartDate = value;
    }
    getRateFeeEndDate(): string {
        return this.rateFeeEndDate;
    }
    setRateFeeEndDate(value: string) {
        this.rateFeeEndDate = value;
    }
    getRateFeeDisplayName(): string {
        return this.rateFeeDisplayName;
    }
    setRateFeeDisplayName(value: string) {
        this.rateFeeDisplayName = value;
    }
    
    


}


export default class FranchiseProfile {
    private currentBasePrice: string;
    private updatedBasePrice: string;
    private brand: string;
    private licenseNumber: string;
    private callCenter: string;
    private pertinentNotes: string;
    private callTypes   : string;
    private vendor: string;
    private routeDestination: string;
    private serviceType: string;
    private category: string;
    private volumeStartPrice: string;
    private volumeEndPrice: string;
    private volumePricingType: string;
    private volumeMinQuantity: string;
    private isVolumePricingCreated: boolean;

    getCurrentBasePrice(): string {
        return this.currentBasePrice;
    }

    getUpdatedBasePrice(): string {
        return this.updatedBasePrice;
    }

    setCurrentBasePrice(currentBasePrice: string): void {
        this.currentBasePrice = currentBasePrice;
    }

    setUpdatedBasePrice(updatedBasePrice: string): void {
        this.updatedBasePrice = updatedBasePrice;
    }

    getBrand(): string {
        return this.brand;
    }

    setBrand(brand: string): void {
        this.brand = brand;
    }

    getLicenseNumber(): string {
        return this.licenseNumber;
    }

    getCallCenter(): string {
        return this.callCenter;
    }

    setCallCenter(callCenter: string): void {
        this.callCenter = callCenter;
    }

    getVolumeStartPrice(): string {
        return this.volumeStartPrice;
    }

    setVolumeStartPrice(volumeStartPrice: string): void {
        this.volumeStartPrice = volumeStartPrice;
    }

    getVolumeEndPrice(): string {
        return this.volumeEndPrice;
    }

    setVolumeEndPrice(volumeEndPrice: string): void {
        this.volumeEndPrice = volumeEndPrice;
    }

    setLicenseNumber(licenseNumber: string): void {
        this.licenseNumber = licenseNumber;
    }

    getPertinentNotes(): string {
        return this.pertinentNotes;
    }

    setPertinentNotes(pertinentNotes: string): void {
        this.pertinentNotes = pertinentNotes;
    }

    getCallTypes(): string {
        return this.callTypes;
    }

    setCallTypes(callTypes: string): void {
        this.callTypes = callTypes;
    }

    getVendor(): string {
        return this.vendor;
    }

    setVendor(vendor: string): void {
        this.vendor = vendor;
    }

    getRouteDestination(): string {
        return this.routeDestination;
    }

    setRouteDestination(routeDestination: string): void {
        this.routeDestination = routeDestination;
    }

    getServiceType(): string {
        return this.serviceType;
    }

    setServiceType(serviceType: string): void {
        this.serviceType = serviceType;
    }

    getCategory(): string {
        return this.category;
    }

    setCategory(category: string): void {
        this.category = category;
    }
    

    getVolumePricingType(): string {
        return this.volumePricingType;
    }

    setVolumePricingType(volumePricingType: string): void {
        this.volumePricingType = volumePricingType;
    }

    getVolumeMinQuantity(): string {
        return this.volumeMinQuantity;
    }

    setVolumeMinQuantity(volumeMinQuantity: string): void {
        this.volumeMinQuantity = volumeMinQuantity;
    }
    
    getIsVolumePricingCreated(): boolean {
        return this.isVolumePricingCreated;
    }

    setIsVolumePricingCreated(isVolumePricingCreated: boolean): void {
        this.isVolumePricingCreated = isVolumePricingCreated;
    }
}
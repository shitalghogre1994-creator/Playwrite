export default class NCSContacts{
    private firstName: string;
    private lastName: string;
    private email: string;
    private phoneNumber: string;
    private brand: string[];
    private isContactCreated: boolean;

    getFirstName(): string {
        return this.firstName;
    }

    setFirstName(value: string) {
        this.firstName = value;
    }

    getLastName(): string {
        return this.lastName;
    }

    setLastName(value: string) {
        this.lastName = value;
    }

    getEmail(): string {
        return this.email;
    }

    setEmail(value: string) {
        this.email = value;
    }

    getPhoneNumber(): string {
        return this.phoneNumber;
    }

    setPhoneNumber(value: string) {
        this.phoneNumber = value;
    }

    getBrand(): string[] {
        return this.brand;
    }

    setBrand(value: string[]) {
        this.brand = value;
    }

    getIsContactCreated(): boolean {
        return this.isContactCreated;
    }

    setIsContactCreated(value: boolean) {
        this.isContactCreated = value;
    }
}
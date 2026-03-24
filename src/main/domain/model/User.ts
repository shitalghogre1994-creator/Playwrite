export default class User {

    private firstName: string;
    private lastName: string;
    private email: string;
    private userRole: string;
    private status: string;
    private fullName: string;
    private isUserCreated: boolean;

    getFullName(): string {
        return this.fullName;
    }

    setFullName(value: string) {
        this.fullName = value;
    }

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

    getUserRole(): string {
        return this.userRole;
    }

    setUserRole(value: string) {
        this.userRole = value;
    }

    getStatus(): string {
        return this.status;
    }

    setStatus(value: string) {
        this.status = value;
    }

    getIsUserCreated(): boolean {
        return this.isUserCreated;
    }

    setIsUserCreated(value: boolean) {
        this.isUserCreated = value;
    }

}
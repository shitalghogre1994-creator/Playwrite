export default class Release {
    private releaseId: string;
    private releaseType: string;

    // constructor() {
    //     this.releaseId = "";
    //     this.releaseType = "";
    // }

    // Getter for releaseId
    getReleaseId(): string {
        return this.releaseId;
    }

    // Setter for releaseId
    setReleaseId(value: string): void {
        this.releaseId = value;
    }

    // Getter for releaseType
    getReleaseType(): string {
        return this.releaseType;
    }

    // Setter for releaseType
    setReleaseType(value: string): void {
        this.releaseType = value;
    }
}

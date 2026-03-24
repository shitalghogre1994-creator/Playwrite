export default class Program {
    private programId: number;
    private programName: string;

    constructor(programId: number, programName: string) {
        this.programId = programId;
        this.programName = programName;
    }

    // Getter and setter for programId
    getProgramId(): number | null {
        return this.programId;
    }
    setProgramId(value: number | null) {
        this.programId = value;
    }

    // Getter and setter for programName
    getProgramName(): string | null {
        return this.programName;
    }
    setProgramName(value: string | null) {
        this.programName = value;
    }
}

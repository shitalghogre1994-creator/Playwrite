export default class Email {

    private callId: string;
    private emailSubject: string;
    private generatedEmailSubject: string;

    getCallId(): string {
        return this.callId;
    }

    setCallId(value: string) {
        this.callId = value;
    }

    getEmailSubject(): string {
        return this.emailSubject;
    }

    setEmailSubject(value: string) {
        this.emailSubject = value;
    }

    getGeneratedSubjectLine(): string {
        return this.generatedEmailSubject;
    }

    setGeneratedSubjectLine(value: string) {
        this.generatedEmailSubject = value;
    }

}
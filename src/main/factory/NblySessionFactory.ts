import {NblySession} from "../domain/service/session/NblySession";

export class NblySessionFactory {

    constructor() {
        // Constructor (if needed)
    }

    // Method to create NblySession instance
    createSession(): NblySession {
        return new NblySession();
    }
}

import TestContext from "../../../state/TestContext";
import {DataTable} from "@cucumber/cucumber";
import {expect} from "@playwright/test";

export abstract class EmailService {

    constructor(protected world: TestContext) {
        // Constructor
    }

    abstract getAccessToken(): Promise<void>;

    abstract getSubjectLine(): Promise<string>;

    abstract searchTargetEmail(): Promise<void>;

    abstract findTargetEmail(): Promise<void>;

    abstract validateEmailBodyContents(): Promise<void>;

    abstract validateNoEmailInNotificationSection(): Promise<void>;

    abstract generateSubjectLineAndValidateNoEmailPresent(): Promise<void>;

    abstract validateEmailNotFound(): Promise<void>;

    abstract validateEmailInTargetMailbox(dataTable: DataTable);

}

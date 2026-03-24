import TestContext from "../../../state/TestContext";
import { DataTable, world } from "@cucumber/cucumber";
import * as path from "path";
import * as fs from "fs";
import { expect, request } from "@playwright/test";      
import axios from "axios";
import Ces from "../../model/Ces";
import { cesPayload } from '../../../../test/data/payload/cesPayload';

const searchFilePath = path.join(__dirname, '../../../../test/data/payload/search.json');
const searchData = JSON.parse(fs.readFileSync(searchFilePath, 'utf-8'));

export class CESService {
    constructor(protected world: TestContext) {
    }

    async makeAPIRequest(method: string, url: string, data?: object) {
        const accessToken = this.world.getToken();
        const headers = {
            Authorization: `Bearer ${accessToken}`,
            'Content-Type': 'application/json'
        };
        const response = await axios({
            method: method,
            url: url,
            headers: headers,
            data: data
        });
        return response;
    }

    async loginCES(role: string) {
        console.log(`🔐 Logging into CES application with ${role} role`);
        let accessToken: string;
        let username: string;
        let password: string;
        switch (role.toUpperCase()) {
            case "ADMIN":
                username = this.world.parameters.adminId;
                password = this.world.parameters.adminPassword;
                break;

            case "USER":
                username = this.world.parameters.userId;
                password = this.world.parameters.userPassword;
                break;
        }
        console.log('🔑 Requesting new access token...');
        const apiRequest = await request.newContext();
        const tokenResponse = await apiRequest.post(this.world.parameters.authApiBaseUrl, {
            form: {
                grant_type: 'password',
                userName: username,
                password: password
            },
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded'
            }
        });

        if (!tokenResponse.ok()) {
            throw new Error(`Failed to get token: ${await tokenResponse.text()}`);
        }
        const tokenData = await tokenResponse.json();
        accessToken = tokenData.access_token;
        console.log('✅ Access token generated successfully!!');
        this.world.setToken(accessToken);
        return accessToken;
    }

    async selectWebLocation(dataTable: DataTable) {
        console.log(`🌐 Selecting WebLocation with provided data`);
        const data = dataTable.hashes()[0];
        const {Brand, WebLocationID} = data;
        const franchiseWebLocationURL = `${this.world.parameters.cesUrl}/franchiseWebLocationFranchiseProfilesContacts/franchiseWeblocations/${WebLocationID}`;
        console.log(`🔗 API URL is ${franchiseWebLocationURL}`);
        console.log(`Token generated is ${this.world.getToken()}`);
        const response = await this.makeAPIRequest("get", franchiseWebLocationURL);
        const responseData = response.data;
        console.log("✅ WebLocation Response is", responseData);
        console.log(`✅ Selected WebLocation: ${WebLocationID} for Brand: ${Brand} with ID: ${WebLocationID}`);

        if (!this.world.getDataMap()) {
            this.world.setDataMap(new Map<string, string>());
        }
        this.world.getDataMap().set('selectedBrand', Brand);
        this.world.getDataMap().set('selectedWebLocationID', WebLocationID);
        let ces = new Ces();
        ces.setApiResponse(responseData);
        // Set default contact email/name from first contact if available
        const firstContact = Array.isArray(responseData) ? responseData[0] : null;
        if (firstContact) {
            ces.setContactEmail((firstContact.email ?? '').toString().trim());
            ces.setContactName((firstContact.name ?? '').toString().trim());
        }
        ces.setWebLocationId(responseData[0].franchiseWebLocationId);
        ces.setProfileId(responseData[0].franchiseProfileId);
        this.world.setCes(ces);
    }

    async configureContactAndEmail(dataTable: DataTable) {
        console.log(`📧 Configuring contact details and email settings`);
        const data = dataTable.hashes()[0];
        const {BookingType, ContactFlag, EmailFlag} = data;
        console.log(`⚙️ BookingType: ${BookingType}, ContactFlag: ${ContactFlag}, EmailFlag: ${EmailFlag}`);
        this.world.getDataMap().set('BookingType', BookingType);

        // Map BookingType to franchiseProfileContactAssignmentTypeId
        const bookingTypeMapping: { [key: string]: number } = {
            'unscheduled': 23,
            'scheduled': 1,
            'emergency': 6,
            'followup': 9,
            // Add more mappings as needed
        };
        const targetAssignmentTypeId = bookingTypeMapping[BookingType?.toLowerCase()] || 23;
        console.log(`⚙️ Target Assignment Type ID: ${targetAssignmentTypeId}`);

        const ces = this.world.getCes();
        const contactResponse = ces.getApiResponse();
        const webLocationId = ces.getWebLocationId();
        const contactId = contactResponse[0].franchiseProfileContactId;
        const hoursOfOperation = this.world.getDataMap().get('hoursOfOperationType');
        const isAfterHours = hoursOfOperation?.toLowerCase() === 'afterhours';
        const emailShouldBeEnabled = EmailFlag.toLowerCase() === "true";
        let assignments = [];

        if (!contactResponse || contactResponse.length === 0) {
            console.log(`📝 No existing contacts found. Creating new contact...`);
            await this.createContact(webLocationId, isAfterHours);
            return;
        }


        console.log(`🔍 Checking existing contacts for WebLocation: ${webLocationId}`);
        console.log(`🔍 Looking for contacts with BookingType: ${BookingType} (TypeId: ${targetAssignmentTypeId}), HoursOfOperation: ${hoursOfOperation} (isAfterHours: ${isAfterHours})`);
        const matchingContacts = [];
        for (const contact of contactResponse) {
            const contactId = contact.franchiseProfileContactId;
            const contactUrl = `${this.world.parameters.cesUrl}/franchiseProfileContactAssignment/${contactId}`;
            const response = await this.makeAPIRequest("get", contactUrl);
            assignments = response.data;
            console.log(`🔍 Found ${assignments.length} total assignments for contact ${contactId}`);

            // Filter assignments to only include those matching our criteria
            const matchingAssignments = assignments.filter((assignment: any) => {
                const matches = assignment.franchiseProfileContactAssignmentTypeId === targetAssignmentTypeId &&
                    assignment.isAfterHours === isAfterHours &&
                    assignment.deletedDateTime === null;
                console.log(`🔍 Assignment ${assignment.franchiseProfileContactAssignmentId}: TypeId=${assignment.franchiseProfileContactAssignmentTypeId} (target: ${targetAssignmentTypeId}), isAfterHours=${assignment.isAfterHours} (target: ${isAfterHours}), deletedDateTime=${assignment.deletedDateTime} - Match: ${matches}`);
                return matches;
            });

            console.log(`🔍 Found ${matchingAssignments.length} matching assignment(s) for contact ${contactId}`);
            console.log(`🔍 Matching assignments: ${JSON.stringify(matchingAssignments)}`);

            if (matchingAssignments.length > 0) {
                matchingContacts.push(...matchingAssignments);
            }
        }

        if (ContactFlag.toLowerCase() === "true") {
            if (matchingContacts.length > 0) {
                console.log(`✅ Found ${matchingContacts.length} contact(s) matching criteria, matching contacts are ${JSON.stringify(matchingContacts)}`);
                await this.handleExistingContacts(matchingContacts, emailShouldBeEnabled);
            } else {
                console.log(`📝 No contacts found matching criteria. Creating new contact...`);
                await this.createContactAssignment(contactId, targetAssignmentTypeId, isAfterHours, emailShouldBeEnabled);
            }
        } else {
            console.log(`🗑️ ContactFlag is false. Checking for contacts to delete...`);
            if (matchingContacts && matchingContacts.length > 0) {
                console.log(`🗑️ Found ${matchingContacts.length} assignment(s) to delete`);
                await this.deleteContactAssignment(matchingContacts);
            } else {
                console.log(`ℹ️ No assignments found`);
            }
        }

        // Store flags in DataMap for later use
        if (!this.world.getDataMap()) {
            this.world.setDataMap(new Map<string, string>());
        }
        this.world.getDataMap().set('contactFlag', ContactFlag);
        this.world.getDataMap().set('emailFlag', EmailFlag);
        this.world.getDataMap().set('bookingType', BookingType);
        console.log(`✅ Contact and email configuration completed`);
    }

    private async createContact(webLocationId: string, isAfterHours: boolean): Promise<void> {
        const basePayload = JSON.parse(JSON.stringify(cesPayload.CreateContact));
        const contactData = {
            ...basePayload,
            franchiseWebLocationId: webLocationId,
            franchiseProfileId: this.world.getCes().getProfileId(),
            name: `Automation Test ${Date.now()}`,
            email: `automationtest${Date.now()}@example.com`,
            phone: `555-${Math.floor(Math.random() * 9000) + 1000}`,
            isAvailableAfterHours: isAfterHours,
        };

        const createContactUrl = `${this.world.parameters.cesUrl}/franchiseWebLocationFranchiseProfilesContacts?api-version=`;
        console.log(`📤 CreateContactUrl:`, createContactUrl);
        console.log(`📤 Updated Payload for createContact:`, contactData);

        try {
            const response = await this.makeAPIRequest("post", createContactUrl, contactData);
            const createdContact = response.data;
            console.log(`✅ Contact created successfully:`, createdContact);
            this.world.getCes().setContactName(createdContact.name);
        } catch (error) {
            console.error(`❌ Error creating contact: ${error.message}`);
            throw error;
        }
    }

    private async createContactAssignment(contactId: string, targetAssignmentTypeId: number, isAfterHours: boolean, emailShouldBeEnabled: boolean) {
        const createContactAssignmentUrl = `${this.world.parameters.cesUrl}/franchiseProfileContactAssignment?api-version=`;
        console.log(`📤 CreateContactAssignmentUrl:`, createContactAssignmentUrl);

        const basePayload = JSON.parse(JSON.stringify(cesPayload.CreateContactAssignment));

        // Update specific fields while maintaining quoted key format
        basePayload["franchiseWebLocationFranchiseProfilesContactId"] = parseInt(contactId);
        basePayload["franchiseProfileContactAssignmentTypeId"] = targetAssignmentTypeId;
        basePayload["isAfterHours"] = isAfterHours;
        basePayload["sendEmail"] = emailShouldBeEnabled;

        const updateData = basePayload;
        console.log(`📤 Updated Payload for createContactAssignment:`, JSON.stringify(updateData, null, 2));
        const response = await this.makeAPIRequest("post", createContactAssignmentUrl, updateData);
        const createdContactAssignment = response.data;
        const statusCode = response.status;
        console.log(`✅ Contact assignment created successfully with ${statusCode}:`, createdContactAssignment);
        // Get email of matched contact (concise)
        const contactResponse = this.world.getCes().getApiResponse();
        const match = Array.isArray(contactResponse)
            ? contactResponse.find((c: any) => c.franchiseProfileContactId === Number(contactId))
            : null;
        const email: string | null = match?.email ?? null;
        const name: string | null = match?.name ?? null;
        console.log(match
            ? `✅ Contact found with email: ${email} and name: ${name}`
            : `⚠️ No contact matched id ${contactId} in contactResponse`);
        if (!this.world.getCes()) {
            let ces = new Ces();
            this.world.setCes(ces);
        }
        this.world.getCes().setContactEmail(email);
        this.world.getCes().setContactName(name);
    }

    private async handleExistingContacts(matchingContacts: any[], emailShouldBeEnabled: boolean): Promise<void> {
        console.log(`📧 Handling ${matchingContacts.length} assignments with emailShouldBeEnabled=${emailShouldBeEnabled}`);
        let selectedAssignment = null;
        const firstAssignment = matchingContacts[0];
        const contactId = firstAssignment.franchiseWebLocationFranchiseProfilesContactId;

        // Get email of matched contact (concise)
        const contactResponse = this.world.getCes().getApiResponse();
        const match = Array.isArray(contactResponse)
            ? contactResponse.find((c: any) => c.franchiseProfileContactId === Number(contactId))
            : null;
        const email: string = (match?.email ?? '').toString().trim();
        const name: string = (match?.name ?? '').toString().trim();
        console.log(match
            ? `✅ Contact found with email: ${email} and name: ${name}`
            : `⚠️ No contact matched id ${contactId} in contactResponse`);

        for (const assignment of matchingContacts) {
            if (assignment.sendEmail === emailShouldBeEnabled) {
                selectedAssignment = assignment;
                console.log(`✅ Found assignment ${assignment.franchiseProfileContactAssignmentId} with correct email setting (sendEmail=${emailShouldBeEnabled})`);
                break; // proceed to set IDs and Ces contact details below
            }
        }

        if (!selectedAssignment && matchingContacts.length > 0) {
            console.log(`🔧 No assignment found with correct email setting. Updating assignment: ${firstAssignment.franchiseProfileContactAssignmentId}`);

            const hoursOfOperation = this.world.getDataMap().get('hoursOfOperationType');
            const isAfterHours = hoursOfOperation?.toLowerCase() === 'afterhours';

            await this.updateContactEmailFlag(
                firstAssignment.franchiseWebLocationFranchiseProfilesContactId.toString(),
                firstAssignment.franchiseProfileContactAssignmentTypeId.toString(),
                emailShouldBeEnabled,
                firstAssignment.franchiseProfileContactAssignmentId.toString(),
                isAfterHours
            );
            selectedAssignment = firstAssignment;
            console.log(`✅ Updated assignment ${firstAssignment.franchiseProfileContactAssignmentId} to have sendEmail=${emailShouldBeEnabled}`);
        }

        if (selectedAssignment) {
            this.world.getDataMap().set('selectedAssignmentId', selectedAssignment.franchiseProfileContactAssignmentId.toString());
            this.world.getDataMap().set('selectedContactId', selectedAssignment.franchiseWebLocationFranchiseProfilesContactId.toString());
            console.log(`📝 Selected assignment: ${selectedAssignment.franchiseProfileContactAssignmentId} with sendEmail=${emailShouldBeEnabled}`);
        } else {
            console.warn(`⚠️ No suitable assignment found or updated`);
            throw new Error(`No suitable assignment found or updated`);
        }

        if (!this.world.getCes()) {
            this.world.setCes(new Ces());
        }
        this.world.getCes().setContactEmail(email);
        this.world.getCes().setContactName(name);
    }

    private async updateContactEmailFlag(contactId: string, assignmentTypeId: string, emailEnabled: boolean, contactAssignmentId: string, isAfterHours: boolean) {
        const updateContactUrl = `${this.world.parameters.cesUrl}/franchiseProfileContactAssignment/${contactAssignmentId}?api-version=`;
        try {
            console.log(`🔧 Updating contact ${contactId} to set sendEmail=${emailEnabled}`);
            const basePayload = JSON.parse(JSON.stringify(cesPayload.UpdateEmailFlag));

            const updateData = {
                ...basePayload,
                "franchiseProfileContactAssignmentId": parseInt(contactAssignmentId),
                "franchiseWebLocationFranchiseProfilesContactId": parseInt(contactId),
                "franchiseProfileContactAssignmentTypeId": parseInt(assignmentTypeId),
                "isAfterHours": isAfterHours,
                "sendEmail": emailEnabled,
                "updatedDateTime": new Date().toISOString(),
                "updatedUser": "13f08e1b-0fb2-4f88-89b0-95af1fce1ebc",
            };

            console.log(`📤 Updated payload:`, JSON.stringify(updateData));
            console.log(`📤 Updating contact assignments with sendEmail=${emailEnabled}`);
            console.log(`📤 updateContactUrl:`, updateContactUrl);
            const updateResponse = await this.makeAPIRequest("put", updateContactUrl, updateData);
            console.log(`📝 updateResponse:`, updateResponse);
            console.log(`✅ Contact email flag updated successfully to sendEmail=${emailEnabled}`);

        } catch (error) {
            console.error(`❌ Error updating contact email flag: ${error.message}`);
            throw error;
        }
    }

    private async deleteContactAssignment(contactAssignments: any[]): Promise<void> {
        for (const contact of contactAssignments) {
            try {
                const deleteContactUrl = `${this.world.parameters.cesUrl}/franchiseProfileContactAssignment/${contact.franchiseProfileContactAssignmentId}`;
                console.log(`📤 deleteContactUrl:`, deleteContactUrl);
                const response = await this.makeAPIRequest("delete", deleteContactUrl);
                console.log(`🗑️ Contact deleted successfully: ${contact.franchiseProfileContactAssignmentId}`);
            } catch (error) {
                console.error(`❌ Error deleting contact ${contact.franchiseProfileContactAssignmentId}: ${error.message}`);
                throw error;
            }
        }
    }

    async setHoursOfOperation(dataTable: DataTable) {
        console.log(`🕐 Setting hours of operation`);
        const data = dataTable.hashes()[0];
        const {HoursOfOperation} = data;
        console.log(`⏰ Setting hours of operation to: ${HoursOfOperation}`);

        const selectedWebLocationId = parseInt(this.world.getDataMap().get('selectedWebLocationID') || '0');
        const hoursOfOperationUrl = `${this.world.parameters.cesApiBaseUrl}/franchiseWebLocationOpenHours/${selectedWebLocationId}`;
        const basePayload = JSON.parse(JSON.stringify(cesPayload.HoursOfOperation.openHours));

        // Update franchiseWebLocationId for all days and preserve all original fields
        const updatedPayload = basePayload.map((dayConfig: any) => {
            return {
                ...dayConfig, // Preserve all original fields (createdDateTime, user, etc.)
                franchiseWebLocationId: selectedWebLocationId
            };
        });

        // Get current time in US CST timezone
        const currentTime = new Date();
        const cstTime = new Date(currentTime.toLocaleString("en-US", {timeZone: "America/Chicago"}));
        const currentHour = cstTime.getHours();
        const currentMinutes = currentHour * 60 + cstTime.getMinutes();
        const currentDayOfWeek = cstTime.getDay(); // 0 = Sunday, 1 = Monday, etc.

        // Dynamic business hours: Current time +/- 2 hours
        const bufferMinutes = 2 * 60; // 2 hours buffer in minutes (120)

        const dynamicBusinessStart = Math.max(0, currentMinutes - bufferMinutes); // Current time - 2 hours (min 0)
        const dynamicBusinessEnd = Math.min(1440, currentMinutes + bufferMinutes); // Current time + 2 hours (max 1440 = 24:00)

        console.log(`🕐 Current CST time: ${cstTime.toLocaleTimeString()} (${currentMinutes} minutes)`);
        console.log(`📅 Current day of week: ${this.getDayName(currentDayOfWeek)} (${currentDayOfWeek})`);
        console.log(`⏰ Dynamic business hours: ${Math.floor(dynamicBusinessStart / 60)}:${String(dynamicBusinessStart % 60).padStart(2, '0')} - ${Math.floor(dynamicBusinessEnd / 60)}:${String(dynamicBusinessEnd % 60).padStart(2, '0')}`);
        console.log(`🎯 Business hours set dynamically based on current time ± 2 hours`);

        switch (HoursOfOperation.toLowerCase()) {
            case 'businesshours':
                console.log(`📋 Configuring Dynamic Business Hours for current day only`);
                const businessStartMinutes = this.roundToNearestHour(dynamicBusinessStart);
                const businessEndMinutes = this.roundToNearestHour(dynamicBusinessEnd);

                updatedPayload.forEach((dayConfig: any) => {
                    if (dayConfig.dayOfWeek === currentDayOfWeek) {
                        dayConfig.isOpenForNormalHours = true;
                        dayConfig.endMinutesBeforeHours = businessStartMinutes;
                        dayConfig.startMinutes = businessStartMinutes;
                        dayConfig.endMinutes = businessEndMinutes;
                        dayConfig.isOpenForAfterHours = false;
                        dayConfig.startMinutesAfterHours = businessEndMinutes;
                        dayConfig.endMinutesAfterHours = 1440;
                        dayConfig.user = this.world.parameters.adminId;

                        const startTime = this.convertMinutesToTime(businessStartMinutes);
                        const endTime = this.convertMinutesToTime(businessEndMinutes);
                        console.log(`✅ Updated ${this.getDayName(dayConfig.dayOfWeek)} for business hours: ${startTime} - ${endTime} (Current time ± 2 hours)`);
                    }
                });
                break;

            case 'afterhours':
                console.log(`🌙 Configuring Dynamic After Hours Based on Current Time`);
                const currentTimeAfterStart = this.roundToNearestHour(dynamicBusinessStart);
                const currentTimeAfterEnd = this.roundToNearestHour(dynamicBusinessEnd);

                updatedPayload.forEach((dayConfig: any) => {
                    if (dayConfig.dayOfWeek === currentDayOfWeek) {
                        if (currentTimeAfterStart < 480) {
                            console.log(`🌅 Current time window is before business hours (< 8:00 AM)`);
                            dayConfig.isOpenForNormalHours = false;
                            dayConfig.isOpenForBeforeHours = true;
                            dayConfig.isOpenForAfterHours = false;
                            dayConfig.startMinutesBeforeHours = currentTimeAfterStart;
                            dayConfig.endMinutesBeforeHours = this.roundToNearestHour(Math.min(480, currentTimeAfterEnd));
                            dayConfig.startMinutes = this.roundToNearestHour(Math.min(480, currentTimeAfterEnd));
                            dayConfig.endMinutes = 1020;
                            dayConfig.startMinutesAfterHours = 1020;
                            dayConfig.endMinutesAfterHours = 1440;

                            const beforeStartTime = this.convertMinutesToTime(currentTimeAfterStart);
                            const beforeEndTime = this.convertMinutesToTime(Math.min(480, currentTimeAfterEnd));
                            console.log(`✅ Updated ${this.getDayName(dayConfig.dayOfWeek)} for before hours: ${beforeStartTime} - ${beforeEndTime}`);
                        } else {
                            console.log(`🌆 Current time window is during/after business hours (>= 8:00 AM)`);
                            dayConfig.isOpenForNormalHours = false;
                            dayConfig.isOpenForBeforeHours = false;
                            dayConfig.isOpenForAfterHours = true;
                            dayConfig.startMinutesBeforeHours = 0;
                            dayConfig.endMinutesBeforeHours = 480;
                            dayConfig.startMinutes = 480;
                            dayConfig.endMinutes = this.roundToNearestHour(Math.min(currentTimeAfterStart, 1020));
                            dayConfig.startMinutesAfterHours = currentTimeAfterStart;
                            dayConfig.endMinutesAfterHours = currentTimeAfterEnd;

                            const afterStartTime = this.convertMinutesToTime(currentTimeAfterStart);
                            const afterEndTime = this.convertMinutesToTime(currentTimeAfterEnd);
                            console.log(`✅ Updated ${this.getDayName(dayConfig.dayOfWeek)} for after hours: ${afterStartTime} - ${afterEndTime}`);
                        }
                    }
                });
                break;

            case 'currenttime':
                console.log(`⏰ Configuring Current Time-Based Hours`);
                const currentBasedStartMinutes = this.roundToNearestHour(Math.max(0, currentMinutes - 60));
                const currentBasedEndMinutes = this.roundToNearestHour(Math.min(1440, currentMinutes + 60));

                updatedPayload.forEach((dayConfig: any) => {
                    if (dayConfig.dayOfWeek === currentDayOfWeek) {
                        if (currentMinutes >= 480 && currentMinutes <= 1020) {
                            // Current time is within business hours
                            dayConfig.isOpenForNormalHours = true;
                            dayConfig.startMinutes = currentBasedStartMinutes;
                            dayConfig.endMinutes = currentBasedEndMinutes;
                            dayConfig.isOpenForAfterHours = false;
                        } else {
                            // Current time is after hours
                            dayConfig.isOpenForNormalHours = false;
                            dayConfig.isOpenForAfterHours = true;
                            dayConfig.startMinutes = 0;
                            dayConfig.endMinutes = 480;
                            dayConfig.startMinutesAfterHours = currentBasedStartMinutes;
                            dayConfig.endMinutesAfterHours = currentBasedEndMinutes;
                        }

                        const startTime = this.convertMinutesToTime(currentBasedStartMinutes);
                        const endTime = this.convertMinutesToTime(currentBasedEndMinutes);
                        console.log(`✅ Updated ${this.getDayName(dayConfig.dayOfWeek)} for current time-based hours: ${startTime} - ${endTime}`);
                    }
                });
                break;

            default:
                console.log(`⚠️ Unknown hours of operation type: ${HoursOfOperation}`);
                return;
        }

        // Wrap payload in the expected structure
        const finalPayload = {
            openHours: updatedPayload
        };

        try {
            console.log(`🚀 Making API call to set hours of operation...`);
            console.log("🚀 API URL:", hoursOfOperationUrl);
            console.log("🚀 Final Payload:", JSON.stringify(finalPayload, null, 2));
            const response = await this.makeAPIRequest("put", hoursOfOperationUrl, finalPayload);
            const responseData = response.data;
            console.log("✅ API Response:", responseData);
            console.log(`✅ Hours of operation set successfully for ${HoursOfOperation} hours`);

            // Store the configuration in DataMap for future reference
            if (!this.world.getDataMap()) {
                this.world.setDataMap(new Map<string, string>());
            }
            this.world.getDataMap().set('hoursOfOperationType', HoursOfOperation);

        } catch (error) {
            console.error(`❌ Error setting hours of operation: ${error.message}`);
            throw error;
        }
    }

    async setBlackoutDate() {
        const today = new Date().toISOString().split('T')[0];
        console.log(`📤 Today's date:`, today);
        const franchiseWebLocationId = this.world.getCes().getWebLocationId();
        console.log(`📤 FranchiseWebLocationId:`, franchiseWebLocationId);
        if (!this.world.getCes()) {
            let ces = new Ces();
            this.world.setCes(ces);
        }
        const searchUrl = `https://api2-test-unifiedsyncplatform.dwyergroup.com/protected/franchise-web-locations/${franchiseWebLocationId}/franchise-web-location-blackout-dates/search?is_active=true`;
        console.log(`📤 SearchUrl for Blackout Date:`, searchUrl);
        const searchResponse = await this.makeAPIRequest("get", searchUrl);
        const searchResponseData = searchResponse.data;
        console.log(`📤 SearchResponseData for Blackout Date:`, searchResponseData);
        if (searchResponseData.length > 0) {
            console.log(`📤 Blackout date is already set:`, searchResponseData[0].franchiseWebLocationBlackoutDateId);
            this.world.getCes().setBlackoutDate(true);
            this.world.getCes().setBlackoutDateId(searchResponseData[0].franchiseWebLocationBlackoutDateId);
        } else {
            const createBlackoutDateUrl = `https://api2-test-unifiedsyncplatform.dwyergroup.com/protected/franchise-web-location-blackout-dates`;
            console.log(`📤 CreateBlackoutDateUrl:`, createBlackoutDateUrl);
            const basePayload = cesPayload.CreateBlackoutDate;
            const updatedPayload = {
                ...basePayload,
                "franchiseWebLocationId": franchiseWebLocationId,
                "startDate": `${today}T00:00:00.000Z`,
                "endDate": `2039-12-13T23:59:59.999Z`
            };
            console.log(`📤 UpdatedPayload for CreateBlackoutDate:`, updatedPayload);
            const response = await this.makeAPIRequest("post", createBlackoutDateUrl, updatedPayload);
            const blackoutDateResponse = response.data;
            console.log(`✅ Blackout date set successfully:`, blackoutDateResponse);
            this.world.getCes().setBlackoutDate(true);
            this.world.getCes().setBlackoutDateId(blackoutDateResponse.franchiseWebLocationBlackoutDateId);
        }
    }

    async setOptInOptions(optInForOutOfAreaNotification: boolean = false) {
        console.log(`⚙️ Setting opt-in options with optInForOutOfAreaNotification: ${optInForOutOfAreaNotification}`);

        // Ensure CES object exists
        if (!this.world.getCes()) {
            let ces = new Ces();
            this.world.setCes(ces);
        }

        const franchiseWebLocationOptionId = 6117;
        const optInOptionsUrl = `https://api.nblytest.com/engagementservices-api-release/v1/protected/franchiseWeblocationOption/${franchiseWebLocationOptionId}`;

        console.log(`🔗 API URL: ${optInOptionsUrl}`);
        console.log(`🔑 Using access token: ${this.world.getToken() ? 'Available' : 'Not available'}`);

        try {
            // Get the base payload from cesPayload.ts
            const basePayload = JSON.parse(JSON.stringify(cesPayload.SetOptInOptions));

            // Update the specific field we want to control
            const updatedPayload = {
                ...basePayload,
                "optInForOutOfAreaNotification": optInForOutOfAreaNotification,
                "updatedDateTime": new Date().toISOString(),
                "user": this.world.parameters.adminId || "13f08e1b-0fb2-4f88-89b0-95af1fce1ebc"
            };

            console.log(`📤 Payload for setOptInOptions:`, JSON.stringify(updatedPayload, null, 2));
            console.log(`🚀 Making PUT request to update opt-in options...`);

            const response = await this.makeAPIRequest("put", optInOptionsUrl, updatedPayload);
            const responseData = response.data;
            const statusCode = response.status;

            console.log(`✅ Opt-in options updated successfully with status ${statusCode}`);
            console.log(`📋 Response data:`, responseData);
            console.log(`✅ optInForOutOfAreaNotification set to: ${optInForOutOfAreaNotification}`);

            return responseData;

        } catch (error: any) {
            console.error(`❌ Error setting opt-in options: ${error.message}`);
            if (error.response) {
                console.error(`❌ Response status: ${error.response.status}`);
                console.error(`❌ Response data:`, error.response.data);
            }
            throw error;
        }
    }

    async resetBlackoutDate() {

        const blackOutDateId = this.world.getCes().getBlackoutDateId();
        console.log("Black out date", blackOutDateId);
        console.log(`🌐 Selecting WebLocation with provided data`);
        const deleteBlackoutDateUrl = `https://api2-test-unifiedsyncplatform.dwyergroup.com/protected/franchise-web-location-blackout-dates/${blackOutDateId}`;
        console.log(`📤 DeleteBlackoutDateUrl:`, deleteBlackoutDateUrl);
        const deleteResponse = await this.makeAPIRequest("delete", deleteBlackoutDateUrl);
        const deleteBlackoutDateResponse = deleteResponse.data;
        console.log(`📤 Blackout date removed successfully:`, deleteBlackoutDateResponse);
    }

    async setRuleGroup(dataTable: DataTable) {
        const row = dataTable.hashes()[0] || {};
        const ruleGroupName: string = row["RuleGroupName"] ;

        console.log(`⚙️ Configuring Rule Group with name: ${ruleGroupName}`);

        const settingsUserUrl = "https://api.nblytest.com/callcentergroup-api-release/v1/api/SettingsUser/SaveSettingsUserValues";

        const payload = [
            {
                canSettingsUserId: "a9fea829-7497-f011-83a7-0230f1de340e",
                settingValue: ruleGroupName
            }
        ];

        try {
            console.log("📤 Payload for setRuleGroup:", JSON.stringify(payload));
            console.log("🚀 Making POST request to SaveSettingsUserValues...");
            const response = await this.makeAPIRequest("post", settingsUserUrl, payload);
            const responseData = response.data;
            const statusCode = response.status;

            console.log(`✅ Rule Group configured successfully with status ${statusCode}`);
            console.log("📋 Response data:", responseData);

            return responseData;
        } catch (error: any) {
            console.error(`❌ Error configuring Rule Group: ${error.message}`);
            if (error.response) {
                console.error(`❌ Response status: ${error.response.status}`);
                console.error(`❌ Response data:`, error.response.data);
            }
            throw error;
        }
    }

    private getDayName(dayOfWeek: number): string {
        const dayNames = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
        return dayNames[dayOfWeek] || 'Unknown';
    }

    /**
     * Helper method to convert minutes to HH:MM format
     */
    private convertMinutesToTime(minutes: number): string {
        const hours = Math.floor(minutes / 60);
        const mins = minutes % 60;
        return `${hours.toString().padStart(2, '0')}:${mins.toString().padStart(2, '0')}`;
    }

    /**
     * Helper method to round minutes to the nearest multiple of 60 (whole hour)
     * This ensures API compatibility as it only accepts multiples of 60
     */
    private roundToNearestHour(minutes: number): number {
        return Math.round(minutes / 60) * 60;
    }

    async invokeCallByIdAPI(callbyidurl: string) {
        const apiRequest = await request.newContext();
        const response = await apiRequest.get(callbyidurl, {
            headers: {
                Authorization: `Bearer ${this.world.getToken()}`,
                "Content-Type": "application/json"
            }
        });

        if (!response.ok()) {
            throw new Error(`GET request failed: ${await response.text()}`);
        }
        const text = await response.text();
        if (!text) {
            throw new Error('Empty response received from API');
        }

        try {
            return JSON.parse(text);
        } catch (e) {
            throw new Error(`Invalid JSON response: ${text}`);
        }
    }

    async getCESAPIResponse(url: string, accessToken: string): Promise<any> {
        const apiRequest = await request.newContext();
        const response = await apiRequest.get(url, {
            headers: {
                Authorization: `Bearer ${this.world.getToken()}`,
                "Content-Type": "application/json"
            }
        });
        if (!response.ok()) {
            throw new Error(`GET request failed: ${await response.text()}`);
        }
        return await response.json();
    }

    async getCallID(context: any) {
        const callId = context.getDataStore('callid');
        console.log("callId inside the getCallID function is" + callId);
        return callId;
    }

    async getCESInformation() {
        const username = this.world.parameters.adminId;
        const password = this.world.parameters.adminPassword;
        console.log('🔑 Requesting new access token...');
        const apiRequest = await request.newContext();
        const tokenResponse = await apiRequest.post(this.world.parameters.authApiBaseUrl, {
            form: {
                grant_type: 'password',
                userName: username,
                password: password
            },
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded'
            }
        });

        if (!tokenResponse.ok()) {
            throw new Error(`Failed to get token: ${await tokenResponse.text()}`);
        }
        const tokenData = await tokenResponse.json();
        const accessToken = tokenData.access_token;
        console.log('✅ Access token generated successfully!!');
        this.world.setToken(accessToken);

        const cesService = new CESService(this.world);
        const callId = this.world.getCallId();
        console.log("callId is" + callId);
        const apiBaseUrl = this.world.parameters.apiBaseUrl;

        const apiURL = apiBaseUrl + "/calls/call-by-id?callId=" + callId;
        console.log("apiURL is " + apiURL);
        const response = await apiRequest.get(apiURL, {
            headers: {
                Authorization: `Bearer ${accessToken}`,
                "Content-Type": "application/json"
            }
        });

        // Parse the response and get the WebLocationID
        const responseData = await response.json();
        const franchiseWebLocationId = responseData.franchiseWebLocationId;
        console.log("franchiseWebLocationId: " + franchiseWebLocationId);
        this.world.setDataStore(franchiseWebLocationId);

        const franchiseWebLocationURL = this.world.parameters.cesUrl + "/franchiseWebLocationFranchiseProfilesContacts/franchiseWeblocations/";
        const franchiseURL = franchiseWebLocationURL + franchiseWebLocationId;
        console.log("franchiseURL is" + franchiseURL);
        const cesResponse = await cesService.getCESAPIResponse(franchiseURL, accessToken);

        // Validating if all contacts have an email and if after-hours is configured
        console.log(cesResponse);
        if (Array.isArray(cesResponse)) {
            cesResponse.forEach(contact => {
                expect(contact.email).toBeDefined();
                expect(contact.franchiseProfileContactId).toBeDefined();
                expect(typeof contact.email).toBe("string");
                expect(contact.email).not.toBe("");
                expect(contact.email).not.toBeNull();
                //expect(contact.isAvailableAfterHours).toBe(true);
            });
        } else {
            throw new Error("Expected cesResponse to be an array, but got: " + JSON.stringify(cesResponse));
        }

    }

    async verifyNoContact(dataTable: DataTable) {
        console.log(`🌐 Verifying no contacts exist for WebLocation`);
        const data = dataTable.hashes()[0];
        const {Brand, WebLocationID} = data;
        const franchiseWebLocationURL = `${this.world.parameters.cesUrl}/franchiseWebLocationFranchiseProfilesContacts/franchiseWeblocations/${WebLocationID}`;
        console.log(`🔗 API URL is ${franchiseWebLocationURL}`);
        console.log(`Token generated is ${this.world.getToken()}`);

        try {
            const response = await this.makeAPIRequest("get", franchiseWebLocationURL);
            const statusCode = response.status;
            const responseData = response.data;

            if (statusCode === 200 && responseData && responseData.length > 0) {
                console.log(`🗑️ Found ${responseData.length} existing contact(s). Deleting them...`);
                console.log("✅ WebLocation Response is", responseData);
                console.log(`✅ Selected WebLocation: ${WebLocationID} for Brand: ${Brand} with ID: ${WebLocationID}`);

                // Delete all existing contacts
                for (const contact of responseData) {
                    await this.deleteContact(contact);
                }
                console.log(`✅ All existing contacts deleted successfully`);
            } else {
                console.log("✅ No contacts found, proceeding...");
            }
        } catch (error: any) {
            // Handle 404 error specifically - this is expected when no contacts exist
            if (error.response && error.response.status === 404) {
                console.log("✅ No contacts found (404 response), this is expected. Proceeding...");
            } else {
                console.error(`❌ Unexpected error while verifying contacts: ${error.message}`);
                throw error;
            }
        }
        if (!this.world.getDataMap()) {
            let dataMap = new Map();
            this.world.setDataMap(dataMap);
        }
        this.world.getDataMap().set('brand', Brand);
        this.world.getDataMap().set('contactFlag', 'false');
    }

    private async deleteContact(contact: any) {
        const deleteContactUrl = `${this.world.parameters.cesUrl}/franchiseWebLocationFranchiseProfilesContacts/${contact.franchiseProfileContactId}`;
        console.log(`📤 deleteContactUrl:`, deleteContactUrl);
        const response = await this.makeAPIRequest("delete", deleteContactUrl);
        console.log(`🗑️ Contact deleted successfully: ${contact.franchiseProfileContactId}`);
    }

}


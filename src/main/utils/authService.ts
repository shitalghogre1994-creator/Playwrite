import { request } from '@playwright/test';

class AuthService {
    private static accessToken: string | null = null;

    static async getAccessToken(): Promise<string> {
        if (this.accessToken) {
            console.log('🔄 Reusing existing access token.');
            return this.accessToken;

        }

        console.log('🔑 Requesting new access token...');
        const apiRequest = await request.newContext();
        const tokenResponse = await apiRequest.post('https://api2-test.dwyergroup.com/Identity/v1/Token', {
            form: {
                grant_type: 'password',
                userName: 'callcentervendoradmin@nbly.com',
                password: 'Password1@can'
            },
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded'
            }
        });

        if (!tokenResponse.ok()) {
            throw new Error(`Failed to get token: ${await tokenResponse.text()}`);
        }

        const tokenData = await tokenResponse.json();
        this.accessToken = tokenData.access_token;
        console.log('✅ Access token received successfully.');
        return this.accessToken;
    }
}

export default AuthService;

import {APIResponse, expect, request} from "@playwright/test";

export class RestService {

    async get(baseUrl: string, endpoint: string): Promise<APIResponse> {
        const context = await request.newContext({
            baseURL: baseUrl,
        });
        return new Promise(async (resolve: any) => {
            await context.get(endpoint).then(async response => {
                resolve("API response sent back")
            });
        })
    }

    async post(url: string, body: any, headers: any) : Promise<APIResponse> {
        return null
    }


}
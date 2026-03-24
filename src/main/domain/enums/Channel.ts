// Define a TypeScript enum for Channel
export enum Channel {
    WEB = "WEB",
    API = "API",
    MOBILE = "MOBILE"
}

// Define a mapping to retrieve enum values from strings
const ChannelFromString: { [key: string]: Channel } = {
    "WEB": Channel.WEB,
    "API": Channel.API,
    "MOBILE": Channel.MOBILE
};

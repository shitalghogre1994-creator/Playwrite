export enum WorkType {
    LEADS = "leads",
}

// Define a mapping to retrieve enum values from strings
const WorkTypeFromString: { [key: string]: WorkType } = {
    "leads": WorkType.LEADS,
};

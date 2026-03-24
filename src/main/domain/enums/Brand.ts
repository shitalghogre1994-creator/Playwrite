export enum Brand {
    DVW = "DVW",
    HMS = "HMS",
    FSP = "FSP",
    MOJ = "MOJ"
}

// Define a mapping to retrieve enum values from strings
const BrandFromString: { [key: string]: Brand } = {
    "DVW": Brand.DVW,
    "HMS": Brand.HMS,
    "FSP": Brand.FSP,
    "MOJ": Brand.MOJ
};


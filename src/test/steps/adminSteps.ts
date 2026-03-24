import { DataTable, Given, Then, When } from "@cucumber/cucumber";
import TestContext from "../../main/state/TestContext";
import { NblySessionFactory } from "../../main/factory/NblySessionFactory";

When("User creates NCS Contacts", async function (this: TestContext, dataTable: DataTable) {
    await this.getNblySession().getAdminService(this).createNCSContacts(dataTable);
})

Then("User verifies NCS Contacts", async function (this: TestContext) {
    await this.getNblySession().getAdminService(this).verifyNCSContacts();
});

Then("User verifies updated NCS Contacts", async function (this: TestContext) {
    await this.getNblySession().getAdminService(this).verifyUpdatedNCSContacts();
});

Then("User updates NCS Contacts", async function (this: TestContext) {
    await this.getNblySession().getAdminService(this).updateNCSContacts();
});

Then("User deletes NCS Contacts", async function (this: TestContext) {
    await this.getNblySession().getAdminService(this).deleteNCSContacts();
});

Then("User verifies NCS Contacts deleted", async function (this: TestContext) {
    await this.getNblySession().getAdminService(this).verifyDeletedNCSContacts();
});

Then("User verifies the HROW at Franchise level", async function (this: TestContext) {
    await this.getNblySession().getAdminService(this).verifyHROW();
});

Then("User update verify and delete volume pricing", async function (this: TestContext) {
    await this.getNblySession().getAdminService(this).verifyVolumePrice();
})

When("User creates New ServiceItem", async function (this: TestContext, dataTable: DataTable) {
    await this.getNblySession().getAdminService(this).createServiceItem(dataTable)
})

Then("User verifies ServiceItem", async function (this: TestContext) {
    await this.getNblySession().getAdminService(this).verifyServiceItem();
})

Then("User verifies ServiceItem list", async function (this: TestContext) {
    await this.getNblySession().getAdminService(this).verifyServiceItemList();
})

Then("User deletes the ServiceItem", async function (this: TestContext) {
    await this.getNblySession().getAdminService(this).deleteServiceItem();
})

Then("User updates the ServiceItem", async function (this: TestContext, dataTable: DataTable) {
    await this.getNblySession().getAdminService(this).updateServiceItem(dataTable)
})

Then("User verifies {string} tab is available", async function (this: TestContext, tab: string) {
    await this.getNblySession().getAdminService(this).verifyMerchantSettingTabdisplay(tab);
})

Then("User navigates to {string} section", async function (this: TestContext, tab: string) {
    await this.getNblySession().getAdminService(this).verifyMerchantSettingTabdisplay(tab);
    await this.getNblySession().getAdminService(this).clicksMerchantSettingTab(tab);
})

Then("User verifies Merchant Settings fields available", async function (this: TestContext) {
    await this.getNblySession().getAdminService(this).verifyMerchantSettingFieldsdisplay();
})

Then("User enters values into Merchant Settings fields and clicks on save", async function (this: TestContext, dataTable: DataTable) {
    await this.getNblySession().getAdminService(this).enterMerchantSettingsValues(dataTable);
    await this.getNblySession().getAdminService(this).clickOnSave();
})

Then("User verifies Merchant Settings Saved Successfully! alert is visible", async function (this: TestContext) {
    await this.getNblySession().getAdminService(this).MerchantSettingsSavedSuccessfullyMessage();
})

Then("User edits values with invalid data into Merchant Settings fields and clicks on save", async function (this: TestContext, dataTable: DataTable) {
    await this.getNblySession().getAdminService(this).enterMerchantSettingsValues(dataTable);
    await this.getNblySession().getAdminService(this).clickOnSave();
})

Then("User verifies Error Message for Merchant Settings on Save failure alert is visible", async function (this: TestContext) {
    await this.getNblySession().getAdminService(this).MerchantSettingsSaveFailureMessage();
});

When("User creates assignment", async function (this: TestContext, dataTable: DataTable) {
    await this.getNblySession().getAdminService(this).createAssignment(dataTable);
});

Then("User verifies assignment", async function (this: TestContext) {
    await this.getNblySession().getAdminService(this).verifyAssignment();
});

Then("User deletes assignment", async function (this: TestContext) {
    await this.getNblySession().getAdminService(this).deleteAssignment();
});

Then("User updates assignment", async function (this: TestContext, dataTable: DataTable) {
    await this.getNblySession().getAdminService(this).updateAssignment(dataTable);
});

Then("User should verify the table with following columns", async function (this: TestContext, dataTable: DataTable) {
    await this.getNblySession().getAdminService(this).verifyTableColumns(dataTable);
});

When("User sets pagination on the {string} tab", async function (this: TestContext, tabName: string) {
    await this.getNblySession().getAdminService(this).setPaginationOnTab(tabName);
});

When("User clicks on different tab", async function (this: TestContext) {
    await this.getNblySession().getAdminService(this).clickDifferentTab();
});

When("User navigates back to {string}", async function (this: TestContext, destination: string) {
    await this.getNblySession().getAdminService(this).navigateBackTo(destination);
});

Then("User should see applied pagination is maintained on {string} tab", async function (this: TestContext, tabName: string) {
    await this.getNblySession().getAdminService(this).verifyPaginationMaintained(tabName);
});

When("User selects Franchise", async function (this: TestContext, dataTable: DataTable) {
    await this.getNblySession().getAdminService(this).selectFranchise(dataTable);
})

When("User navigates to {string} tab under Franchise Profile", async function (this: TestContext, tabName: string) {
    await this.getNblySession().getAdminService(this).navigateToFranchiseProfileTab(tabName);
})

When("User updates pricing for service item and saves", async function (this: TestContext) {
    await this.getNblySession().getAdminService(this).updatePricingForServiceItem();
});

When("User updates call center for service item and saves", async function (this: TestContext, dataTable: DataTable) {
    await this.getNblySession().getAdminService(this).updateCallCenterForServiceItem(dataTable);
});

When("User updates pertinent notes for service item and saves", async function (this: TestContext, dataTable: DataTable) {
    await this.getNblySession().getAdminService(this).updatePertinentNotesForServiceItem(dataTable);
});

When("User updates vendor routing for service item and saves", async function (this: TestContext, dataTable: DataTable) {
    await this.getNblySession().getAdminService(this).updateVendorRoutingForServiceItem(dataTable);
});

Then("User validates {string} updates under Profile History tab", async function (this: TestContext, menuItem: string) {
    await this.getNblySession().getAdminService(this).validateUpdatesInProfileHistory(menuItem);
});

Then("User should be able to verify phone assignments created", async function (this: TestContext) {
    await this.getNblySession().getAdminService(this).verifyPhoneAssignmentsCreated();
});

When("User selects brand as {string}", async function (this: TestContext, brand: string) {
    await this.getNblySession().getAdminService(this).selectBrandOnAdminConfig(brand);
});

Then("User clicks on {string} button and verify it is functional", async function (this: TestContext, buttonName: string) {
    await this.getNblySession().getAdminService(this).verifyElement(buttonName);
})

When("User selects AssociatedWith as {string}", async function (this: TestContext, associatedWith: string) {
    await this.getNblySession().getAdminService(this).selectAssociatedWith(associatedWith);
});

Then("User should see below fields", async function (this: TestContext, dataTable: DataTable) {
    await this.getNblySession().getAdminService(this).verifyFieldsVisible(dataTable);
});

When("User selects a license from License Number dropdown", async function (this: TestContext) {
    await this.getNblySession().getAdminService(this).selectLicenseFromDropdown();
});

Then("User should see Doing Business As value appeared in the dropdown", async function (this: TestContext) {
    await this.getNblySession().getAdminService(this).verifyDoingBusinessAsDropdownPopulated();
});

Then("User should be able to select the corresponding Doing Business As value", async function (this: TestContext) {
    await this.getNblySession().getAdminService(this).selectDoingBusinessAsValue();
});

Then("{string} field should accept special characters", async function (this: TestContext, fieldName: string) {
    await this.getNblySession().getAdminService(this).verifyFieldAcceptsSpecialCharacters(fieldName);
});

Then("User should be able to create assignment with special characters in license fields", async function (this: TestContext, dataTable: DataTable) {
    await this.getNblySession().getAdminService(this).createAssignmentWithSpecialCharacters(dataTable);
});

Then("User should be able to verify import functionality on {string} page", async function (this: TestContext, pageName: string) {
    await this.getNblySession().getAdminService(this).verifyImportFunctionality(pageName);
});

Then("User should be able to verify export functionality on {string} page", async function (this: TestContext, pageName: string) {
    await this.getNblySession().getAdminService(this).verifyExportFunctionality(pageName);
});

Then("User should be able to verify filter functionality on {string} page", async function (this: TestContext, pageName: string) {
    await this.getNblySession().getAdminService(this).verifyFilterFunctionality(pageName);
});

Then("User should verify action column is visible in {string} resolution", async function (this: TestContext, resolution: string) {
    await this.getNblySession().getAdminService(this).verifyActionColumnVisibility(resolution);
});

Then("User should verify {string} button is available under {string} column", async function (this: TestContext, buttonName: string, columnName: string) {
    await this.getNblySession().getAdminService(this).verifyButtonAvailableInColumn(buttonName, columnName);
});

Then("User Verifies below radio buttons on Edit service item screen for {string} service", async function (this: TestContext, serviceType: string, dataTable: DataTable) {
    await this.getNblySession().getAdminService(this).verifyRadioButtonsOnEditServiceScreen(serviceType, dataTable);
});

Then("User verifies error message on clicking save button", async function (this: TestContext) {
    await this.getNblySession().getAdminService(this).verifyErrorMessageOnSave();
});

When("User creates the {string} Volume Pricing at franchise level", async function (this: TestContext, pricingType: string, dataTable: DataTable) {
    await this.getNblySession().getAdminService(this).createVolumePricing(pricingType, dataTable);
});

Then("User verifies the {string} Volume Pricing at franchise level", async function (this: TestContext, pricingType: string) {
    await this.getNblySession().getAdminService(this).verifyVolumePricing(pricingType);
});

Then("User updates the {string} Volume Pricing at franchise level", async function (this: TestContext, pricingType: string, dataTable: DataTable) {
    await this.getNblySession().getAdminService(this).updateVolumePricing(pricingType, dataTable);
});

When("User clicks on {string} button", async function (this: TestContext, buttonName: string) {
    await this.getNblySession().getAdminService(this).clickOnButton(buttonName);
});

When("User creates Service Bundle with below details", async function (this: TestContext, dataTable: DataTable) {
    await this.getNblySession().getAdminService(this).createServiceBundle(dataTable);
});

Then("User verifies Service Bundle {string} successfully", async function (this: TestContext, action: string) {
    await this.getNblySession().getAdminService(this).verifyServiceBundle(action);
});

Then("User validates Service Bundle is {string} at brand level", async function (this: TestContext, action: string) {
    await this.getNblySession().getAdminService(this).validateServiceBundleAtBrandLevel(action);
});

Then("User validates Service Bundle is {string} at franchise level", async function (this: TestContext, action: string) {
    await this.getNblySession().getAdminService(this).validateServiceBundleAtFranchiseLevel(action);
});

When("User updates Service Bundle with below details", async function (this: TestContext) {
    await this.getNblySession().getAdminService(this).updateServiceBundle();
});

When("User deletes the Service Bundle", async function (this: TestContext) {
    await this.getNblySession().getAdminService(this).deleteServiceBundle();
});

Then("User validates bundle status", async function (this: TestContext) {
    // Default to 'Active' status if not specified
    await this.getNblySession().getAdminService(this).validateBundleStatusAtFranchiseLevel();
});

When("User clicks on {string} tab", async function (this: TestContext, tab: string) {
    await this.getNblySession().getAdminService(this).clickOnTab(tab);
});

When("User copies the Service Bundle", async function (this: TestContext, dataTable: DataTable) {
    await this.getNblySession().getAdminService(this).copyServiceBundle(dataTable);
});

Then("User verifies Service Bundle copied successfully", async function (this: TestContext) {
    await this.getNblySession().getAdminService(this).verifyServiceBundleCopiedSuccessfully();
});

Then("User validates below fields on Edit Service Item screen", async function (this: TestContext, dataTable: DataTable) {
    await this.getNblySession().getAdminService(this).validateFieldsOnEditServiceItemScreen(dataTable);
});

Then('User verifies {string} is enabled and mandatory', async function (this: TestContext, fieldName: string) {
    await this.getNblySession().getAdminService(this).verifyFieldEnabledAndMandatory(fieldName);
});

When("User clicks on Add Sub Category icon", async function (this: TestContext) {
    await this.getNblySession().getAdminService(this).clickOnAddSubCategoryIcon();
});

When('User creates Service Category', async function (this: TestContext, dataTable: DataTable) {
    await this.getNblySession().getAdminService(this).createServiceCategory(dataTable);
});

Then('User verifies category {string} successfully', async function (this: TestContext, action: string) {
    await this.getNblySession().getAdminService(this).verifyCategory(action);
});

Then('User deletes category', async function (this: TestContext) {
    await this.getNblySession().getAdminService(this).deleteServiceCategory();
})

When('User creates Service Sub-Category', async function (this: TestContext, dataTable: DataTable) {
    await this.getNblySession().getAdminService(this).createServiceSubCategory(dataTable);
});

Then('User verifies sub-category {string} successfully', async function (this: TestContext, action: string) {
    await this.getNblySession().getAdminService(this).verifySubCategory(action);
});

When('User creates New Service Item with the following details', async function (this: TestContext, dataTable: DataTable) {
    const adminConfigs = this.getAdminConfigs();
    const categoryName = adminConfigs.getCategory();
    const subCategoryName = adminConfigs.getSubCategory();
    
    // Get the data from the feature file data table
    const serviceItemData = dataTable.rows().reduce((table, row) => {
        // Replace the category and subcategory with the ones from the test context
        const modifiedRow = [...row];
        modifiedRow[2] = categoryName; // Update Category
        modifiedRow[3] = subCategoryName; // Update SubCategory
        table.rows().push(modifiedRow);
        return table;
    }, new DataTable(dataTable.raw()));
    
    // Add hashes method to support the service method
    serviceItemData.hashes = () => {
        const data = dataTable.hashes();
        return data.map(item => ({
            ...item,
            'Category': categoryName,
            'SubCategory': subCategoryName
        }));
    };
    
    await this.getNblySession().getAdminService(this).createServiceItem(serviceItemData);
});

Then('User verifies service item is created successfully', async function (this: TestContext) {
    // Implementation for verification can be added here
    // For example: await this.getNblySession().getAdminService(this).verifyServiceItemCreated();
});

Then("User verifies service item is listed under service items tab", async function (this: TestContext) {
    await this.getNblySession().getAdminService(this).verifyServiceItemList();
});

Then('User verifies service category is listed under HROW', async function (this: TestContext) {
    await this.getNblySession().getAdminService(this).verifyServiceCategoryUnderHROW();
});

Then('User verifies service sub-category is listed under HROW', async function (this: TestContext) {
    await this.getNblySession().getAdminService(this).verifyServiceSubCategoryUnderHROW();
});

Then('User verifies service category under Franchise Profile', async function (this: TestContext) {
    await this.getNblySession().getAdminService(this).verifyServiceCategoryUnderFranchiseProfile();
});

When('User updates service category with below details under Franchise Profile', async function (this: TestContext, dataTable: DataTable) {
    await this.getNblySession().getAdminService(this).updateServiceCategoryInFranchiseProfile(dataTable);
});

Then('User clicks on {string}', async function (this: TestContext, tab: string) {
    await this.getNblySession().getAdminService(this).clickOnServiceBundlesTab(tab);
})



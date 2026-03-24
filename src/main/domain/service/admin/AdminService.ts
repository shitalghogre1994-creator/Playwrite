import TestContext from "../../../state/TestContext";
import { DataTable } from "@cucumber/cucumber";

export abstract class AdminService {
    deleteVolumePricing() {
        throw new Error("Method not implemented.");
    }

    constructor(protected world: TestContext) {
    }

    abstract createNCSContacts(dataTable: DataTable): void;

    abstract verifyNCSContacts(): void;

    abstract verifyUpdatedNCSContacts(): void;

    abstract updateNCSContacts(): void;

    abstract deleteNCSContacts(): void;

    abstract verifyDeletedNCSContacts(): void;

    abstract verifyHROW(): void;

    abstract verifyVolumePrice(): void;

    abstract createServiceItem(dataTable: DataTable): void;

    abstract verifyServiceItem(): void;

    abstract verifyServiceItemList(): void;

    abstract deleteServiceItem(): void;

    abstract updateServiceItem(dataTable: DataTable): void;

    abstract selectBrand(brand: string): void;

    abstract verifyMerchantSettingTabdisplay(tab: string): void;

    abstract clicksMerchantSettingTab(tab: string): void;

    abstract verifyMerchantSettingFieldsdisplay(): void;

    abstract enterMerchantSettingsValues(dataTable: DataTable): void;

    abstract clickOnSave(): void;

    abstract MerchantSettingsSavedSuccessfullyMessage(): void;

    abstract MerchantSettingsSaveFailureMessage(): void;

    abstract createAssignment(dataTable: DataTable): void;

    abstract updateAssignment(dataTable: DataTable): void;

    abstract verifyAssignment(): void;

    abstract deleteAssignment(): void;

    abstract verifyTableColumns(dataTable: DataTable): void;

    abstract verifyFilterFunctionality(pageName: string): void;

    abstract setPaginationOnTab(tabName: string): void;

    abstract clickDifferentTab(): void;

    abstract navigateBackTo(destination: string): void;

    abstract verifyPaginationMaintained(tabName: string): void;

    abstract selectFranchise(dataTable: DataTable): void;

    abstract navigateToFranchiseProfileTab(tabName: string): void;

    abstract updatePricingForServiceItem(): void;

    abstract updateCallCenterForServiceItem(dataTable: DataTable): void;

    abstract updatePertinentNotesForServiceItem(dataTable: DataTable): void;

    abstract updateVendorRoutingForServiceItem(dataTable: DataTable): void;

    abstract validateUpdatesInProfileHistory(menuItem:string): void;

    abstract verifyExportFunctionality(pageName: string): void;

    abstract verifyPhoneAssignmentsCreated(): void;

    abstract selectBrandOnAdminConfig(brand: string): void;

    abstract verifyElement(buttonOrLink: string): void;

    abstract selectAssociatedWith(associatedWith: string): void;

    abstract verifyFieldsVisible(dataTable: DataTable): void;

    abstract selectLicenseFromDropdown(): void;

    abstract verifyDoingBusinessAsDropdownPopulated(): void;

    abstract selectDoingBusinessAsValue(): void;

    abstract verifyFieldAcceptsSpecialCharacters(fieldName: string): void;

    abstract createAssignmentWithSpecialCharacters(dataTable: DataTable): void;

    abstract verifyImportFunctionality(pageName: string): void;

    abstract verifyActionColumnVisibility(resolution: string): void;

    abstract verifyButtonAvailableInColumn(buttonName: string, columnName: string): void;

    abstract verifyRadioButtonsOnEditServiceScreen(serviceType: string, dataTable: DataTable): void;

    abstract verifyErrorMessageOnSave(): void;

    abstract createVolumePricing(pricingType: string, dataTable: DataTable): void;

    abstract verifyVolumePricing(pricingType: string): void;

    abstract updateVolumePricing(pricingType: string, dataTable: DataTable): void;

    abstract clickOnButton(buttonName: string): void;

    abstract createServiceBundle(dataTable: DataTable): void;

    abstract verifyServiceBundle(action: string): void;

    abstract validateServiceBundleAtBrandLevel(action: string): void;

    abstract validateServiceBundleAtFranchiseLevel(action: string): void;

    abstract updateServiceBundle(): void;

    abstract deleteServiceBundle(): void;

    abstract validateBundleStatusAtFranchiseLevel(): void;

    abstract clickOnTab(tab: string): void;

    abstract copyServiceBundle(dataTable: DataTable): void;

    abstract verifyServiceBundleCopiedSuccessfully(): void;

    abstract validateFieldsOnEditServiceItemScreen(dataTable: DataTable): void;

    abstract verifyFieldEnabledAndMandatory(fieldName: string): void;

    abstract clickOnAddSubCategoryIcon(): void;

    abstract createServiceCategory(dataTable: DataTable): void;

    abstract verifyCategory(action: string): void;

    abstract deleteServiceCategory(): void;

    abstract createServiceSubCategory(dataTable: DataTable): void;

    abstract verifySubCategory(action: string): void;

    abstract verifyServiceCategoryUnderHROW(): void;

    abstract verifyServiceSubCategoryUnderHROW(): void;

    abstract verifyServiceCategoryUnderFranchiseProfile(): void;

    abstract updateServiceCategoryInFranchiseProfile(dataTable: DataTable): void;
    
    abstract clickOnServiceBundlesTab(tab: string): void;
}
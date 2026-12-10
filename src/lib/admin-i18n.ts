import type { Language } from "@/components/jewellery-site";

export interface AdminStrings {
  brandTitle: string;
  studioSubtitle: string;
  connectionLive: string;
  returnToStorefront: string;
  estBadge: string;
  loginTitle: string;
  loginSubtitle: string;
  passphraseLabel: string;
  passphrasePlaceholder: string;
  togglePasswordLabel: string;
  incorrectPassphrase: string;
  authFailed: string;
  authenticating: string;
  enterStudio: string;
  loginSecurityNote: string;
  loginFooter: string;
  navOverview: string;
  navCategories: string;
  addPhotograph: string;
  addCategoryPhotoDesc: string;
  manageSetPhotosBtn: string;
  manageSetPhotosDesc: string;
  manageSetPhotosAction: string;
  storefront: string;
  openStorefront: string;
  signOut: string;
  exiting: string;
  toggleMenuLabel: string;
  switchLangLabel: string;
  switchLangButtonText: string;
  storageCleanupNotice: string;
  dismissCleanupLabel: string;
  loadingTitle: string;
  loadingSubtitle: string;
  galleryUnavailableTitle: string;
  galleryUnavailableError: string;
  retryLoading: string;
  heroTitle: string;
  heroSubtitle: string;
  manageGallery: string;
  kpiTotalCollectionsLabel: string;
  kpiBreakdownCategories: (count: number) => string;
  kpiBreakdownPublishedSets: (count: number) => string;
  kpiLoadingCount: string;
  kpiSetsUnavailableError: string;
  setsUnavailableTitle: string;
  setsUnavailableDesc: string;
  kpiPhotosLabel: string;
  kpiNoUploadsYet: string;
  kpiPublishedInShowcase: (count: number) => string;
  kpiStatusLabel: string;
  kpiSyncActive: string;
  categoriesHeading: string;
  categoriesSubheading: string;
  categoriesCount: (count: number) => string;
  noUploadsYetBadge: string;
  photoCountLabel: (count: number) => string;
  manageCollection: string;
  recentHeading: string;
  recentRefreshBtn: string;
  recentRefreshingBtn: string;
  recentRefreshSuccess: (count: number) => string;
  recentRefreshError: string;
  recentRemoveBtn: string;
  recentRestoreBtn: string;
  recentViewRemovedBtn: (count: number) => string;
  recentHideRemovedBtn: string;
  recentRemovedDrawerTitle: string;
  recentRemovedDrawerSubtitle: string;
  recentAllHiddenTitle: string;
  recentAllHiddenSubtitle: string;
  toastRemovedFromRecent: (designName: string) => string;
  toastRestoredToRecent: (designName: string) => string;
  errRecentVisibilityFailed: string;
  recentMigrationPendingNotice: string;
  viewAllPhotos: (count: number) => string;
  emptyGalleryTitle: string;
  emptyGallerySubtitle: string;
  uploadFirstPhoto: string;
  primaryBadge: string;
  setPrimaryBtn: string;
  setPrimaryTooltip: (categoryName: string) => string;
  publishFirstTooltip: string;
  publishedBadge: string;
  unpublishedBadge: string;
  orderLabel: (order: number) => string;
  categoriesPageTitle: string;
  categoriesPageSubtitle: string;
  syncBtn: string;
  allFilterLabel: (count: number) => string;
  searchPlaceholder: string;
  noMatchingTitle: string;
  noMatchingSearch: (query: string) => string;
  noMatchingCategory: string;
  showAllCategories: string;
  designCountLabel: (count: number) => string;
  addShortBtn: string;
  noPhotosInCategory: (categoryName: string) => string;
  noDescriptionProvided: string;
  editBtn: string;
  replaceBtn: string;
  deleteBtnTitle: string;
  publishBtn: string;
  unpublishBtn: string;
  updatingBtn: string;
  addModalTitle: string;
  addModalSubtitle: string;
  addModalImageLabel: string;
  changeFile: string;
  removeFile: string;
  clickToSelectPhoto: string;
  fileFormatsHint: string;
  categoryLabel: string;
  categoryShortLabel: string;
  displayOrderLabel: string;
  designNameReqLabel: string;
  designNameLabel: string;
  designNamePlaceholder: string;
  descriptionOptLabel: string;
  descriptionLabel: string;
  descriptionPlaceholder: string;
  altTextOptLabel: string;
  altTextLabel: string;
  altTextPlaceholder: string;
  publishImmediately: string;
  setAsPrimaryCategory: string;
  cancelBtn: string;
  uploadAndSaveBtn: string;
  errSelectImage: string;
  errSelectCategory: string;
  errEnterDesignName: string;
  errDesignNameRequired: string;
  errUploadFailed: string;
  statusAuthorizingUpload: string;
  statusUploadingStorage: string;
  statusSavingDb: string;
  editModalTitle: string;
  editModalSubtitle: string;
  currentFileLabel: string;
  publishedInShowcaseLabel: string;
  savingBtn: string;
  saveChangesBtn: string;
  errSaveMetadata: string;
  replaceModalTitle: string;
  replaceModalSubtitlePrefix: string;
  replaceModalSubtitleSuffix: string;
  currentPhotographLabel: string;
  newReplacementLabel: string;
  chooseDifferentFile: string;
  selectNewImage: string;
  formatsShortHint: string;
  confirmAndReplaceBtn: string;
  errSelectReplacement: string;
  errReplaceFailed: string;
  statusAuthorizingReplace: string;
  statusUploadingNewPhoto: string;
  statusUpdatingReference: string;
  deleteModalTitle: string;
  deleteModalSubtitle: string;
  deletePrimaryWarning: string;
  deleteConfirmQuestion: string;
  deleteSetBlockedWarning: (setNames: string) => string;
  deleteCheckingUsageText: string;
  deleteConsequencesNote: string;
  deletingBtn: string;
  deletePhotoBtn: string;
  errDeleteFailed: string;
  errPrimaryFailed: string;
  errPublishFailed: string;
  toastSynced: (catCount: number, photoCount: number) => string;
  toastUploaded: (designName: string, categoryName: string) => string;
  toastUpdated: (designName: string) => string;
  toastReplaced: (designName: string) => string;
  toastSetPrimary: (designName: string, categoryName: string) => string;
  toastPublished: (designName: string) => string;
  toastUnpublished: (designName: string) => string;
  toastDeleted: (designName: string) => string;
  footerText: string;
  navSets: string;
  setsPageTitle: string;
  setsPageSubtitle: string;
  overviewSetsSubheading: string;
  overviewSetsSummary: (total: number, published: number) => string;
  overviewNoSetsTitle: string;
  createCustomSetBtn: string;
  editSetActionBtn: string;
  createNewSetBtn: string;
  setsMigrationPendingTitle: string;
  setsMigrationPendingDesc: string;
  kpiSetsLabel: string;
  kpiPublishedSets: (count: number) => string;
  kpiDraftSetsCount: (count: number) => string;
  noSetsYetTitle: string;
  noSetsYetSubtitle: string;
  createFirstSetBtn: string;
  setDesignCountLabel: (count: number) => string;
  viewLiveSetBtn: string;
  editSetBtn: string;
  coverBadge: string;
  setModalCreateTitle: string;
  setModalCreateSubtitle: string;
  setModalEditTitle: string;
  setModalEditSubtitle: string;
  setNameLabel: string;
  setNamePlaceholder: string;
  setCollectionLabelLabel: string;
  setCollectionLabelPlaceholder: string;
  setMaterialPurityLabel: string;
  setMaterialNoneOption: string;
  setMaterialCustomOption: string;
  setMaterialCustomPlaceholder: string;
  setShortDescriptionLabel: string;
  setShortDescriptionPlaceholder: string;
  setDescriptionLabel: string;
  setDescriptionPlaceholder: string;
  setSortOrderLabel: string;
  setPublishToggleLabel: string;
  coverSelectionLabel: string;
  selectedDesignsHeading: (count: number) => string;
  noSelectedDesignsHint: string;
  makeCoverBtn: string;
  isCoverLabel: string;
  moveUpLabel: string;
  moveDownLabel: string;
  removeFromSetLabel: string;
  browseDesignsHeading: string;
  searchDesignsPlaceholder: string;
  allCatsShort: string;
  addToSetBtn: string;
  addedToSetBtn: string;
  createSetSubmitBtn: string;
  saveSetChangesBtn: string;
  savingSetBtn: string;
  errSetNameRequired: string;
  errSelectAtLeastOneDesign: string;
  deleteSetModalTitle: string;
  deleteSetModalSubtitle: string;
  deleteSetConfirmQuestion: string;
  deleteSetSafeNote: string;
  deleteSetBtn: string;
  toastSetCreated: (name: string) => string;
  toastSetUpdated: (name: string) => string;
  toastSetPublished: (name: string) => string;
  toastSetUnpublished: (name: string) => string;
  toastSetDeleted: (name: string) => string;
  errSetSaveFailed: string;
  errSetDeleteFailed: string;
  errSetPublishFailed: string;
  sectionMainCoverTitle: string;
  coverUploadLabel: string;
  uploadCoverBtn: string;
  replaceCoverBtn: string;
  removeCoverBtn: string;
  usingSetPhotoAsCover: string;
  coverSelectionHint: string;
  coverFormatsHint: string;
  sectionSetInfoTitle: string;
  sectionSetPhotosTitle: string;
  addAnotherPhotoBtn: string;
  addPhotoToSetBtn: string;
  manageSetPhotosSubtitle: string;
  manageSetModalHeading: (setName: string) => string;
  selectCustomSetLabel: string;
  setPhotosSavedBanner: (setName: string) => string;
  doneCloseBtn: string;
  emptySetManagerTitle: string;
  emptySetManagerSubtitle: string;
  photoEntryHeader: (index: number) => string;
  entrySortOrderLabel: string;
  uploadPhotoBtn: string;
  replacePhotoBtn: string;
  entryDesignNameLabel: string;
  entryDesignNamePlaceholder: string;
  entryCategoryLabel: string;
  entryDescriptionLabel: string;
  entryDescriptionPlaceholder: string;
  savingSetUploadingStatus: (current: number, total: number) => string;
  savingSetDbStatus: string;
  errAddAtLeastOnePhotoEntry: string;
  errEntryMissingPhoto: (index: number) => string;
  errEntryMissingName: (index: number) => string;
  pageTitle: string;
  navAriaLabel: string;
  photoActionsLabel: string;
  manageCustomSetsBtn: string;
  changeCategoryBtn: string;
  customSetsMembershipLabel: string;
  noCustomSetsAssigned: string;
  manageSetsModalTitle: string;
  manageSetsModalSubtitle: (designName: string) => string;
  includedInSetBadge: string;
  notInSetBadge: string;
  setCoverBadge: string;
  saveMembershipsBtn: string;
  savingMembershipsBtn: string;
  toastMembershipsUpdated: (designName: string, count: number) => string;
  errMembershipsSaveFailed: string;
  noSetsCreatedYetHint: string;
  confirmCategoryChangeWarning: (fromCat: string, toCat: string) => string;
  confirmCategoryChangeCheckbox: string;
  errConfirmCategoryChange: string;
  deleteAffectedSetsWarning: (setNames: string) => string;
  confirmPermanentDeleteBtn: string;
  restoreToCategoryBtn: string;
  deletePermanentlyBtn: string;
  toastRestoredToCategory: string;
  toastDeletedPermanently: string;
}

const CATEGORY_KN_NAMES: Record<string, string> = {
  necklaces: "ನೆಕ್ಲೆಸ್‌ಗಳು",
  bangles: "ಬಳೆಗಳು",
  rings: "ಉಂಗುರಗಳು",
  chains: "ಚೈನ್‌ಗಳು",
  earrings: "ಕಿವಿಯೋಲೆಗಳು",
  "custom-sets": "ಕಸ್ಟಮ್ ಸೆಟ್‌ಗಳು",
};

const CATEGORY_KN_DESCRIPTIONS: Record<string, string> = {
  necklaces: "ಪಾರಂಪರಿಕ ಪೋಲ್ಕಿ, ಕುಂದನ್ ಮತ್ತು 918 BIS ಹಾಲ್‌ಮಾರ್ಕ್ ಚಿನ್ನದ ವಧುವಿನ ಚೋಕರ್‌ಗಳು ಹಾಗೂ ರಾಜಮನೆತನದ ನೆಕ್ಲೆಸ್‌ಗಳು.",
  bangles: "ಕೈಯಿಂದ ತಯಾರಿಸಿದ ಸಾಂಪ್ರದಾಯಿಕ ಕುಂದನ್ ಕಡಾಗಳು ಮತ್ತು ಪ್ರಾಚೀನ 918 BIS ಹಾಲ್‌ಮಾರ್ಕ್ ಚಿನ್ನದ ದೇವಾಲಯದ ಬಳೆಗಳು.",
  rings: "ಸಾಲಿಟೇರ್‌ಗಳು, ಆಕರ್ಷಕ ಕುಂದನ್ ಉಂಗುರಗಳು ಮತ್ತು ದೈನಂದಿನ ಧಾರಣೆಯ 918 BIS ಹಾಲ್‌ಮಾರ್ಕ್ ಚಿನ್ನದ ಉಂಗುರಗಳು.",
  chains: "ಪ್ರಾಚೀನ ದೇವಾಲಯದ ಚಿನ್ನದ ಚೈನ್‌ಗಳು ಮತ್ತು ದೈನಂದಿನ ಧಾರಣೆಯ 18K / 918 BIS ಹಾಲ್‌ಮಾರ್ಕ್ ಚಿನ್ನದ ಚೈನ್‌ಗಳು.",
  earrings: "ಪಾರಂಪರಿಕ ಪ್ರಾಚೀನ ಜುಮಕಿಗಳು, ಲಕ್ಷ್ಮಿ ದೇವಾಲಯದ ಕಿವಿಯೋಲೆಗಳು ಮತ್ತು ಪೋಲ್ಕಿ ಡ್ರಾಪ್‌ಗಳು.",
};

export function localizeCategoryName(
  lang: Language,
  slug: string | undefined,
  fallbackName: string,
): string {
  if (lang !== "kn" || !slug) return fallbackName;
  return CATEGORY_KN_NAMES[slug.toLowerCase()] ?? fallbackName;
}

export function localizeCategoryDescription(
  lang: Language,
  slug: string | undefined,
  fallbackDescription: string,
): string {
  if (lang !== "kn" || !slug) return fallbackDescription;
  return CATEGORY_KN_DESCRIPTIONS[slug.toLowerCase()] ?? fallbackDescription;
}

const MATERIAL_KN_LABELS: Record<string, string> = {
  "918 BIS Hallmarked": "918 BIS ಹಾಲ್‌ಮಾರ್ಕ್",
  "22K Gold": "918 BIS ಹಾಲ್‌ಮಾರ್ಕ್ ಚಿನ್ನ",
  "18K Gold": "18K ಚಿನ್ನ",
  "24K Gold": "24K ಚಿನ್ನ",
  "925 Sterling Silver": "925 ಶುದ್ಧ ಬೆಳ್ಳಿ",
  "Gold Plated": "ಗೋಲ್ಡ್ ಪ್ಲೇಟೆಡ್",
  "Antique Gold Finish": "ಆಂಟಿಕ್ ಗೋಲ್ಡ್ ಫಿನಿಶ್",
};

export function localizeMaterialPreset(lang: Language, material: string): string {
  if (lang !== "kn" || !material) return material;
  return MATERIAL_KN_LABELS[material] ?? material;
}

export function localizeClientValidationError(lang: Language, error: string): string {
  if (lang !== "kn") return error;
  if (error.startsWith("Invalid format:")) {
    return "ತಪ್ಪಾದ ಮಾದರಿ: JPEG, PNG ಮತ್ತು WebP ಛಾಯಾಚಿತ್ರಗಳಿಗೆ ಮಾತ್ರ ಅವಕಾಶವಿದೆ.";
  }
  if (error === "Selected file is empty.") {
    return "ಆಯ್ಕೆಮಾಡಿದ ಫೈಲ್ ಖಾಲಿಯಾಗಿದೆ.";
  }
  if (error.startsWith("File size exceeds 10 MB limit")) {
    return "ಫೈಲ್ ಗಾತ್ರವು 10 MB ಮಿತಿಯನ್ನು ಮೀರಿದೆ.";
  }
  if (error.includes("Unauthorized")) {
    return "ಅನಧಿಕೃತ ಪ್ರವೇಶ: ನಿರ್ವಹಣಾ ಲಾಗಿನ್ ಅಗತ್ಯವಿದೆ.";
  }
  if (error.includes("Design name is required")) {
    return "ವಿನ್ಯಾಸದ ಹೆಸರು ಅಗತ್ಯವಿದೆ.";
  }
  if (error.includes("Set name is required")) {
    return "ಸೆಟ್ ಹೆಸರು ಅಗತ್ಯವಿದೆ.";
  }
  if (error.includes("Additional set details")) {
    return "ಹೊಸ ಸೆಟ್ ವಿವರಗಳನ್ನು ಉಳಿಸಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ. ದಯವಿಟ್ಟು ನಂತರ ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.";
  }
  return error;
}

export const adminTranslations: Record<Language, AdminStrings> = {
  en: {
    brandTitle: "BOHRA'S JEWELLERY",
    studioSubtitle: "Photograph Studio",
    connectionLive: "Connection Live",
    returnToStorefront: "Return to Storefront",
    estBadge: "Bohra's Jewellery • Est. 2008",
    loginTitle: "Photograph Content Studio",
    loginSubtitle: "Private curation portal for Bohra's Jewellery handcrafted pieces.",
    passphraseLabel: "Master Owner Passphrase",
    passphrasePlaceholder: "Enter passphrase",
    togglePasswordLabel: "Toggle password visibility",
    incorrectPassphrase: "Incorrect passphrase. Access denied.",
    authFailed: "Authentication request failed. Please try again.",
    authenticating: "Authenticating...",
    enterStudio: "Enter Studio",
    loginSecurityNote: "Protected under strict session security. Unauthorized access is monitored.",
    loginFooter: "Bohra's Jewellery. Private Owner Content Management.",
    navOverview: "Overview",
    navCategories: "Categories",
    addPhotograph: "Add New Category Photograph",
    addCategoryPhotoDesc:
      "Upload an individual photograph to Necklaces, Bangles, Rings, Chains or Earrings.",
    manageSetPhotosBtn: "Manage Custom Set Photographs",
    manageSetPhotosDesc:
      "Add and manage photographs belonging to an existing Custom Jewellery Set.",
    manageSetPhotosAction: "Manage Photos",
    storefront: "Storefront",
    openStorefront: "Open Storefront",
    signOut: "Sign Out",
    exiting: "Exiting...",
    toggleMenuLabel: "Toggle navigation menu",
    switchLangLabel: "Switch language between English and Kannada",
    switchLangButtonText: "ಕನ್ನಡ",
    storageCleanupNotice: "Media Cleanup Notice",
    dismissCleanupLabel: "Dismiss notice",
    loadingTitle: "Loading Jewellery Studio",
    loadingSubtitle: "Fetching live categories and photographs...",
    galleryUnavailableTitle: "Gallery Connection Unavailable",
    galleryUnavailableError:
      "Unable to load jewellery categories and photographs. Please check your connection and try again.",
    retryLoading: "Retry Loading",
    heroTitle: "Handcrafted Jewellery Photograph Management",
    heroSubtitle:
      "Upload new pieces, edit titles and descriptions, replace photography, and assign primary showcase images across all five heritage categories.",
    manageGallery: "Manage Gallery",
    kpiTotalCollectionsLabel: "Total Collections",
    kpiBreakdownCategories: (count) => `Jewellery Categories: ${count}`,
    kpiBreakdownPublishedSets: (count) => `Published Custom Sets: ${count}`,
    kpiLoadingCount: "Syncing...",
    kpiSetsUnavailableError: "Unable to load custom sets count",
    setsUnavailableTitle: "Unable to Load Custom Jewellery Sets",
    setsUnavailableDesc:
      "Unable to load custom jewellery sets right now. Please try again.",
    kpiPhotosLabel: "Total Photographs",
    kpiNoUploadsYet: "No images uploaded yet",
    kpiPublishedInShowcase: (count) => `${count} published in showcase`,
    kpiStatusLabel: "Studio Status",
    kpiSyncActive: "Cloud gallery sync active",
    categoriesHeading: "Jewellery Categories",
    categoriesSubheading:
      "Select a category to manage its photographs and primary showcase image.",
    categoriesCount: (count) => `${count} Categories`,
    noUploadsYetBadge: "No uploads yet",
    photoCountLabel: (count) => `${count} ${count === 1 ? "photo" : "photos"}`,
    manageCollection: "Manage Collection",
    recentHeading: "Recently Updated Photographs",
    recentRefreshBtn: "Refresh",
    recentRefreshingBtn: "Refreshing...",
    recentRefreshSuccess: (count) =>
      `Refreshed latest ${count} recent ${count === 1 ? "photograph" : "photographs"}.`,
    recentRefreshError: "Unable to refresh the gallery. Please try again.",
    recentRemoveBtn: "Remove from Recent",
    recentRestoreBtn: "Restore",
    recentViewRemovedBtn: (count) => `Removed (${count})`,
    recentHideRemovedBtn: "Hide Removed",
    recentRemovedDrawerTitle: "Removed from Recent Activity",
    recentRemovedDrawerSubtitle:
      "These photographs remain safely inside their categories and custom sets. Click Restore to show them in Recently Updated Photographs again.",
    recentAllHiddenTitle: "All recent photographs are currently hidden",
    recentAllHiddenSubtitle:
      "Your studio photographs remain safely stored in Categories. Open Removed items to restore any photograph back here.",
    toastRemovedFromRecent: (designName) =>
      `Removed "${designName}" from Recent Activity (original photograph and sets preserved).`,
    toastRestoredToRecent: (designName) =>
      `Restored "${designName}" to Recently Updated Photographs.`,
    errRecentVisibilityFailed: "Could not update Recent Activity visibility.",
    recentMigrationPendingNotice:
      "Hiding or restoring recent photographs is temporarily unavailable.",
    viewAllPhotos: (count) => `View all ${count} photographs →`,
    emptyGalleryTitle: "No photographs uploaded yet",
    emptyGallerySubtitle:
      "Add your first jewellery photograph to upload it directly to your live storefront gallery.",
    uploadFirstPhoto: "Upload First Photograph",
    primaryBadge: "Primary",
    setPrimaryBtn: "Set Primary",
    setPrimaryTooltip: (categoryName) => `Set as Primary for ${categoryName}`,
    publishFirstTooltip: "Publish photograph before setting as primary",
    publishedBadge: "Published",
    unpublishedBadge: "Unpublished",
    orderLabel: (order) => `Order #${order}`,
    categoriesPageTitle: "Jewellery Categories & Photographs",
    categoriesPageSubtitle:
      "Upload, edit, replace, publish, and set primary photographs per category.",
    syncBtn: "Sync",
    allFilterLabel: (count) => `All (${count})`,
    searchPlaceholder: "Search design or description...",
    noMatchingTitle: "No matching photographs",
    noMatchingSearch: (query) =>
      `No photographs match "${query}" in the selected category.`,
    noMatchingCategory: "This category currently has no photographs uploaded.",
    showAllCategories: "Show All Categories",
    designCountLabel: (count) => `${count} ${count === 1 ? "photo" : "photos"}`,
    addShortBtn: "+ Add",
    noPhotosInCategory: (categoryName) => `No photographs in ${categoryName} yet.`,
    noDescriptionProvided: "No description provided.",
    editBtn: "Edit",
    replaceBtn: "Replace",
    deleteBtnTitle: "Delete Photograph",
    publishBtn: "Publish",
    unpublishBtn: "Unpublish",
    updatingBtn: "Updating...",
    addModalTitle: "Add New Category Photograph",
    addModalSubtitle:
      "Upload an individual photograph to Necklaces, Bangles, Rings, Chains or Earrings (JPEG, PNG, or WebP up to 10 MB).",
    addModalImageLabel: "Jewellery Photograph (Required • Max 10 MB)",
    changeFile: "Change File",
    removeFile: "Remove",
    clickToSelectPhoto: "Click to select photograph",
    fileFormatsHint: "JPEG, PNG, or WebP up to 10 MB",
    categoryLabel: "Jewellery Category",
    categoryShortLabel: "Category",
    displayOrderLabel: "Display Order",
    designNameReqLabel: "Design Name (Required)",
    designNameLabel: "Design Name",
    designNamePlaceholder: "e.g. Royal Nizam Polki Choker",
    descriptionOptLabel: "Description (Optional)",
    descriptionLabel: "Description",
    descriptionPlaceholder: "Describe craftsmanship, stones, and finish...",
    altTextOptLabel: "Alt Text (Optional)",
    altTextLabel: "Alt Text",
    altTextPlaceholder: "Accessible image description (defaults to design name)",
    publishImmediately: "Publish photograph immediately",
    setAsPrimaryCategory: "Set as primary photograph for this category",
    cancelBtn: "Cancel",
    uploadAndSaveBtn: "Upload & Save",
    errSelectImage: "Please select a JPEG, PNG, or WebP photograph to upload.",
    errSelectCategory: "Please select a jewellery category.",
    errEnterDesignName: "Please enter a design name.",
    errDesignNameRequired: "Design name is required.",
    errUploadFailed: "Upload failed. Please try again.",
    statusAuthorizingUpload: "Authorizing upload...",
    statusUploadingStorage: "Uploading photograph...",
    statusSavingDb: "Saving details to studio...",
    editModalTitle: "Edit Photograph Details",
    editModalSubtitle: "Update metadata without re-uploading the image file.",
    currentFileLabel: "Current File",
    publishedInShowcaseLabel: "Published in showcase",
    savingBtn: "Saving...",
    saveChangesBtn: "Save Changes",
    errSaveMetadata: "Failed to save photograph metadata.",
    replaceModalTitle: "Replace Photograph Image",
    replaceModalSubtitlePrefix: "Replaces only the image file for",
    replaceModalSubtitleSuffix: "; all metadata remains unchanged.",
    currentPhotographLabel: "Current Photograph",
    newReplacementLabel: "New Replacement (Max 10 MB)",
    chooseDifferentFile: "Choose Different File",
    selectNewImage: "Select New Image",
    formatsShortHint: "JPEG, PNG, WebP",
    confirmAndReplaceBtn: "Confirm & Replace",
    errSelectReplacement: "Please select a replacement JPEG, PNG, or WebP photograph.",
    errReplaceFailed: "Image replacement failed.",
    statusAuthorizingReplace: "Authorizing replacement upload...",
    statusUploadingNewPhoto: "Uploading new photograph...",
    statusUpdatingReference: "Updating studio reference...",
    deleteModalTitle: "Delete Photograph",
    deleteModalSubtitle: "Permanently removes this photograph from your gallery",
    deletePrimaryWarning:
      "★ Currently Primary — deleting will promote another published photo if available",
    deleteConfirmQuestion:
      "Are you sure you want to permanently remove this photograph from the studio gallery?",
    deleteSetBlockedWarning: (setNames) =>
      `Used in Custom Jewellery Set(s): ${setNames}. Remove this photograph from those sets before permanently deleting so set galleries remain intact.`,
    deleteCheckingUsageText: "Checking whether any Custom Jewellery Sets use this photograph...",
    deleteConsequencesNote:
      "Permanent deletion removes this photograph from your studio gallery and cannot be undone.",
    deletingBtn: "Deleting...",
    deletePhotoBtn: "Delete Photograph",
    errDeleteFailed: "Failed to delete photograph.",
    errPrimaryFailed: "Failed to set primary photograph.",
    errPublishFailed: "Failed to change publish status.",
    toastSynced: (catCount, photoCount) =>
      `Synced ${catCount} categories and ${photoCount} photographs.`,
    toastUploaded: (designName, categoryName) =>
      `Uploaded "${designName}" into ${categoryName}.`,
    toastUpdated: (designName) => `Updated details for "${designName}".`,
    toastReplaced: (designName) => `Replaced image for "${designName}".`,
    toastSetPrimary: (designName, categoryName) =>
      `Set "${designName}" as primary for ${categoryName}.`,
    toastPublished: (designName) => `Published "${designName}".`,
    toastUnpublished: (designName) => `Unpublished "${designName}".`,
    toastDeleted: (designName) => `Deleted "${designName}".`,
    footerText: "Bohra's Jewellery • Handcrafted 918 BIS Hallmarked Gold & Kundan Heritage • Content Studio",
    navSets: "Custom Sets",
    setsPageTitle: "Custom Jewellery Sets",
    setsPageSubtitle:
      "Create independent custom jewellery sets with a main set photograph and individual handcrafted pieces.",
    overviewSetsSubheading:
      "Manage all published and draft custom jewellery sets directly from the dashboard.",
    overviewSetsSummary: (total, published) =>
      `${total} ${total === 1 ? "Set" : "Sets"} (${published} Published)`,
    overviewNoSetsTitle: "No custom jewellery sets created yet.",
    createCustomSetBtn: "Create Custom Set",
    editSetActionBtn: "Edit",
    createNewSetBtn: "Create New Set",
    setsMigrationPendingTitle: "Custom Jewellery Sets Unavailable",
    setsMigrationPendingDesc:
      "Custom Jewellery Sets are temporarily unavailable. Please try again later.",
    kpiSetsLabel: "Custom Sets",
    kpiPublishedSets: (count) => `${count} published on storefront`,
    kpiDraftSetsCount: (count) => `${count} draft`,
    noSetsYetTitle: "No custom jewellery sets yet",
    noSetsYetSubtitle:
      "Upload a main set photograph along with individual jewellery pieces to showcase complete bridal or festive ensembles.",
    createFirstSetBtn: "Create First Set",
    setDesignCountLabel: (count) => `${count} ${count === 1 ? "design" : "designs"}`,
    viewLiveSetBtn: "View Live",
    editSetBtn: "Manage Set",
    coverBadge: "Cover",
    setModalCreateTitle: "Create Custom Jewellery Set",
    setModalCreateSubtitle:
      "Upload a main set photograph, set details, and individual jewellery photos.",
    setModalEditTitle: "Edit Custom Jewellery Set",
    setModalEditSubtitle:
      "Replace cover or individual photographs, update details, add or remove pieces, and reorder.",
    setNameLabel: "Set Name (Required)",
    setNamePlaceholder: "e.g. Royal Bridal Set",
    setCollectionLabelLabel: "Collection Label / Eyebrow",
    setCollectionLabelPlaceholder: "e.g. Silver Collection, Bridal Collection",
    setMaterialPurityLabel: "Gold Purity / Material",
    setMaterialNoneOption: "None / Leave unspecified",
    setMaterialCustomOption: "Custom material...",
    setMaterialCustomPlaceholder: "e.g. 999 Pure Silver, Temple Matte Finish",
    setShortDescriptionLabel: "Short Card Description",
    setShortDescriptionPlaceholder:
      "Concise summary shown on the fanned collection card (optional)",
    setDescriptionLabel: "Full Set Description",
    setDescriptionPlaceholder:
      "Detailed story shown in the large showcase and set detail page.",
    setSortOrderLabel: "Display Order",
    setPublishToggleLabel: "Publish this set to customer storefront",
    coverSelectionLabel: "Cover Photograph",
    selectedDesignsHeading: (count) => `Jewellery Photos (${count})`,
    noSelectedDesignsHint:
      "Add jewellery photographs to this set using the button below.",
    makeCoverBtn: "Set Cover",
    isCoverLabel: "Cover Photo",
    moveUpLabel: "Move design earlier",
    moveDownLabel: "Move design later",
    removeFromSetLabel: "Remove Photo",
    browseDesignsHeading: "Select Existing Jewellery Designs",
    searchDesignsPlaceholder: "Search designs by name...",
    allCatsShort: "All",
    addToSetBtn: "Select",
    addedToSetBtn: "Selected",
    createSetSubmitBtn: "Create Set",
    saveSetChangesBtn: "Save Changes",
    savingSetBtn: "Saving Set...",
    errSetNameRequired: "Set name is required.",
    errSelectAtLeastOneDesign: "Select at least one jewellery design from the catalog for this set.",
    deleteSetModalTitle: "Delete Jewellery Set",
    deleteSetModalSubtitle: "Removes set grouping only",
    deleteSetConfirmQuestion:
      "Are you sure you want to delete this curated jewellery set?",
    deleteSetSafeNote:
      "Your original jewellery photographs will NOT be deleted.",
    deleteSetBtn: "Delete Set",
    toastSetCreated: (name) => `Created custom set "${name}".`,
    toastSetUpdated: (name) => `Updated custom set "${name}".`,
    toastSetPublished: (name) => `Published set "${name}" to storefront.`,
    toastSetUnpublished: (name) => `Unpublished set "${name}".`,
    toastSetDeleted: (name) => `Deleted set "${name}" (original photographs preserved).`,
    errSetSaveFailed: "Failed to save custom jewellery set.",
    errSetDeleteFailed: "Failed to delete custom jewellery set.",
    errSetPublishFailed: "Failed to change set publish status.",
    sectionMainCoverTitle: "1. Main Set Photograph",
    coverUploadLabel: "Upload Main Cover Photograph (Optional • Max 10 MB)",
    uploadCoverBtn: "Click to upload main set cover photograph",
    replaceCoverBtn: "Replace Cover",
    removeCoverBtn: "Remove Cover",
    usingSetPhotoAsCover: "Using Set Photograph as Cover",
    coverSelectionHint:
      "Upload a dedicated main set photograph above, or click 'Set Cover' on any jewellery photograph in Section 3 below.",
    coverFormatsHint: "JPEG, PNG, or WebP up to 10 MB",
    sectionSetInfoTitle: "2. Set Information",
    sectionSetPhotosTitle: "3. Jewellery Photos Inside the Set",
    addAnotherPhotoBtn: "Add Another Jewellery Photo",
    addPhotoToSetBtn: "Add Photograph to This Set",
    manageSetPhotosSubtitle:
      "Select an existing custom jewellery set to manage its cover photograph, add photos, edit names or descriptions, replace images, reorder pieces, or remove photos.",
    manageSetModalHeading: (setName) => `Manage Photographs — ${setName}`,
    selectCustomSetLabel: "Select Custom Jewellery Set",
    setPhotosSavedBanner: (setName) =>
      `Saved changes to "${setName}". Dashboard and live showcase updated.`,
    doneCloseBtn: "Done / Close",
    emptySetManagerTitle: "No custom jewellery sets available yet",
    emptySetManagerSubtitle:
      "Create your first custom jewellery set first, then manage all of its photographs and cover image here.",
    photoEntryHeader: (index) => `Jewellery Photo #${index}`,
    entrySortOrderLabel: "Display Order",
    uploadPhotoBtn: "Upload Photograph",
    replacePhotoBtn: "Replace Photo",
    entryDesignNameLabel: "Design Name (Required)",
    entryDesignNamePlaceholder: "e.g. Bridal Polki Necklace",
    entryCategoryLabel: "Jewellery Category",
    entryDescriptionLabel: "Individual Design Description",
    entryDescriptionPlaceholder: "Describe craftsmanship, purity, stones...",
    savingSetUploadingStatus: (current, total) =>
      `Uploading photo ${current} of ${total}...`,
    savingSetDbStatus: "Saving custom jewellery set...",
    errAddAtLeastOnePhotoEntry: "Please add at least one jewellery photo to this set.",
    errEntryMissingPhoto: (index) => `Please upload a photograph for jewellery item #${index}.`,
    errEntryMissingName: (index) => `Please enter a design name for jewellery item #${index}.`,
    pageTitle: "Photograph Studio — Bohra's Jewellery",
    navAriaLabel: "Admin dashboard navigation",
    photoActionsLabel: "Actions",
    manageCustomSetsBtn: "Manage Custom Sets",
    changeCategoryBtn: "Change Category",
    customSetsMembershipLabel: "Custom Sets",
    noCustomSetsAssigned: "None",
    manageSetsModalTitle: "Manage Custom Set Membership",
    manageSetsModalSubtitle: (designName) =>
      `Select which Custom Jewellery Sets include "${designName}". Your original photograph stays preserved across all sets.`,
    includedInSetBadge: "Included",
    notInSetBadge: "Not Included",
    setCoverBadge: "Set Cover",
    saveMembershipsBtn: "Save Custom Sets",
    savingMembershipsBtn: "Saving memberships...",
    toastMembershipsUpdated: (designName, count) =>
      `Updated custom set memberships for "${designName}" (${count} ${count === 1 ? "set" : "sets"}).`,
    errMembershipsSaveFailed: "Unable to update custom set memberships right now.",
    noSetsCreatedYetHint:
      "No custom jewellery sets exist yet. Create a custom set first to organize photographs into sets.",
    confirmCategoryChangeWarning: (fromCat, toCat) =>
      `You are reassigning this photograph from ${fromCat} to ${toCat}. The original photograph and any custom set memberships remain preserved.`,
    confirmCategoryChangeCheckbox: "Yes, change the category for this photograph",
    errConfirmCategoryChange: "Please confirm changing the category before saving.",
    deleteAffectedSetsWarning: (setNames) =>
      `Currently used in Custom Jewellery Set(s): ${setNames}. Permanently deleting this original photograph will also remove it from these sets and update any cover references (the sets themselves remain).`,
    confirmPermanentDeleteBtn: "Confirm Permanent Delete",
    restoreToCategoryBtn: "Restore to Original Category",
    deletePermanentlyBtn: "Delete Permanently",
    toastRestoredToCategory: "Photograph restored to its original category.",
    toastDeletedPermanently: "Photograph permanently deleted.",
  },
  kn: {
    brandTitle: "ಬೋಹ್ರಾ ಜ್ಯುವೆಲರ್ಸ್",
    studioSubtitle: "ಛಾಯಾಚಿತ್ರ ಸ್ಟುಡಿಯೋ",
    connectionLive: "ಸಂಪರ್ಕ ಲೈವ್",
    returnToStorefront: "ಅಂಗಡಿ ಮುಖಪುಟಕ್ಕೆ ಹಿಂತಿರುಗಿ",
    estBadge: "ಬೋಹ್ರಾ ಜ್ಯುವೆಲರ್ಸ್ • ಸ್ಥಾಪನೆ 2008",
    loginTitle: "ಛಾಯಾಚಿತ್ರ ವಿಷಯ ಸ್ಟುಡಿಯೋ",
    loginSubtitle: "ಬೋಹ್ರಾ ಜ್ಯುವೆಲರ್ಸ್‌ನ ಕೈಯಿಂದ ತಯಾರಿಸಿದ ಆಭರಣಗಳ ಖಾಸಗಿ ನಿರ್ವಹಣಾ ಪೋರ್ಟಲ್.",
    passphraseLabel: "ಮಾಸ್ಟರ್ ಮಾಲೀಕರ ಪಾಸ್‌ಫ್ರೇಸ್",
    passphrasePlaceholder: "ಪಾಸ್‌ಫ್ರೇಸ್ ನಮೂದಿಸಿ",
    togglePasswordLabel: "ಪಾಸ್‌ವರ್ಡ್ ಗೋಚರತೆಯನ್ನು ಬದಲಾಯಿಸಿ",
    incorrectPassphrase: "ತಪ್ಪಾದ ಪಾಸ್‌ಫ್ರೇಸ್. ಪ್ರವೇಶ ನಿರಾಕರಿಸಲಾಗಿದೆ.",
    authFailed: "ದೃಢೀಕರಣ ವಿಫಲವಾಗಿದೆ. ದಯವಿಟ್ಟು ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.",
    authenticating: "ಪರಿಶೀಲಿಸಲಾಗುತ್ತಿದೆ...",
    enterStudio: "ಸ್ಟುಡಿಯೋ ಪ್ರವೇಶಿಸಿ",
    loginSecurityNote: "ಕಟ್ಟುನಿಟ್ಟಾದ ಸೆಷನ್ ಭದ್ರತೆಯ ಅಡಿಯಲ್ಲಿ ಸುರಕ್ಷಿತವಾಗಿದೆ. ಅನಧಿಕೃತ ಪ್ರವೇಶವನ್ನು ಮೇಲ್ವಿಚಾರಣೆ ಮಾಡಲಾಗುತ್ತದೆ.",
    loginFooter: "ಬೋಹ್ರಾ ಜ್ಯುವೆಲರ್ಸ್. ಖಾಸಗಿ ಮಾಲೀಕರ ವಿಷಯ ನಿರ್ವಹಣೆ.",
    navOverview: "ಅವಲೋಕನ",
    navCategories: "ವರ್ಗಗಳು",
    addPhotograph: "ಹೊಸ ವರ್ಗದ ಛಾಯಾಚಿತ್ರ ಸೇರಿಸಿ",
    addCategoryPhotoDesc:
      "ನೆಕ್ಲೆಸ್‌ಗಳು, ಬಳೆಗಳು, ಉಂಗುರಗಳು, ಚೈನ್‌ಗಳು ಅಥವಾ ಕಿವಿಯೋಲೆಗಳಿಗೆ ಪ್ರತ್ಯೇಕ ಛಾಯಾಚಿತ್ರವನ್ನು ಅಪ್‌ಲೋಡ್ ಮಾಡಿ.",
    manageSetPhotosBtn: "ಕಸ್ಟಮ್ ಸೆಟ್ ಛಾಯಾಚಿತ್ರಗಳನ್ನು ನಿರ್ವಹಿಸಿ",
    manageSetPhotosDesc:
      "ಅಸ್ತಿತ್ವದಲ್ಲಿರುವ ಕಸ್ಟಮ್ ಆಭರಣ ಸೆಟ್‌ಗೆ ಸೇರಿದ ಛಾಯಾಚಿತ್ರಗಳನ್ನು ಸೇರಿಸಿ ಮತ್ತು ನಿರ್ವಹಿಸಿ.",
    manageSetPhotosAction: "ಛಾಯಾಚಿತ್ರಗಳನ್ನು ನಿರ್ವಹಿಸಿ",
    storefront: "ಅಂಗಡಿ ಮುಖಪುಟ",
    openStorefront: "ಅಂಗಡಿ ಮುಖಪುಟ ತೆರೆಯಿರಿ",
    signOut: "ಸೈನ್ ಔಟ್",
    exiting: "ನಿರ್ಗಮಿಸಲಾಗುತ್ತಿದೆ...",
    toggleMenuLabel: "ನ್ಯಾವಿಗೇಷನ್ ಮೆನು ಬದಲಾಯಿಸಿ",
    switchLangLabel: "ಇಂಗ್ಲಿಷ್ ಮತ್ತು ಕನ್ನಡದ ನಡುವೆ ಭಾಷೆಯನ್ನು ಬದಲಾಯಿಸಿ",
    switchLangButtonText: "English",
    storageCleanupNotice: "ಚಿತ್ರ ಸ್ವಚ್ಛತಾ ಸೂಚನೆ",
    dismissCleanupLabel: "ಸೂಚನೆಯನ್ನು ಮುಚ್ಚಿ",
    loadingTitle: "ಆಭರಣ ಸ್ಟುಡಿಯೋ ಲೋಡ್ ಆಗುತ್ತಿದೆ",
    loadingSubtitle: "ಲೈವ್ ವರ್ಗಗಳು ಮತ್ತು ಛಾಯಾಚಿತ್ರಗಳನ್ನು ತರಲಾಗುತ್ತಿದೆ...",
    galleryUnavailableTitle: "ಗ್ಯಾಲರಿ ಸಂಪರ್ಕ ಲಭ್ಯವಿಲ್ಲ",
    galleryUnavailableError:
      "ಆಭರಣ ವರ್ಗಗಳು ಮತ್ತು ಛಾಯಾಚಿತ್ರಗಳನ್ನು ಲೋಡ್ ಮಾಡಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ. ದಯವಿಟ್ಟು ನಿಮ್ಮ ಸಂಪರ್ಕವನ್ನು ಪರಿಶೀಲಿಸಿ ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.",
    retryLoading: "ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ",
    heroTitle: "ಕೈಯಿಂದ ತಯಾರಿಸಿದ ಆಭರಣಗಳ ಛಾಯಾಚಿತ್ರ ನಿರ್ವಹಣೆ",
    heroSubtitle:
      "ಎಲ್ಲಾ ಐದು ಪಾರಂಪರಿಕ ವರ್ಗಗಳಲ್ಲಿ ಹೊಸ ವಿನ್ಯಾಸಗಳನ್ನು ಅಪ್‌ಲೋಡ್ ಮಾಡಿ, ಶೀರ್ಷಿಕೆ ಮತ್ತು ವಿವರಣೆಗಳನ್ನು ತಿದ್ದುಪಡಿ ಮಾಡಿ, ಚಿತ್ರಗಳನ್ನು ಬದಲಿಸಿ ಹಾಗೂ ಪ್ರಮುಖ ಪ್ರದರ್ಶನ ಚಿತ್ರಗಳನ್ನು ನಿಯೋಜಿಸಿ.",
    manageGallery: "ಗ್ಯಾಲರಿ ನಿರ್ವಹಿಸಿ",
    kpiTotalCollectionsLabel: "ಒಟ್ಟು ಸಂಗ್ರಹಗಳು",
    kpiBreakdownCategories: (count) => `ಆಭರಣ ವರ್ಗಗಳು: ${count}`,
    kpiBreakdownPublishedSets: (count) => `ಪ್ರಕಟಿತ ಕಸ್ಟಮ್ ಸೆಟ್‌ಗಳು: ${count}`,
    kpiLoadingCount: "ಸಿಂಕ್ ಆಗುತ್ತಿದೆ...",
    kpiSetsUnavailableError: "ಕಸ್ಟಮ್ ಸೆಟ್‌ಗಳ ಸಂಖ್ಯೆಯನ್ನು ಲೋಡ್ ಮಾಡಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ",
    setsUnavailableTitle: "ಕಸ್ಟಮ್ ಆಭರಣ ಸೆಟ್‌ಗಳನ್ನು ಲೋಡ್ ಮಾಡಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ",
    setsUnavailableDesc:
      "ಪ್ರಸ್ತುತ ಕಸ್ಟಮ್ ಆಭರಣ ಸೆಟ್‌ಗಳನ್ನು ಲೋಡ್ ಮಾಡಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ. ದಯವಿಟ್ಟು ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.",
    kpiPhotosLabel: "ಒಟ್ಟು ಛಾಯಾಚಿತ್ರಗಳು",
    kpiNoUploadsYet: "ಇನ್ನೂ ಯಾವುದೇ ಚಿತ್ರಗಳನ್ನು ಅಪ್‌ಲೋಡ್ ಮಾಡಿಲ್ಲ",
    kpiPublishedInShowcase: (count) => `ಪ್ರದರ್ಶನದಲ್ಲಿ ${count} ಪ್ರಕಟಿಸಲಾಗಿದೆ`,
    kpiStatusLabel: "ಸ್ಟುಡಿಯೋ ಸ್ಥಿತಿ",
    kpiSyncActive: "ಕ್ಲೌಡ್ ಗ್ಯಾಲರಿ ಸಿಂಕ್ ಸಕ್ರಿಯವಾಗಿದೆ",
    categoriesHeading: "ಆಭರಣ ವರ್ಗಗಳು",
    categoriesSubheading:
      "ಛಾಯಾಚಿತ್ರಗಳು ಮತ್ತು ಪ್ರಮುಖ ಪ್ರದರ್ಶನ ಚಿತ್ರವನ್ನು ನಿರ್ವಹಿಸಲು ವರ್ಗವನ್ನು ಆಯ್ಕೆಮಾಡಿ.",
    categoriesCount: (count) => `${count} ವರ್ಗಗಳು`,
    noUploadsYetBadge: "ಇನ್ನೂ ಅಪ್‌ಲೋಡ್‌ಗಳಿಲ್ಲ",
    photoCountLabel: (count) => `${count} ${count === 1 ? "ಚಿತ್ರ" : "ಚಿತ್ರಗಳು"}`,
    manageCollection: "ಸಂಗ್ರಹ ನಿರ್ವಹಿಸಿ",
    recentHeading: "ಇತ್ತೀಚೆಗೆ ನವೀಕರಿಸಿದ ಛಾಯಾಚಿತ್ರಗಳು",
    recentRefreshBtn: "ರಿಫ್ರೆಶ್",
    recentRefreshingBtn: "ರಿಫ್ರೆಶ್ ಆಗುತ್ತಿದೆ...",
    recentRefreshSuccess: (count) =>
      `ಇತ್ತೀಚಿನ ${count} ${count === 1 ? "ಛಾಯಾಚಿತ್ರವನ್ನು" : "ಛಾಯಾಚಿತ್ರಗಳನ್ನು"} ರಿಫ್ರೆಶ್ ಮಾಡಲಾಗಿದೆ.`,
    recentRefreshError: "ಗ್ಯಾಲರಿಯನ್ನು ರಿಫ್ರೆಶ್ ಮಾಡಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ. ದಯವಿಟ್ಟು ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.",
    recentRemoveBtn: "ಇತ್ತೀಚಿನ ಪಟ್ಟಿಯಿಂದ ತೆಗೆದುಹಾಕಿ",
    recentRestoreBtn: "ಮರುಸ್ಥಾಪಿಸಿ",
    recentViewRemovedBtn: (count) => `ತೆಗೆದುಹಾಕಿದವು (${count})`,
    recentHideRemovedBtn: "ತೆಗೆದುಹಾಕಿದವುಗಳನ್ನು ಮರೆಮಾಡಿ",
    recentRemovedDrawerTitle: "ಇತ್ತೀಚಿನ ಚಟುವಟಿಕೆಯಿಂದ ತೆಗೆದುಹಾಕಲಾದ ಚಿತ್ರಗಳು",
    recentRemovedDrawerSubtitle:
      "ಈ ಛಾಯಾಚಿತ್ರಗಳು ತಮ್ಮ ವರ್ಗಗಳು ಮತ್ತು ಕಸ್ಟಮ್ ಸೆಟ್‌ಗಳಲ್ಲಿ ಸುರಕ್ಷಿತವಾಗಿ ಉಳಿದಿವೆ. ಅವುಗಳನ್ನು ಮತ್ತೆ ತೋರಿಸಲು ಮರುಸ್ಥಾಪಿಸಿ ಕ್ಲಿಕ್ ಮಾಡಿ.",
    recentAllHiddenTitle: "ಎಲ್ಲಾ ಇತ್ತೀಚಿನ ಛಾಯಾಚಿತ್ರಗಳನ್ನು ಪ್ರಸ್ತುತ ಮರೆಮಾಡಲಾಗಿದೆ",
    recentAllHiddenSubtitle:
      "ನಿಮ್ಮ ಸ್ಟುಡಿಯೋ ಛಾಯಾಚಿತ್ರಗಳು ವರ್ಗಗಳಲ್ಲಿ ಸುರಕ್ಷಿತವಾಗಿ ಉಳಿದಿವೆ. ಮರುಸ್ಥಾಪಿಸಲು ತೆಗೆದುಹಾಕಿದವುಗಳನ್ನು ತೆರೆಯಿರಿ.",
    toastRemovedFromRecent: (designName) =>
      `"${designName}" ಅನ್ನು ಇತ್ತೀಚಿನ ಪಟ್ಟಿಯಿಂದ ತೆಗೆದುಹಾಕಲಾಗಿದೆ (ಮೂಲ ಚಿತ್ರ ಮತ್ತು ಸೆಟ್‌ಗಳು ಸುರಕ್ಷಿತವಾಗಿವೆ).`,
    toastRestoredToRecent: (designName) =>
      `"${designName}" ಅನ್ನು ಇತ್ತೀಚೆಗೆ ನವೀಕರಿಸಿದ ಛಾಯಾಚಿತ್ರಗಳಿಗೆ ಮರುಸ್ಥಾಪಿಸಲಾಗಿದೆ.`,
    errRecentVisibilityFailed: "ಇತ್ತೀಚಿನ ಚಟುವಟಿಕೆ ಗೋಚರತೆಯನ್ನು ನವೀಕರಿಸಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ.",
    recentMigrationPendingNotice:
      "ಇತ್ತೀಚಿನ ಛಾಯಾಚಿತ್ರಗಳನ್ನು ಮರೆಮಾಡುವುದು ಅಥವಾ ಮರುಸ್ಥಾಪಿಸುವುದು ತಾತ್ಕಾಲಿಕವಾಗಿ ಲಭ್ಯವಿಲ್ಲ.",
    viewAllPhotos: (count) => `ಎಲ್ಲಾ ${count} ಚಿತ್ರಗಳನ್ನು ವೀಕ್ಷಿಸಿ →`,
    emptyGalleryTitle: "ಇನ್ನೂ ಯಾವುದೇ ಛಾಯಾಚಿತ್ರಗಳನ್ನು ಅಪ್‌ಲೋಡ್ ಮಾಡಿಲ್ಲ",
    emptyGallerySubtitle:
      "ನಿಮ್ಮ ಲೈವ್ ಅಂಗಡಿ ಗ್ಯಾಲರಿಗೆ ನೇರವಾಗಿ ಅಪ್‌ಲೋಡ್ ಮಾಡಲು ಮೊದಲ ಆಭರಣ ಚಿತ್ರವನ್ನು ಸೇರಿಸಿ.",
    uploadFirstPhoto: "ಮೊದಲ ಚಿತ್ರವನ್ನು ಅಪ್‌ಲೋಡ್ ಮಾಡಿ",
    primaryBadge: "ಪ್ರಮುಖ",
    setPrimaryBtn: "ಪ್ರಮುಖವಾಗಿರಿಸಿ",
    setPrimaryTooltip: (categoryName) => `${categoryName} ಗಾಗಿ ಪ್ರಮುಖ ಚಿತ್ರವಾಗಿ ಹೊಂದಿಸಿ`,
    publishFirstTooltip: "ಪ್ರಮುಖವಾಗಿ ಹೊಂದಿಸುವ ಮೊದಲು ಚಿತ್ರವನ್ನು ಪ್ರಕಟಿಸಿ",
    publishedBadge: "ಪ್ರಕಟಿತ",
    unpublishedBadge: "ಅಪ್ರಕಟಿತ",
    orderLabel: (order) => `ಕ್ರಮಾಂಕ #${order}`,
    categoriesPageTitle: "ಆಭರಣ ವರ್ಗಗಳು ಮತ್ತು ಛಾಯಾಚಿತ್ರಗಳು",
    categoriesPageSubtitle:
      "ಪ್ರತಿ ವರ್ಗದ ಛಾಯಾಚಿತ್ರಗಳನ್ನು ಅಪ್‌ಲೋಡ್ ಮಾಡಿ, ತಿದ್ದುಪಡಿ ಮಾಡಿ, ಬದಲಿಸಿ, ಪ್ರಕಟಿಸಿ ಮತ್ತು ಪ್ರಮುಖ ಚಿತ್ರವನ್ನು ಆಯ್ಕೆಮಾಡಿ.",
    syncBtn: "ಸಿಂಕ್",
    allFilterLabel: (count) => `ಎಲ್ಲಾ (${count})`,
    searchPlaceholder: "ವಿನ್ಯಾಸ ಅಥವಾ ವಿವರಣೆ ಹುಡುಕಿ...",
    noMatchingTitle: "ಹೊಂದಾಣಿಕೆಯಾಗುವ ಛಾಯಾಚಿತ್ರಗಳಿಲ್ಲ",
    noMatchingSearch: (query) =>
      `ಆಯ್ದ ವರ್ಗದಲ್ಲಿ "${query}" ಗೆ ಹೊಂದಾಣಿಕೆಯಾಗುವ ಯಾವುದೇ ಚಿತ್ರಗಳಿಲ್ಲ.`,
    noMatchingCategory: "ಈ ವರ್ಗದಲ್ಲಿ ಪ್ರಸ್ತುತ ಯಾವುದೇ ಛಾಯಾಚಿತ್ರಗಳನ್ನು ಅಪ್‌ಲೋಡ್ ಮಾಡಿಲ್ಲ.",
    showAllCategories: "ಎಲ್ಲಾ ವರ್ಗಗಳನ್ನು ತೋರಿಸಿ",
    designCountLabel: (count) => `${count} ${count === 1 ? "ಚಿತ್ರ" : "ಚಿತ್ರಗಳು"}`,
    addShortBtn: "+ ಸೇರಿಸಿ",
    noPhotosInCategory: (categoryName) => `${categoryName} ನಲ್ಲಿ ಇನ್ನೂ ಯಾವುದೇ ಚಿತ್ರಗಳಿಲ್ಲ.`,
    noDescriptionProvided: "ಯಾವುದೇ ವಿವರಣೆ ನೀಡಲಾಗಿಲ್ಲ.",
    editBtn: "ತಿದ್ದು",
    replaceBtn: "ಬದಲಿಸಿ",
    deleteBtnTitle: "ಚಿತ್ರ ಅಳಿಸಿ",
    publishBtn: "ಪ್ರಕಟಿಸಿ",
    unpublishBtn: "ಅಪ್ರಕಟಿತಗೊಳಿಸಿ",
    updatingBtn: "ನವೀಕರಿಸಲಾಗುತ್ತಿದೆ...",
    addModalTitle: "ಹೊಸ ವರ್ಗದ ಛಾಯಾಚಿತ್ರ ಸೇರಿಸಿ",
    addModalSubtitle:
      "ನೆಕ್ಲೆಸ್‌ಗಳು, ಬಳೆಗಳು, ಉಂಗುರಗಳು, ಚೈನ್‌ಗಳು ಅಥವಾ ಕಿವಿಯೋಲೆಗಳಿಗೆ ಪ್ರತ್ಯೇಕ ಛಾಯಾಚಿತ್ರವನ್ನು ಅಪ್‌ಲೋಡ್ ಮಾಡಿ (JPEG, PNG ಅಥವಾ WebP, ಗರಿಷ್ಠ 10 MB).",
    addModalImageLabel: "ಆಭರಣ ಛಾಯಾಚಿತ್ರ (ಅಗತ್ಯ • ಗರಿಷ್ಠ 10 MB)",
    changeFile: "ಫೈಲ್ ಬದಲಿಸಿ",
    removeFile: "ತೆಗೆದುಹಾಕಿ",
    clickToSelectPhoto: "ಛಾಯಾಚಿತ್ರವನ್ನು ಆಯ್ಕೆಮಾಡಲು ಕ್ಲಿಕ್ ಮಾಡಿ",
    fileFormatsHint: "JPEG, PNG ಅಥವಾ WebP (ಗರಿಷ್ಠ 10 MB)",
    categoryLabel: "ಆಭರಣ ವರ್ಗ",
    categoryShortLabel: "ವರ್ಗ",
    displayOrderLabel: "ಪ್ರದರ್ಶನ ಕ್ರಮಾಂಕ",
    designNameReqLabel: "ವಿನ್ಯಾಸದ ಹೆಸರು (ಅಗತ್ಯ)",
    designNameLabel: "ವಿನ್ಯಾಸದ ಹೆಸರು",
    designNamePlaceholder: "ಉದಾ. ರಾಯಲ್ ನಿಜಾಮ್ ಪೋಲ್ಕಿ ಚೋಕರ್",
    descriptionOptLabel: "ವಿವರಣೆ (ಐಚ್ಛಿಕ)",
    descriptionLabel: "ವಿವರಣೆ",
    descriptionPlaceholder: "ಕುಶಲತೆ, ರತ್ನಗಳು ಮತ್ತು ವಿನ್ಯಾಸದ ಕುರಿತು ವಿವರಿಸಿ...",
    altTextOptLabel: "ಪರ್ಯಾಯ ಪಠ್ಯ (ಐಚ್ಛಿಕ)",
    altTextLabel: "ಪರ್ಯಾಯ ಪಠ್ಯ",
    altTextPlaceholder: "ಚಿತ್ರದ ವಿವರಣೆ (ವಿನ್ಯಾಸದ ಹೆಸರನ್ನು ಪೂರ್ವನಿಯೋಜಿತವಾಗಿ ಬಳಸುತ್ತದೆ)",
    publishImmediately: "ಛಾಯಾಚಿತ್ರವನ್ನು ತಕ್ಷಣವೇ ಪ್ರಕಟಿಸಿ",
    setAsPrimaryCategory: "ಈ ವರ್ಗದ ಪ್ರಮುಖ ಛಾಯಾಚಿತ್ರವಾಗಿ ಹೊಂದಿಸಿ",
    cancelBtn: "ರದ್ದುಮಾಡಿ",
    uploadAndSaveBtn: "ಅಪ್‌ಲೋಡ್ ಮಾಡಿ ಉಳಿಸಿ",
    errSelectImage: "ಅಪ್‌ಲೋಡ್ ಮಾಡಲು ದಯವಿಟ್ಟು JPEG, PNG ಅಥವಾ WebP ಛಾಯಾಚಿತ್ರವನ್ನು ಆಯ್ಕೆಮಾಡಿ.",
    errSelectCategory: "ದಯವಿಟ್ಟು ಆಭರಣ ವರ್ಗವನ್ನು ಆಯ್ಕೆಮಾಡಿ.",
    errEnterDesignName: "ದಯವಿಟ್ಟು ವಿನ್ಯಾಸದ ಹೆಸರನ್ನು ನಮೂದಿಸಿ.",
    errDesignNameRequired: "ವಿನ್ಯಾಸದ ಹೆಸರು ಅಗತ್ಯವಿದೆ.",
    errUploadFailed: "ಅಪ್‌ಲೋಡ್ ವಿಫಲವಾಗಿದೆ. ದಯವಿಟ್ಟು ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.",
    statusAuthorizingUpload: "ಅಪ್‌ಲೋಡ್ ದೃಢೀಕರಿಸಲಾಗುತ್ತಿದೆ...",
    statusUploadingStorage: "ಛಾಯಾಚಿತ್ರವನ್ನು ಅಪ್‌ಲೋಡ್ ಮಾಡಲಾಗುತ್ತಿದೆ...",
    statusSavingDb: "ವಿವರಗಳನ್ನು ಸ್ಟುಡಿಯೋದಲ್ಲಿ ಉಳಿಸಲಾಗುತ್ತಿದೆ...",
    editModalTitle: "ಛಾಯಾಚಿತ್ರದ ವಿವರಗಳನ್ನು ತಿದ್ದುಪಡಿ ಮಾಡಿ",
    editModalSubtitle: "ಚಿತ್ರ ಫೈಲ್ ಅನ್ನು ಮರು-ಅಪ್‌ಲೋಡ್ ಮಾಡದೆಯೇ ವಿವರಗಳನ್ನು ನವೀಕರಿಸಿ.",
    currentFileLabel: "ಪ್ರಸ್ತುತ ಫೈಲ್",
    publishedInShowcaseLabel: "ಪ್ರದರ್ಶನದಲ್ಲಿ ಪ್ರಕಟಿಸಲಾಗಿದೆ",
    savingBtn: "ಉಳಿಸಲಾಗುತ್ತಿದೆ...",
    saveChangesBtn: "ಬದಲಾವಣೆಗಳನ್ನು ಉಳಿಸಿ",
    errSaveMetadata: "ಛಾಯಾಚಿತ್ರದ ವಿವರಗಳನ್ನು ಉಳಿಸಲು ವಿಫಲವಾಗಿದೆ.",
    replaceModalTitle: "ಛಾಯಾಚಿತ್ರದ ಚಿತ್ರವನ್ನು ಬದಲಿಸಿ",
    replaceModalSubtitlePrefix: "ಇದಕ್ಕಾಗಿ ಕೇವಲ ಚಿತ್ರ ಫೈಲ್ ಅನ್ನು ಮಾತ್ರ ಬದಲಾಯಿಸುತ್ತದೆ:",
    replaceModalSubtitleSuffix: "; ಎಲ್ಲಾ ವಿವರಗಳು ಬದಲಾಗದೆ ಉಳಿಯುತ್ತವೆ.",
    currentPhotographLabel: "ಪ್ರಸ್ತುತ ಛಾಯಾಚಿತ್ರ",
    newReplacementLabel: "ಹೊಸ ಬದಲಿ ಚಿತ್ರ (ಗರಿಷ್ಠ 10 MB)",
    chooseDifferentFile: "ಬೇರೆ ಫೈಲ್ ಆಯ್ಕೆಮಾಡಿ",
    selectNewImage: "ಹೊಸ ಚಿತ್ರ ಆಯ್ಕೆಮಾಡಿ",
    formatsShortHint: "JPEG, PNG, WebP",
    confirmAndReplaceBtn: "ದೃಢೀಕರಿಸಿ ಮತ್ತು ಬದಲಿಸಿ",
    errSelectReplacement: "ಬದಲಾಯಿಸಲು ದಯವಿಟ್ಟು JPEG, PNG ಅಥವಾ WebP ಛಾಯಾಚಿತ್ರವನ್ನು ಆಯ್ಕೆಮಾಡಿ.",
    errReplaceFailed: "ಚಿತ್ರ ಬದಲಾವಣೆ ವಿಫಲವಾಗಿದೆ.",
    statusAuthorizingReplace: "ಬದಲಿ ಅಪ್‌ಲೋಡ್ ದೃಢೀಕರಿಸಲಾಗುತ್ತಿದೆ...",
    statusUploadingNewPhoto: "ಹೊಸ ಛಾಯಾಚಿತ್ರವನ್ನು ಅಪ್‌ಲೋಡ್ ಮಾಡಲಾಗುತ್ತಿದೆ...",
    statusUpdatingReference: "ಸ್ಟುಡಿಯೋ ಉಲ್ಲೇಖವನ್ನು ನವೀಕರಿಸಲಾಗುತ್ತಿದೆ...",
    deleteModalTitle: "ಛಾಯಾಚಿತ್ರ ಅಳಿಸಿ",
    deleteModalSubtitle: "ಗ್ಯಾಲರಿಯಿಂದ ಈ ಛಾಯಾಚಿತ್ರವನ್ನು ಶಾಶ್ವತವಾಗಿ ತೆಗೆದುಹಾಕುತ್ತದೆ",
    deletePrimaryWarning:
      "★ ಪ್ರಸ್ತುತ ಪ್ರಮುಖ ಚಿತ್ರ — ಅಳಿಸಿದರೆ ಲಭ್ಯವಿರುವ ಮತ್ತೊಂದು ಪ್ರಕಟಿತ ಚಿತ್ರವನ್ನು ಪ್ರಮುಖವಾಗಿಸಲಾಗುತ್ತದೆ",
    deleteConfirmQuestion:
      "ಸ್ಟುಡಿಯೋ ಗ್ಯಾಲರಿಯಿಂದ ಈ ಛಾಯಾಚಿತ್ರವನ್ನು ಶಾಶ್ವತವಾಗಿ ತೆಗೆದುಹಾಕಲು ನೀವು ಖಚಿತವಾಗಿ ಬಯಸುವಿರಾ?",
    deleteSetBlockedWarning: (setNames) =>
      `ಕಸ್ಟಮ್ ಆಭರಣ ಸೆಟ್(ಗಳಲ್ಲಿ) ಬಳಸಲಾಗಿದೆ: ${setNames}. ಶಾಶ್ವತವಾಗಿ ಅಳಿಸುವ ಮೊದಲು ದಯವಿಟ್ಟು ಆ ಸೆಟ್‌ಗಳಿಂದ ಈ ಚಿತ್ರವನ್ನು ತೆಗೆದುಹಾಕಿ.`,
    deleteCheckingUsageText: "ಯಾವುದೇ ಕಸ್ಟಮ್ ಆಭರಣ ಸೆಟ್‌ಗಳು ಈ ಚಿತ್ರವನ್ನು ಬಳಸುತ್ತಿವೆಯೇ ಎಂದು ಪರಿಶೀಲಿಸಲಾಗುತ್ತಿದೆ...",
    deleteConsequencesNote:
      "ಶಾಶ್ವತ ಅಳಿಸುವಿಕೆಯು ಈ ಛಾಯಾಚಿತ್ರವನ್ನು ನಿಮ್ಮ ಸ್ಟುಡಿಯೋ ಗ್ಯಾಲರಿಯಿಂದ ಶಾಶ್ವತವಾಗಿ ತೆಗೆದುಹಾಕುತ್ತದೆ. ಇದನ್ನು ಹಿಂತಿರುಗಿಸಲು ಸಾಧ್ಯವಿಲ್ಲ.",
    deletingBtn: "ಅಳಿಸಲಾಗುತ್ತಿದೆ...",
    deletePhotoBtn: "ಛಾಯಾಚಿತ್ರ ಅಳಿಸಿ",
    errDeleteFailed: "ಛಾಯಾಚಿತ್ರವನ್ನು ಅಳಿಸಲು ವಿಫಲವಾಗಿದೆ.",
    errPrimaryFailed: "ಪ್ರಮುಖ ಛಾಯಾಚಿತ್ರವನ್ನು ಹೊಂದಿಸಲು ವಿಫಲವಾಗಿದೆ.",
    errPublishFailed: "ಪ್ರಕಟಣೆ ಸ್ಥಿತಿಯನ್ನು ಬದಲಾಯಿಸಲು ವಿಫಲವಾಗಿದೆ.",
    toastSynced: (catCount, photoCount) =>
      `${catCount} ವರ್ಗಗಳು ಮತ್ತು ${photoCount} ಛಾಯಾಚಿತ್ರಗಳನ್ನು ಸಿಂಕ್ ಮಾಡಲಾಗಿದೆ.`,
    toastUploaded: (designName, categoryName) =>
      `"${designName}" ಅನ್ನು ${categoryName} ಗೆ ಅಪ್‌ಲೋಡ್ ಮಾಡಲಾಗಿದೆ.`,
    toastUpdated: (designName) => `"${designName}" ಗಾಗಿ ವಿವರಗಳನ್ನು ನವೀಕರಿಸಲಾಗಿದೆ.`,
    toastReplaced: (designName) => `"${designName}" ಗಾಗಿ ಚಿತ್ರವನ್ನು ಬದಲಾಯಿಸಲಾಗಿದೆ.`,
    toastSetPrimary: (designName, categoryName) =>
      `${categoryName} ಗಾಗಿ "${designName}" ಅನ್ನು ಪ್ರಮುಖ ಚಿತ್ರವಾಗಿ ಹೊಂದಿಸಲಾಗಿದೆ.`,
    toastPublished: (designName) => `"${designName}" ಅನ್ನು ಪ್ರಕಟಿಸಲಾಗಿದೆ.`,
    toastUnpublished: (designName) => `"${designName}" ಅನ್ನು ಅಪ್ರಕಟಿತಗೊಳಿಸಲಾಗಿದೆ.`,
    toastDeleted: (designName) => `"${designName}" ಅನ್ನು ಅಳಿಸಲಾಗಿದೆ.`,
    footerText: "ಬೋಹ್ರಾ ಜ್ಯುವೆಲರ್ಸ್ • ಕೈಯಿಂದ ತಯಾರಿಸಿದ 918 BIS ಹಾಲ್‌ಮಾರ್ಕ್ ಚಿನ್ನ ಮತ್ತು ಕುಂದನ್ ಪರಂಪರೆ • ಕಂಟೆಂಟ್ ಸ್ಟುಡಿಯೋ",
    navSets: "ಕಸ್ಟಮ್ ಸೆಟ್‌ಗಳು",
    setsPageTitle: "ಕಸ್ಟಮ್ ಆಭರಣ ಸೆಟ್‌ಗಳು",
    setsPageSubtitle:
      "ಮುಖ್ಯ ಸೆಟ್ ಛಾಯಾಚಿತ್ರ ಮತ್ತು ಪ್ರತ್ಯೇಕ ಆಭರಣ ವಿನ್ಯಾಸಗಳೊಂದಿಗೆ ವಿಶೇಷ ಕಸ್ಟಮ್ ಆಭರಣ ಸೆಟ್‌ಗಳನ್ನು ರಚಿಸಿ ಮತ್ತು ನಿರ್ವಹಿಸಿ.",
    overviewSetsSubheading:
      "ಡ್ಯಾಶ್‌ಬೋರ್ಡ್‌ನಿಂದಲೇ ಎಲ್ಲಾ ಪ್ರಕಟಿತ ಮತ್ತು ಕರಡು ಕಸ್ಟಮ್ ಆಭರಣ ಸೆಟ್‌ಗಳನ್ನು ನೇರವಾಗಿ ನಿರ್ವಹಿಸಿ.",
    overviewSetsSummary: (total, published) =>
      `${total} ಸೆಟ್‌ಗಳು (${published} ಪ್ರಕಟಿತ)`,
    overviewNoSetsTitle: "ಇನ್ನೂ ಯಾವುದೇ ಕಸ್ಟಮ್ ಆಭರಣ ಸೆಟ್‌ಗಳನ್ನು ರಚಿಸಲಾಗಿಲ್ಲ.",
    createCustomSetBtn: "ಕಸ್ಟಮ್ ಸೆಟ್ ರಚಿಸಿ",
    editSetActionBtn: "ತಿದ್ದುಪಡಿ",
    createNewSetBtn: "ಹೊಸ ಸೆಟ್ ರಚಿಸಿ",
    setsMigrationPendingTitle: "ಕಸ್ಟಮ್ ಆಭರಣ ಸೆಟ್‌ಗಳು ಲಭ್ಯವಿಲ್ಲ",
    setsMigrationPendingDesc:
      "ಕಸ್ಟಮ್ ಆಭರಣ ಸೆಟ್‌ಗಳು ತಾತ್ಕಾಲಿಕವಾಗಿ ಲಭ್ಯವಿಲ್ಲ. ದಯವಿಟ್ಟು ನಂತರ ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.",
    kpiSetsLabel: "ಕಸ್ಟಮ್ ಸೆಟ್‌ಗಳು",
    kpiPublishedSets: (count) => `ಅಂಗಡಿಯಲ್ಲಿ ${count} ಪ್ರಕಟಿಸಲಾಗಿದೆ`,
    kpiDraftSetsCount: (count) => `${count} ಕರಡು`,
    noSetsYetTitle: "ಇನ್ನೂ ಯಾವುದೇ ಕಸ್ಟಮ್ ಆಭರಣ ಸೆಟ್‌ಗಳಿಲ್ಲ",
    noSetsYetSubtitle:
      "ಸಂಪೂರ್ಣ ವಧುವಿನ ಅಥವಾ ಹಬ್ಬದ ಆಭರಣ ಸಂಗ್ರಹವನ್ನು ಪ್ರದರ್ಶಿಸಲು ಮುಖ್ಯ ಸೆಟ್ ಛಾಯಾಚಿತ್ರ ಮತ್ತು ಪ್ರತ್ಯೇಕ ಆಭರಣ ಚಿತ್ರಗಳನ್ನು ಅಪ್‌ಲೋಡ್ ಮಾಡಿ.",
    createFirstSetBtn: "ಮೊದಲ ಸೆಟ್ ರಚಿಸಿ",
    setDesignCountLabel: (count) => `${count} ${count === 1 ? "ವಿನ್ಯಾಸ" : "ವಿನ್ಯಾಸಗಳು"}`,
    viewLiveSetBtn: "ಲೈವ್ ನೋಡಿ",
    editSetBtn: "ಸೆಟ್ ನಿರ್ವಹಿಸಿ",
    coverBadge: "ಮುಖಪುಟ",
    setModalCreateTitle: "ಹೊಸ ಕಸ್ಟಮ್ ಆಭರಣ ಸೆಟ್ ರಚಿಸಿ",
    setModalCreateSubtitle:
      "ಮುಖ್ಯ ಸೆಟ್ ಛಾಯಾಚಿತ್ರ, ಸೆಟ್ ವಿವರಗಳು ಮತ್ತು ಪ್ರತ್ಯೇಕ ಆಭರಣ ಚಿತ್ರಗಳನ್ನು ಅಪ್‌ಲೋಡ್ ಮಾಡಿ.",
    setModalEditTitle: "ಕಸ್ಟಮ್ ಆಭರಣ ಸೆಟ್ ತಿದ್ದುಪಡಿ ಮಾಡಿ",
    setModalEditSubtitle:
      "ಕವರ್ ಅಥವಾ ಪ್ರತ್ಯೇಕ ಚಿತ್ರಗಳನ್ನು ಬದಲಾಯಿಸಿ, ವಿವರಗಳನ್ನು ನವೀಕರಿಸಿ, ಚಿತ್ರಗಳನ್ನು ಸೇರಿಸಿ/ತೆಗೆಯಿರಿ ಮತ್ತು ಕ್ರಮಗೊಳಿಸಿ.",
    setNameLabel: "ಸೆಟ್ ಹೆಸರು (ಅಗತ್ಯ)",
    setNamePlaceholder: "ಉದಾ. ರಾಯಲ್ ಬ್ರೈಡಲ್ ಸೆಟ್",
    setCollectionLabelLabel: "ಸಂಗ್ರಹ ಲೇಬಲ್ / ಐಬ್ರೋ",
    setCollectionLabelPlaceholder: "ಉದಾ. ಸಿಲ್ವರ್ ಕಲೆಕ್ಷನ್, ಬ್ರೈಡಲ್ ಕಲೆಕ್ಷನ್",
    setMaterialPurityLabel: "ಚಿನ್ನದ ಶುದ್ಧತೆ / ವಸ್ತು",
    setMaterialNoneOption: "ಯಾವುದೂ ಇಲ್ಲ / ಖಾಲಿ ಬಿಡಿ",
    setMaterialCustomOption: "ಕಸ್ಟಮ್ ವಸ್ತು...",
    setMaterialCustomPlaceholder: "ಉದಾ. 999 ಶುದ್ಧ ಬೆಳ್ಳಿ, ಟೆಂಪಲ್ ಮ್ಯಾಟ್ ಫಿನಿಶ್",
    setShortDescriptionLabel: "ಕಿರು ಕಾರ್ಡ್ ವಿವರಣೆ",
    setShortDescriptionPlaceholder:
      "ಸಂಗ್ರಹ ಕಾರ್ಡ್‌ನಲ್ಲಿ ತೋರಿಸುವ ಕಿರು ಸಾರಾಂಶ (ಐಚ್ಛಿಕ)",
    setDescriptionLabel: "ಪೂರ್ಣ ಸೆಟ್ ವಿವರಣೆ",
    setDescriptionPlaceholder:
      "ದೊಡ್ಡ ಶೋಕೇಸ್ ಮತ್ತು ಸೆಟ್ ವಿವರ ಪುಟದಲ್ಲಿ ತೋರಿಸುವ ವಿವರವಾದ ವಿವರಣೆ.",
    setSortOrderLabel: "ಪ್ರದರ್ಶನ ಕ್ರಮಾಂಕ",
    setPublishToggleLabel: "ಗ್ರಾಹಕರ ಅಂಗಡಿ ಮುಖಪುಟದಲ್ಲಿ ಈ ಸೆಟ್ ಪ್ರಕಟಿಸಿ",
    coverSelectionLabel: "ಕವರ್ ಛಾಯಾಚಿತ್ರ",
    selectedDesignsHeading: (count) => `ಆಭರಣ ಛಾಯಾಚಿತ್ರಗಳು (${count})`,
    noSelectedDesignsHint:
      "ಕೆಳಗಿನ ಬಟನ್ ಬಳಸಿ ಈ ಸೆಟ್‌ಗೆ ಆಭರಣ ಛಾಯಾಚಿತ್ರಗಳನ್ನು ಸೇರಿಸಿ.",
    makeCoverBtn: "ಕವರ್ ಮಾಡಿ",
    isCoverLabel: "ಕವರ್ ಚಿತ್ರ",
    moveUpLabel: "ವಿನ್ಯಾಸವನ್ನು ಮೇಲಕ್ಕೆ ಸರಿಸಿ",
    moveDownLabel: "ವಿನ್ಯಾಸವನ್ನು ಕೆಳಕ್ಕೆ ಸರಿಸಿ",
    removeFromSetLabel: "ಚಿತ್ರ ತೆಗೆದುಹಾಕಿ",
    browseDesignsHeading: "ಅಸ್ತಿತ್ವದಲ್ಲಿರುವ ಆಭರಣ ವಿನ್ಯಾಸಗಳನ್ನು ಆಯ್ಕೆಮಾಡಿ",
    searchDesignsPlaceholder: "ವಿನ್ಯಾಸದ ಹೆಸರಿನಿಂದ ಹುಡುಕಿ...",
    allCatsShort: "ಎಲ್ಲಾ",
    addToSetBtn: "ಆಯ್ಕೆಮಾಡಿ",
    addedToSetBtn: "ಆಯ್ಕೆಮಾಡಲಾಗಿದೆ",
    createSetSubmitBtn: "ಸೆಟ್ ರಚಿಸಿ",
    saveSetChangesBtn: "ಬದಲಾವಣೆಗಳನ್ನು ಉಳಿಸಿ",
    savingSetBtn: "ಸೆಟ್ ಉಳಿಸಲಾಗುತ್ತಿದೆ...",
    errSetNameRequired: "ಸೆಟ್ ಹೆಸರು ಅಗತ್ಯವಿದೆ.",
    errSelectAtLeastOneDesign: "ಈ ಸೆಟ್‌ಗಾಗಿ ಕ್ಯಾಟಲಾಗ್‌ನಿಂದ ಕನಿಷ್ಠ ಒಂದು ಆಭರಣ ವಿನ್ಯಾಸವನ್ನು ಆಯ್ಕೆಮಾಡಿ.",
    deleteSetModalTitle: "ಆಭರಣ ಸೆಟ್ ಅಳಿಸಿ",
    deleteSetModalSubtitle: "ಸೆಟ್ ಗುಂಪನ್ನು ಮಾತ್ರ ತೆಗೆದುಹಾಕುತ್ತದೆ",
    deleteSetConfirmQuestion:
      "ಈ ಕಸ್ಟಮ್ ಆಭರಣ ಸೆಟ್ ಅನ್ನು ಅಳಿಸಲು ನೀವು ಖಚಿತವಾಗಿ ಬಯಸುವಿರಾ?",
    deleteSetSafeNote:
      "ನಿಮ್ಮ ಮೂಲ ಆಭರಣ ಛಾಯಾಚಿತ್ರಗಳನ್ನು ಅಳಿಸಲಾಗುವುದಿಲ್ಲ.",
    deleteSetBtn: "ಸೆಟ್ ಅಳಿಸಿ",
    toastSetCreated: (name) => `"${name}" ಕಸ್ಟಮ್ ಸೆಟ್ ರಚಿಸಲಾಗಿದೆ.`,
    toastSetUpdated: (name) => `"${name}" ಕಸ್ಟಮ್ ಸೆಟ್ ನವೀಕರಿಸಲಾಗಿದೆ.`,
    toastSetPublished: (name) => `"${name}" ಸೆಟ್ ಅನ್ನು ಅಂಗಡಿಯಲ್ಲಿ ಪ್ರಕಟಿಸಲಾಗಿದೆ.`,
    toastSetUnpublished: (name) => `"${name}" ಸೆಟ್ ಅನ್ನು ಅಪ್ರಕಟಿತಗೊಳಿಸಲಾಗಿದೆ.`,
    toastSetDeleted: (name) => `"${name}" ಸೆಟ್ ಅಳಿಸಲಾಗಿದೆ (ಮೂಲ ಚಿತ್ರಗಳು ಸುರಕ್ಷಿತವಾಗಿವೆ).`,
    errSetSaveFailed: "ಕಸ್ಟಮ್ ಆಭರಣ ಸೆಟ್ ಉಳಿಸಲು ವಿಫಲವಾಗಿದೆ.",
    errSetDeleteFailed: "ಕಸ್ಟಮ್ ಆಭರಣ ಸೆಟ್ ಅಳಿಸಲು ವಿಫಲವಾಗಿದೆ.",
    errSetPublishFailed: "ಸೆಟ್ ಪ್ರಕಟಣೆ ಸ್ಥಿತಿಯನ್ನು ಬದಲಾಯಿಸಲು ವಿಫಲವಾಗಿದೆ.",
    sectionMainCoverTitle: "1. ಮುಖ್ಯ ಸೆಟ್ ಛಾಯಾಚಿತ್ರ",
    coverUploadLabel: "ಮುಖ್ಯ ಕವರ್ ಛಾಯಾಚಿತ್ರವನ್ನು ಅಪ್‌ಲೋಡ್ ಮಾಡಿ (ಐಚ್ಛಿಕ • ಗರಿಷ್ಠ 10 MB)",
    uploadCoverBtn: "ಮುಖ್ಯ ಸೆಟ್ ಕವರ್ ಛಾಯಾಚಿತ್ರವನ್ನು ಅಪ್‌ಲೋಡ್ ಮಾಡಲು ಕ್ಲಿಕ್ ಮಾಡಿ",
    replaceCoverBtn: "ಕವರ್ ಬದಲಿಸಿ",
    removeCoverBtn: "ಕವರ್ ತೆಗೆದುಹಾಕಿ",
    usingSetPhotoAsCover: "ಸೆಟ್ ಛಾಯಾಚಿತ್ರವನ್ನು ಕವರ್ ಆಗಿ ಬಳಸಲಾಗುತ್ತಿದೆ",
    coverSelectionHint:
      "ಮೇಲೆ ಪ್ರತ್ಯೇಕ ಮುಖ್ಯ ಸೆಟ್ ಛಾಯಾಚಿತ್ರವನ್ನು ಅಪ್‌ಲೋಡ್ ಮಾಡಿ, ಅಥವಾ ಕೆಳಗಿನ ವಿಭಾಗ 3 ರಲ್ಲಿರುವ ಯಾವುದೇ ಆಭರಣ ಛಾಯಾಚಿತ್ರದ ಮೇಲೆ 'ಕವರ್ ಮಾಡಿ' ಕ್ಲಿಕ್ ಮಾಡಿ.",
    coverFormatsHint: "JPEG, PNG ಅಥವಾ WebP (ಗರಿಷ್ಠ 10 MB)",
    sectionSetInfoTitle: "2. ಸೆಟ್ ಮಾಹಿತಿ",
    sectionSetPhotosTitle: "3. ಸೆಟ್ ಒಳಗಿನ ಆಭರಣ ಛಾಯಾಚಿತ್ರಗಳು",
    addAnotherPhotoBtn: "ಮತ್ತೊಂದು ಆಭರಣ ಚಿತ್ರ ಸೇರಿಸಿ",
    addPhotoToSetBtn: "ಈ ಸೆಟ್‌ಗೆ ಛಾಯಾಚಿತ್ರ ಸೇರಿಸಿ",
    manageSetPhotosSubtitle:
      "ಅಸ್ತಿತ್ವದಲ್ಲಿರುವ ಕಸ್ಟಮ್ ಆಭರಣ ಸೆಟ್ ಅನ್ನು ಆಯ್ಕೆಮಾಡಿ ಕವರ್ ಛಾಯಾಚಿತ್ರವನ್ನು ಬದಲಾಯಿಸಿ, ಹೊಸ ಚಿತ್ರಗಳನ್ನು ಸೇರಿಸಿ, ಹೆಸರು/ವಿವರಣೆ ತಿದ್ದುಪಡಿ ಮಾಡಿ, ಚಿತ್ರ ಬದಲಿಸಿ, ಕ್ರಮಗೊಳಿಸಿ ಅಥವಾ ತೆಗೆದುಹಾಕಿ.",
    manageSetModalHeading: (setName) => `ಛಾಯಾಚಿತ್ರಗಳನ್ನು ನಿರ್ವಹಿಸಿ — ${setName}`,
    selectCustomSetLabel: "ಕಸ್ಟಮ್ ಆಭರಣ ಸೆಟ್ ಆಯ್ಕೆಮಾಡಿ",
    setPhotosSavedBanner: (setName) =>
      `"${setName}" ಬದಲಾವಣೆಗಳನ್ನು ಉಳಿಸಲಾಗಿದೆ. ಡ್ಯಾಶ್‌ಬೋರ್ಡ್ ಮತ್ತು ಲೈವ್ ಪ್ರದರ್ಶನ ನವೀಕರಿಸಲಾಗಿದೆ.`,
    doneCloseBtn: "ಮುಗಿದಿದೆ / ಮುಚ್ಚಿ",
    emptySetManagerTitle: "ಇನ್ನೂ ಯಾವುದೇ ಕಸ್ಟಮ್ ಆಭರಣ ಸೆಟ್‌ಗಳಿಲ್ಲ",
    emptySetManagerSubtitle:
      "ಮೊದಲು ನಿಮ್ಮ ಮೊದಲ ಕಸ್ಟಮ್ ಆಭರಣ ಸೆಟ್ ರಚಿಸಿ, ನಂತರ ಅದರ ಎಲ್ಲಾ ಛಾಯಾಚಿತ್ರಗಳು ಮತ್ತು ಕವರ್ ಚಿತ್ರವನ್ನು ಇಲ್ಲಿ ನಿರ್ವಹಿಸಿ.",
    photoEntryHeader: (index) => `ಆಭರಣ ಚಿತ್ರ #${index}`,
    entrySortOrderLabel: "ಪ್ರದರ್ಶನ ಕ್ರಮಾಂಕ",
    uploadPhotoBtn: "ಛಾಯಾಚಿತ್ರ ಅಪ್‌ಲೋಡ್ ಮಾಡಿ",
    replacePhotoBtn: "ಚಿತ್ರ ಬದಲಿಸಿ",
    entryDesignNameLabel: "ವಿನ್ಯಾಸದ ಹೆಸರು (ಅಗತ್ಯ)",
    entryDesignNamePlaceholder: "ಉದಾ. ಬ್ರೈಡಲ್ ಪೋಲ್ಕಿ ನೆಕ್ಲೆಸ್",
    entryCategoryLabel: "ಆಭರಣ ವರ್ಗ",
    entryDescriptionLabel: "ಪ್ರತ್ಯೇಕ ವಿನ್ಯಾಸದ ವಿವರಣೆ",
    entryDescriptionPlaceholder: "ಕುಶಲತೆ, ಶುದ್ಧತೆ, ರತ್ನಗಳ ವಿವರಣೆ...",
    savingSetUploadingStatus: (current, total) =>
      `ಛಾಯಾಚಿತ್ರ ${current} / ${total} ಅಪ್‌ಲೋಡ್ ಆಗುತ್ತಿದೆ...`,
    savingSetDbStatus: "ಕಸ್ಟಮ್ ಆಭರಣ ಸೆಟ್ ಉಳಿಸಲಾಗುತ್ತಿದೆ...",
    errAddAtLeastOnePhotoEntry: "ದಯವಿಟ್ಟು ಈ ಸೆಟ್‌ಗೆ ಕನಿಷ್ಠ ಒಂದು ಆಭರಣ ಛಾಯಾಚಿತ್ರವನ್ನು ಸೇರಿಸಿ.",
    errEntryMissingPhoto: (index) => `ದಯವಿಟ್ಟು ಆಭರಣ ಐಟಂ #${index} ಗಾಗಿ ಛಾಯಾಚಿತ್ರವನ್ನು ಅಪ್‌ಲೋಡ್ ಮಾಡಿ.`,
    errEntryMissingName: (index) => `ದಯವಿಟ್ಟು ಆಭರಣ ಐಟಂ #${index} ಗಾಗಿ ವಿನ್ಯಾಸದ ಹೆಸರನ್ನು ನಮೂದಿಸಿ.`,
    pageTitle: "ಛಾಯಾಚಿತ್ರ ಸ್ಟುಡಿಯೋ — ಬೋಹ್ರಾ ಜ್ಯುವೆಲರ್ಸ್",
    navAriaLabel: "ನಿರ್ವಹಣಾ ಡ್ಯಾಶ್‌ಬೋರ್ಡ್ ನ್ಯಾವಿಗೇಷನ್",
    photoActionsLabel: "ಕ್ರಿಯೆಗಳು",
    manageCustomSetsBtn: "ಕಸ್ಟಮ್ ಸೆಟ್‌ಗಳನ್ನು ನಿರ್ವಹಿಸಿ",
    changeCategoryBtn: "ವರ್ಗವನ್ನು ಬದಲಾಯಿಸಿ",
    customSetsMembershipLabel: "ಕಸ್ಟಮ್ ಸೆಟ್‌ಗಳು",
    noCustomSetsAssigned: "ಯಾವುದೂ ಇಲ್ಲ",
    manageSetsModalTitle: "ಕಸ್ಟಮ್ ಸೆಟ್ ಸದಸ್ಯತ್ವವನ್ನು ನಿರ್ವಹಿಸಿ",
    manageSetsModalSubtitle: (designName) =>
      `"${designName}" ಅನ್ನು ಯಾವ ಕಸ್ಟಮ್ ಆಭರಣ ಸೆಟ್‌ಗಳಲ್ಲಿ ಸೇರಿಸಬೇಕು ಎಂಬುದನ್ನು ಆಯ್ಕೆಮಾಡಿ. ನಿಮ್ಮ ಮೂಲ ಛಾಯಾಚಿತ್ರವು ಎಲ್ಲಾ ಸೆಟ್‌ಗಳಲ್ಲಿ ಸುರಕ್ಷಿತವಾಗಿರುತ್ತದೆ.`,
    includedInSetBadge: "ಸೇರಿಸಲಾಗಿದೆ",
    notInSetBadge: "ಸೇರಿಸಲಾಗಿಲ್ಲ",
    setCoverBadge: "ಸೆಟ್ ಕವರ್",
    saveMembershipsBtn: "ಕಸ್ಟಮ್ ಸೆಟ್‌ಗಳನ್ನು ಉಳಿಸಿ",
    savingMembershipsBtn: "ಸದಸ್ಯತ್ವವನ್ನು ಉಳಿಸಲಾಗುತ್ತಿದೆ...",
    toastMembershipsUpdated: (designName, count) =>
      `"${designName}" ಗಾಗಿ ಕಸ್ಟಮ್ ಸೆಟ್ ಸದಸ್ಯತ್ವಗಳನ್ನು ನವೀಕರಿಸಲಾಗಿದೆ (${count} ಸೆಟ್‌ಗಳು).`,
    errMembershipsSaveFailed: "ಕಸ್ಟಮ್ ಸೆಟ್ ಸದಸ್ಯತ್ವಗಳನ್ನು ಈಗ ನವೀಕರಿಸಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ.",
    noSetsCreatedYetHint:
      "ಇನ್ನೂ ಯಾವುದೇ ಕಸ್ಟಮ್ ಆಭರಣ ಸೆಟ್‌ಗಳಿಲ್ಲ. ಛಾಯಾಚಿತ್ರಗಳನ್ನು ಜೋಡಿಸಲು ಮೊದಲು ಕಸ್ಟಮ್ ಸೆಟ್ ರಚಿಸಿ.",
    confirmCategoryChangeWarning: (fromCat, toCat) =>
      `ನೀವು ಈ ಛಾಯಾಚಿತ್ರವನ್ನು ${fromCat} ನಿಂದ ${toCat} ಗೆ ಬದಲಾಯಿಸುತ್ತಿದ್ದೀರಿ. ಮೂಲ ಛಾಯಾಚಿತ್ರ ಮತ್ತು ಕಸ್ಟಮ್ ಸೆಟ್ ಸದಸ್ಯತ್ವಗಳು ಸುರಕ್ಷಿತವಾಗಿ ಉಳಿಯುತ್ತವೆ.`,
    confirmCategoryChangeCheckbox: "ಹೌದು, ಈ ಛಾಯಾಚಿತ್ರದ ವರ್ಗವನ್ನು ಬದಲಾಯಿಸಿ",
    errConfirmCategoryChange: "ಉಳಿಸುವ ಮೊದಲು ದಯವಿಟ್ಟು ವರ್ಗ ಬದಲಾವಣೆಯನ್ನು ದೃಢೀಕರಿಸಿ.",
    deleteAffectedSetsWarning: (setNames) =>
      `ಪ್ರಸ್ತುತ ಕಸ್ಟಮ್ ಆಭರಣ ಸೆಟ್(ಗಳಲ್ಲಿ) ಬಳಸಲಾಗಿದೆ: ${setNames}. ಈ ಮೂಲ ಛಾಯಾಚಿತ್ರವನ್ನು ಶಾಶ್ವತವಾಗಿ ಅಳಿಸಿದರೆ, ಸೆಟ್‌ಗಳನ್ನು ಅಳಿಸದೆ ಆ ಸೆಟ್‌ಗಳಿಂದ ಈ ಚಿತ್ರವನ್ನು ಮತ್ತು ಕವರ್ ಉಲ್ಲೇಖವನ್ನು ತೆಗೆದುಹಾಕಲಾಗುತ್ತದೆ.`,
    confirmPermanentDeleteBtn: "ಶಾಶ್ವತ ಅಳಿಸುವಿಕೆಯನ್ನು ದೃಢೀಕರಿಸಿ",
    restoreToCategoryBtn: "ಮೂಲ ವರ್ಗಕ್ಕೆ ಮರುಸ್ಥಾಪಿಸಿ",
    deletePermanentlyBtn: "ಶಾಶ್ವತವಾಗಿ ಅಳಿಸಿ",
    toastRestoredToCategory: "ಛಾಯಾಚಿತ್ರವನ್ನು ಅದರ ಮೂಲ ವರ್ಗಕ್ಕೆ ಮರುಸ್ಥಾಪಿಸಲಾಗಿದೆ.",
    toastDeletedPermanently: "ಛಾಯಾಚಿತ್ರವನ್ನು ಶಾಶ್ವತವಾಗಿ ಅಳಿಸಲಾಗಿದೆ.",
  },
};

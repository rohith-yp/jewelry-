import { createFileRoute, Link, useRouter } from "@tanstack/react-router";
import { useState, useEffect, useMemo, useCallback, useRef } from "react";
import {
  Lock,
  Eye,
  EyeOff,
  LogOut,
  LayoutDashboard,
  Images,
  Plus,
  Search,
  Edit2,
  Trash2,
  Star,
  Upload,
  X,
  CheckCircle2,
  AlertCircle,
  AlertTriangle,
  ArrowRight,
  ExternalLink,
  Image as ImageIcon,
  Menu,
  Layers,
  RefreshCw,
  Database,
  Globe,
  ArrowUp,
  ArrowDown,
  Check,
  Gem,
  RotateCcw,
  MoreVertical,
  Tag,
} from "lucide-react";
import officialLogoMark from "@/assets/official_logo_mark_transparent.png";
import { useLanguage, type Language } from "@/components/jewellery-site";
import {
  adminTranslations,
  localizeCategoryDescription,
  localizeCategoryName,
  localizeClientValidationError,
  localizeMaterialPreset,
} from "@/lib/admin-i18n";
import { adminLoginFn, adminCheckSessionFn, adminLogoutFn } from "@/lib/admin-auth";
import {
  adminCleanupOrphanSetUploadsFn,
  adminCreateSetUploadTicketFn,
  adminCreateSignedUploadFn,
  adminDeleteImageFn,
  adminDeleteSetFn,
  adminFinalizeImageReplaceFn,
  adminFinalizeImageUploadFn,
  adminGetImageSetReferencesFn,
  adminListGalleryFn,
  adminListSetsFn,
  adminSaveDirectSetFn,
  adminSetImageRecentVisibilityFn,
  adminSetPrimaryImageFn,
  adminTogglePublishImageFn,
  adminTogglePublishSetFn,
  adminUpdateImageFn,
  adminUpdateImageSetMembershipsFn,
} from "@/lib/admin-supabase";
import {
  SET_MATERIAL_PRESETS,
  computeCollectionSummary,
  uploadFileToSignedStorage,
  validateClientImageFile,
  type AdminGalleryResponse,
  type AdminSetsResponse,
  type StudioCategory,
  type StudioJewellerySet,
  type StudioPhotograph,
} from "@/lib/image-management";

interface DirectSetItemEntry {
  localKey: string;
  existingImageId: string | null;
  existingImageUrl: string | null;
  file: File | null;
  previewUrl: string;
  designName: string;
  description: string;
  sortOrder: number;
}

function makeLocalEntryKey(): string {
  if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
    return crypto.randomUUID();
  }
  return `entry-${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
}

function PhotoCustomSetBadges({
  photoSets,
  onManageSets,
  t,
}: {
  photoSets: StudioJewellerySet[];
  onManageSets: () => void;
  t: (typeof adminTranslations)[Language];
}) {
  return (
    <div className="flex flex-wrap items-center gap-1 pt-1">
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          onManageSets();
        }}
        title={t.manageCustomSetsBtn}
        className="inline-flex items-center gap-1 rounded-md border border-[#d4af37]/30 bg-[#f7f2e6] hover:bg-[#efe6cf] px-1.5 py-0.5 text-[10px] font-medium text-[#123526] transition-colors cursor-pointer max-w-full"
      >
        <Layers className="w-2.5 h-2.5 text-[#9c761c] shrink-0" />
        <span className="truncate">
          {photoSets.length > 0
            ? `${t.customSetsMembershipLabel}: ${photoSets.map((s) => s.name).join(", ")}`
            : `${t.customSetsMembershipLabel}: ${t.noCustomSetsAssigned}`}
        </span>
      </button>
    </div>
  );
}

function PhotoCardActionMenu({
  menuKey,
  openPhotoMenuKey,
  setOpenPhotoMenuKey,
  disabled,
  testIdPrefix,
  photoId,
  onEdit,
  onManageSets,
  onChangeCategory,
  onDelete,
  t,
}: {
  menuKey: string;
  openPhotoMenuKey: string | null;
  setOpenPhotoMenuKey: (next: string | null) => void;
  disabled?: boolean;
  testIdPrefix: string;
  photoId: string;
  onEdit: () => void;
  onManageSets: () => void;
  onChangeCategory: () => void;
  onDelete: () => void;
  t: (typeof adminTranslations)[Language];
}) {
  const isOpen = openPhotoMenuKey === menuKey;

  return (
    <div className="relative shrink-0" data-photo-menu-container>
      <button
        type="button"
        disabled={disabled}
        data-testid={`${testIdPrefix}-${photoId}`}
        onClick={(e) => {
          e.stopPropagation();
          setOpenPhotoMenuKey(isOpen ? null : menuKey);
        }}
        title={t.photoActionsLabel}
        aria-label={t.photoActionsLabel}
        aria-expanded={isOpen}
        aria-haspopup="menu"
        className={`inline-flex items-center justify-center rounded-lg border px-2 py-1.5 text-[11px] font-semibold transition-colors cursor-pointer disabled:opacity-50 ${
          isOpen
            ? "border-[#dfba53] bg-[#0d2b1f] text-[#faf6ed]"
            : "border-[#d4af37]/45 bg-[#faf6ed] text-[#123526] hover:bg-[#0d2b1f] hover:text-[#faf6ed]"
        }`}
      >
        <MoreVertical className="w-3.5 h-3.5" />
      </button>

      {isOpen && (
        <div
          role="menu"
          className="absolute right-0 bottom-full mb-1.5 w-52 rounded-xl border border-[#dfba53]/55 bg-[#081c14] shadow-2xl p-1.5 z-30 text-left animate-in fade-in duration-100"
        >
          <button
            type="button"
            role="menuitem"
            onClick={(e) => {
              e.stopPropagation();
              setOpenPhotoMenuKey(null);
              onEdit();
            }}
            className="w-full flex items-center gap-2 rounded-lg px-2.5 py-2 text-xs font-medium text-[#faf6ed] hover:bg-[#133c2d] transition-colors cursor-pointer"
          >
            <Edit2 className="w-3.5 h-3.5 text-[#dfba53] shrink-0" />
            <span className="truncate">{t.editBtn}</span>
          </button>

          <button
            type="button"
            role="menuitem"
            onClick={(e) => {
              e.stopPropagation();
              setOpenPhotoMenuKey(null);
              onManageSets();
            }}
            className="w-full flex items-center gap-2 rounded-lg px-2.5 py-2 text-xs font-medium text-[#faf6ed] hover:bg-[#133c2d] transition-colors cursor-pointer"
          >
            <Layers className="w-3.5 h-3.5 text-[#dfba53] shrink-0" />
            <span className="truncate">{t.manageCustomSetsBtn}</span>
          </button>

          <button
            type="button"
            role="menuitem"
            onClick={(e) => {
              e.stopPropagation();
              setOpenPhotoMenuKey(null);
              onChangeCategory();
            }}
            className="w-full flex items-center gap-2 rounded-lg px-2.5 py-2 text-xs font-medium text-[#faf6ed] hover:bg-[#133c2d] transition-colors cursor-pointer"
          >
            <Tag className="w-3.5 h-3.5 text-[#dfba53] shrink-0" />
            <span className="truncate">{t.changeCategoryBtn}</span>
          </button>

          <div className="my-1 border-t border-[#dfba53]/20" />

          <button
            type="button"
            role="menuitem"
            onClick={(e) => {
              e.stopPropagation();
              setOpenPhotoMenuKey(null);
              onDelete();
            }}
            className="w-full flex items-center gap-2 rounded-lg px-2.5 py-2 text-xs font-semibold text-red-300 hover:bg-red-950/80 hover:text-red-200 transition-colors cursor-pointer"
          >
            <Trash2 className="w-3.5 h-3.5 text-red-400 shrink-0" />
            <span className="truncate">{t.deletePhotoBtn}</span>
          </button>
        </div>
      )}
    </div>
  );
}

export const Route = createFileRoute("/admin/pramod-owner-portal")({
  head: () => ({
    meta: [
      { title: "Photograph Studio — Bohra's Jewellery" },
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
  loader: async () => {
    const session = await adminCheckSessionFn();
    let initialGallery: AdminGalleryResponse | null = null;
    let initialGalleryFailed = false;
    let initialSets: AdminSetsResponse | null = null;
    let initialSetsFailed = false;

    if (session.authenticated) {
      const [galleryRes, setsRes] = await Promise.allSettled([
        adminListGalleryFn(),
        adminListSetsFn(),
      ]);

      if (galleryRes.status === "fulfilled") {
        initialGallery = galleryRes.value;
      } else {
        initialGalleryFailed = true;
      }

      if (setsRes.status === "fulfilled") {
        initialSets = setsRes.value;
      } else {
        initialSetsFailed = true;
      }
    }

    return {
      session,
      initialGallery,
      initialGalleryFailed,
      initialSets,
      initialSetsFailed,
    };
  },
  component: AdminPage,
});

function AdminPage() {
  const router = useRouter();
  const loaderData = Route.useLoaderData();
  const { lang, setLang } = useLanguage();
  const t = adminTranslations[lang];

  useEffect(() => {
    if (typeof document !== "undefined") {
      document.documentElement.lang = lang;
      document.title = adminTranslations[lang].pageTitle;
    }
  }, [lang]);

  // Authentication & session
  const [session, setSession] = useState(loaderData.session);
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isLoggingIn, setIsLoggingIn] = useState(false);
  const [loginErrorKey, setLoginErrorKey] = useState<"incorrect" | "failed" | null>(null);
  const [isLoggingOut, setIsLoggingOut] = useState(false);

  // Active navigation tab (Overview, Categories, Custom Sets)
  const [activeTab, setActiveTab] = useState<"overview" | "categories" | "sets">("overview");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Live gallery state
  const [categories, setCategories] = useState<StudioCategory[]>(
    () => loaderData.initialGallery?.categories ?? [],
  );
  const [photos, setPhotos] = useState<StudioPhotograph[]>(
    () => loaderData.initialGallery?.images ?? [],
  );
  const [sets, setSets] = useState<StudioJewellerySet[]>(
    () => loaderData.initialSets?.sets ?? [],
  );
  const [setsMigrationPending, setSetsMigrationPending] = useState<boolean>(
    () => Boolean(loaderData.initialSets?.migrationPending),
  );
  const [setsLoadFailed, setSetsLoadFailed] = useState<boolean>(
    () => Boolean(loaderData.initialSetsFailed),
  );
  const [isLoadingGallery, setIsLoadingGallery] = useState(false);
  const [galleryLoadFailed, setGalleryLoadFailed] = useState<boolean>(
    () => Boolean(loaderData.initialGalleryFailed),
  );
  const [recentMigrationPending, setRecentMigrationPending] = useState<boolean>(
    () => Boolean(loaderData.initialGallery?.recentMigrationPending),
  );
  const [isRefreshingRecent, setIsRefreshingRecent] = useState(false);
  const [recentFeedback, setRecentFeedback] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);
  const [showRemovedRecent, setShowRemovedRecent] = useState(false);
  const [mutatingRecentId, setMutatingRecentId] = useState<string | null>(null);
  const galleryFetchInFlightRef = useRef<Promise<{ ok: boolean; recentCount: number }> | null>(
    null,
  );

  // Gallery filters and search
  const [selectedCategoryId, setSelectedCategoryId] = useState<string>("All");
  const [searchQuery, setSearchQuery] = useState("");

  // Notifications & recoverable cleanup warnings
  const [toastMessage, setToastMessage] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);
  const [cleanupWarning, setCleanupWarning] = useState<string | null>(null);
  const [mutatingImageId, setMutatingImageId] = useState<string | null>(null);

  // Modal state: Add Photograph
  const [addModalOpen, setAddModalOpen] = useState(false);
  const [addForm, setAddForm] = useState({
    categoryId: "",
    designName: "",
    description: "",
    altText: "",
    sortOrder: 0,
    isPublished: true,
    isPrimary: false,
    previewUrl: "",
    file: null as File | null,
  });
  const [addStatusStage, setAddStatusStage] = useState<
    "authorizing" | "uploading" | "saving" | null
  >(null);
  const [addFormError, setAddFormError] = useState<string | null>(null);
  const addFileInputRef = useRef<HTMLInputElement>(null);

  // Modal state: Edit Photograph Metadata
  const [editingPhoto, setEditingPhoto] = useState<StudioPhotograph | null>(null);
  const [editForm, setEditForm] = useState({
    categoryId: "",
    designName: "",
    description: "",
    altText: "",
    sortOrder: 0,
    isPublished: true,
  });
  const [isSavingEdit, setIsSavingEdit] = useState(false);
  const [editFormError, setEditFormError] = useState<string | null>(null);
  const [confirmCategoryChange, setConfirmCategoryChange] = useState(false);
  const [focusEditCategory, setFocusEditCategory] = useState(false);
  const editCategorySelectRef = useRef<HTMLSelectElement>(null);

  // Card dropdown action menu & Custom Set membership modal state
  const [openPhotoMenuKey, setOpenPhotoMenuKey] = useState<string | null>(null);
  const [managingSetsPhoto, setManagingSetsPhoto] = useState<StudioPhotograph | null>(null);
  const [selectedMembershipSetIds, setSelectedMembershipSetIds] = useState<string[]>([]);
  const [isSavingMemberships, setIsSavingMemberships] = useState(false);
  const [membershipFormError, setMembershipFormError] = useState<string | null>(null);

  // Modal state: Replace Photograph Image
  const [replacingPhoto, setReplacingPhoto] = useState<StudioPhotograph | null>(null);
  const [replaceForm, setReplaceForm] = useState({
    previewUrl: "",
    file: null as File | null,
  });
  const [replaceStatusStage, setReplaceStatusStage] = useState<
    "authorizing" | "uploading" | "updating" | null
  >(null);
  const [replaceFormError, setReplaceFormError] = useState<string | null>(null);
  const replaceFileInputRef = useRef<HTMLInputElement>(null);

  // Modal state: Delete Photograph Confirmation
  const [deletingPhoto, setDeletingPhoto] = useState<StudioPhotograph | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);
  const [deleteError, setDeleteError] = useState<string | null>(null);
  const [deleteSetRefs, setDeleteSetRefs] = useState<string[]>([]);
  const [isCheckingDeleteRefs, setIsCheckingDeleteRefs] = useState(false);

  // Modal & Mutation state: Custom Jewellery Sets (Direct Upload Workflow)
  const [mutatingSetId, setMutatingSetId] = useState<string | null>(null);
  const [setModalOpen, setSetModalOpen] = useState(false);
  const [setPhotosManagerMode, setSetPhotosManagerMode] = useState(false);
  const [setSavedBannerName, setSetSavedBannerName] = useState<string | null>(null);
  const [editingSet, setEditingSet] = useState<StudioJewellerySet | null>(null);
  const [setForm, setSetForm] = useState<{
    name: string;
    collectionLabel: string;
    materialPurity: string;
    materialCustomMode: boolean;
    shortDescription: string;
    description: string;
    isPublished: boolean;
    sortOrder: number;
    coverMode: "keep" | "remove" | "replace" | "select_item";
    coverItemLocalKey: string | null;
    coverExistingUrl: string | null;
    coverFile: File | null;
    coverPreviewUrl: string;
    items: DirectSetItemEntry[];
  }>({
    name: "",
    collectionLabel: "",
    materialPurity: "",
    materialCustomMode: false,
    shortDescription: "",
    description: "",
    isPublished: true,
    sortOrder: 0,
    coverMode: "remove",
    coverItemLocalKey: null,
    coverExistingUrl: null,
    coverFile: null,
    coverPreviewUrl: "",
    items: [],
  });
  const [setSaveProgressText, setSetSaveProgressText] = useState<string | null>(null);
  const [isSavingSet, setIsSavingSet] = useState(false);
  const [setFormError, setSetFormError] = useState<string | null>(null);
  const setCoverFileInputRef = useRef<HTMLInputElement>(null);
  const setItemFileInputsRef = useRef<Record<string, HTMLInputElement | null>>({});

  const [deletingSet, setDeletingSet] = useState<StudioJewellerySet | null>(null);
  const [isDeletingSet, setIsDeletingSet] = useState(false);
  const [deleteSetError, setDeleteSetError] = useState<string | null>(null);

  const showToast = useCallback((text: string, type: "success" | "error" = "success") => {
    setToastMessage({ type, text });
  }, []);

  useEffect(() => {
    if (!toastMessage) return;
    const timer = setTimeout(() => setToastMessage(null), 5000);
    return () => clearTimeout(timer);
  }, [toastMessage]);

  useEffect(() => {
    if (!openPhotoMenuKey) return;
    function handleOutsidePointerDown(event: MouseEvent) {
      const target = event.target as HTMLElement | null;
      if (target?.closest("[data-photo-menu-container]")) return;
      setOpenPhotoMenuKey(null);
    }
    function handleEscapeKey(event: KeyboardEvent) {
      if (event.key === "Escape") setOpenPhotoMenuKey(null);
    }
    document.addEventListener("mousedown", handleOutsidePointerDown);
    document.addEventListener("keydown", handleEscapeKey);
    return () => {
      document.removeEventListener("mousedown", handleOutsidePointerDown);
      document.removeEventListener("keydown", handleEscapeKey);
    };
  }, [openPhotoMenuKey]);

  useEffect(() => {
    if (!editingPhoto || !focusEditCategory) return;
    const timer = setTimeout(() => {
      editCategorySelectRef.current?.focus();
    }, 40);
    return () => clearTimeout(timer);
  }, [editingPhoto, focusEditCategory]);

  const loadGallery = useCallback(
    async (notifySuccess = false): Promise<{ ok: boolean; recentCount: number }> => {
      if (galleryFetchInFlightRef.current) {
        return galleryFetchInFlightRef.current;
      }

      const task = (async () => {
        setIsLoadingGallery(true);
        setGalleryLoadFailed(false);
        try {
          const [data, setsResult] = await Promise.allSettled([
            adminListGalleryFn(),
            adminListSetsFn(),
          ]);

          if (data.status === "rejected") {
            setGalleryLoadFailed(true);
            return { ok: false, recentCount: 0 };
          }

          setCategories(data.value.categories);
          setPhotos(data.value.images);
          setRecentMigrationPending(Boolean(data.value.recentMigrationPending));
          if (setsResult.status === "fulfilled") {
            setSets(setsResult.value.sets);
            setSetsMigrationPending(Boolean(setsResult.value.migrationPending));
            setSetsLoadFailed(false);
          } else {
            setSetsLoadFailed(true);
          }

          const visibleRecentTotal = Math.min(
            8,
            data.value.images.filter((img) => !img.hideFromRecent).length,
          );

          if (notifySuccess) {
            showToast(t.toastSynced(data.value.categories.length, data.value.images.length));
          }
          return { ok: true, recentCount: visibleRecentTotal };
        } catch {
          setGalleryLoadFailed(true);
          return { ok: false, recentCount: 0 };
        } finally {
          setIsLoadingGallery(false);
          galleryFetchInFlightRef.current = null;
        }
      })();

      galleryFetchInFlightRef.current = task;
      return task;
    },
    [showToast, t],
  );

  // Sync loader data updates
  useEffect(() => {
    setSession(loaderData.session);
    if (loaderData.initialGallery) {
      setCategories(loaderData.initialGallery.categories);
      setPhotos(loaderData.initialGallery.images);
      setRecentMigrationPending(Boolean(loaderData.initialGallery.recentMigrationPending));
      setGalleryLoadFailed(false);
    } else if (loaderData.initialGalleryFailed) {
      setGalleryLoadFailed(true);
    }
    if (loaderData.initialSets) {
      setSets(loaderData.initialSets.sets);
      setSetsMigrationPending(Boolean(loaderData.initialSets.migrationPending));
      setSetsLoadFailed(false);
    } else if (loaderData.initialSetsFailed) {
      setSetsLoadFailed(true);
    } else if (!loaderData.session.authenticated) {
      setSets([]);
      setSetsLoadFailed(false);
    }
  }, [loaderData]);

  // ---------------------------------------------------------------------------
  // AUTH HANDLERS
  // ---------------------------------------------------------------------------
  async function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    if (!password.trim()) return;

    setIsLoggingIn(true);
    setLoginErrorKey(null);

    try {
      const res = await adminLoginFn({ data: { password } });
      if (res.authenticated) {
        setSession({ authenticated: true });
        setPassword("");
        await router.invalidate();
      } else {
        setLoginErrorKey("incorrect");
      }
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : "";
      setLoginErrorKey(msg.includes("Invalid credentials") ? "incorrect" : "failed");
    } finally {
      setIsLoggingIn(false);
    }
  }

  async function handleLogout() {
    setIsLoggingOut(true);
    try {
      await adminLogoutFn();
      setSession({ authenticated: false });
      setCategories([]);
      setPhotos([]);
      setSets([]);
      setGalleryLoadFailed(false);
      setSetsLoadFailed(false);
      setCleanupWarning(null);
      await router.invalidate();
    } catch {
      setSession({ authenticated: false });
    } finally {
      setIsLoggingOut(false);
    }
  }

  // ---------------------------------------------------------------------------
  // ADD PHOTOGRAPH HANDLERS
  // ---------------------------------------------------------------------------
  function openAddModal(preselectCategoryId?: string) {
    if (addForm.previewUrl) URL.revokeObjectURL(addForm.previewUrl);
    const defaultCategoryId =
      preselectCategoryId && preselectCategoryId !== "All"
        ? preselectCategoryId
        : selectedCategoryId !== "All"
          ? selectedCategoryId
          : categories[0]?.id ?? "";

    const categoryPhotos = photos.filter((p) => p.categoryId === defaultCategoryId);
    const nextSortOrder =
      categoryPhotos.length > 0
        ? Math.max(...categoryPhotos.map((p) => p.sortOrder)) + 1
        : 1;

    setAddForm({
      categoryId: defaultCategoryId,
      designName: "",
      description: "",
      altText: "",
      sortOrder: nextSortOrder,
      isPublished: true,
      isPrimary: categoryPhotos.every((p) => !p.isPublished || !p.isPrimary),
      previewUrl: "",
      file: null,
    });
    setAddFormError(null);
    setAddStatusStage(null);
    setAddModalOpen(true);
  }

  function closeAddModal() {
    if (addStatusStage) return;
    if (addForm.previewUrl) URL.revokeObjectURL(addForm.previewUrl);
    if (addFileInputRef.current) addFileInputRef.current.value = "";
    setAddModalOpen(false);
    setAddFormError(null);
  }

  function handleAddFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;

    const validationError = validateClientImageFile(file);
    if (validationError) {
      setAddFormError(localizeClientValidationError(lang, validationError));
      return;
    }

    if (addForm.previewUrl) URL.revokeObjectURL(addForm.previewUrl);
    const previewUrl = URL.createObjectURL(file);
    const inferredName = file.name.replace(/\.[^/.]+$/, "").replace(/[-_]+/g, " ").trim();

    setAddFormError(null);
    setAddForm((prev) => ({
      ...prev,
      file,
      previewUrl,
      designName: prev.designName || inferredName,
      altText: prev.altText || prev.designName || inferredName,
    }));
  }

  async function handleSubmitAdd(e: React.FormEvent) {
    e.preventDefault();
    if (!addForm.file) {
      setAddFormError(t.errSelectImage);
      return;
    }
    if (!addForm.categoryId) {
      setAddFormError(t.errSelectCategory);
      return;
    }
    if (!addForm.designName.trim()) {
      setAddFormError(t.errEnterDesignName);
      return;
    }

    setAddFormError(null);
    try {
      setAddStatusStage("authorizing");
      const ticket = await adminCreateSignedUploadFn({
        data: {
          categoryId: addForm.categoryId,
          mimeType: addForm.file.type,
          fileSize: addForm.file.size,
        },
      });

      setAddStatusStage("uploading");
      await uploadFileToSignedStorage(ticket, addForm.file);

      setAddStatusStage("saving");
      const result = await adminFinalizeImageUploadFn({
        data: {
          categoryId: addForm.categoryId,
          storagePath: ticket.storagePath,
          designName: addForm.designName.trim(),
          description: addForm.description.trim(),
          altText: addForm.altText.trim(),
          sortOrder: Number(addForm.sortOrder) || 0,
          isPublished: addForm.isPublished,
          isPrimary: addForm.isPublished && addForm.isPrimary,
        },
      });

      if (addForm.previewUrl) URL.revokeObjectURL(addForm.previewUrl);
      setAddModalOpen(false);
      setAddStatusStage(null);
      await loadGallery(false);
      void router.invalidate();
      const displayCategory = localizeCategoryName(
        lang,
        result.item.categorySlug,
        result.item.categoryName,
      );
      showToast(t.toastUploaded(result.item.designName, displayCategory));
    } catch (err: unknown) {
      setAddStatusStage(null);
      setAddFormError(err instanceof Error ? err.message : t.errUploadFailed);
    }
  }

  // ---------------------------------------------------------------------------
  // EDIT METADATA & CUSTOM SET MEMBERSHIP HANDLERS
  // ---------------------------------------------------------------------------
  function openEditModal(
    photo: StudioPhotograph,
    options?: { focusCategory?: boolean },
  ) {
    setOpenPhotoMenuKey(null);
    setEditingPhoto(photo);
    setEditForm({
      categoryId: photo.categoryId,
      designName: photo.designName,
      description: photo.description,
      altText: photo.altText ?? "",
      sortOrder: photo.sortOrder,
      isPublished: photo.isPublished,
    });
    setConfirmCategoryChange(false);
    setFocusEditCategory(Boolean(options?.focusCategory));
    setEditFormError(null);
    setIsSavingEdit(false);
  }

  async function handleSubmitEdit(e: React.FormEvent) {
    e.preventDefault();
    if (!editingPhoto) return;
    if (!editForm.designName.trim()) {
      setEditFormError(t.errDesignNameRequired);
      return;
    }

    const categoryChanged = editForm.categoryId !== editingPhoto.categoryId;
    if (categoryChanged && !confirmCategoryChange) {
      setEditFormError(t.errConfirmCategoryChange);
      return;
    }

    setIsSavingEdit(true);
    setEditFormError(null);
    try {
      const result = await adminUpdateImageFn({
        data: {
          id: editingPhoto.id,
          categoryId: editForm.categoryId,
          designName: editForm.designName.trim(),
          description: editForm.description.trim(),
          altText: editForm.altText.trim(),
          sortOrder: Number(editForm.sortOrder) || 0,
          isPublished: editForm.isPublished,
        },
      });
      setEditingPhoto(null);
      setConfirmCategoryChange(false);
      await loadGallery(false);
      void router.invalidate();
      showToast(t.toastUpdated(result.item.designName));
    } catch (err: unknown) {
      setEditFormError(err instanceof Error ? err.message : t.errSaveMetadata);
    } finally {
      setIsSavingEdit(false);
    }
  }

  function openManageSetsModal(photo: StudioPhotograph) {
    setOpenPhotoMenuKey(null);
    setManagingSetsPhoto(photo);
    const currentSetIds = sets
      .filter((s) => s.items.some((item) => item.imageId === photo.id))
      .map((s) => s.id);
    setSelectedMembershipSetIds(currentSetIds);
    setMembershipFormError(null);
    setIsSavingMemberships(false);
  }

  function toggleMembershipSet(setId: string) {
    setSelectedMembershipSetIds((prev) =>
      prev.includes(setId) ? prev.filter((id) => id !== setId) : [...prev, setId],
    );
  }

  async function handleSubmitMemberships(e: React.FormEvent) {
    e.preventDefault();
    if (!managingSetsPhoto) return;
    setIsSavingMemberships(true);
    setMembershipFormError(null);
    const targetName = managingSetsPhoto.designName;

    try {
      const res = await adminUpdateImageSetMembershipsFn({
        data: {
          imageId: managingSetsPhoto.id,
          setIds: selectedMembershipSetIds,
        },
      });
      setManagingSetsPhoto(null);
      await loadGallery(false);
      void router.invalidate();
      showToast(t.toastMembershipsUpdated(targetName, res.setIds.length));
    } catch (err: unknown) {
      setMembershipFormError(
        err instanceof Error ? err.message : t.errMembershipsSaveFailed,
      );
    } finally {
      setIsSavingMemberships(false);
    }
  }

  // ---------------------------------------------------------------------------
  // REPLACE IMAGE HANDLERS
  // ---------------------------------------------------------------------------
  function openReplaceModal(photo: StudioPhotograph) {
    if (replaceForm.previewUrl) URL.revokeObjectURL(replaceForm.previewUrl);
    setReplacingPhoto(photo);
    setReplaceForm({ previewUrl: "", file: null });
    setReplaceFormError(null);
    setReplaceStatusStage(null);
  }

  function closeReplaceModal() {
    if (replaceStatusStage) return;
    if (replaceForm.previewUrl) URL.revokeObjectURL(replaceForm.previewUrl);
    if (replaceFileInputRef.current) replaceFileInputRef.current.value = "";
    setReplacingPhoto(null);
    setReplaceFormError(null);
  }

  function handleReplaceFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;

    const validationError = validateClientImageFile(file);
    if (validationError) {
      setReplaceFormError(localizeClientValidationError(lang, validationError));
      return;
    }

    if (replaceForm.previewUrl) URL.revokeObjectURL(replaceForm.previewUrl);
    setReplaceFormError(null);
    setReplaceForm({
      file,
      previewUrl: URL.createObjectURL(file),
    });
  }

  async function handleSubmitReplace(e: React.FormEvent) {
    e.preventDefault();
    if (!replacingPhoto) return;
    if (!replaceForm.file) {
      setReplaceFormError(t.errSelectReplacement);
      return;
    }

    setReplaceFormError(null);
    try {
      setReplaceStatusStage("authorizing");
      const ticket = await adminCreateSignedUploadFn({
        data: {
          categoryId: replacingPhoto.categoryId,
          mimeType: replaceForm.file.type,
          fileSize: replaceForm.file.size,
        },
      });

      setReplaceStatusStage("uploading");
      await uploadFileToSignedStorage(ticket, replaceForm.file);

      setReplaceStatusStage("updating");
      const result = await adminFinalizeImageReplaceFn({
        data: {
          id: replacingPhoto.id,
          newStoragePath: ticket.storagePath,
        },
      });

      if (replaceForm.previewUrl) URL.revokeObjectURL(replaceForm.previewUrl);
      setReplacingPhoto(null);
      setReplaceStatusStage(null);
      if (result.cleanupWarning) {
        setCleanupWarning(result.cleanupWarning);
      }
      await loadGallery(false);
      void router.invalidate();
      showToast(t.toastReplaced(result.item.designName));
    } catch (err: unknown) {
      setReplaceStatusStage(null);
      setReplaceFormError(err instanceof Error ? err.message : t.errReplaceFailed);
    }
  }

  // ---------------------------------------------------------------------------
  // PRIMARY, PUBLISH & DELETE HANDLERS
  // ---------------------------------------------------------------------------
  async function handleSetPrimary(photo: StudioPhotograph) {
    setMutatingImageId(photo.id);
    try {
      const result = await adminSetPrimaryImageFn({ data: { id: photo.id } });
      await loadGallery(false);
      void router.invalidate();
      const displayCategory = localizeCategoryName(
        lang,
        result.item.categorySlug,
        result.item.categoryName,
      );
      showToast(t.toastSetPrimary(result.item.designName, displayCategory));
    } catch (err: unknown) {
      showToast(err instanceof Error ? err.message : t.errPrimaryFailed, "error");
    } finally {
      setMutatingImageId(null);
    }
  }

  async function handleTogglePublish(photo: StudioPhotograph) {
    setMutatingImageId(photo.id);
    try {
      const result = await adminTogglePublishImageFn({
        data: { id: photo.id, isPublished: !photo.isPublished },
      });
      await loadGallery(false);
      void router.invalidate();
      showToast(
        result.item.isPublished
          ? t.toastPublished(result.item.designName)
          : t.toastUnpublished(result.item.designName),
      );
    } catch (err: unknown) {
      showToast(err instanceof Error ? err.message : t.errPublishFailed, "error");
    } finally {
      setMutatingImageId(null);
    }
  }

  async function openDeletePhotoModal(photo: StudioPhotograph) {
    setDeleteError(null);
    const localRefs = sets
      .filter(
        (s) => s.coverImageId === photo.id || s.items.some((i) => i.imageId === photo.id),
      )
      .map((s) => s.name);
    setDeleteSetRefs(localRefs);
    setDeletingPhoto(photo);
    setIsCheckingDeleteRefs(true);
    try {
      const refs = await adminGetImageSetReferencesFn({ data: { id: photo.id } });
      setDeleteSetRefs(refs.setNames);
    } catch {
      // Keep local set check if preflight RPC temporarily fails; server delete still enforces DB constraint
    } finally {
      setIsCheckingDeleteRefs(false);
    }
  }

  async function handleConfirmDelete() {
    if (!deletingPhoto) return;
    setIsDeleting(true);
    setDeleteError(null);

    try {
      const result = await adminDeleteImageFn({ data: { id: deletingPhoto.id } });
      setDeletingPhoto(null);
      setDeleteSetRefs([]);
      if (result.cleanupWarning) {
        setCleanupWarning(result.cleanupWarning);
      }
      await loadGallery(false);
      void router.invalidate();
      showToast(t.toastDeletedPermanently);
    } catch (err: unknown) {
      setDeleteError(err instanceof Error ? err.message : t.errDeleteFailed);
    } finally {
      setIsDeleting(false);
    }
  }

  async function handleRefreshRecentPhotos() {
    if (isRefreshingRecent) return;
    setIsRefreshingRecent(true);
    setRecentFeedback(null);
    try {
      const res = await loadGallery(false);
      void router.invalidate();
      if (res.ok) {
        const msg = t.recentRefreshSuccess(res.recentCount);
        setRecentFeedback({ type: "success", text: msg });
        showToast(msg);
      } else {
        setRecentFeedback({ type: "error", text: t.recentRefreshError });
        showToast(t.recentRefreshError, "error");
      }
    } catch {
      setRecentFeedback({ type: "error", text: t.recentRefreshError });
      showToast(t.recentRefreshError, "error");
    } finally {
      setIsRefreshingRecent(false);
    }
  }

  async function handleToggleRecentVisibility(photo: StudioPhotograph, hide: boolean) {
    if (mutatingRecentId === photo.id) return;
    setMutatingRecentId(photo.id);
    setRecentFeedback(null);
    try {
      await adminSetImageRecentVisibilityFn({
        data: { id: photo.id, hide },
      });
      await loadGallery(false);
      void router.invalidate();
      const msg = hide
        ? t.toastRemovedFromRecent(photo.designName)
        : t.toastRestoredToCategory;
      setRecentFeedback({ type: "success", text: msg });
      showToast(msg);
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : t.errRecentVisibilityFailed;
      setRecentFeedback({ type: "error", text: msg });
      showToast(msg, "error");
    } finally {
      setMutatingRecentId(null);
    }
  }

  // Filtered photographs calculation
  const filteredPhotos = useMemo(() => {
    const q = searchQuery.toLowerCase().trim();
    return photos.filter((p) => {
      const matchesCategory =
        selectedCategoryId === "All" || p.categoryId === selectedCategoryId;
      const matchesSearch =
        q === "" ||
        p.designName.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.categoryName.toLowerCase().includes(q);
      return matchesCategory && matchesSearch;
    });
  }, [photos, selectedCategoryId, searchQuery]);

  // Group filtered photographs by category preserving sort_order
  const groupedCategories = useMemo(() => {
    const activeCats =
      selectedCategoryId === "All"
        ? categories
        : categories.filter((c) => c.id === selectedCategoryId);

    return activeCats.map((cat) => ({
      category: cat,
      items: filteredPhotos.filter((p) => p.categoryId === cat.id),
    }));
  }, [categories, filteredPhotos, selectedCategoryId]);

  const publishedTotal = useMemo(
    () => photos.filter((p) => p.isPublished).length,
    [photos],
  );

  const recentVisiblePhotos = useMemo(
    () =>
      [...photos]
        .filter((p) => !p.hideFromRecent)
        .sort((a, b) => {
          const diff =
            new Date(b.updatedAt || b.createdAt).getTime() -
            new Date(a.updatedAt || a.createdAt).getTime();
          if (diff !== 0) return diff;
          return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
        })
        .slice(0, 8),
    [photos],
  );

  const recentHiddenPhotos = useMemo(
    () =>
      [...photos]
        .filter((p) => Boolean(p.hideFromRecent))
        .sort(
          (a, b) =>
            new Date(b.recentActivityHiddenAt || b.updatedAt).getTime() -
            new Date(a.recentActivityHiddenAt || a.updatedAt).getTime(),
        ),
    [photos],
  );

  const collectionSummary = useMemo(
    () => computeCollectionSummary(categories, sets),
    [categories, sets],
  );
  const publishedSetsTotal = collectionSummary.publishedSetsCount;
  const totalCollectionsCount = collectionSummary.totalCollectionsCount;

  const setsByImageId = useMemo(() => {
    const map = new Map<string, StudioJewellerySet[]>();
    for (const s of sets) {
      const matchedImageIds = new Set<string>();
      for (const item of s.items) {
        matchedImageIds.add(item.imageId);
      }
      if (s.coverImageId) {
        matchedImageIds.add(s.coverImageId);
      }
      for (const imageId of matchedImageIds) {
        const list = map.get(imageId) ?? [];
        list.push(s);
        map.set(imageId, list);
      }
    }
    return map;
  }, [sets]);

  // ---------------------------------------------------------------------------
  // CUSTOM JEWELLERY SETS HANDLERS (DIRECT UPLOAD WORKFLOW)
  // ---------------------------------------------------------------------------
  function revokeSetFormBlobUrls(formState: typeof setForm) {
    if (formState.coverPreviewUrl) {
      URL.revokeObjectURL(formState.coverPreviewUrl);
    }
    for (const item of formState.items) {
      if (item.previewUrl) {
        URL.revokeObjectURL(item.previewUrl);
      }
    }
  }

  function createBlankSetEntry(sortOrder = 1): DirectSetItemEntry {
    return {
      localKey: makeLocalEntryKey(),
      existingImageId: null,
      existingImageUrl: null,
      file: null,
      previewUrl: "",
      designName: "",
      description: "",
      sortOrder,
    };
  }

  function populateSetFormFromSet(set: StudioJewellerySet) {
    const hasExistingCover = Boolean(set.coverImageId && set.coverImageUrl);
    const matchedCoverItem = set.coverImageId
      ? set.items.find((item) => item.imageId === set.coverImageId)
      : undefined;
    setEditingSet(set);
    const existingMaterial = (set.materialPurity ?? "").trim();
    const isPresetMaterial =
      existingMaterial.length > 0 &&
      (SET_MATERIAL_PRESETS as readonly string[]).includes(existingMaterial);
    setSetForm({
      name: set.name,
      collectionLabel: set.collectionLabel ?? "",
      materialPurity: existingMaterial,
      materialCustomMode: existingMaterial.length > 0 && !isPresetMaterial,
      shortDescription: set.shortDescription ?? "",
      description: set.description,
      isPublished: set.isPublished,
      sortOrder: set.sortOrder,
      coverMode: matchedCoverItem
        ? "select_item"
        : hasExistingCover
          ? "keep"
          : "remove",
      coverItemLocalKey: matchedCoverItem ? `existing-${matchedCoverItem.id}` : null,
      coverExistingUrl: matchedCoverItem
        ? matchedCoverItem.imageUrl
        : hasExistingCover
          ? set.coverImageUrl
          : null,
      coverFile: null,
      coverPreviewUrl: "",
      items:
        set.items.length > 0
          ? set.items.map((item, idx) => ({
              localKey: `existing-${item.id}`,
              existingImageId: item.imageId,
              existingImageUrl: item.imageUrl,
              file: null,
              previewUrl: "",
              designName: item.designName,
              description: item.description,
              sortOrder: idx + 1,
            }))
          : [createBlankSetEntry(1)],
    });
  }

  function clearSetFileInputRefs() {
    if (setCoverFileInputRef.current) setCoverFileInputRef.current.value = "";
    Object.values(setItemFileInputsRef.current).forEach((el) => {
      if (el) el.value = "";
    });
  }

  function openCreateSetModal() {
    revokeSetFormBlobUrls(setForm);
    clearSetFileInputRefs();
    const nextSortOrder =
      sets.length > 0 ? Math.max(...sets.map((s) => s.sortOrder)) + 1 : 1;
    setSetPhotosManagerMode(false);
    setSetSavedBannerName(null);
    setEditingSet(null);
    setSetForm({
      name: "",
      collectionLabel: "",
      materialPurity: "",
      materialCustomMode: false,
      shortDescription: "",
      description: "",
      isPublished: true,
      sortOrder: nextSortOrder,
      coverMode: "remove",
      coverItemLocalKey: null,
      coverExistingUrl: null,
      coverFile: null,
      coverPreviewUrl: "",
      items: [createBlankSetEntry(1)],
    });
    setSetFormError(null);
    setSetSaveProgressText(null);
    setSetModalOpen(true);
  }

  function openEditSetModal(
    set: StudioJewellerySet,
    focusTarget: "top" | "photos" = "top",
  ) {
    revokeSetFormBlobUrls(setForm);
    clearSetFileInputRefs();
    setSetPhotosManagerMode(false);
    setSetSavedBannerName(null);
    populateSetFormFromSet(set);
    setSetFormError(null);
    setSetSaveProgressText(null);
    setSetModalOpen(true);
    if (focusTarget === "photos" && typeof window !== "undefined") {
      window.setTimeout(() => {
        document
          .getElementById("set-modal-photos-section")
          ?.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 80);
    }
  }

  function openManageSetPhotosModal(preferredSetId?: string) {
    revokeSetFormBlobUrls(setForm);
    clearSetFileInputRefs();
    setSetPhotosManagerMode(true);
    setSetSavedBannerName(null);
    setSetFormError(null);
    setSaveOrProgressReset();
    if (sets.length === 0) {
      setEditingSet(null);
      setSetModalOpen(true);
      return;
    }
    const target =
      (preferredSetId ? sets.find((s) => s.id === preferredSetId) : undefined) ?? sets[0]!;
    populateSetFormFromSet(target);
    setSetModalOpen(true);
    if (preferredSetId && typeof window !== "undefined") {
      window.setTimeout(() => {
        document
          .getElementById("set-modal-photos-section")
          ?.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 80);
    }
  }

  function setSaveOrProgressReset() {
    setSetSaveProgressText(null);
  }

  function handleSwitchManagedSet(targetSetId: string) {
    if (isSavingSet) return;
    const nextSet = sets.find((s) => s.id === targetSetId);
    if (!nextSet) return;
    revokeSetFormBlobUrls(setForm);
    clearSetFileInputRefs();
    setSetSavedBannerName(null);
    setSetFormError(null);
    setSetSaveProgressText(null);
    populateSetFormFromSet(nextSet);
  }

  function closeSetModal() {
    if (isSavingSet) return;
    revokeSetFormBlobUrls(setForm);
    clearSetFileInputRefs();
    setSetModalOpen(false);
    setSetPhotosManagerMode(false);
    setSetSavedBannerName(null);
    setEditingSet(null);
    setSetFormError(null);
    setSetSaveProgressText(null);
  }

  function handleSetCoverFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    const validationError = validateClientImageFile(file);
    if (validationError) {
      setSetFormError(localizeClientValidationError(lang, validationError));
      if (setCoverFileInputRef.current) setCoverFileInputRef.current.value = "";
      return;
    }

    if (setForm.coverPreviewUrl) URL.revokeObjectURL(setForm.coverPreviewUrl);
    setSetFormError(null);
    setSetForm((prev) => ({
      ...prev,
      coverMode: "replace",
      coverItemLocalKey: null,
      coverFile: file,
      coverPreviewUrl: URL.createObjectURL(file),
    }));
  }

  function handleRemoveSetCover() {
    if (setForm.coverPreviewUrl) URL.revokeObjectURL(setForm.coverPreviewUrl);
    if (setCoverFileInputRef.current) setCoverFileInputRef.current.value = "";
    setSetForm((prev) => ({
      ...prev,
      coverMode: "remove",
      coverItemLocalKey: null,
      coverExistingUrl: null,
      coverFile: null,
      coverPreviewUrl: "",
    }));
  }

  function handleSelectSetItemAsCover(localKey: string) {
    if (setForm.coverPreviewUrl) URL.revokeObjectURL(setForm.coverPreviewUrl);
    if (setCoverFileInputRef.current) setCoverFileInputRef.current.value = "";
    setSetFormError(null);
    setSetForm((prev) => ({
      ...prev,
      coverMode: "select_item",
      coverItemLocalKey: localKey,
      coverExistingUrl: null,
      coverFile: null,
      coverPreviewUrl: "",
    }));
  }

  function handleAddSetPhotoEntry() {
    setSetForm((prev) => {
      const nextSortOrder =
        prev.items.length > 0
          ? Math.max(...prev.items.map((item) => Number(item.sortOrder) || 0)) + 1
          : 1;
      return {
        ...prev,
        items: [...prev.items, createBlankSetEntry(nextSortOrder)],
      };
    });
  }

  function handleSetItemFileChange(
    localKey: string,
    e: React.ChangeEvent<HTMLInputElement>,
  ) {
    const file = e.target.files?.[0];
    if (!file) return;
    const validationError = validateClientImageFile(file);
    if (validationError) {
      setSetFormError(localizeClientValidationError(lang, validationError));
      const inputEl = setItemFileInputsRef.current[localKey];
      if (inputEl) inputEl.value = "";
      return;
    }

    const previewUrl = URL.createObjectURL(file);
    const inferredName = file.name.replace(/\.[^/.]+$/, "").replace(/[-_]+/g, " ").trim();
    setSetFormError(null);
    setSetForm((prev) => ({
      ...prev,
      items: prev.items.map((item) => {
        if (item.localKey !== localKey) return item;
        if (item.previewUrl) URL.revokeObjectURL(item.previewUrl);
        return {
          ...item,
          file,
          previewUrl,
          designName: item.designName || inferredName,
        };
      }),
    }));
  }

  function handleUpdateSetItemField(
    localKey: string,
    patch: Partial<Pick<DirectSetItemEntry, "designName" | "description" | "sortOrder">>,
  ) {
    setSetForm((prev) => ({
      ...prev,
      items: prev.items.map((item) =>
        item.localKey === localKey ? { ...item, ...patch } : item,
      ),
    }));
  }

  function handleRemoveSetItemEntry(localKey: string) {
    setSetForm((prev) => {
      const target = prev.items.find((i) => i.localKey === localKey);
      if (target?.previewUrl) URL.revokeObjectURL(target.previewUrl);
      const inputEl = setItemFileInputsRef.current[localKey];
      if (inputEl) inputEl.value = "";
      const removedSelectedCover =
        prev.coverMode === "select_item" && prev.coverItemLocalKey === localKey;
      return {
        ...prev,
        ...(removedSelectedCover
          ? { coverMode: "remove" as const, coverItemLocalKey: null }
          : {}),
        items: prev.items.filter((i) => i.localKey !== localKey),
      };
    });
  }

  function handleMoveSetItemEntry(index: number, delta: -1 | 1) {
    setSetForm((prev) => {
      const targetIndex = index + delta;
      if (targetIndex < 0 || targetIndex >= prev.items.length) {
        return prev;
      }
      const next = [...prev.items];
      const [moved] = next.splice(index, 1);
      if (!moved) return prev;
      next.splice(targetIndex, 0, moved);
      return {
        ...prev,
        items: next.map((item, i) => ({
          ...item,
          sortOrder: i + 1,
        })),
      };
    });
  }

  async function handleSubmitSet(e: React.FormEvent) {
    e.preventDefault();
    const trimmedName = setForm.name.trim();
    if (!trimmedName) {
      setSetFormError(t.errSetNameRequired);
      return;
    }
    if (setForm.items.length === 0) {
      setSetFormError(t.errAddAtLeastOnePhotoEntry);
      return;
    }

    const orderedItems = [...setForm.items].sort(
      (a, b) => (Number(a.sortOrder) || 0) - (Number(b.sortOrder) || 0),
    );

    for (let i = 0; i < orderedItems.length; i += 1) {
      const entry = orderedItems[i]!;
      if (!entry.file && !entry.existingImageId) {
        setSetFormError(t.errEntryMissingPhoto(i + 1));
        return;
      }
      if (!entry.designName.trim()) {
        setSetFormError(t.errEntryMissingName(i + 1));
        return;
      }
    }

    setIsSavingSet(true);
    setSetFormError(null);
    const uploadedPaths: string[] = [];

    try {
      const totalUploads =
        (setForm.coverMode === "replace" && setForm.coverFile ? 1 : 0) +
        orderedItems.filter((item) => Boolean(item.file)).length;
      let uploadCount = 0;

      let coverStoragePath: string | undefined;
      if (setForm.coverMode === "replace" && setForm.coverFile) {
        uploadCount += 1;
        setSetSaveProgressText(t.savingSetUploadingStatus(uploadCount, totalUploads));
        const ticket = await adminCreateSetUploadTicketFn({
          data: {
            scope: "cover",
            mimeType: setForm.coverFile.type,
            fileSize: setForm.coverFile.size,
          },
        });
        await uploadFileToSignedStorage(ticket, setForm.coverFile);
        uploadedPaths.push(ticket.storagePath);
        coverStoragePath = ticket.storagePath;
      }

      const preparedItems: Array<{
        existingImageId?: string;
        newStoragePath?: string;
        designName: string;
        description: string;
      }> = [];

      for (const entry of orderedItems) {
        let newStoragePath: string | undefined;
        if (entry.file) {
          uploadCount += 1;
          setSetSaveProgressText(t.savingSetUploadingStatus(uploadCount, totalUploads));
          const ticket = await adminCreateSetUploadTicketFn({
            data: {
              scope: "item",
              mimeType: entry.file.type,
              fileSize: entry.file.size,
            },
          });
          await uploadFileToSignedStorage(ticket, entry.file);
          uploadedPaths.push(ticket.storagePath);
          newStoragePath = ticket.storagePath;
        }

        preparedItems.push({
          ...(entry.existingImageId ? { existingImageId: entry.existingImageId } : {}),
          ...(newStoragePath ? { newStoragePath } : {}),
          designName: entry.designName.trim(),
          description: entry.description.trim(),
        });
      }

      setSetSaveProgressText(t.savingSetDbStatus);

      const selectedCoverIndex =
        setForm.coverMode === "select_item" && setForm.coverItemLocalKey
          ? orderedItems.findIndex((item) => item.localKey === setForm.coverItemLocalKey)
          : -1;

      const coverPayload =
        setForm.coverMode === "select_item"
          ? selectedCoverIndex >= 0
            ? { mode: "select_item" as const, selectedItemIndex: selectedCoverIndex }
            : { mode: "remove" as const }
          : {
              mode: setForm.coverMode,
              ...(coverStoragePath ? { newStoragePath: coverStoragePath } : {}),
            };

      const res = await adminSaveDirectSetFn({
        data: {
          ...(editingSet ? { id: editingSet.id } : {}),
          name: trimmedName,
          collectionLabel: setForm.collectionLabel.trim(),
          materialPurity: setForm.materialPurity.trim(),
          shortDescription: setForm.shortDescription.trim(),
          description: setForm.description.trim(),
          isPublished: setForm.isPublished,
          sortOrder: Number(setForm.sortOrder) || 0,
          cover: coverPayload,
          items: preparedItems,
        },
      });

      const wasEditing = Boolean(editingSet);
      revokeSetFormBlobUrls(setForm);
      clearSetFileInputRefs();
      setSetSaveProgressText(null);
      await loadGallery(false);
      void router.invalidate();

      if (setPhotosManagerMode) {
        populateSetFormFromSet(res.set);
        setSetSavedBannerName(res.set.name);
        showToast(t.toastSetUpdated(res.set.name));
      } else {
        setSetModalOpen(false);
        setEditingSet(null);
        setSetSavedBannerName(null);
        showToast(
          wasEditing ? t.toastSetUpdated(res.set.name) : t.toastSetCreated(res.set.name),
        );
      }
    } catch (err: unknown) {
      if (uploadedPaths.length > 0) {
        try {
          await adminCleanupOrphanSetUploadsFn({ data: { storagePaths: uploadedPaths } });
        } catch {
          // Non-fatal cleanup best effort
        }
      }
      setSetSaveProgressText(null);
      setSetFormError(err instanceof Error ? err.message : t.errSetSaveFailed);
    } finally {
      setIsSavingSet(false);
    }
  }

  async function handleToggleSetPublish(set: StudioJewellerySet) {
    setMutatingSetId(set.id);
    try {
      const res = await adminTogglePublishSetFn({
        data: { id: set.id, isPublished: !set.isPublished },
      });
      await loadGallery(false);
      void router.invalidate();
      showToast(
        res.set.isPublished
          ? t.toastSetPublished(res.set.name)
          : t.toastSetUnpublished(res.set.name),
      );
    } catch (err: unknown) {
      showToast(err instanceof Error ? err.message : t.errSetPublishFailed, "error");
    } finally {
      setMutatingSetId(null);
    }
  }

  async function handleConfirmDeleteSet() {
    if (!deletingSet) return;
    setIsDeletingSet(true);
    setDeleteSetError(null);
    const targetName = deletingSet.name;
    try {
      await adminDeleteSetFn({ data: { id: deletingSet.id } });
      setDeletingSet(null);
      await loadGallery(false);
      void router.invalidate();
      showToast(t.toastSetDeleted(targetName));
    } catch (err: unknown) {
      setDeleteSetError(err instanceof Error ? err.message : t.errSetDeleteFailed);
    } finally {
      setIsDeletingSet(false);
    }
  }

  const switchTab = useCallback(
    (tab: "overview" | "categories" | "sets", resetFilters = false) => {
      if (resetFilters) {
        setSelectedCategoryId("All");
        setSearchQuery("");
      }
      setActiveTab(tab);
      setMobileMenuOpen(false);
      if (typeof window !== "undefined") {
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
    },
    [],
  );

  function handleJumpToCategory(categoryId: string) {
    setSelectedCategoryId(categoryId);
    setSearchQuery("");
    setActiveTab("categories");
    setMobileMenuOpen(false);
    if (typeof window !== "undefined") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }

  const addButtonLabel =
    addStatusStage === "authorizing"
      ? t.statusAuthorizingUpload
      : addStatusStage === "uploading"
        ? t.statusUploadingStorage
        : addStatusStage === "saving"
          ? t.statusSavingDb
          : t.uploadAndSaveBtn;

  const replaceButtonLabel =
    replaceStatusStage === "authorizing"
      ? t.statusAuthorizingReplace
      : replaceStatusStage === "uploading"
        ? t.statusUploadingNewPhoto
        : replaceStatusStage === "updating"
          ? t.statusUpdatingReference
          : t.confirmAndReplaceBtn;

  const toggleLanguage = () => {
    const nextLang: Language = lang === "en" ? "kn" : "en";
    setLang(nextLang);
    if (typeof document !== "undefined") {
      document.title = adminTranslations[nextLang].pageTitle;
    }
  };

  function renderCustomSetCard(set: StudioJewellerySet) {
    const isBusy = mutatingSetId === set.id;
    const cardDescription = set.shortDescription || set.description;
    return (
      <div
        key={set.id}
        data-testid={`custom-set-card-${set.slug}`}
        className="group rounded-xl border border-[#d4af37]/45 bg-[#fffdf8] overflow-hidden flex flex-col justify-between shadow-sm hover:shadow-md hover:border-[#c49a33] transition-all"
      >
        <div className="relative aspect-[4/3] w-full bg-[#081c14] overflow-hidden">
          {set.coverImageUrl ? (
            <img
              src={set.coverImageUrl}
              alt={set.name}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              loading="lazy"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-[#9eb2a7]">
              <Gem className="w-8 h-8 opacity-50" />
            </div>
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-[#081c14]/85 via-transparent to-transparent" />

          <div className="absolute top-2.5 left-2.5 right-2.5 flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1 rounded-full bg-[#081c14]/90 border border-[#dfba53]/45 px-2.5 py-0.5 text-[10px] font-semibold text-[#dfba53]">
              {t.photoCountLabel(set.items.length)}
            </span>
            <span
              className={`text-[10px] font-medium px-2.5 py-0.5 rounded-full border backdrop-blur-sm ${
                set.isPublished
                  ? "bg-emerald-950/85 text-emerald-200 border-emerald-400/45"
                  : "bg-[#081c14]/85 text-[#c9d7ce] border-[#dfba53]/30"
              }`}
            >
              {set.isPublished ? t.publishedBadge : t.unpublishedBadge}
            </span>
          </div>

          <div className="absolute bottom-2.5 left-2.5 right-2.5 flex items-center justify-between gap-2 text-[10px]">
            <span className="px-2 py-0.5 rounded bg-[#081c14]/80 border border-[#dfba53]/30 text-[#f6e7bd] truncate">
              /sets/{set.slug}
            </span>
            <span className="px-2 py-0.5 rounded bg-[#081c14]/80 border border-[#dfba53]/30 text-[#d8e3dd] shrink-0">
              {t.orderLabel(set.sortOrder)}
            </span>
          </div>
        </div>

        <div className="p-4 flex-1 flex flex-col justify-between space-y-3">
          <div>
            {(set.collectionLabel || set.materialPurity) && (
              <div className="flex flex-wrap items-center gap-1.5 mb-1.5">
                {set.collectionLabel && (
                  <span className="inline-block rounded bg-[#f4ebdc] px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-[#123526]">
                    {set.collectionLabel}
                  </span>
                )}
                {set.materialPurity && (
                  <span className="inline-block rounded border border-[#dfba53]/50 bg-[#fffaf0] px-2 py-0.5 text-[10px] font-medium text-[#7e5e15]">
                    {localizeMaterialPreset(lang, set.materialPurity)}
                  </span>
                )}
              </div>
            )}
            <h4 className="font-serif text-base sm:text-lg font-semibold text-[#123526]">
              {set.name}
            </h4>
            {cardDescription && (
              <p className="mt-1 text-xs text-[#5b6f63] line-clamp-2 leading-relaxed">
                {cardDescription}
              </p>
            )}

            {set.items.length > 0 && (
              <div className="mt-2.5 flex flex-wrap items-center gap-1.5">
                {set.items.map((item, idx) => (
                  <div
                    key={item.id}
                    title={`${idx + 1}. ${item.designName}`}
                    className={`relative h-9 w-9 rounded-lg overflow-hidden border ${
                      item.imageId === set.coverImageId
                        ? "border-[#c49a33] ring-1 ring-[#dfba53]"
                        : "border-[#d4af37]/35"
                    } ${!item.isPublished ? "opacity-55" : ""}`}
                  >
                    <img
                      src={item.imageUrl}
                      alt={item.designName}
                      className="h-full w-full object-cover"
                    />
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="pt-3 border-t border-[#d4af37]/25 space-y-2">
            <div className="flex flex-wrap items-center gap-1.5">
              <button
                type="button"
                disabled={isBusy}
                onClick={() => openManageSetPhotosModal(set.id)}
                className="flex-1 min-w-[120px] inline-flex items-center justify-center gap-1.5 rounded-lg bg-[#0d2b1f] hover:bg-[#164433] border border-[#dfba53]/45 px-2.5 py-2 text-[11px] font-semibold uppercase tracking-wider text-[#dfba53] transition-colors cursor-pointer disabled:opacity-50 whitespace-nowrap"
              >
                <Images className="w-3.5 h-3.5 shrink-0" />
                <span>{t.manageSetPhotosAction}</span>
                <ArrowRight className="w-3.5 h-3.5 shrink-0" />
              </button>
              <button
                type="button"
                disabled={isBusy}
                onClick={() => openEditSetModal(set, "top")}
                className="inline-flex items-center justify-center gap-1 rounded-lg border border-[#d4af37]/45 bg-[#fffdf8] hover:bg-[#f2e8d4] px-2.5 py-2 text-[11px] font-semibold text-[#123526] transition-colors cursor-pointer disabled:opacity-50 shrink-0 whitespace-nowrap"
              >
                <span>{t.editSetBtn}</span>
              </button>
              <button
                type="button"
                disabled={isBusy}
                onClick={() => openEditSetModal(set, "top")}
                className="inline-flex items-center justify-center gap-1 rounded-lg border border-[#d4af37]/45 bg-[#faf6ed] hover:bg-[#f2e8d4] px-2.5 py-2 text-[11px] font-semibold text-[#123526] transition-colors cursor-pointer disabled:opacity-50 shrink-0 whitespace-nowrap"
              >
                <Edit2 className="w-3 h-3 text-[#9c761c] shrink-0" />
                <span>{t.editSetActionBtn}</span>
              </button>
            </div>

            <div className="flex items-center gap-1.5">
              <button
                type="button"
                disabled={isBusy}
                onClick={() => handleToggleSetPublish(set)}
                className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-lg border border-[#d4af37]/35 bg-[#faf6ed] hover:bg-[#0d2b1f] py-1.5 px-2.5 text-[11px] font-medium text-[#123526] hover:text-[#faf6ed] transition-colors cursor-pointer disabled:opacity-50"
              >
                <Globe className="w-3 h-3 text-[#9c761c] shrink-0" />
                <span>
                  {isBusy
                    ? t.updatingBtn
                    : set.isPublished
                      ? t.unpublishBtn
                      : t.publishBtn}
                </span>
              </button>
              {set.isPublished && (
                <a
                  href={`/sets/${set.slug}`}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center gap-1 rounded-lg border border-[#d4af37]/45 bg-[#faf6ed] hover:bg-[#0d2b1f] px-2.5 py-1.5 text-[11px] font-semibold text-[#123526] hover:text-[#dfba53] transition-colors whitespace-nowrap"
                >
                  <span>{t.viewLiveSetBtn}</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              )}
              <button
                type="button"
                disabled={isBusy}
                onClick={() => {
                  setDeleteSetError(null);
                  setDeletingSet(set);
                }}
                className="inline-flex items-center justify-center p-1.5 rounded-lg border border-red-300 bg-red-50 text-red-600 hover:bg-red-600 hover:text-white transition-colors cursor-pointer disabled:opacity-50 shrink-0"
                title={t.deleteSetBtn}
                aria-label={t.deleteSetBtn}
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // ---------------------------------------------------------------------------
  // VIEW: AUTHENTICATION SCREEN (LOGIN)
  // ---------------------------------------------------------------------------
  if (!session.authenticated) {
    return (
      <div className="min-h-screen w-full overflow-x-clip bg-[#faf6ed] text-[#123526] flex flex-col justify-between selection:bg-[#d4af37] selection:text-[#04120c]">
        <header className="border-b border-[#d4af37]/30 bg-gradient-to-r from-[#0e2e22] via-[#092017] to-[#061710] px-3 sm:px-6 py-3 sm:py-3.5 flex items-center justify-between gap-2 sm:gap-4 shadow-md">
          <Link
            to="/"
            className="min-w-0 inline-flex items-center gap-1.5 sm:gap-2 text-[11px] sm:text-xs uppercase tracking-wider sm:tracking-widest text-[#dfba53] hover:text-[#faf6ed] transition-colors"
          >
            <ArrowRight className="w-3.5 h-3.5 rotate-180 shrink-0" />
            <span className="truncate">{t.returnToStorefront}</span>
          </Link>

          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            <button
              type="button"
              onClick={toggleLanguage}
              aria-label={t.switchLangLabel}
              className="inline-flex items-center gap-1.5 rounded-full border border-[#dfba53]/40 bg-[#081c14] px-2.5 sm:px-3 py-1.5 text-[11px] sm:text-xs font-semibold text-[#dfba53] hover:bg-[#dfba53] hover:text-[#081c14] transition-colors cursor-pointer whitespace-nowrap"
            >
              <Globe className="w-3.5 h-3.5 shrink-0" />
              <span>{t.switchLangButtonText}</span>
            </button>

            <div className="hidden sm:flex items-center gap-2">
              <img
                src={officialLogoMark}
                alt={t.brandTitle}
                className="h-7 w-7 object-contain"
              />
              <span className="text-[11px] uppercase tracking-widest text-[#c9d7ce] whitespace-nowrap">
                {t.estBadge}
              </span>
            </div>
          </div>
        </header>

        <main className="flex-1 flex items-center justify-center px-3.5 sm:px-4 py-8 sm:py-12">
          <div className="w-full max-w-md">
            <div className="relative rounded-2xl border border-[#dfba53]/50 bg-gradient-to-b from-[#133c2d] via-[#0c271d] to-[#081c14] p-5 sm:p-8 shadow-2xl">
              <div className="absolute -top-px left-1/2 -translate-x-1/2 w-40 h-0.5 bg-gradient-to-r from-transparent via-[#dfba53] to-transparent" />

              <div className="text-center mb-8">
                <div className="mx-auto mb-4 inline-flex h-16 w-16 items-center justify-center rounded-full border border-[#dfba53]/50 bg-[#061710] p-2 shadow-inner">
                  <img
                    src={officialLogoMark}
                    alt={t.brandTitle}
                    className="h-full w-full object-contain"
                  />
                </div>
                <h1 className="font-serif text-2xl font-semibold tracking-wide text-[#faf6ed]">
                  {t.loginTitle}
                </h1>
                <p className="mt-2 text-xs text-[#b8c9bf] leading-relaxed">
                  {t.loginSubtitle}
                </p>
              </div>

              <form onSubmit={handleLogin} className="space-y-5">
                <div>
                  <label className="block text-[11px] font-medium uppercase tracking-widest text-[#dfba53] mb-2">
                    {t.passphraseLabel}
                  </label>
                  <div className="relative">
                    <input
                      type={showPassword ? "text" : "password"}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder={t.passphrasePlaceholder}
                      required
                      autoFocus
                      disabled={isLoggingIn}
                      className="w-full rounded-lg border border-[#dfba53]/35 bg-[#061710] px-4 py-3 pr-11 text-sm text-[#faf6ed] placeholder-[#7f9689] focus:border-[#dfba53] focus:outline-none focus:ring-1 focus:ring-[#dfba53] transition-all"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-[#b8c9bf] hover:text-[#faf6ed] transition-colors p-1"
                      tabIndex={-1}
                      aria-label={t.togglePasswordLabel}
                    >
                      {showPassword ? (
                        <EyeOff className="h-4 w-4" />
                      ) : (
                        <Eye className="h-4 w-4" />
                      )}
                    </button>
                  </div>
                </div>

                {loginErrorKey && (
                  <div className="flex items-center gap-2 rounded-lg border border-red-400/40 bg-red-950/60 px-3.5 py-2.5 text-xs text-red-100">
                    <AlertCircle className="w-4 h-4 text-red-300 shrink-0" />
                    <span>
                      {loginErrorKey === "incorrect" ? t.incorrectPassphrase : t.authFailed}
                    </span>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={isLoggingIn}
                  className="w-full flex items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-[#c59e2b] via-[#dfba53] to-[#e7c75c] py-3 text-xs font-semibold uppercase tracking-widest text-[#081c14] shadow-lg shadow-[#dfba53]/20 transition-all hover:brightness-105 active:scale-[0.99] disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
                >
                  {isLoggingIn ? (
                    <>
                      <div className="h-4 w-4 animate-spin rounded-full border-2 border-[#081c14] border-t-transparent" />
                      <span>{t.authenticating}</span>
                    </>
                  ) : (
                    <>
                      <Lock className="w-3.5 h-3.5" />
                      <span>{t.enterStudio}</span>
                    </>
                  )}
                </button>
              </form>

              <div className="mt-6 pt-6 border-t border-[#dfba53]/20 text-center">
                <p className="text-[11px] text-[#9eb2a7]">{t.loginSecurityNote}</p>
              </div>
            </div>
          </div>
        </main>

        <footer className="border-t border-[#d4af37]/30 bg-[#f4efe2] px-6 py-4 text-center text-[11px] text-[#5b6f63]">
          © {new Date().getFullYear()} {t.loginFooter}
        </footer>
      </div>
    );
  }

  // ---------------------------------------------------------------------------
  // VIEW: AUTHENTICATED DASHBOARD
  // ---------------------------------------------------------------------------
  return (
    <div className="min-h-screen w-full overflow-x-clip bg-[#faf6ed] text-[#123526] selection:bg-[#d4af37] selection:text-[#04120c] flex flex-col">
      {toastMessage && (
        <div
          className={`fixed top-4 left-3 right-3 sm:left-auto sm:top-5 sm:right-5 sm:max-w-md z-50 flex items-center justify-between gap-3 rounded-xl border px-3.5 sm:px-4 py-3 shadow-2xl backdrop-blur-md animate-in fade-in slide-in-from-top-3 duration-200 ${
            toastMessage.type === "error"
              ? "border-red-400/50 bg-red-950/95 text-red-100"
              : "border-[#dfba53]/60 bg-[#0d2b1f]/95 text-[#faf6ed]"
          }`}
        >
          <div className="flex items-center gap-2.5 min-w-0">
            {toastMessage.type === "error" ? (
              <AlertCircle className="w-4 h-4 text-red-300 shrink-0" />
            ) : (
              <CheckCircle2 className="w-4 h-4 text-[#dfba53] shrink-0" />
            )}
            <span className="text-xs font-medium break-words">{toastMessage.text}</span>
          </div>
          <button
            type="button"
            onClick={() => setToastMessage(null)}
            className="text-[#c9d7ce] hover:text-[#faf6ed] transition-colors shrink-0 p-1 cursor-pointer"
            aria-label={t.dismissCleanupLabel}
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      {/* TOP BRAND NAVIGATION BAR */}
      <header className="sticky top-0 z-40 w-full border-b border-[#d4af37]/35 bg-gradient-to-r from-[#0e2e22] via-[#092017] to-[#061710] backdrop-blur-md shadow-[0_6px_24px_rgba(8,28,20,0.22)]">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 min-h-[64px] sm:min-h-[76px] py-2 sm:py-2.5 flex items-center justify-between gap-2 sm:gap-3">
          {/* Brand Lockup with Official Logo & Connection Live Status */}
          <Link
            to="/"
            className="flex items-center gap-2.5 sm:gap-3.5 group min-w-0 flex-1 lg:flex-initial lg:shrink-0"
          >
            <div className="h-9 w-9 sm:h-11 sm:w-11 rounded-full border border-[#dfba53]/50 bg-[#061710] p-1.5 flex items-center justify-center shadow-inner group-hover:border-[#dfba53] transition-colors shrink-0">
              <img
                src={officialLogoMark}
                alt={t.brandTitle}
                className="h-full w-full object-contain"
              />
            </div>
            <div className="min-w-0">
              <span className="font-serif text-sm sm:text-base xl:text-lg font-bold tracking-[0.06em] sm:tracking-[0.12em] text-[#faf6ed] block leading-tight truncate">
                {t.brandTitle}
              </span>
              <div className="flex items-center gap-1.5 sm:gap-2 mt-0.5 whitespace-nowrap min-w-0">
                <span className="hidden sm:inline text-[10px] uppercase tracking-[0.14em] text-[#b8c9bf] truncate">
                  {t.studioSubtitle}
                </span>
                <span className="hidden sm:inline text-[#dfba53]/45 text-[10px]" aria-hidden="true">
                  •
                </span>
                <span className="inline-flex items-center gap-1.5 text-[10px] sm:text-[10.5px] font-semibold tracking-wide text-emerald-300">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.75)] shrink-0" />
                  <span>{t.connectionLive}</span>
                </span>
              </div>
            </div>
          </Link>

          {/* Segmented Center Navigation (Overview, Categories & Custom Sets) */}
          <nav
            className="hidden lg:flex items-center gap-1 p-1 rounded-xl border border-[#dfba53]/30 bg-[#061710]/90 shrink-0"
            aria-label={t.navAriaLabel}
          >
            <button
              type="button"
              onClick={() => switchTab("overview")}
              className={`flex items-center gap-2 px-3 xl:px-4 py-2 rounded-lg text-xs font-medium tracking-wide transition-all cursor-pointer whitespace-nowrap shrink-0 ${
                activeTab === "overview"
                  ? "bg-gradient-to-r from-[#c59e2b] via-[#dfba53] to-[#e7c75c] text-[#081c14] font-semibold shadow-md"
                  : "text-[#c9d7ce] hover:text-[#faf6ed] hover:bg-[#113628]"
              }`}
            >
              <LayoutDashboard className="w-3.5 h-3.5 shrink-0" />
              <span>{t.navOverview}</span>
            </button>
            <button
              type="button"
              onClick={() => switchTab("categories")}
              className={`flex items-center gap-2 px-3 xl:px-4 py-2 rounded-lg text-xs font-medium tracking-wide transition-all cursor-pointer whitespace-nowrap shrink-0 ${
                activeTab === "categories"
                  ? "bg-gradient-to-r from-[#c59e2b] via-[#dfba53] to-[#e7c75c] text-[#081c14] font-semibold shadow-md"
                  : "text-[#c9d7ce] hover:text-[#faf6ed] hover:bg-[#113628]"
              }`}
            >
              <Images className="w-3.5 h-3.5 shrink-0" />
              <span>{t.navCategories}</span>
              <span
                className={`text-[10px] px-1.5 py-0.5 rounded-full leading-none font-semibold ${
                  activeTab === "categories"
                    ? "bg-[#081c14]/20 text-[#081c14]"
                    : "bg-[#dfba53]/20 text-[#f6e7bd]"
                }`}
              >
                {photos.length}
              </span>
            </button>
            <button
              type="button"
              onClick={() => switchTab("sets")}
              className={`flex items-center gap-2 px-3 xl:px-4 py-2 rounded-lg text-xs font-medium tracking-wide transition-all cursor-pointer whitespace-nowrap shrink-0 ${
                activeTab === "sets"
                  ? "bg-gradient-to-r from-[#c59e2b] via-[#dfba53] to-[#e7c75c] text-[#081c14] font-semibold shadow-md"
                  : "text-[#c9d7ce] hover:text-[#faf6ed] hover:bg-[#113628]"
              }`}
            >
              <Gem className="w-3.5 h-3.5 shrink-0" />
              <span>{t.navSets}</span>
              <span
                className={`text-[10px] px-1.5 py-0.5 rounded-full leading-none font-semibold ${
                  activeTab === "sets"
                    ? "bg-[#081c14]/20 text-[#081c14]"
                    : "bg-[#dfba53]/20 text-[#f6e7bd]"
                }`}
              >
                {sets.length}
              </span>
            </button>
          </nav>

          {/* Primary Actions & Language Switcher */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={toggleLanguage}
              aria-label={t.switchLangLabel}
              className="inline-flex items-center gap-1.5 rounded-full border border-[#dfba53]/45 bg-[#081c14] px-2.5 sm:px-3 py-1.5 text-[11px] sm:text-xs font-semibold text-[#dfba53] hover:bg-[#dfba53] hover:text-[#081c14] transition-all cursor-pointer whitespace-nowrap shrink-0"
            >
              <Globe className="w-3.5 h-3.5 shrink-0" />
              <span>{t.switchLangButtonText}</span>
            </button>

            <Link
              to="/"
              className="hidden lg:inline-flex items-center gap-1.5 text-xs text-[#dfba53] hover:text-[#faf6ed] border border-[#dfba53]/35 hover:border-[#dfba53]/70 rounded-lg px-2.5 xl:px-3.5 py-2 transition-all whitespace-nowrap shrink-0"
              title={t.openStorefront}
            >
              <span>{t.storefront}</span>
              <ExternalLink className="w-3 h-3 shrink-0" />
            </Link>

            <button
              type="button"
              onClick={handleLogout}
              disabled={isLoggingOut}
              className="hidden sm:inline-flex items-center gap-1.5 text-xs text-[#c9d7ce] hover:text-red-200 border border-[#dfba53]/25 hover:border-red-400/50 rounded-lg px-2.5 xl:px-3 py-2 transition-all cursor-pointer whitespace-nowrap shrink-0"
              title={t.signOut}
            >
              <LogOut className="w-3.5 h-3.5 shrink-0" />
              <span>{isLoggingOut ? t.exiting : t.signOut}</span>
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 rounded-lg border border-[#dfba53]/35 bg-[#081c14] text-[#dfba53] hover:bg-[#113628] shrink-0 cursor-pointer"
              aria-label={t.toggleMenuLabel}
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {/* Always-Visible Mobile/Tablet Quick Switcher Bar */}
        <div className="lg:hidden border-t border-[#dfba53]/20 bg-[#081c14]/95 px-3 py-2 flex items-center justify-center sm:justify-start">
          <div className="flex items-center gap-1 p-0.5 rounded-lg border border-[#dfba53]/25 bg-[#061710] max-w-full overflow-x-auto scrollbar-none">
            <button
              type="button"
              onClick={() => switchTab("overview")}
              className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-md text-[11px] font-medium transition-all cursor-pointer whitespace-nowrap shrink-0 ${
                activeTab === "overview"
                  ? "bg-gradient-to-r from-[#c59e2b] via-[#dfba53] to-[#e7c75c] text-[#081c14] font-semibold shadow-sm"
                  : "text-[#c9d7ce] hover:text-[#faf6ed]"
              }`}
            >
              <LayoutDashboard className="w-3 h-3 shrink-0" />
              <span>{t.navOverview}</span>
            </button>
            <button
              type="button"
              onClick={() => switchTab("categories")}
              className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-md text-[11px] font-medium transition-all cursor-pointer whitespace-nowrap shrink-0 ${
                activeTab === "categories"
                  ? "bg-gradient-to-r from-[#c59e2b] via-[#dfba53] to-[#e7c75c] text-[#081c14] font-semibold shadow-sm"
                  : "text-[#c9d7ce] hover:text-[#faf6ed]"
              }`}
            >
              <Images className="w-3 h-3 shrink-0" />
              <span>{t.navCategories}</span>
              <span
                className={`text-[10px] px-1.5 py-0.5 rounded-full leading-none font-semibold ${
                  activeTab === "categories"
                    ? "bg-[#081c14]/20 text-[#081c14]"
                    : "bg-[#dfba53]/20 text-[#f6e7bd]"
                }`}
              >
                {photos.length}
              </span>
            </button>
            <button
              type="button"
              onClick={() => switchTab("sets")}
              className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-md text-[11px] font-medium transition-all cursor-pointer whitespace-nowrap shrink-0 ${
                activeTab === "sets"
                  ? "bg-gradient-to-r from-[#c59e2b] via-[#dfba53] to-[#e7c75c] text-[#081c14] font-semibold shadow-sm"
                  : "text-[#c9d7ce] hover:text-[#faf6ed]"
              }`}
            >
              <Gem className="w-3 h-3 shrink-0" />
              <span>{t.navSets}</span>
              <span
                className={`text-[10px] px-1.5 py-0.5 rounded-full leading-none font-semibold ${
                  activeTab === "sets"
                    ? "bg-[#081c14]/20 text-[#081c14]"
                    : "bg-[#dfba53]/20 text-[#f6e7bd]"
                }`}
              >
                {sets.length}
              </span>
            </button>
          </div>
        </div>

        {/* Mobile / Tablet Navigation Dropdown */}
        {mobileMenuOpen && (
          <div className="lg:hidden border-t border-[#dfba53]/20 bg-[#081c14] px-3 py-3 space-y-2 shadow-xl">
            <button
              type="button"
              onClick={() => switchTab("overview")}
              className={`w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-xs font-medium cursor-pointer ${
                activeTab === "overview"
                  ? "bg-[#dfba53] text-[#081c14] font-semibold"
                  : "text-[#faf6ed] hover:bg-[#113628]"
              }`}
            >
              <span className="flex items-center gap-2">
                <LayoutDashboard className="w-4 h-4" />
                <span>{t.navOverview}</span>
              </span>
            </button>
            <button
              type="button"
              onClick={() => switchTab("categories")}
              className={`w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-xs font-medium cursor-pointer ${
                activeTab === "categories"
                  ? "bg-[#dfba53] text-[#081c14] font-semibold"
                  : "text-[#faf6ed] hover:bg-[#113628]"
              }`}
            >
              <span className="flex items-center gap-2">
                <Images className="w-4 h-4" />
                <span>{t.navCategories}</span>
              </span>
              <span className="text-[10px] px-2 py-0.5 rounded-full bg-[#081c14]/25">
                {photos.length}
              </span>
            </button>
            <button
              type="button"
              onClick={() => switchTab("sets")}
              className={`w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-xs font-medium cursor-pointer ${
                activeTab === "sets"
                  ? "bg-[#dfba53] text-[#081c14] font-semibold"
                  : "text-[#faf6ed] hover:bg-[#113628]"
              }`}
            >
              <span className="flex items-center gap-2">
                <Gem className="w-4 h-4" />
                <span>{t.navSets}</span>
              </span>
              <span className="text-[10px] px-2 py-0.5 rounded-full bg-[#081c14]/25">
                {sets.length}
              </span>
            </button>
            <div className="pt-2 flex flex-col gap-2 border-t border-[#dfba53]/15">
              <Link
                to="/"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full flex items-center justify-center gap-2 rounded-lg border border-[#dfba53]/35 py-2.5 text-xs font-medium text-[#dfba53] hover:bg-[#113628]"
              >
                <span>{t.openStorefront}</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </Link>
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  handleLogout();
                }}
                disabled={isLoggingOut}
                className="w-full flex items-center justify-center gap-2 rounded-lg border border-red-400/35 bg-red-950/30 py-2.5 text-xs font-medium text-red-200 hover:bg-red-950/60 cursor-pointer disabled:opacity-50"
              >
                <LogOut className="w-3.5 h-3.5" />
                <span>{isLoggingOut ? t.exiting : t.signOut}</span>
              </button>
            </div>
          </div>
        )}
      </header>

      {/* MAIN CONTENT AREA */}
      <main className="flex-1 max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8 py-5 sm:py-7 w-full min-w-0">
        {/* Recoverable Storage Cleanup Warning Banner */}
        {cleanupWarning && (
          <div className="mb-6 rounded-xl border border-amber-500/45 bg-amber-50 px-4 py-3 flex items-start justify-between gap-3 text-xs text-amber-950 shadow-sm">
            <div className="flex items-start gap-2.5">
              <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
              <div>
                <span className="font-semibold block">{t.storageCleanupNotice}</span>
                <span className="text-amber-800 block mt-0.5">{cleanupWarning}</span>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setCleanupWarning(null)}
              className="text-amber-700 hover:text-amber-950 p-1"
              aria-label={t.dismissCleanupLabel}
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        )}

        {/* Global Loading State */}
        {isLoadingGallery && categories.length === 0 && (
          <div className="rounded-2xl border border-[#d4af37]/35 bg-[#fffdf8] p-14 text-center space-y-3 shadow-sm">
            <div className="mx-auto h-9 w-9 animate-spin rounded-full border-2 border-[#0e3426] border-t-transparent" />
            <h3 className="font-serif text-lg text-[#123526]">{t.loadingTitle}</h3>
            <p className="text-xs text-[#5b6f63]">{t.loadingSubtitle}</p>
          </div>
        )}

        {/* Global Error State */}
        {!isLoadingGallery && galleryLoadFailed && (
          <div className="rounded-2xl border border-red-300 bg-red-50 p-8 text-center space-y-4 mb-6 shadow-sm">
            <div className="mx-auto h-11 w-11 rounded-full border border-red-300 bg-white flex items-center justify-center text-red-600">
              <AlertCircle className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-serif text-lg font-semibold text-red-900">
                {t.galleryUnavailableTitle}
              </h3>
              <p className="text-xs text-red-700 mt-1 max-w-md mx-auto">
                {t.galleryUnavailableError}
              </p>
            </div>
            <button
              type="button"
              onClick={() => loadGallery(true)}
              className="inline-flex items-center gap-2 rounded-lg border border-red-300 bg-white hover:bg-red-100 px-4 py-2 text-xs font-semibold text-red-800 transition-colors cursor-pointer"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              <span>{t.retryLoading}</span>
            </button>
          </div>
        )}

        {/* ================================================================= */}
        {/* SECTION 1: OVERVIEW                                               */}
        {/* ================================================================= */}
        {activeTab === "overview" && !galleryLoadFailed && !(isLoadingGallery && categories.length === 0) && (
          <div className="space-y-6 sm:space-y-8 animate-in fade-in duration-200">
            {/* Key Summary Metrics on Warm Pearl Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
              <div
                data-testid="kpi-total-collections"
                className="rounded-xl border border-[#d4af37]/40 bg-[#fffdf8] p-4 sm:p-5 flex items-center justify-between gap-3 shadow-sm"
              >
                <div className="min-w-0 flex-1">
                  <span className="text-[11px] uppercase tracking-widest text-[#5b6f63] font-semibold block mb-1">
                    {t.kpiTotalCollectionsLabel}
                  </span>
                  {isLoadingGallery ? (
                    <span className="font-serif text-lg sm:text-xl font-semibold text-[#5b6f63] block">
                      {t.kpiLoadingCount}
                    </span>
                  ) : setsLoadFailed ? (
                    <>
                      <span className="font-serif text-2xl sm:text-3xl font-bold text-red-700 block">
                        —
                      </span>
                      <span className="text-[11px] text-red-700 block mt-1">
                        {t.kpiSetsUnavailableError}
                      </span>
                      <button
                        type="button"
                        onClick={() => loadGallery(true)}
                        className="mt-1.5 inline-flex items-center gap-1 text-[11px] font-semibold text-[#123526] underline cursor-pointer"
                      >
                        <RefreshCw className="w-3 h-3" />
                        <span>{t.retryLoading}</span>
                      </button>
                    </>
                  ) : (
                    <>
                      <span className="font-serif text-2xl sm:text-3xl font-bold text-[#123526]">
                        {totalCollectionsCount}
                      </span>
                      <div className="mt-1.5 space-y-0.5 text-[11px] uppercase tracking-wider text-[#5b6f63] font-medium">
                        <span className="block">
                          {t.kpiBreakdownCategories(collectionSummary.categoriesCount)}
                        </span>
                        <span className="block">
                          {t.kpiBreakdownPublishedSets(publishedSetsTotal)}
                        </span>
                      </div>
                    </>
                  )}
                </div>
                <div className="h-10 w-10 sm:h-11 sm:w-11 rounded-lg border border-[#dfba53]/45 bg-[#0d2b1f] flex items-center justify-center text-[#dfba53] shrink-0">
                  <Layers className="w-5 h-5" />
                </div>
              </div>

              <div className="rounded-xl border border-[#d4af37]/40 bg-[#fffdf8] p-4 sm:p-5 flex items-center justify-between gap-3 shadow-sm">
                <div className="min-w-0 flex-1">
                  <span className="text-[11px] uppercase tracking-widest text-[#5b6f63] font-semibold block mb-1">
                    {t.kpiPhotosLabel}
                  </span>
                  <span className="font-serif text-2xl sm:text-3xl font-bold text-[#123526]">
                    {photos.length}
                  </span>
                  <span className="text-[11px] text-[#5b6f63] block mt-1">
                    {photos.length === 0
                      ? t.kpiNoUploadsYet
                      : t.kpiPublishedInShowcase(publishedTotal)}
                  </span>
                </div>
                <div className="h-10 w-10 sm:h-11 sm:w-11 rounded-lg border border-[#dfba53]/45 bg-[#0d2b1f] flex items-center justify-center text-[#dfba53] shrink-0">
                  <ImageIcon className="w-5 h-5" />
                </div>
              </div>

              <div className="rounded-xl border border-[#d4af37]/40 bg-[#fffdf8] p-4 sm:p-5 flex items-center justify-between gap-3 shadow-sm">
                <div className="min-w-0 flex-1">
                  <span className="text-[11px] uppercase tracking-widest text-[#5b6f63] font-semibold block mb-1">
                    {t.kpiStatusLabel}
                  </span>
                  <span className="font-serif text-xl sm:text-2xl font-semibold text-[#123526] flex items-center gap-2">
                    <span className="h-2.5 w-2.5 rounded-full bg-emerald-500 shrink-0" />
                    <span className="truncate">{t.connectionLive}</span>
                  </span>
                  <span className="text-[11px] text-[#5b6f63] block mt-1">
                    {t.kpiSyncActive}
                  </span>
                </div>
                <div className="h-10 w-10 sm:h-11 sm:w-11 rounded-lg border border-[#dfba53]/45 bg-[#0d2b1f] flex items-center justify-center text-[#dfba53] shrink-0">
                  <Database className="w-5 h-5" />
                </div>
              </div>

              <button
                type="button"
                onClick={() => switchTab("sets")}
                className="text-left w-full rounded-xl border border-[#d4af37]/40 bg-[#fffdf8] hover:border-[#c49a33] p-4 sm:p-5 flex items-center justify-between gap-3 shadow-sm hover:shadow-md transition-all cursor-pointer"
              >
                <div className="min-w-0 flex-1">
                  <span className="text-[11px] uppercase tracking-widest text-[#5b6f63] font-semibold block mb-1">
                    {t.kpiSetsLabel}
                  </span>
                  {isLoadingGallery ? (
                    <span className="font-serif text-lg sm:text-xl font-semibold text-[#5b6f63] block">
                      {t.kpiLoadingCount}
                    </span>
                  ) : setsLoadFailed ? (
                    <>
                      <span className="font-serif text-2xl sm:text-3xl font-bold text-red-700 block">
                        —
                      </span>
                      <span className="text-[11px] text-red-700 block mt-1">
                        {t.kpiSetsUnavailableError}
                      </span>
                    </>
                  ) : (
                    <>
                      <span className="font-serif text-2xl sm:text-3xl font-bold text-[#123526]">
                        {sets.length}
                      </span>
                      <span className="text-[11px] text-[#5b6f63] block mt-1">
                        {t.kpiPublishedSets(publishedSetsTotal)}
                        {collectionSummary.draftSetsCount > 0
                          ? ` • ${t.kpiDraftSetsCount(collectionSummary.draftSetsCount)}`
                          : ""}
                      </span>
                    </>
                  )}
                </div>
                <div className="h-10 w-10 sm:h-11 sm:w-11 rounded-lg border border-[#dfba53]/45 bg-[#0d2b1f] flex items-center justify-center text-[#dfba53] shrink-0">
                  <Gem className="w-5 h-5" />
                </div>
              </button>
            </div>

            {/* Visual Grid of Live Jewellery Categories */}
            <div>
              <div className="flex items-center justify-between gap-3 mb-4 sm:mb-5">
                <div className="min-w-0">
                  <h3 className="font-serif text-xl sm:text-2xl font-semibold text-[#123526]">
                    {t.categoriesHeading}
                  </h3>
                  <p className="text-xs text-[#5b6f63] mt-1">{t.categoriesSubheading}</p>
                </div>
                <span className="text-xs font-medium text-[#123526] px-3 py-1 rounded-full border border-[#d4af37]/40 bg-[#fffdf8] hidden sm:block shrink-0">
                  {t.categoriesCount(categories.length)}
                </span>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-4">
                {categories.map((cat) => {
                  const localizedName = localizeCategoryName(lang, cat.slug, cat.name);
                  const localizedDesc = localizeCategoryDescription(
                    lang,
                    cat.slug,
                    cat.description,
                  );
                  return (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() => handleJumpToCategory(cat.id)}
                      className="group relative text-left w-full rounded-xl border border-[#d4af37]/40 bg-[#fffdf8] hover:border-[#c49a33] overflow-hidden transition-all duration-300 cursor-pointer flex flex-col justify-between shadow-sm hover:shadow-md"
                    >
                      <div className="relative aspect-[4/3] w-full bg-[#081c14] overflow-hidden">
                        {cat.representativeImage ? (
                          <img
                            src={cat.representativeImage}
                            alt={localizedName}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                          />
                        ) : (
                          <div className="w-full h-full flex flex-col items-center justify-center text-[#9eb2a7] px-3 text-center gap-1.5">
                            <ImageIcon className="w-7 h-7 opacity-60" />
                            <span className="text-[10px] tracking-wide">
                              {t.noUploadsYetBadge}
                            </span>
                          </div>
                        )}
                        <div className="absolute inset-0 bg-gradient-to-t from-[#081c14]/75 via-transparent to-transparent" />
                        <div className="absolute top-2 right-2">
                          <span className="text-[10px] font-semibold tracking-wider px-2 py-0.5 rounded-full bg-[#081c14]/90 text-[#dfba53] border border-[#dfba53]/45 backdrop-blur-sm">
                            {t.photoCountLabel(cat.imageCount)}
                          </span>
                        </div>
                      </div>

                      <div className="p-3 sm:p-4 flex-1 flex flex-col justify-between w-full">
                        <div>
                          <h4 className="font-serif text-sm sm:text-base font-semibold text-[#123526] group-hover:text-[#9c761c] transition-colors">
                            {localizedName}
                          </h4>
                          <p className="mt-1 text-[11px] text-[#5b6f63] line-clamp-2 leading-relaxed">
                            {localizedDesc}
                          </p>
                        </div>

                        <div className="mt-3 sm:mt-4 pt-2.5 sm:pt-3 border-t border-[#d4af37]/25 flex items-center justify-between text-[11px] sm:text-xs text-[#9c761c] font-semibold group-hover:translate-x-0.5 transition-transform">
                          <span>{t.manageCollection}</span>
                          <ArrowRight className="w-3.5 h-3.5 shrink-0" />
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Custom Jewellery Sets directly on Overview */}
            <div data-testid="overview-custom-sets-section">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4 sm:mb-5">
                <div className="min-w-0">
                  <h3 className="font-serif text-xl sm:text-2xl font-semibold text-[#123526]">
                    {t.setsPageTitle}
                  </h3>
                  <p className="text-xs text-[#5b6f63] mt-1">
                    {t.overviewSetsSubheading}
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-2 shrink-0">
                  {!setsLoadFailed && (
                    <span className="text-xs font-medium text-[#123526] px-3 py-1 rounded-full border border-[#d4af37]/40 bg-[#fffdf8] shrink-0">
                      {t.overviewSetsSummary(sets.length, publishedSetsTotal)}
                    </span>
                  )}
                  <button
                    type="button"
                    disabled={setsMigrationPending || isLoadingGallery}
                    onClick={() => openManageSetPhotosModal()}
                    className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-[#d4af37]/60 bg-[#0d2b1f] hover:bg-[#164433] px-3.5 py-2 text-xs font-semibold uppercase tracking-wider text-[#dfba53] shadow-sm transition-all cursor-pointer disabled:opacity-50 whitespace-nowrap"
                  >
                    <Images className="w-3.5 h-3.5 shrink-0" />
                    <span>{t.manageSetPhotosBtn}</span>
                  </button>
                  <button
                    type="button"
                    disabled={setsMigrationPending || isLoadingGallery}
                    onClick={openCreateSetModal}
                    className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-gradient-to-r from-[#c59e2b] via-[#dfba53] to-[#e7c75c] px-3.5 py-2 text-xs font-semibold uppercase tracking-wider text-[#081c14] hover:brightness-105 shadow-sm transition-all cursor-pointer disabled:opacity-50 whitespace-nowrap"
                  >
                    <Plus className="w-3.5 h-3.5 stroke-[2.5] shrink-0" />
                    <span>{t.createCustomSetBtn}</span>
                  </button>
                </div>
              </div>

              {setsLoadFailed ? (
                <div className="rounded-2xl border border-red-300 bg-red-50 p-6 sm:p-8 text-center space-y-3 shadow-sm">
                  <div className="mx-auto h-10 w-10 rounded-full border border-red-300 bg-white flex items-center justify-center text-red-600">
                    <AlertCircle className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-serif text-lg font-semibold text-red-900">
                      {t.setsUnavailableTitle}
                    </h4>
                    <p className="text-xs text-red-700 mt-1 max-w-md mx-auto">
                      {t.setsUnavailableDesc}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => loadGallery(true)}
                    className="inline-flex items-center gap-2 rounded-lg border border-red-300 bg-white hover:bg-red-100 px-4 py-2 text-xs font-semibold text-red-800 transition-colors cursor-pointer"
                  >
                    <RefreshCw className="w-3.5 h-3.5" />
                    <span>{t.retryLoading}</span>
                  </button>
                </div>
              ) : sets.length === 0 ? (
                <div className="rounded-2xl border border-dashed border-[#d4af37]/45 bg-[#fffdf8] p-7 sm:p-10 text-center space-y-3 shadow-sm">
                  <div className="mx-auto h-11 w-11 rounded-full border border-[#d4af37]/45 bg-[#0d2b1f] flex items-center justify-center text-[#dfba53]">
                    <Gem className="w-5 h-5" />
                  </div>
                  <h4 className="font-serif text-lg sm:text-xl text-[#123526]">
                    {t.overviewNoSetsTitle}
                  </h4>
                  <button
                    type="button"
                    disabled={setsMigrationPending}
                    onClick={openCreateSetModal}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-gradient-to-r from-[#c59e2b] via-[#dfba53] to-[#e7c75c] px-4 py-2 text-xs font-semibold uppercase tracking-wider text-[#081c14] cursor-pointer shadow-sm disabled:opacity-50"
                  >
                    <Plus className="w-3.5 h-3.5 stroke-[2.5]" />
                    <span>{t.createCustomSetBtn}</span>
                  </button>
                </div>
              ) : (
                <div className="grid gap-4 sm:gap-5 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
                  {sets.map((set) => renderCustomSetCard(set))}
                </div>
              )}
            </div>

            {/* Recent Photographs or Empty State */}
            <div data-testid="overview-recent-photos-section">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 mb-4">
                <div className="flex flex-wrap items-center gap-2.5 min-w-0">
                  <h3 className="font-serif text-lg sm:text-xl font-semibold text-[#123526]">
                    {t.recentHeading}
                  </h3>
                  {photos.length > 0 && (
                    <span className="text-[11px] font-medium text-[#5b6f63] px-2.5 py-0.5 rounded-full border border-[#d4af37]/35 bg-[#fffdf8]">
                      {recentVisiblePhotos.length} / {photos.length}
                    </span>
                  )}
                </div>

                <div className="flex flex-wrap items-center gap-2 shrink-0">
                  <button
                    type="button"
                    disabled={isRefreshingRecent || isLoadingGallery}
                    onClick={handleRefreshRecentPhotos}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-[#d4af37]/45 bg-[#fffdf8] hover:border-[#c49a33] px-3 py-1.5 text-xs font-semibold text-[#123526] shadow-xs transition-all cursor-pointer disabled:opacity-55 whitespace-nowrap"
                  >
                    <RefreshCw
                      className={`w-3.5 h-3.5 text-[#9c761c] shrink-0 ${
                        isRefreshingRecent || isLoadingGallery ? "animate-spin" : ""
                      }`}
                    />
                    <span>
                      {isRefreshingRecent ? t.recentRefreshingBtn : t.recentRefreshBtn}
                    </span>
                  </button>

                  {(recentHiddenPhotos.length > 0 || showRemovedRecent) && (
                    <button
                      type="button"
                      onClick={() => setShowRemovedRecent((prev) => !prev)}
                      className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold transition-all cursor-pointer whitespace-nowrap ${
                        showRemovedRecent
                          ? "border-[#dfba53] bg-[#0d2b1f] text-[#dfba53]"
                          : "border-[#d4af37]/45 bg-[#fffdf8] text-[#123526] hover:border-[#c49a33]"
                      }`}
                    >
                      <RotateCcw className="w-3.5 h-3.5 shrink-0" />
                      <span>
                        {showRemovedRecent
                          ? t.recentHideRemovedBtn
                          : t.recentViewRemovedBtn(recentHiddenPhotos.length)}
                      </span>
                    </button>
                  )}

                  {photos.length > 0 && (
                    <button
                      type="button"
                      onClick={() => switchTab("categories", true)}
                      className="text-xs font-semibold text-[#9c761c] hover:text-[#123526] hover:underline cursor-pointer whitespace-nowrap"
                    >
                      {t.viewAllPhotos(photos.length)}
                    </button>
                  )}
                </div>
              </div>

              {recentFeedback && (
                <div
                  className={`mb-3 rounded-xl border px-3.5 py-2.5 flex items-center justify-between gap-2 text-xs shadow-xs ${
                    recentFeedback.type === "error"
                      ? "border-red-300 bg-red-50 text-red-900"
                      : "border-emerald-300 bg-emerald-50 text-emerald-950"
                  }`}
                >
                  <div className="flex items-center gap-2">
                    {recentFeedback.type === "error" ? (
                      <AlertCircle className="w-4 h-4 text-red-600 shrink-0" />
                    ) : (
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                    )}
                    <span>{recentFeedback.text}</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setRecentFeedback(null)}
                    className="p-0.5 opacity-70 hover:opacity-100 cursor-pointer"
                    aria-label={t.dismissCleanupLabel}
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                </div>
              )}

              {showRemovedRecent && recentHiddenPhotos.length > 0 && (
                <div
                  data-testid="removed-recent-drawer"
                  className="mb-4 rounded-xl border border-[#d4af37]/50 bg-[#081c14] p-4 space-y-3 text-[#faf6ed] shadow-sm"
                >
                  <div>
                    <h4 className="font-serif text-sm sm:text-base font-semibold text-[#dfba53]">
                      {t.recentRemovedDrawerTitle}
                    </h4>
                    <p className="text-[11px] text-[#b8c9bf] mt-0.5">
                      {t.recentRemovedDrawerSubtitle}
                    </p>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
                    {recentHiddenPhotos.map((photo) => {
                      const localizedCatName = localizeCategoryName(
                        lang,
                        photo.categorySlug,
                        photo.categoryName,
                      );
                      const isMutating = mutatingRecentId === photo.id;
                      const removedMenuKey = `removed:${photo.id}`;
                      const isRemovedMenuOpen = openPhotoMenuKey === removedMenuKey;
                      return (
                        <div
                          key={photo.id}
                          data-testid={`removed-photo-card-${photo.id}`}
                          className="relative rounded-lg border border-[#dfba53]/30 bg-[#0d2b1f] p-2.5 flex items-center justify-between gap-2.5"
                        >
                          <div className="flex items-center gap-2.5 min-w-0">
                            <div className="h-11 w-11 rounded-md bg-[#04120c] overflow-hidden shrink-0 border border-[#dfba53]/30">
                              <img
                                src={photo.imageUrl}
                                alt={photo.altText || photo.designName}
                                className="h-full w-full object-cover"
                              />
                            </div>
                            <div className="min-w-0">
                              <span className="text-[10px] uppercase tracking-wider text-[#dfba53] block truncate">
                                {localizedCatName}
                              </span>
                              <span className="text-xs font-medium text-[#faf6ed] block truncate">
                                {photo.designName}
                              </span>
                            </div>
                          </div>

                          <div className="relative shrink-0" data-photo-menu-container>
                            <button
                              type="button"
                              disabled={isMutating}
                              data-testid={`removed-photo-actions-${photo.id}`}
                              onClick={(e) => {
                                e.stopPropagation();
                                setOpenPhotoMenuKey(isRemovedMenuOpen ? null : removedMenuKey);
                              }}
                              title={t.photoActionsLabel}
                              aria-label={t.photoActionsLabel}
                              aria-expanded={isRemovedMenuOpen}
                              aria-haspopup="menu"
                              className={`inline-flex items-center justify-center rounded-lg border p-2 transition-colors cursor-pointer disabled:opacity-50 ${
                                isRemovedMenuOpen
                                  ? "border-[#dfba53] bg-[#dfba53] text-[#081c14]"
                                  : "border-[#dfba53]/50 bg-[#081c14] text-[#dfba53] hover:bg-[#dfba53] hover:text-[#081c14]"
                              }`}
                            >
                              <MoreVertical className="w-3.5 h-3.5" />
                            </button>

                            {isRemovedMenuOpen && (
                              <div
                                role="menu"
                                className="absolute right-0 top-full mt-1.5 w-60 rounded-xl border border-[#dfba53]/60 bg-[#061710] shadow-2xl p-1.5 z-40 text-left animate-in fade-in duration-100"
                              >
                                <button
                                  type="button"
                                  role="menuitem"
                                  disabled={isMutating}
                                  title={
                                    recentMigrationPending
                                      ? t.recentMigrationPendingNotice
                                      : t.restoreToCategoryBtn
                                  }
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    setOpenPhotoMenuKey(null);
                                    void handleToggleRecentVisibility(photo, false);
                                  }}
                                  className={`w-full flex items-center gap-2 rounded-lg px-2.5 py-2 text-xs font-medium text-[#faf6ed] hover:bg-[#133c2d] transition-colors cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed ${
                                    recentMigrationPending ? "opacity-65" : ""
                                  }`}
                                >
                                  <RotateCcw className="w-3.5 h-3.5 text-[#dfba53] shrink-0" />
                                  <span className="truncate">{t.restoreToCategoryBtn}</span>
                                </button>

                                <div className="my-1 border-t border-[#dfba53]/20" />

                                <button
                                  type="button"
                                  role="menuitem"
                                  disabled={isMutating}
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    setOpenPhotoMenuKey(null);
                                    void openDeletePhotoModal(photo);
                                  }}
                                  className="w-full flex items-center gap-2 rounded-lg px-2.5 py-2 text-xs font-semibold text-red-300 hover:bg-red-950/80 hover:text-red-200 transition-colors cursor-pointer disabled:opacity-50"
                                >
                                  <Trash2 className="w-3.5 h-3.5 text-red-400 shrink-0" />
                                  <span className="truncate">{t.deletePermanentlyBtn}</span>
                                </button>
                              </div>
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {photos.length === 0 ? (
                <div className="rounded-xl border border-dashed border-[#d4af37]/45 bg-[#fffdf8] p-8 text-center space-y-3 shadow-sm">
                  <ImageIcon className="w-7 h-7 text-[#9c761c] mx-auto" />
                  <p className="font-serif text-base text-[#123526]">
                    {t.emptyGalleryTitle}
                  </p>
                  <button
                    type="button"
                    onClick={() => openAddModal()}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-gradient-to-r from-[#c59e2b] via-[#dfba53] to-[#e7c75c] px-4 py-2 text-xs font-semibold text-[#081c14] cursor-pointer shadow-sm"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>{t.uploadFirstPhoto}</span>
                  </button>
                </div>
              ) : recentVisiblePhotos.length === 0 ? (
                <div className="rounded-xl border border-dashed border-[#d4af37]/45 bg-[#fffdf8] p-7 text-center space-y-2.5 shadow-sm">
                  <p className="font-serif text-base text-[#123526]">
                    {t.recentAllHiddenTitle}
                  </p>
                  <p className="text-xs text-[#5b6f63] max-w-md mx-auto">
                    {t.recentAllHiddenSubtitle}
                  </p>
                  {recentHiddenPhotos.length > 0 && (
                    <button
                      type="button"
                      onClick={() => setShowRemovedRecent(true)}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-[#d4af37]/55 bg-[#0d2b1f] px-3.5 py-2 text-xs font-semibold text-[#dfba53] cursor-pointer"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                      <span>{t.recentViewRemovedBtn(recentHiddenPhotos.length)}</span>
                    </button>
                  )}
                </div>
              ) : (
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4">
                  {recentVisiblePhotos.map((photo) => {
                    const localizedCatName = localizeCategoryName(
                      lang,
                      photo.categorySlug,
                      photo.categoryName,
                    );
                    const isMutatingRecent = mutatingRecentId === photo.id;
                    const photoSets = setsByImageId.get(photo.id) ?? [];
                    return (
                      <div
                        key={photo.id}
                        data-testid={`recent-photo-card-${photo.id}`}
                        className="relative rounded-xl border border-[#d4af37]/35 bg-[#fffdf8] p-2.5 sm:p-3 flex flex-col justify-between gap-2 group hover:border-[#c49a33] hover:shadow-md transition-all shadow-sm"
                      >
                        <div className="w-full flex flex-col gap-2">
                          <button
                            type="button"
                            onClick={() => openEditModal(photo)}
                            className="text-left w-full flex flex-col gap-2 cursor-pointer"
                          >
                            <div className="relative aspect-square w-full rounded-lg bg-[#081c14] overflow-hidden">
                              <img
                                src={photo.imageUrl}
                                alt={photo.altText || photo.designName}
                                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                              />
                              {photo.isPrimary && (
                                <div className="absolute top-2 left-2 bg-gradient-to-r from-[#c59e2b] to-[#e7c75c] text-[#081c14] text-[10px] font-bold px-2 py-0.5 rounded-full shadow">
                                  {t.primaryBadge}
                                </div>
                              )}
                              {!photo.isPublished && (
                                <div className="absolute top-2 right-2 bg-[#081c14]/90 border border-[#dfba53]/40 text-[#f6e7bd] text-[9px] font-semibold px-2 py-0.5 rounded-full">
                                  {t.unpublishedBadge}
                                </div>
                              )}
                            </div>
                            <div className="min-w-0 w-full">
                              <span className="text-[10px] uppercase tracking-wider text-[#9c761c] font-semibold block truncate">
                                {localizedCatName}
                              </span>
                              <h4 className="font-serif text-sm font-semibold text-[#123526] truncate mt-0.5">
                                {photo.designName}
                              </h4>
                            </div>
                          </button>

                          <PhotoCustomSetBadges
                            photoSets={photoSets}
                            onManageSets={() => openManageSetsModal(photo)}
                            t={t}
                          />
                        </div>

                        <div className="pt-2 border-t border-[#d4af37]/20 flex items-center justify-between gap-1.5">
                          <button
                            type="button"
                            onClick={() => openEditModal(photo)}
                            className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#123526] hover:text-[#9c761c] cursor-pointer"
                          >
                            <Edit2 className="w-3 h-3 shrink-0" />
                            <span>{t.editBtn}</span>
                          </button>

                          <div className="flex items-center gap-1">
                            <button
                              type="button"
                              disabled={isMutatingRecent}
                              onClick={() => handleToggleRecentVisibility(photo, true)}
                              title={
                                recentMigrationPending
                                  ? t.recentMigrationPendingNotice
                                  : t.recentRemoveBtn
                              }
                              aria-label={t.recentRemoveBtn}
                              data-testid={`recent-remove-btn-${photo.id}`}
                              className={`inline-flex items-center gap-1 rounded-md px-2 py-1 text-[10px] font-medium text-[#5b6f63] hover:text-amber-800 hover:bg-amber-50 border border-transparent hover:border-amber-200 transition-colors cursor-pointer disabled:opacity-50 ${
                                recentMigrationPending ? "opacity-65" : ""
                              }`}
                            >
                              <EyeOff className="w-3 h-3 shrink-0" />
                              <span className="hidden xl:inline">{t.recentRemoveBtn}</span>
                            </button>

                            <PhotoCardActionMenu
                              menuKey={`recent:${photo.id}`}
                              openPhotoMenuKey={openPhotoMenuKey}
                              setOpenPhotoMenuKey={setOpenPhotoMenuKey}
                              testIdPrefix="recent-photo-actions"
                              photoId={photo.id}
                              onEdit={() => openEditModal(photo)}
                              onManageSets={() => openManageSetsModal(photo)}
                              onChangeCategory={() =>
                                openEditModal(photo, { focusCategory: true })
                              }
                              onDelete={() => {
                                void openDeletePhotoModal(photo);
                              }}
                              t={t}
                            />
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </div>
        )}

        {/* ================================================================= */}
        {/* SECTION 2: JEWELLERY CATEGORIES & PHOTOGRAPHS GALLERY             */}
        {/* ================================================================= */}
        {activeTab === "categories" && !galleryLoadFailed && !(isLoadingGallery && categories.length === 0) && (
          <div className="space-y-6 animate-in fade-in duration-200">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-[#d4af37]/30">
              <div>
                <h2 className="font-serif text-2xl font-semibold text-[#123526]">
                  {t.categoriesPageTitle}
                </h2>
                <p className="text-xs text-[#5b6f63] mt-1">{t.categoriesPageSubtitle}</p>
              </div>

              <div className="flex flex-wrap items-center gap-2 sm:gap-2.5">
                <button
                  type="button"
                  onClick={() => loadGallery(true)}
                  disabled={isLoadingGallery}
                  className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-1.5 rounded-lg border border-[#d4af37]/45 bg-[#fffdf8] px-3.5 py-2 text-xs font-semibold text-[#123526] hover:border-[#c49a33] shadow-xs transition-all cursor-pointer disabled:opacity-50 whitespace-nowrap"
                >
                  <RefreshCw
                    className={`w-3.5 h-3.5 text-[#9c761c] shrink-0 ${isLoadingGallery ? "animate-spin" : ""}`}
                  />
                  <span>{t.syncBtn}</span>
                </button>
                <button
                  type="button"
                  disabled={setsMigrationPending}
                  onClick={() => openManageSetPhotosModal()}
                  className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-1.5 rounded-lg border border-[#d4af37]/55 bg-[#0d2b1f] hover:bg-[#164433] px-3.5 py-2 text-xs font-semibold text-[#dfba53] shadow-xs transition-all cursor-pointer disabled:opacity-50 whitespace-nowrap"
                >
                  <Gem className="w-3.5 h-3.5 shrink-0" />
                  <span>{t.manageSetPhotosBtn}</span>
                </button>
                <button
                  type="button"
                  disabled={categories.length === 0}
                  onClick={() => openAddModal()}
                  className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-1.5 rounded-lg bg-gradient-to-r from-[#c59e2b] via-[#dfba53] to-[#e7c75c] px-4 py-2 text-xs font-semibold uppercase tracking-wider text-[#081c14] hover:brightness-105 shadow-md transition-all cursor-pointer shrink-0 disabled:opacity-50 whitespace-nowrap"
                >
                  <Plus className="w-3.5 h-3.5 stroke-[2.5] shrink-0" />
                  <span>{t.addPhotograph}</span>
                </button>
              </div>
            </div>

            {/* Filter and Search Bar */}
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3 sm:gap-4 min-w-0">
              <div className="flex flex-wrap items-center gap-1.5 sm:gap-2 min-w-0">
                <button
                  type="button"
                  onClick={() => setSelectedCategoryId("All")}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap transition-all cursor-pointer ${
                    selectedCategoryId === "All"
                      ? "bg-gradient-to-r from-[#c59e2b] to-[#dfba53] text-[#081c14] font-semibold shadow-sm"
                      : "border border-[#d4af37]/40 bg-[#fffdf8] text-[#123526] hover:border-[#c49a33]"
                  }`}
                >
                  {t.allFilterLabel(photos.length)}
                </button>
                {categories.map((cat) => (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => setSelectedCategoryId(cat.id)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap transition-all cursor-pointer ${
                      selectedCategoryId === cat.id
                        ? "bg-gradient-to-r from-[#c59e2b] to-[#dfba53] text-[#081c14] font-semibold shadow-sm"
                        : "border border-[#d4af37]/40 bg-[#fffdf8] text-[#123526] hover:border-[#c49a33]"
                    }`}
                  >
                    {localizeCategoryName(lang, cat.slug, cat.name)} ({cat.imageCount})
                  </button>
                ))}
              </div>

              <div className="relative w-full lg:w-72 shrink-0">
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={t.searchPlaceholder}
                  className="w-full rounded-lg border border-[#d4af37]/45 bg-[#fffdf8] px-3.5 py-2 pl-9 text-xs text-[#123526] placeholder-[#7c8f84] focus:border-[#c49a33] focus:outline-none focus:ring-1 focus:ring-[#dfba53] transition-all shadow-xs"
                />
                <Search className="w-3.5 h-3.5 text-[#5b6f63] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery("")}
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#5b6f63] hover:text-[#123526]"
                  >
                    <X className="w-3 h-3" />
                  </button>
                )}
              </div>
            </div>

            {/* Empty / Grouped Gallery View */}
            {photos.length === 0 ? (
              <div className="rounded-2xl border border-dashed border-[#d4af37]/45 bg-[#fffdf8] p-12 text-center space-y-3 shadow-sm">
                <div className="mx-auto h-12 w-12 rounded-full border border-[#d4af37]/45 bg-[#0d2b1f] flex items-center justify-center text-[#dfba53]">
                  <ImageIcon className="w-5 h-5" />
                </div>
                <h4 className="font-serif text-xl text-[#123526]">
                  {t.emptyGalleryTitle}
                </h4>
                <p className="text-xs text-[#5b6f63] max-w-md mx-auto leading-relaxed">
                  {t.emptyGallerySubtitle}
                </p>
                <button
                  type="button"
                  onClick={() => openAddModal()}
                  className="mt-2 inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-[#c59e2b] via-[#dfba53] to-[#e7c75c] px-4 py-2 text-xs font-semibold uppercase tracking-wider text-[#081c14] cursor-pointer shadow-sm"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>{t.addPhotograph}</span>
                </button>
              </div>
            ) : filteredPhotos.length === 0 ? (
              <div className="rounded-2xl border border-[#d4af37]/35 bg-[#fffdf8] p-12 text-center shadow-sm">
                <div className="mx-auto h-12 w-12 rounded-full border border-[#d4af37]/40 bg-[#faf6ed] flex items-center justify-center text-[#5b6f63] mb-3">
                  <Search className="w-5 h-5" />
                </div>
                <h4 className="font-serif text-lg text-[#123526]">
                  {t.noMatchingTitle}
                </h4>
                <p className="text-xs text-[#5b6f63] mt-1 max-w-sm mx-auto">
                  {searchQuery
                    ? t.noMatchingSearch(searchQuery)
                    : t.noMatchingCategory}
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSelectedCategoryId("All");
                    setSearchQuery("");
                  }}
                  className="mt-4 inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg border border-[#d4af37]/45 bg-[#faf6ed] text-xs font-semibold text-[#123526] hover:bg-[#dfba53]/20 transition-colors cursor-pointer"
                >
                  <span>{t.showAllCategories}</span>
                </button>
              </div>
            ) : (
              <div className="space-y-10">
                {groupedCategories.map(({ category, items }) => {
                  const localizedCatName = localizeCategoryName(
                    lang,
                    category.slug,
                    category.name,
                  );
                  const localizedCatDesc = localizeCategoryDescription(
                    lang,
                    category.slug,
                    category.description,
                  );
                  return (
                    <section key={category.id} className="space-y-4">
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-[#d4af37]/30 pb-2.5 gap-2.5">
                        <div className="min-w-0">
                          <h3 className="font-serif text-xl font-semibold text-[#123526]">
                            {localizedCatName}
                          </h3>
                          <p className="text-xs text-[#5b6f63]">{localizedCatDesc}</p>
                        </div>
                        <div className="flex items-center gap-2 shrink-0 self-start sm:self-auto">
                          <span className="text-[11px] font-semibold px-3 py-1 rounded-full border border-[#d4af37]/45 bg-[#fffdf8] text-[#123526] whitespace-nowrap">
                            {t.designCountLabel(items.length)}
                          </span>
                          <button
                            type="button"
                            onClick={() => openAddModal(category.id)}
                            className="text-[11px] font-semibold px-3 py-1 rounded-lg border border-[#d4af37]/45 bg-[#0d2b1f] text-[#dfba53] hover:bg-[#164433] transition-colors cursor-pointer whitespace-nowrap"
                          >
                            {t.addShortBtn}
                          </button>
                        </div>
                      </div>

                      {items.length === 0 ? (
                        <div className="rounded-xl border border-dashed border-[#d4af37]/35 bg-[#fffdf8] px-5 py-6 text-center text-xs text-[#5b6f63]">
                          {t.noPhotosInCategory(localizedCatName)}
                        </div>
                      ) : (
                        <div className="grid gap-4 sm:gap-5 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                          {items.map((photo) => {
                            const isBusy = mutatingImageId === photo.id;
                            const photoCatLabel = localizeCategoryName(
                              lang,
                              photo.categorySlug,
                              photo.categoryName,
                            );
                            const photoSets = setsByImageId.get(photo.id) ?? [];
                            return (
                              <div
                                key={photo.id}
                                data-testid={`category-photo-card-${photo.id}`}
                                className="relative group rounded-xl border border-[#d4af37]/40 bg-[#fffdf8] flex flex-col justify-between hover:border-[#c49a33] transition-all duration-200 shadow-sm hover:shadow-md"
                              >
                                <div className="relative aspect-square w-full bg-[#081c14] overflow-hidden rounded-t-xl">
                                  <img
                                    src={photo.imageUrl}
                                    alt={photo.altText || photo.designName}
                                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                                    loading="lazy"
                                  />
                                  <div className="absolute inset-0 bg-gradient-to-t from-[#081c14]/80 via-transparent to-transparent opacity-70" />

                                  {/* Top Badges */}
                                  <div className="absolute top-2.5 left-2.5 right-2.5 flex flex-wrap items-center justify-between gap-1.5">
                                    {photo.isPrimary ? (
                                      <span className="inline-flex items-center gap-1 rounded-full bg-gradient-to-r from-[#c59e2b] via-[#dfba53] to-[#e7c75c] px-2.5 py-0.5 text-[10px] font-bold text-[#081c14] shadow-sm">
                                        <Star className="w-2.5 h-2.5 fill-current" />
                                        {t.primaryBadge}
                                      </span>
                                    ) : (
                                      <button
                                        type="button"
                                        disabled={isBusy || !photo.isPublished}
                                        onClick={() => handleSetPrimary(photo)}
                                        title={
                                          photo.isPublished
                                            ? t.setPrimaryTooltip(photoCatLabel)
                                            : t.publishFirstTooltip
                                        }
                                        className="inline-flex items-center gap-1 rounded-full bg-[#081c14]/90 hover:bg-[#dfba53] text-[#faf6ed] hover:text-[#081c14] border border-[#dfba53]/45 px-2.5 py-0.5 text-[10px] font-medium transition-colors cursor-pointer disabled:opacity-45 disabled:cursor-not-allowed"
                                      >
                                        <Star className="w-2.5 h-2.5" />
                                        <span>{t.setPrimaryBtn}</span>
                                      </button>
                                    )}

                                    <span
                                      className={`text-[10px] font-medium px-2 py-0.5 rounded-full border backdrop-blur-sm ${
                                        photo.isPublished
                                          ? "bg-emerald-950/85 text-emerald-200 border-emerald-400/45"
                                          : "bg-[#081c14]/85 text-[#c9d7ce] border-[#dfba53]/30"
                                      }`}
                                    >
                                      {photo.isPublished ? t.publishedBadge : t.unpublishedBadge}
                                    </span>
                                  </div>

                                  <div className="absolute bottom-2.5 left-2.5 right-2.5 flex items-center justify-between gap-1.5 text-[10px] text-[#f6e7bd]">
                                    <span className="uppercase tracking-wider px-2 py-0.5 rounded bg-[#081c14]/80 border border-[#dfba53]/30 truncate max-w-[60%]">
                                      {photoCatLabel}
                                    </span>
                                    <span className="px-2 py-0.5 rounded bg-[#081c14]/80 border border-[#dfba53]/30 text-[#d8e3dd] shrink-0">
                                      {t.orderLabel(photo.sortOrder)}
                                    </span>
                                  </div>
                                </div>

                                <div className="p-3.5 sm:p-4 flex-1 flex flex-col justify-between space-y-3">
                                  <div>
                                    <h4 className="font-serif text-base font-semibold text-[#123526] group-hover:text-[#9c761c] transition-colors line-clamp-1">
                                      {photo.designName}
                                    </h4>
                                    <p className="mt-1 text-xs text-[#5b6f63] line-clamp-2 leading-relaxed">
                                      {photo.description || t.noDescriptionProvided}
                                    </p>
                                    <PhotoCustomSetBadges
                                      photoSets={photoSets}
                                      onManageSets={() => openManageSetsModal(photo)}
                                      t={t}
                                    />
                                  </div>

                                  {/* Management Actions */}
                                  <div className="pt-3 border-t border-[#d4af37]/25 space-y-2">
                                    <div className="flex items-center gap-1.5">
                                      <button
                                        type="button"
                                        disabled={isBusy}
                                        onClick={() => openEditModal(photo)}
                                        className="flex-1 min-w-0 inline-flex items-center justify-center gap-1 rounded-lg border border-[#d4af37]/45 bg-[#faf6ed] hover:bg-[#0d2b1f] px-2 py-2 text-[11px] font-semibold text-[#123526] hover:text-[#faf6ed] transition-colors cursor-pointer disabled:opacity-50"
                                      >
                                        <Edit2 className="w-3 h-3 text-[#9c761c] shrink-0" />
                                        <span className="truncate">{t.editBtn}</span>
                                      </button>
                                      <button
                                        type="button"
                                        disabled={isBusy}
                                        onClick={() => openReplaceModal(photo)}
                                        className="flex-1 min-w-0 inline-flex items-center justify-center gap-1 rounded-lg border border-[#d4af37]/45 bg-[#faf6ed] hover:bg-[#0d2b1f] px-2 py-2 text-[11px] font-semibold text-[#123526] hover:text-[#faf6ed] transition-colors cursor-pointer disabled:opacity-50"
                                      >
                                        <Upload className="w-3 h-3 text-[#9c761c] shrink-0" />
                                        <span className="truncate">{t.replaceBtn}</span>
                                      </button>
                                      <PhotoCardActionMenu
                                        menuKey={`cat:${photo.id}`}
                                        openPhotoMenuKey={openPhotoMenuKey}
                                        setOpenPhotoMenuKey={setOpenPhotoMenuKey}
                                        disabled={isBusy}
                                        testIdPrefix="cat-photo-actions"
                                        photoId={photo.id}
                                        onEdit={() => openEditModal(photo)}
                                        onManageSets={() => openManageSetsModal(photo)}
                                        onChangeCategory={() =>
                                          openEditModal(photo, { focusCategory: true })
                                        }
                                        onDelete={() => {
                                          void openDeletePhotoModal(photo);
                                        }}
                                        t={t}
                                      />
                                    </div>

                                    <button
                                      type="button"
                                      disabled={isBusy}
                                      onClick={() => handleTogglePublish(photo)}
                                      className="w-full inline-flex items-center justify-center gap-1.5 rounded-lg border border-[#d4af37]/35 bg-[#0d2b1f] hover:bg-[#164433] py-2 text-[11px] font-medium text-[#faf6ed] transition-colors cursor-pointer disabled:opacity-50"
                                    >
                                      <Globe className="w-3 h-3 text-[#dfba53] shrink-0" />
                                      <span>
                                        {isBusy
                                          ? t.updatingBtn
                                          : photo.isPublished
                                            ? t.unpublishBtn
                                            : t.publishBtn}
                                      </span>
                                    </button>
                                  </div>
                                </div>
                              </div>
                            );
                          })}
                        </div>
                      )}
                    </section>
                  );
                })}
              </div>
            )}
          </div>
        )}

        {/* ================================================================= */}
        {/* SECTION 3: CUSTOM JEWELLERY SETS MANAGEMENT                       */}
        {/* ================================================================= */}
        {activeTab === "sets" && !galleryLoadFailed && !(isLoadingGallery && categories.length === 0) && (
          <div className="space-y-6 animate-in fade-in duration-200">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-[#d4af37]/30">
              <div>
                <h2 className="font-serif text-2xl font-semibold text-[#123526]">
                  {t.setsPageTitle}
                </h2>
                <p className="text-xs text-[#5b6f63] mt-1">{t.setsPageSubtitle}</p>
              </div>

              <div className="flex flex-wrap items-center gap-2 sm:gap-2.5">
                <button
                  type="button"
                  onClick={() => loadGallery(true)}
                  disabled={isLoadingGallery}
                  className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-1.5 rounded-lg border border-[#d4af37]/45 bg-[#fffdf8] px-3.5 py-2 text-xs font-semibold text-[#123526] hover:border-[#c49a33] shadow-xs transition-all cursor-pointer disabled:opacity-50 whitespace-nowrap"
                >
                  <RefreshCw
                    className={`w-3.5 h-3.5 text-[#9c761c] shrink-0 ${isLoadingGallery ? "animate-spin" : ""}`}
                  />
                  <span>{t.syncBtn}</span>
                </button>
                <button
                  type="button"
                  disabled={setsMigrationPending}
                  onClick={() => openManageSetPhotosModal()}
                  className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-1.5 rounded-lg border border-[#d4af37]/60 bg-[#0d2b1f] hover:bg-[#164433] px-4 py-2 text-xs font-semibold uppercase tracking-wider text-[#dfba53] shadow-xs transition-all cursor-pointer shrink-0 disabled:opacity-50 whitespace-nowrap"
                >
                  <Images className="w-3.5 h-3.5 shrink-0" />
                  <span>{t.manageSetPhotosBtn}</span>
                </button>
                <button
                  type="button"
                  disabled={setsMigrationPending}
                  onClick={openCreateSetModal}
                  className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-1.5 rounded-lg bg-gradient-to-r from-[#c59e2b] via-[#dfba53] to-[#e7c75c] px-4 py-2 text-xs font-semibold uppercase tracking-wider text-[#081c14] hover:brightness-105 shadow-md transition-all cursor-pointer shrink-0 disabled:opacity-50 whitespace-nowrap"
                >
                  <Plus className="w-3.5 h-3.5 stroke-[2.5] shrink-0" />
                  <span>{t.createNewSetBtn}</span>
                </button>
              </div>
            </div>

            {setsLoadFailed ? (
              <div className="rounded-2xl border border-red-300 bg-red-50 p-8 text-center space-y-4 shadow-sm">
                <div className="mx-auto h-11 w-11 rounded-full border border-red-300 bg-white flex items-center justify-center text-red-600">
                  <AlertCircle className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-serif text-lg font-semibold text-red-900">
                    {t.setsUnavailableTitle}
                  </h4>
                  <p className="text-xs text-red-700 mt-1 max-w-md mx-auto">
                    {t.setsUnavailableDesc}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => loadGallery(true)}
                  className="inline-flex items-center gap-2 rounded-lg border border-red-300 bg-white hover:bg-red-100 px-4 py-2 text-xs font-semibold text-red-800 transition-colors cursor-pointer"
                >
                  <RefreshCw className="w-3.5 h-3.5" />
                  <span>{t.retryLoading}</span>
                </button>
              </div>
            ) : sets.length === 0 ? (
              <div className="rounded-2xl border border-dashed border-[#d4af37]/45 bg-[#fffdf8] p-8 sm:p-12 text-center space-y-3 shadow-sm">
                <div className="mx-auto h-12 w-12 rounded-full border border-[#d4af37]/45 bg-[#0d2b1f] flex items-center justify-center text-[#dfba53]">
                  <Gem className="w-5 h-5" />
                </div>
                <h4 className="font-serif text-xl text-[#123526]">
                  {t.noSetsYetTitle}
                </h4>
                <p className="text-xs text-[#5b6f63] max-w-md mx-auto leading-relaxed">
                  {t.noSetsYetSubtitle}
                </p>
                <button
                  type="button"
                  disabled={setsMigrationPending}
                  onClick={openCreateSetModal}
                  className="mt-2 inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-[#c59e2b] via-[#dfba53] to-[#e7c75c] px-4 py-2 text-xs font-semibold uppercase tracking-wider text-[#081c14] cursor-pointer shadow-sm disabled:opacity-50"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>{t.createFirstSetBtn}</span>
                </button>
              </div>
            ) : (
              <div className="grid gap-4 sm:gap-5 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
                {sets.map((set) => renderCustomSetCard(set))}
              </div>
            )}
          </div>
        )}
      </main>

      {/* =================================================================== */}
      {/* MODAL 1: ADD PHOTOGRAPH                                             */}
      {/* =================================================================== */}
      {addModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/75 backdrop-blur-sm animate-in fade-in duration-150">
          <div className="relative w-full max-w-lg rounded-2xl border border-[#dfba53]/50 bg-gradient-to-b from-[#133c2d] to-[#081c14] p-4 sm:p-8 shadow-2xl max-h-[92vh] overflow-y-auto text-[#faf6ed]">
            <div className="flex items-start justify-between gap-3 pb-4 border-b border-[#dfba53]/20">
              <div className="min-w-0">
                <h3 className="font-serif text-xl font-semibold text-[#faf6ed]">
                  {t.addModalTitle}
                </h3>
                <p className="text-xs text-[#b8c9bf] mt-0.5">{t.addModalSubtitle}</p>
              </div>
              <button
                type="button"
                disabled={Boolean(addStatusStage)}
                onClick={closeAddModal}
                className="p-1 text-[#b8c9bf] hover:text-[#faf6ed] transition-colors disabled:opacity-40 cursor-pointer shrink-0"
                aria-label={t.cancelBtn}
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSubmitAdd} className="mt-5 space-y-4">
              {/* Image Picker */}
              <div>
                <label className="block text-[11px] font-medium uppercase tracking-wider text-[#dfba53] mb-2">
                  {t.addModalImageLabel}
                </label>
                {addForm.previewUrl ? (
                  <div className="space-y-2">
                    <div className="relative aspect-video rounded-xl border border-[#dfba53]/40 bg-[#061710] overflow-hidden">
                      <img
                        src={addForm.previewUrl}
                        alt={addForm.designName || t.addModalTitle}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="flex items-center justify-end gap-2">
                      <button
                        type="button"
                        disabled={Boolean(addStatusStage)}
                        onClick={() => addFileInputRef.current?.click()}
                        className="px-3 py-1.5 rounded-lg bg-[#dfba53] text-[#081c14] text-xs font-semibold cursor-pointer disabled:opacity-50"
                      >
                        {t.changeFile}
                      </button>
                      <button
                        type="button"
                        disabled={Boolean(addStatusStage)}
                        onClick={() => {
                          if (addForm.previewUrl) URL.revokeObjectURL(addForm.previewUrl);
                          if (addFileInputRef.current) addFileInputRef.current.value = "";
                          setAddForm((prev) => ({ ...prev, previewUrl: "", file: null }));
                        }}
                        className="px-3 py-1.5 rounded-lg bg-red-900/85 hover:bg-red-800 text-white text-xs font-semibold cursor-pointer disabled:opacity-50"
                      >
                        {t.removeFile}
                      </button>
                    </div>
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={() => addFileInputRef.current?.click()}
                    className="w-full border-2 border-dashed border-[#dfba53]/35 hover:border-[#dfba53]/75 rounded-xl p-6 sm:p-7 text-center bg-[#061710]/60 hover:bg-[#0c271d]/80 transition-all cursor-pointer block"
                  >
                    <Upload className="w-7 h-7 text-[#dfba53] mx-auto mb-2 opacity-90" />
                    <span className="text-xs text-[#faf6ed] font-medium block">
                      {t.clickToSelectPhoto}
                    </span>
                    <span className="text-[10px] text-[#9eb2a7] block mt-1">
                      {t.fileFormatsHint}
                    </span>
                  </button>
                )}
                <input
                  ref={addFileInputRef}
                  type="file"
                  accept="image/jpeg,image/png,image/webp"
                  onChange={handleAddFileChange}
                  className="hidden"
                />
              </div>

              {/* Category & Display Order */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="sm:col-span-2">
                  <label className="block text-[11px] font-medium uppercase tracking-wider text-[#dfba53] mb-1.5">
                    {t.categoryLabel}
                  </label>
                  <select
                    value={addForm.categoryId}
                    onChange={(e) => setAddForm({ ...addForm, categoryId: e.target.value })}
                    required
                    disabled={Boolean(addStatusStage)}
                    className="w-full rounded-lg border border-[#dfba53]/35 bg-[#061710] px-3.5 py-2.5 text-xs text-[#faf6ed] focus:border-[#dfba53] focus:outline-none"
                  >
                    {categories.map((cat) => (
                      <option key={cat.id} value={cat.id}>
                        {localizeCategoryName(lang, cat.slug, cat.name)}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-[11px] font-medium uppercase tracking-wider text-[#dfba53] mb-1.5">
                    {t.displayOrderLabel}
                  </label>
                  <input
                    type="number"
                    min={0}
                    value={addForm.sortOrder}
                    onChange={(e) =>
                      setAddForm({ ...addForm, sortOrder: Number(e.target.value) || 0 })
                    }
                    disabled={Boolean(addStatusStage)}
                    className="w-full rounded-lg border border-[#dfba53]/35 bg-[#061710] px-3 py-2.5 text-xs text-[#faf6ed] focus:border-[#dfba53] focus:outline-none"
                  />
                </div>
              </div>

              {/* Design Name */}
              <div>
                <label className="block text-[11px] font-medium uppercase tracking-wider text-[#dfba53] mb-1.5">
                  {t.designNameReqLabel}
                </label>
                <input
                  type="text"
                  value={addForm.designName}
                  onChange={(e) => setAddForm({ ...addForm, designName: e.target.value })}
                  placeholder={t.designNamePlaceholder}
                  required
                  disabled={Boolean(addStatusStage)}
                  className="w-full rounded-lg border border-[#dfba53]/35 bg-[#061710] px-3.5 py-2.5 text-xs text-[#faf6ed] placeholder-[#7f9689] focus:border-[#dfba53] focus:outline-none"
                />
              </div>

              {/* Description */}
              <div>
                <label className="block text-[11px] font-medium uppercase tracking-wider text-[#dfba53] mb-1.5">
                  {t.descriptionOptLabel}
                </label>
                <textarea
                  value={addForm.description}
                  onChange={(e) => setAddForm({ ...addForm, description: e.target.value })}
                  placeholder={t.descriptionPlaceholder}
                  rows={2}
                  disabled={Boolean(addStatusStage)}
                  className="w-full rounded-lg border border-[#dfba53]/35 bg-[#061710] p-3 text-xs text-[#faf6ed] placeholder-[#7f9689] focus:border-[#dfba53] focus:outline-none"
                />
              </div>

              {/* Alt Text */}
              <div>
                <label className="block text-[11px] font-medium uppercase tracking-wider text-[#dfba53] mb-1.5">
                  {t.altTextOptLabel}
                </label>
                <input
                  type="text"
                  value={addForm.altText}
                  onChange={(e) => setAddForm({ ...addForm, altText: e.target.value })}
                  placeholder={t.altTextPlaceholder}
                  disabled={Boolean(addStatusStage)}
                  className="w-full rounded-lg border border-[#dfba53]/35 bg-[#061710] px-3.5 py-2.5 text-xs text-[#faf6ed] placeholder-[#7f9689] focus:border-[#dfba53] focus:outline-none"
                />
              </div>

              {/* Publish & Primary Toggles */}
              <div className="space-y-2.5 pt-1">
                <label className="flex items-center gap-2 text-xs text-[#faf6ed] cursor-pointer">
                  <input
                    type="checkbox"
                    checked={addForm.isPublished}
                    disabled={Boolean(addStatusStage)}
                    onChange={(e) => {
                      const nextPublished = e.target.checked;
                      setAddForm({
                        ...addForm,
                        isPublished: nextPublished,
                        isPrimary: nextPublished ? addForm.isPrimary : false,
                      });
                    }}
                    className="rounded border-[#dfba53]/45 bg-[#061710] text-[#dfba53]"
                  />
                  <span>{t.publishImmediately}</span>
                </label>

                <label
                  className={`flex items-center gap-2 text-xs ${
                    addForm.isPublished ? "text-[#faf6ed] cursor-pointer" : "text-[#7f9689]"
                  }`}
                >
                  <input
                    type="checkbox"
                    checked={addForm.isPrimary}
                    disabled={!addForm.isPublished || Boolean(addStatusStage)}
                    onChange={(e) => setAddForm({ ...addForm, isPrimary: e.target.checked })}
                    className="rounded border-[#dfba53]/45 bg-[#061710] text-[#dfba53]"
                  />
                  <span>{t.setAsPrimaryCategory}</span>
                </label>
              </div>

              {addFormError && (
                <div className="flex items-center gap-2 rounded-lg border border-red-400/40 bg-red-950/60 p-3 text-xs text-red-100">
                  <AlertCircle className="w-4 h-4 text-red-300 shrink-0" />
                  <span>{addFormError}</span>
                </div>
              )}

              <div className="flex items-center justify-end gap-3 pt-4 border-t border-[#dfba53]/20">
                <button
                  type="button"
                  disabled={Boolean(addStatusStage)}
                  onClick={closeAddModal}
                  className="px-4 py-2 rounded-lg border border-[#dfba53]/30 text-xs text-[#c9d7ce] hover:text-[#faf6ed] transition-colors cursor-pointer disabled:opacity-40"
                >
                  {t.cancelBtn}
                </button>
                <button
                  type="submit"
                  disabled={Boolean(addStatusStage)}
                  className="px-5 py-2 rounded-lg bg-gradient-to-r from-[#c59e2b] via-[#dfba53] to-[#e7c75c] text-xs font-semibold uppercase tracking-wider text-[#081c14] hover:brightness-105 transition-all cursor-pointer shadow-md disabled:opacity-60"
                >
                  {addButtonLabel}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* =================================================================== */}
      {/* MODAL 2: EDIT PHOTOGRAPH METADATA                                   */}
      {/* =================================================================== */}
      {editingPhoto && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/75 backdrop-blur-sm animate-in fade-in duration-150">
          <div className="relative w-full max-w-lg rounded-2xl border border-[#dfba53]/50 bg-gradient-to-b from-[#133c2d] to-[#081c14] p-4 sm:p-8 shadow-2xl max-h-[92vh] overflow-y-auto text-[#faf6ed]">
            <div className="flex items-start justify-between gap-3 pb-4 border-b border-[#dfba53]/20">
              <div className="min-w-0">
                <h3 className="font-serif text-xl font-semibold text-[#faf6ed]">
                  {t.editModalTitle}
                </h3>
                <p className="text-xs text-[#b8c9bf] mt-0.5">{t.editModalSubtitle}</p>
              </div>
              <button
                type="button"
                disabled={isSavingEdit}
                onClick={() => setEditingPhoto(null)}
                className="p-1 text-[#b8c9bf] hover:text-[#faf6ed] transition-colors cursor-pointer shrink-0"
                aria-label={t.cancelBtn}
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSubmitEdit} className="mt-5 space-y-4">
              <div className="flex items-center gap-4 p-3 rounded-xl border border-[#dfba53]/30 bg-[#061710]">
                <img
                  src={editingPhoto.imageUrl}
                  alt={editingPhoto.altText || editingPhoto.designName}
                  className="h-16 w-16 rounded-lg object-cover shrink-0 border border-[#dfba53]/30"
                />
                <div className="min-w-0">
                  <span className="text-[10px] uppercase tracking-wider text-[#b8c9bf] block">
                    {t.currentFileLabel}
                  </span>
                  <span className="text-xs text-[#faf6ed] font-medium truncate block mt-0.5">
                    {editingPhoto.storagePath}
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="sm:col-span-2">
                  <label className="block text-[11px] font-medium uppercase tracking-wider text-[#dfba53] mb-1.5">
                    {t.categoryShortLabel}
                  </label>
                  <select
                    ref={editCategorySelectRef}
                    value={editForm.categoryId}
                    onChange={(e) => {
                      setEditForm({ ...editForm, categoryId: e.target.value });
                      setConfirmCategoryChange(false);
                      setEditFormError(null);
                    }}
                    disabled={isSavingEdit}
                    className={`w-full rounded-lg border bg-[#061710] px-3.5 py-2.5 text-xs text-[#faf6ed] focus:border-[#dfba53] focus:outline-none ${
                      focusEditCategory ? "border-[#dfba53] ring-1 ring-[#dfba53]/50" : "border-[#dfba53]/35"
                    }`}
                  >
                    {categories.map((cat) => (
                      <option key={cat.id} value={cat.id}>
                        {localizeCategoryName(lang, cat.slug, cat.name)}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-[11px] font-medium uppercase tracking-wider text-[#dfba53] mb-1.5">
                    {t.displayOrderLabel}
                  </label>
                  <input
                    type="number"
                    min={0}
                    value={editForm.sortOrder}
                    onChange={(e) =>
                      setEditForm({ ...editForm, sortOrder: Number(e.target.value) || 0 })
                    }
                    disabled={isSavingEdit}
                    className="w-full rounded-lg border border-[#dfba53]/35 bg-[#061710] px-3 py-2.5 text-xs text-[#faf6ed] focus:border-[#dfba53] focus:outline-none"
                  />
                </div>
              </div>

              {editForm.categoryId !== editingPhoto.categoryId && (() => {
                const targetCategory = categories.find((c) => c.id === editForm.categoryId);
                const fromCatLabel = localizeCategoryName(
                  lang,
                  editingPhoto.categorySlug,
                  editingPhoto.categoryName,
                );
                const toCatLabel = targetCategory
                  ? localizeCategoryName(lang, targetCategory.slug, targetCategory.name)
                  : "";
                return (
                  <div className="rounded-xl border border-amber-400/50 bg-amber-950/60 p-3 text-xs text-amber-100 space-y-2.5">
                    <div className="flex items-start gap-2">
                      <AlertTriangle className="w-4 h-4 text-amber-300 shrink-0 mt-0.5" />
                      <p className="leading-relaxed">
                        {t.confirmCategoryChangeWarning(fromCatLabel, toCatLabel)}
                      </p>
                    </div>
                    <label className="flex items-center gap-2 text-xs font-medium text-[#faf6ed] cursor-pointer">
                      <input
                        type="checkbox"
                        checked={confirmCategoryChange}
                        disabled={isSavingEdit}
                        onChange={(e) => {
                          setConfirmCategoryChange(e.target.checked);
                          if (e.target.checked) setEditFormError(null);
                        }}
                        className="rounded border-amber-400/60 bg-[#061710] text-[#dfba53]"
                      />
                      <span>{t.confirmCategoryChangeCheckbox}</span>
                    </label>
                  </div>
                );
              })()}

              <div>
                <label className="block text-[11px] font-medium uppercase tracking-wider text-[#dfba53] mb-1.5">
                  {t.designNameLabel}
                </label>
                <input
                  type="text"
                  value={editForm.designName}
                  onChange={(e) => setEditForm({ ...editForm, designName: e.target.value })}
                  required
                  disabled={isSavingEdit}
                  className="w-full rounded-lg border border-[#dfba53]/35 bg-[#061710] px-3.5 py-2.5 text-xs text-[#faf6ed] focus:border-[#dfba53] focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-[11px] font-medium uppercase tracking-wider text-[#dfba53] mb-1.5">
                  {t.descriptionLabel}
                </label>
                <textarea
                  value={editForm.description}
                  onChange={(e) => setEditForm({ ...editForm, description: e.target.value })}
                  rows={3}
                  disabled={isSavingEdit}
                  className="w-full rounded-lg border border-[#dfba53]/35 bg-[#061710] p-3 text-xs text-[#faf6ed] focus:border-[#dfba53] focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-[11px] font-medium uppercase tracking-wider text-[#dfba53] mb-1.5">
                  {t.altTextLabel}
                </label>
                <input
                  type="text"
                  value={editForm.altText}
                  onChange={(e) => setEditForm({ ...editForm, altText: e.target.value })}
                  disabled={isSavingEdit}
                  className="w-full rounded-lg border border-[#dfba53]/35 bg-[#061710] px-3.5 py-2.5 text-xs text-[#faf6ed] focus:border-[#dfba53] focus:outline-none"
                />
              </div>

              <label className="flex items-center gap-2 text-xs text-[#faf6ed] cursor-pointer pt-1">
                <input
                  type="checkbox"
                  checked={editForm.isPublished}
                  disabled={isSavingEdit}
                  onChange={(e) => setEditForm({ ...editForm, isPublished: e.target.checked })}
                  className="rounded border-[#dfba53]/45 bg-[#061710] text-[#dfba53]"
                />
                <span>{t.publishedInShowcaseLabel}</span>
              </label>

              {editFormError && (
                <div className="flex items-center gap-2 rounded-lg border border-red-400/40 bg-red-950/60 p-3 text-xs text-red-100">
                  <AlertCircle className="w-4 h-4 text-red-300 shrink-0" />
                  <span>{editFormError}</span>
                </div>
              )}

              <div className="flex items-center justify-end gap-3 pt-4 border-t border-[#dfba53]/20">
                <button
                  type="button"
                  disabled={isSavingEdit}
                  onClick={() => setEditingPhoto(null)}
                  className="px-4 py-2 rounded-lg border border-[#dfba53]/30 text-xs text-[#c9d7ce] hover:text-[#faf6ed] transition-colors cursor-pointer"
                >
                  {t.cancelBtn}
                </button>
                <button
                  type="submit"
                  disabled={isSavingEdit}
                  className="px-5 py-2 rounded-lg bg-gradient-to-r from-[#c59e2b] via-[#dfba53] to-[#e7c75c] text-xs font-semibold uppercase tracking-wider text-[#081c14] hover:brightness-105 transition-all cursor-pointer shadow-md disabled:opacity-60"
                >
                  {isSavingEdit ? t.savingBtn : t.saveChangesBtn}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* =================================================================== */}
      {/* MODAL 3: REPLACE IMAGE FILE                                         */}
      {/* =================================================================== */}
      {replacingPhoto && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/75 backdrop-blur-sm animate-in fade-in duration-150">
          <div className="relative w-full max-w-lg rounded-2xl border border-[#dfba53]/50 bg-gradient-to-b from-[#133c2d] to-[#081c14] p-4 sm:p-8 shadow-2xl max-h-[92vh] overflow-y-auto text-[#faf6ed]">
            <div className="flex items-start justify-between gap-3 pb-4 border-b border-[#dfba53]/20">
              <div className="min-w-0">
                <h3 className="font-serif text-xl font-semibold text-[#faf6ed]">
                  {t.replaceModalTitle}
                </h3>
                <p className="text-xs text-[#b8c9bf] mt-0.5">
                  {t.replaceModalSubtitlePrefix}{" "}
                  <strong>{replacingPhoto.designName}</strong>
                  {t.replaceModalSubtitleSuffix}
                </p>
              </div>
              <button
                type="button"
                disabled={Boolean(replaceStatusStage)}
                onClick={closeReplaceModal}
                className="p-1 text-[#b8c9bf] hover:text-[#faf6ed] transition-colors disabled:opacity-40 cursor-pointer shrink-0"
                aria-label={t.cancelBtn}
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSubmitReplace} className="mt-5 space-y-5">
              <div className="grid grid-cols-2 gap-3 sm:gap-4">
                <div>
                  <span className="text-[10px] uppercase tracking-wider text-[#b8c9bf] block mb-2">
                    {t.currentPhotographLabel}
                  </span>
                  <div className="aspect-square rounded-xl border border-[#dfba53]/30 bg-[#061710] overflow-hidden">
                    <img
                      src={replacingPhoto.imageUrl}
                      alt={replacingPhoto.designName}
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>

                <div>
                  <span className="text-[10px] uppercase tracking-wider text-[#dfba53] block mb-2">
                    {t.newReplacementLabel}
                  </span>
                  {replaceForm.previewUrl ? (
                    <div className="space-y-2">
                      <button
                        type="button"
                        disabled={Boolean(replaceStatusStage)}
                        onClick={() => replaceFileInputRef.current?.click()}
                        className="aspect-square w-full rounded-xl border border-[#dfba53]/60 bg-[#061710] overflow-hidden cursor-pointer relative group block"
                      >
                        <img
                          src={replaceForm.previewUrl}
                          alt={replacingPhoto.designName}
                          className="w-full h-full object-cover"
                        />
                      </button>
                      <button
                        type="button"
                        disabled={Boolean(replaceStatusStage)}
                        onClick={() => replaceFileInputRef.current?.click()}
                        className="w-full py-1.5 px-2 rounded-lg bg-[#dfba53]/20 border border-[#dfba53]/45 text-[11px] font-semibold text-[#dfba53] hover:bg-[#dfba53] hover:text-[#081c14] transition-colors cursor-pointer"
                      >
                        {t.chooseDifferentFile}
                      </button>
                    </div>
                  ) : (
                    <button
                      type="button"
                      onClick={() => replaceFileInputRef.current?.click()}
                      className="aspect-square w-full rounded-xl border-2 border-dashed border-[#dfba53]/35 hover:border-[#dfba53]/75 bg-[#061710]/60 flex flex-col items-center justify-center text-center p-3 sm:p-4 cursor-pointer transition-colors"
                    >
                      <Upload className="w-6 h-6 text-[#dfba53] mb-2" />
                      <span className="text-xs text-[#faf6ed] font-medium">
                        {t.selectNewImage}
                      </span>
                      <span className="text-[10px] text-[#9eb2a7] mt-1">
                        {t.formatsShortHint}
                      </span>
                    </button>
                  )}
                  <input
                    ref={replaceFileInputRef}
                    type="file"
                    accept="image/jpeg,image/png,image/webp"
                    onChange={handleReplaceFileChange}
                    className="hidden"
                  />
                </div>
              </div>

              {replaceFormError && (
                <div className="flex items-center gap-2 rounded-lg border border-red-400/40 bg-red-950/60 p-3 text-xs text-red-100">
                  <AlertCircle className="w-4 h-4 text-red-300 shrink-0" />
                  <span>{replaceFormError}</span>
                </div>
              )}

              <div className="flex items-center justify-end gap-3 pt-4 border-t border-[#dfba53]/20">
                <button
                  type="button"
                  disabled={Boolean(replaceStatusStage)}
                  onClick={closeReplaceModal}
                  className="px-4 py-2 rounded-lg border border-[#dfba53]/30 text-xs text-[#c9d7ce] hover:text-[#faf6ed] transition-colors cursor-pointer disabled:opacity-40"
                >
                  {t.cancelBtn}
                </button>
                <button
                  type="submit"
                  disabled={Boolean(replaceStatusStage)}
                  className="px-5 py-2 rounded-lg bg-gradient-to-r from-[#c59e2b] via-[#dfba53] to-[#e7c75c] text-xs font-semibold uppercase tracking-wider text-[#081c14] hover:brightness-105 transition-all cursor-pointer shadow-md disabled:opacity-60"
                >
                  {replaceButtonLabel}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* =================================================================== */}
      {/* MODAL 4: DELETE CONFIRMATION                                        */}
      {/* =================================================================== */}
      {deletingPhoto && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/75 backdrop-blur-sm animate-in fade-in duration-150">
          <div className="relative w-full max-w-md rounded-2xl border border-red-500/40 bg-gradient-to-b from-[#230b0b] to-[#120505] p-5 sm:p-6 shadow-2xl max-h-[92vh] overflow-y-auto text-[#faf6ed]">
            <div className="flex items-center gap-3 text-red-300 mb-4">
              <div className="p-2 rounded-full bg-red-950/70 border border-red-500/40">
                <Trash2 className="w-5 h-5 text-red-400" />
              </div>
              <div>
                <h3 className="font-serif text-lg font-semibold text-[#faf6ed]">
                  {t.deleteModalTitle}
                </h3>
                <span className="text-[11px] text-red-200/80">{t.deleteModalSubtitle}</span>
              </div>
            </div>

            <div className="bg-[#090202] rounded-xl border border-red-500/25 p-3.5 flex items-center gap-3.5 mb-4">
              <div className="h-16 w-16 rounded-lg bg-[#061710] overflow-hidden shrink-0 border border-[#dfba53]/30">
                <img
                  src={deletingPhoto.imageUrl}
                  alt={deletingPhoto.designName}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="flex-1 min-w-0">
                <span className="text-[10px] uppercase tracking-wider text-[#b8c9bf] block">
                  {localizeCategoryName(
                    lang,
                    deletingPhoto.categorySlug,
                    deletingPhoto.categoryName,
                  )}
                </span>
                <h4 className="font-serif text-sm font-semibold text-[#faf6ed] truncate mt-0.5">
                  {deletingPhoto.designName}
                </h4>
                {deletingPhoto.isPrimary && (
                  <span className="inline-block mt-1 text-[9px] font-semibold text-[#dfba53]">
                    {t.deletePrimaryWarning}
                  </span>
                )}
              </div>
            </div>

            <p className="text-xs text-[#d6c9c9] leading-relaxed mb-2">
              {t.deleteConfirmQuestion}
            </p>
            <p className="text-[11px] text-[#b8c9bf] leading-relaxed mb-4">
              {t.deleteConsequencesNote}
            </p>

            {isCheckingDeleteRefs && (
              <div className="flex items-center gap-2 rounded-lg border border-[#dfba53]/35 bg-[#081c14]/70 p-3 text-xs text-[#f6e7bd] mb-4">
                <RefreshCw className="w-3.5 h-3.5 animate-spin shrink-0 text-[#dfba53]" />
                <span>{t.deleteCheckingUsageText}</span>
              </div>
            )}

            {deleteSetRefs.length > 0 && (
              <div className="flex items-start gap-2.5 rounded-lg border border-amber-400/50 bg-amber-950/70 p-3 text-xs text-amber-100 mb-4">
                <AlertTriangle className="w-4 h-4 text-amber-300 shrink-0 mt-0.5" />
                <span>{t.deleteAffectedSetsWarning(deleteSetRefs.join(", "))}</span>
              </div>
            )}

            {deleteError && (
              <div className="flex items-center gap-2 rounded-lg border border-red-400/40 bg-red-950/60 p-3 text-xs text-red-100 mb-4">
                <AlertCircle className="w-4 h-4 text-red-300 shrink-0" />
                <span>{deleteError}</span>
              </div>
            )}

            <div className="flex items-center justify-end gap-3 pt-3 border-t border-red-500/25">
              <button
                type="button"
                disabled={isDeleting}
                onClick={() => {
                  setDeletingPhoto(null);
                  setDeleteSetRefs([]);
                }}
                className="px-4 py-2 rounded-lg border border-[#dfba53]/30 text-xs text-[#d6c9c9] hover:text-[#faf6ed] transition-colors cursor-pointer"
              >
                {t.cancelBtn}
              </button>
              <button
                type="button"
                disabled={isDeleting || isCheckingDeleteRefs}
                onClick={handleConfirmDelete}
                className="px-5 py-2 rounded-lg bg-red-700 hover:bg-red-600 text-white text-xs font-semibold uppercase tracking-wider border border-red-400/40 transition-all cursor-pointer shadow-md disabled:opacity-50"
              >
                {isDeleting ? t.deletingBtn : t.confirmPermanentDeleteBtn}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* =================================================================== */}
      {/* MODAL 4B: MANAGE CUSTOM SET MEMBERSHIP FOR A PHOTOGRAPH             */}
      {/* =================================================================== */}
      {managingSetsPhoto && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/75 backdrop-blur-sm animate-in fade-in duration-150">
          <div className="relative w-full max-w-lg rounded-2xl border border-[#dfba53]/50 bg-gradient-to-b from-[#133c2d] to-[#081c14] p-4 sm:p-7 shadow-2xl max-h-[92vh] overflow-y-auto text-[#faf6ed]">
            <div className="flex items-start justify-between gap-3 pb-4 border-b border-[#dfba53]/20">
              <div className="min-w-0">
                <h3 className="font-serif text-xl font-semibold text-[#faf6ed]">
                  {t.manageSetsModalTitle}
                </h3>
                <p className="text-xs text-[#b8c9bf] mt-1 leading-relaxed">
                  {t.manageSetsModalSubtitle(managingSetsPhoto.designName)}
                </p>
              </div>
              <button
                type="button"
                disabled={isSavingMemberships}
                onClick={() => setManagingSetsPhoto(null)}
                className="p-1 text-[#b8c9bf] hover:text-[#faf6ed] transition-colors cursor-pointer shrink-0"
                aria-label={t.cancelBtn}
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSubmitMemberships} className="mt-5 space-y-4">
              <div className="flex items-center gap-3 p-3 rounded-xl border border-[#dfba53]/30 bg-[#061710]">
                <img
                  src={managingSetsPhoto.imageUrl}
                  alt={managingSetsPhoto.altText || managingSetsPhoto.designName}
                  className="h-14 w-14 rounded-lg object-cover shrink-0 border border-[#dfba53]/30"
                />
                <div className="min-w-0 flex-1">
                  <span className="text-[10px] uppercase tracking-wider text-[#dfba53] font-semibold block truncate">
                    {localizeCategoryName(
                      lang,
                      managingSetsPhoto.categorySlug,
                      managingSetsPhoto.categoryName,
                    )}
                  </span>
                  <h4 className="font-serif text-sm font-semibold text-[#faf6ed] truncate mt-0.5">
                    {managingSetsPhoto.designName}
                  </h4>
                </div>
              </div>

              {sets.length === 0 ? (
                <div className="rounded-xl border border-dashed border-[#dfba53]/35 bg-[#061710]/70 p-5 text-center space-y-3">
                  <p className="text-xs text-[#c9d7ce] leading-relaxed">
                    {t.noSetsCreatedYetHint}
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setManagingSetsPhoto(null);
                      openCreateSetModal();
                    }}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-gradient-to-r from-[#c59e2b] via-[#dfba53] to-[#e7c75c] px-4 py-2 text-xs font-semibold uppercase tracking-wider text-[#081c14] hover:brightness-105 transition-all cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>{t.createCustomSetBtn}</span>
                  </button>
                </div>
              ) : (
                <div className="space-y-2.5 max-h-72 overflow-y-auto pr-1">
                  {sets.map((setRow) => {
                    const isChecked = selectedMembershipSetIds.includes(setRow.id);
                    const isCover = setRow.coverImageId === managingSetsPhoto.id;
                    return (
                      <label
                        key={setRow.id}
                        data-testid={`membership-set-option-${setRow.id}`}
                        className={`flex items-center gap-3 p-3 rounded-xl border transition-all cursor-pointer ${
                          isChecked
                            ? "border-[#dfba53] bg-[#164433]/90 shadow-sm"
                            : "border-[#dfba53]/25 bg-[#061710]/75 hover:border-[#dfba53]/50"
                        }`}
                      >
                        <input
                          type="checkbox"
                          checked={isChecked}
                          disabled={isSavingMemberships}
                          onChange={() => toggleMembershipSet(setRow.id)}
                          className="h-4 w-4 rounded border-[#dfba53]/50 bg-[#061710] text-[#dfba53] shrink-0"
                        />

                        <div className="h-12 w-12 rounded-lg bg-[#04100b] border border-[#dfba53]/30 overflow-hidden shrink-0 flex items-center justify-center">
                          {setRow.coverImageUrl ? (
                            <img
                              src={setRow.coverImageUrl}
                              alt={setRow.name}
                              className="h-full w-full object-cover"
                            />
                          ) : (
                            <Layers className="w-5 h-5 text-[#dfba53]/60" />
                          )}
                        </div>

                        <div className="min-w-0 flex-1">
                          <div className="flex flex-wrap items-center gap-1.5">
                            <span className="font-serif text-sm font-semibold text-[#faf6ed] truncate">
                              {setRow.name}
                            </span>
                            <span
                              className={`text-[9px] font-semibold px-2 py-0.5 rounded-full border ${
                                setRow.isPublished
                                  ? "bg-emerald-950/90 text-emerald-200 border-emerald-400/45"
                                  : "bg-[#081c14] text-[#c9d7ce] border-[#dfba53]/30"
                              }`}
                            >
                              {setRow.isPublished ? t.publishedBadge : t.unpublishedBadge}
                            </span>
                            {isCover && (
                              <span className="text-[9px] font-semibold px-2 py-0.5 rounded-full bg-[#dfba53]/20 border border-[#dfba53]/50 text-[#f6e7bd]">
                                {t.setCoverBadge}
                              </span>
                            )}
                          </div>
                          <div className="mt-1 flex items-center gap-2 text-[11px] text-[#b8c9bf]">
                            <span>{t.setDesignCountLabel(setRow.items.length)}</span>
                            <span>•</span>
                            <span className={isChecked ? "text-[#dfba53] font-medium" : ""}>
                              {isChecked ? t.includedInSetBadge : t.notInSetBadge}
                            </span>
                          </div>
                        </div>
                      </label>
                    );
                  })}
                </div>
              )}

              {membershipFormError && (
                <div className="flex items-center gap-2 rounded-lg border border-red-400/40 bg-red-950/60 p-3 text-xs text-red-100">
                  <AlertCircle className="w-4 h-4 text-red-300 shrink-0" />
                  <span>{membershipFormError}</span>
                </div>
              )}

              <div className="flex items-center justify-end gap-3 pt-4 border-t border-[#dfba53]/20">
                <button
                  type="button"
                  disabled={isSavingMemberships}
                  onClick={() => setManagingSetsPhoto(null)}
                  className="px-4 py-2 rounded-lg border border-[#dfba53]/30 text-xs text-[#c9d7ce] hover:text-[#faf6ed] transition-colors cursor-pointer"
                >
                  {t.cancelBtn}
                </button>
                {sets.length > 0 && (
                  <button
                    type="submit"
                    disabled={isSavingMemberships}
                    data-testid="save-memberships-btn"
                    className="px-5 py-2 rounded-lg bg-gradient-to-r from-[#c59e2b] via-[#dfba53] to-[#e7c75c] text-xs font-semibold uppercase tracking-wider text-[#081c14] hover:brightness-105 transition-all cursor-pointer shadow-md disabled:opacity-60"
                  >
                    {isSavingMemberships ? t.savingMembershipsBtn : t.saveMembershipsBtn}
                  </button>
                )}
              </div>
            </form>
          </div>
        </div>
      )}

      {/* =================================================================== */}
      {/* MODAL 5: CREATE / EDIT CUSTOM SET OR MANAGE CUSTOM SET PHOTOGRAPHS  */}
      {/* =================================================================== */}
      {setModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/75 backdrop-blur-sm animate-in fade-in duration-150">
          <div className="relative w-full max-w-4xl rounded-2xl border border-[#dfba53]/50 bg-gradient-to-b from-[#133c2d] to-[#081c14] p-4 sm:p-8 shadow-2xl max-h-[92vh] overflow-y-auto text-[#faf6ed]">
            <div className="flex items-start justify-between gap-3 pb-4 border-b border-[#dfba53]/20">
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="font-serif text-xl font-semibold text-[#faf6ed]">
                    {setPhotosManagerMode
                      ? editingSet
                        ? t.manageSetModalHeading(editingSet.name)
                        : t.manageSetPhotosBtn
                      : editingSet
                        ? `${editingSet.name} — ${t.setModalEditTitle}`
                        : t.setModalCreateTitle}
                  </h3>
                  {editingSet && (
                    <span
                      className={`text-[10px] font-semibold px-2 py-0.5 rounded-full border ${
                        editingSet.isPublished
                          ? "border-emerald-400/45 bg-emerald-950/75 text-emerald-200"
                          : "border-[#dfba53]/35 bg-[#081c14] text-[#c9d7ce]"
                      }`}
                    >
                      {editingSet.isPublished ? t.publishedBadge : t.unpublishedBadge}
                    </span>
                  )}
                </div>
                <p className="text-xs text-[#b8c9bf] mt-0.5">
                  {setPhotosManagerMode
                    ? t.manageSetPhotosSubtitle
                    : editingSet
                      ? t.setModalEditSubtitle
                      : t.setModalCreateSubtitle}
                </p>
              </div>
              <button
                type="button"
                disabled={isSavingSet}
                onClick={closeSetModal}
                className="p-1 text-[#b8c9bf] hover:text-[#faf6ed] transition-colors disabled:opacity-40 cursor-pointer shrink-0"
                aria-label={t.cancelBtn}
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {setPhotosManagerMode && sets.length === 0 ? (
              <div className="mt-6 rounded-xl border border-dashed border-[#dfba53]/45 bg-[#061710]/70 p-8 text-center space-y-3">
                <div className="mx-auto h-12 w-12 rounded-full border border-[#dfba53]/45 bg-[#0d2b1f] flex items-center justify-center text-[#dfba53]">
                  <Gem className="w-5 h-5" />
                </div>
                <h4 className="font-serif text-lg font-semibold text-[#faf6ed]">
                  {t.emptySetManagerTitle}
                </h4>
                <p className="text-xs text-[#b8c9bf] max-w-md mx-auto leading-relaxed">
                  {t.emptySetManagerSubtitle}
                </p>
                <div className="pt-2 flex flex-wrap items-center justify-center gap-2.5">
                  <button
                    type="button"
                    onClick={openCreateSetModal}
                    disabled={setsMigrationPending}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-gradient-to-r from-[#c59e2b] via-[#dfba53] to-[#e7c75c] px-4 py-2 text-xs font-semibold uppercase tracking-wider text-[#081c14] cursor-pointer shadow-md disabled:opacity-50"
                  >
                    <Plus className="w-3.5 h-3.5 stroke-[2.5]" />
                    <span>{t.createCustomSetBtn}</span>
                  </button>
                  <button
                    type="button"
                    onClick={closeSetModal}
                    className="px-4 py-2 rounded-lg border border-[#dfba53]/30 text-xs text-[#c9d7ce] hover:text-[#faf6ed] cursor-pointer"
                  >
                    {t.cancelBtn}
                  </button>
                </div>
              </div>
            ) : (
            <form onSubmit={handleSubmitSet} className="mt-5 flex flex-col gap-6">
              {setPhotosManagerMode && sets.length > 0 && (
                <div
                  data-testid="custom-set-selector-bar"
                  className="order-1 rounded-xl border border-[#dfba53]/45 bg-[#061710]/85 p-4 space-y-3"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <label
                      htmlFor="managed-custom-set-select"
                      className="text-[11px] font-semibold uppercase tracking-wider text-[#dfba53]"
                    >
                      {t.selectCustomSetLabel}
                    </label>
                    {editingSet && (
                      <span className="text-[11px] text-[#c9d7ce]">
                        {t.setDesignCountLabel(editingSet.items.length)} • /sets/{editingSet.slug}
                      </span>
                    )}
                  </div>
                  <select
                    id="managed-custom-set-select"
                    value={editingSet?.id ?? ""}
                    disabled={isSavingSet}
                    onChange={(e) => handleSwitchManagedSet(e.target.value)}
                    className="w-full rounded-lg border border-[#dfba53]/45 bg-[#0a2219] px-3.5 py-2.5 text-xs font-medium text-[#faf6ed] focus:border-[#dfba53] focus:outline-none cursor-pointer"
                  >
                    {sets.map((s) => (
                      <option key={s.id} value={s.id}>
                        {s.name} ({t.photoCountLabel(s.items.length)} •{" "}
                        {s.isPublished ? t.publishedBadge : t.unpublishedBadge})
                      </option>
                    ))}
                  </select>
                  {sets.length > 1 && (
                    <div className="flex flex-wrap gap-1.5">
                      {sets.map((s) => (
                        <button
                          key={s.id}
                          type="button"
                          disabled={isSavingSet}
                          onClick={() => handleSwitchManagedSet(s.id)}
                          className={`px-2.5 py-1 rounded-full text-[11px] font-medium transition-colors cursor-pointer ${
                            editingSet?.id === s.id
                              ? "bg-[#dfba53] text-[#081c14] font-semibold"
                              : "border border-[#dfba53]/30 bg-[#081c14] text-[#c9d7ce] hover:border-[#dfba53]/65"
                          }`}
                        >
                          {s.name}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {setSavedBannerName && (
                <div className="order-1 flex items-center justify-between gap-2 rounded-lg border border-emerald-400/45 bg-emerald-950/70 px-3.5 py-2.5 text-xs text-emerald-100">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-300 shrink-0" />
                    <span>{t.setPhotosSavedBanner(setSavedBannerName)}</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setSetSavedBannerName(null)}
                    className="text-emerald-200 hover:text-white p-0.5 cursor-pointer"
                    aria-label={t.dismissCleanupLabel}
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                </div>
              )}
              {/* SECTION 1: MAIN SET PHOTOGRAPH */}
              <section className="order-2 rounded-xl border border-[#dfba53]/35 bg-[#061710]/70 p-4 sm:p-5 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h4 className="font-serif text-base font-semibold tracking-wide text-[#dfba53]">
                    {t.sectionMainCoverTitle}
                  </h4>
                  <span className="text-[10px] text-[#9eb2a7]">{t.coverFormatsHint}</span>
                </div>

                {(() => {
                  const selectedCoverEntry =
                    setForm.coverMode === "select_item" && setForm.coverItemLocalKey
                      ? setForm.items.find(
                          (item) => item.localKey === setForm.coverItemLocalKey,
                        ) ?? null
                      : null;
                  const selectedCoverEntrySrc = selectedCoverEntry
                    ? selectedCoverEntry.previewUrl ||
                      selectedCoverEntry.existingImageUrl ||
                      ""
                    : "";
                  const mainCoverPreviewSrc =
                    setForm.coverPreviewUrl ||
                    (setForm.coverMode === "keep" ? setForm.coverExistingUrl || "" : "") ||
                    selectedCoverEntrySrc;

                  return mainCoverPreviewSrc ? (
                    <div className="space-y-3">
                      <div className="relative aspect-[16/9] sm:aspect-[21/9] w-full rounded-xl border border-[#dfba53]/45 bg-[#04120c] overflow-hidden">
                        <img
                          src={mainCoverPreviewSrc}
                          alt={setForm.name || t.sectionMainCoverTitle}
                          className="w-full h-full object-cover"
                        />
                        {setForm.coverMode === "select_item" && selectedCoverEntry && (
                          <div className="absolute top-2.5 left-2.5 inline-flex items-center gap-1.5 rounded-full border border-[#dfba53]/65 bg-[#081c14]/90 px-3 py-1 text-[10px] font-semibold text-[#dfba53] shadow-sm">
                            <Star className="w-3 h-3 fill-[#dfba53]" />
                            <span>
                              {t.usingSetPhotoAsCover}
                              {selectedCoverEntry.designName
                                ? `: ${selectedCoverEntry.designName}`
                                : ""}
                            </span>
                          </div>
                        )}
                      </div>
                      <div className="flex flex-wrap items-center justify-end gap-2">
                        <button
                          type="button"
                          disabled={isSavingSet}
                          onClick={() => setCoverFileInputRef.current?.click()}
                          className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-[#dfba53] text-[#081c14] text-xs font-semibold cursor-pointer hover:brightness-105 disabled:opacity-50"
                        >
                          <Upload className="w-3.5 h-3.5" />
                          <span>{t.replaceCoverBtn}</span>
                        </button>
                        <button
                          type="button"
                          disabled={isSavingSet}
                          onClick={handleRemoveSetCover}
                          className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-red-900/85 hover:bg-red-800 text-white text-xs font-semibold cursor-pointer disabled:opacity-50"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                          <span>{t.removeCoverBtn}</span>
                        </button>
                      </div>
                    </div>
                  ) : (
                    <button
                      type="button"
                      disabled={isSavingSet}
                      onClick={() => setCoverFileInputRef.current?.click()}
                      className="w-full border-2 border-dashed border-[#dfba53]/40 hover:border-[#dfba53]/80 rounded-xl p-6 sm:p-8 text-center bg-[#081c14]/75 hover:bg-[#0d2b1f]/80 transition-all cursor-pointer block disabled:opacity-50"
                    >
                      <Upload className="w-8 h-8 text-[#dfba53] mx-auto mb-2.5 opacity-95" />
                      <span className="text-xs sm:text-sm text-[#faf6ed] font-semibold block">
                        {t.uploadCoverBtn}
                      </span>
                      <span className="text-[11px] text-[#9eb2a7] block mt-1">
                        {t.coverUploadLabel}
                      </span>
                    </button>
                  );
                })()}
                <p className="text-[11px] text-[#9eb2a7]">{t.coverSelectionHint}</p>
                <input
                  ref={setCoverFileInputRef}
                  type="file"
                  accept="image/jpeg,image/png,image/webp"
                  onChange={handleSetCoverFileChange}
                  className="hidden"
                />
              </section>

              {/* SECTION 2: SET INFORMATION */}
              <section
                className={`${setPhotosManagerMode ? "order-4" : "order-3"} rounded-xl border border-[#dfba53]/35 bg-[#061710]/70 p-4 sm:p-5 space-y-4`}
              >
                <h4 className="font-serif text-base font-semibold tracking-wide text-[#dfba53]">
                  {t.sectionSetInfoTitle}
                </h4>

                <div className="grid grid-cols-1 sm:grid-cols-4 gap-3.5">
                  <div className="sm:col-span-3">
                    <label className="block text-[11px] font-medium uppercase tracking-wider text-[#dfba53] mb-1.5">
                      {t.setNameLabel}
                    </label>
                    <input
                      type="text"
                      value={setForm.name}
                      onChange={(e) => setSetForm({ ...setForm, name: e.target.value })}
                      placeholder={t.setNamePlaceholder}
                      required
                      disabled={isSavingSet}
                      className="w-full rounded-lg border border-[#dfba53]/35 bg-[#061710] px-3.5 py-2.5 text-xs text-[#faf6ed] placeholder-[#7f9689] focus:border-[#dfba53] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-medium uppercase tracking-wider text-[#dfba53] mb-1.5">
                      {t.setSortOrderLabel}
                    </label>
                    <input
                      type="number"
                      min={0}
                      value={setForm.sortOrder}
                      onChange={(e) =>
                        setSetForm({ ...setForm, sortOrder: Number(e.target.value) || 0 })
                      }
                      disabled={isSavingSet}
                      className="w-full rounded-lg border border-[#dfba53]/35 bg-[#061710] px-3 py-2.5 text-xs text-[#faf6ed] focus:border-[#dfba53] focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div>
                    <label className="block text-[11px] font-medium uppercase tracking-wider text-[#dfba53] mb-1.5">
                      {t.setCollectionLabelLabel}
                    </label>
                    <input
                      type="text"
                      maxLength={60}
                      value={setForm.collectionLabel}
                      onChange={(e) =>
                        setSetForm({ ...setForm, collectionLabel: e.target.value })
                      }
                      placeholder={t.setCollectionLabelPlaceholder}
                      disabled={isSavingSet}
                      className="w-full rounded-lg border border-[#dfba53]/35 bg-[#061710] px-3.5 py-2.5 text-xs text-[#faf6ed] placeholder-[#7f9689] focus:border-[#dfba53] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-medium uppercase tracking-wider text-[#dfba53] mb-1.5">
                      {t.setMaterialPurityLabel}
                    </label>
                    <select
                      value={
                        setForm.materialCustomMode ? "__custom__" : setForm.materialPurity
                      }
                      onChange={(e) => {
                        const val = e.target.value;
                        if (val === "__custom__") {
                          setSetForm({
                            ...setForm,
                            materialCustomMode: true,
                            materialPurity: (
                              SET_MATERIAL_PRESETS as readonly string[]
                            ).includes(setForm.materialPurity)
                              ? ""
                              : setForm.materialPurity,
                          });
                        } else {
                          setSetForm({
                            ...setForm,
                            materialCustomMode: false,
                            materialPurity: val,
                          });
                        }
                      }}
                      disabled={isSavingSet}
                      className="w-full rounded-lg border border-[#dfba53]/35 bg-[#061710] px-3 py-2.5 text-xs text-[#faf6ed] focus:border-[#dfba53] focus:outline-none"
                    >
                      <option value="">{t.setMaterialNoneOption}</option>
                      {SET_MATERIAL_PRESETS.map((preset) => (
                        <option key={preset} value={preset}>
                          {localizeMaterialPreset(lang, preset)}
                        </option>
                      ))}
                      <option value="__custom__">{t.setMaterialCustomOption}</option>
                    </select>

                    {setForm.materialCustomMode && (
                      <input
                        type="text"
                        maxLength={60}
                        value={setForm.materialPurity}
                        onChange={(e) =>
                          setSetForm({ ...setForm, materialPurity: e.target.value })
                        }
                        placeholder={t.setMaterialCustomPlaceholder}
                        disabled={isSavingSet}
                        className="mt-2 w-full rounded-lg border border-[#dfba53]/35 bg-[#061710] px-3.5 py-2 text-xs text-[#faf6ed] placeholder-[#7f9689] focus:border-[#dfba53] focus:outline-none"
                      />
                    )}
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] font-medium uppercase tracking-wider text-[#dfba53] mb-1.5">
                    {t.setShortDescriptionLabel}
                  </label>
                  <input
                    type="text"
                    maxLength={240}
                    value={setForm.shortDescription}
                    onChange={(e) =>
                      setSetForm({ ...setForm, shortDescription: e.target.value })
                    }
                    placeholder={t.setShortDescriptionPlaceholder}
                    disabled={isSavingSet}
                    className="w-full rounded-lg border border-[#dfba53]/35 bg-[#061710] px-3.5 py-2.5 text-xs text-[#faf6ed] placeholder-[#7f9689] focus:border-[#dfba53] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-medium uppercase tracking-wider text-[#dfba53] mb-1.5">
                    {t.setDescriptionLabel}
                  </label>
                  <textarea
                    value={setForm.description}
                    onChange={(e) => setSetForm({ ...setForm, description: e.target.value })}
                    placeholder={t.setDescriptionPlaceholder}
                    rows={3}
                    disabled={isSavingSet}
                    className="w-full rounded-lg border border-[#dfba53]/35 bg-[#061710] p-3 text-xs text-[#faf6ed] placeholder-[#7f9689] focus:border-[#dfba53] focus:outline-none"
                  />
                </div>

                <label className="flex items-center gap-2 text-xs text-[#faf6ed] cursor-pointer pt-1">
                  <input
                    type="checkbox"
                    checked={setForm.isPublished}
                    disabled={isSavingSet}
                    onChange={(e) => setSetForm({ ...setForm, isPublished: e.target.checked })}
                    className="rounded border-[#dfba53]/45 bg-[#061710] text-[#dfba53]"
                  />
                  <span>{t.setPublishToggleLabel}</span>
                </label>
              </section>

              {/* SECTION 3: JEWELLERY PHOTOS INSIDE THE SET */}
              <section
                id="set-modal-photos-section"
                className={`${setPhotosManagerMode ? "order-3" : "order-4"} rounded-xl border border-[#dfba53]/35 bg-[#061710]/70 p-4 sm:p-5 space-y-4`}
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h4 className="font-serif text-base font-semibold tracking-wide text-[#dfba53]">
                    {t.sectionSetPhotosTitle}
                  </h4>
                  <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full border border-[#dfba53]/35 bg-[#081c14] text-[#f6e7bd]">
                    {t.selectedDesignsHeading(setForm.items.length)}
                  </span>
                </div>

                {setForm.items.length === 0 ? (
                  <p className="text-xs text-[#9eb2a7] py-2">{t.noSelectedDesignsHint}</p>
                ) : (
                  <div className="space-y-4">
                    {setForm.items.map((entry, idx) => {
                      const entryImageSrc = entry.previewUrl || entry.existingImageUrl || "";
                      const isSelectedAsCover =
                        setForm.coverMode === "select_item" &&
                        setForm.coverItemLocalKey === entry.localKey;
                      return (
                        <div
                          key={entry.localKey}
                          className="rounded-xl border border-[#dfba53]/35 bg-[#0a2219] p-3.5 sm:p-4 space-y-3.5"
                        >
                          <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 border-b border-[#dfba53]/20">
                            <span className="text-xs font-semibold uppercase tracking-wider text-[#dfba53]">
                              {t.photoEntryHeader(idx + 1)}
                            </span>

                            <div className="flex flex-wrap items-center gap-1.5">
                              {entryImageSrc && (
                                <button
                                  type="button"
                                  disabled={isSavingSet}
                                  onClick={() => handleSelectSetItemAsCover(entry.localKey)}
                                  className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border text-[11px] font-semibold transition-colors cursor-pointer disabled:opacity-45 ${
                                    isSelectedAsCover
                                      ? "border-[#dfba53] bg-[#dfba53] text-[#081c14]"
                                      : "border-[#dfba53]/40 bg-[#081c14] text-[#dfba53] hover:bg-[#113628]"
                                  }`}
                                >
                                  <Star
                                    className={`w-3 h-3 ${isSelectedAsCover ? "fill-[#081c14]" : ""}`}
                                  />
                                  <span>
                                    {isSelectedAsCover ? t.isCoverLabel : t.makeCoverBtn}
                                  </span>
                                </button>
                              )}
                              <button
                                type="button"
                                disabled={isSavingSet || idx === 0}
                                onClick={() => handleMoveSetItemEntry(idx, -1)}
                                className="p-1.5 rounded-lg border border-[#dfba53]/30 text-[#c9d7ce] hover:text-[#faf6ed] hover:bg-[#113628] disabled:opacity-35 cursor-pointer"
                                title={t.moveUpLabel}
                                aria-label={t.moveUpLabel}
                              >
                                <ArrowUp className="w-3.5 h-3.5" />
                              </button>
                              <button
                                type="button"
                                disabled={isSavingSet || idx === setForm.items.length - 1}
                                onClick={() => handleMoveSetItemEntry(idx, 1)}
                                className="p-1.5 rounded-lg border border-[#dfba53]/30 text-[#c9d7ce] hover:text-[#faf6ed] hover:bg-[#113628] disabled:opacity-35 cursor-pointer"
                                title={t.moveDownLabel}
                                aria-label={t.moveDownLabel}
                              >
                                <ArrowDown className="w-3.5 h-3.5" />
                              </button>
                              <button
                                type="button"
                                disabled={isSavingSet}
                                onClick={() => handleRemoveSetItemEntry(entry.localKey)}
                                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-red-400/35 bg-red-950/40 text-red-200 hover:bg-red-800/80 text-[11px] font-medium cursor-pointer disabled:opacity-40"
                              >
                                <Trash2 className="w-3 h-3" />
                                <span>{t.removeFromSetLabel}</span>
                              </button>
                            </div>
                          </div>

                          <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-start">
                            {/* Photo Upload & Preview */}
                            <div className="md:col-span-4 space-y-2">
                              {entryImageSrc ? (
                                <div className="space-y-2">
                                  <div className="aspect-square w-full rounded-xl border border-[#dfba53]/40 bg-[#04120c] overflow-hidden">
                                    <img
                                      src={entryImageSrc}
                                      alt={entry.designName || t.photoEntryHeader(idx + 1)}
                                      className="w-full h-full object-cover"
                                    />
                                  </div>
                                  <button
                                    type="button"
                                    disabled={isSavingSet}
                                    onClick={() =>
                                      setItemFileInputsRef.current[entry.localKey]?.click()
                                    }
                                    className="w-full inline-flex items-center justify-center gap-1.5 rounded-lg border border-[#dfba53]/45 bg-[#081c14] hover:bg-[#dfba53] text-[#dfba53] hover:text-[#081c14] py-1.5 text-[11px] font-semibold transition-colors cursor-pointer disabled:opacity-50"
                                  >
                                    <Upload className="w-3 h-3" />
                                    <span>{t.replacePhotoBtn}</span>
                                  </button>
                                </div>
                              ) : (
                                <button
                                  type="button"
                                  disabled={isSavingSet}
                                  onClick={() =>
                                    setItemFileInputsRef.current[entry.localKey]?.click()
                                  }
                                  className="aspect-square w-full rounded-xl border-2 border-dashed border-[#dfba53]/40 hover:border-[#dfba53]/80 bg-[#061710]/70 flex flex-col items-center justify-center text-center p-4 cursor-pointer transition-colors disabled:opacity-50"
                                >
                                  <Upload className="w-6 h-6 text-[#dfba53] mb-2" />
                                  <span className="text-xs font-semibold text-[#faf6ed]">
                                    {t.uploadPhotoBtn}
                                  </span>
                                  <span className="text-[10px] text-[#9eb2a7] mt-1">
                                    {t.formatsShortHint}
                                  </span>
                                </button>
                              )}
                              <input
                                ref={(el) => {
                                  setItemFileInputsRef.current[entry.localKey] = el;
                                }}
                                type="file"
                                accept="image/jpeg,image/png,image/webp"
                                onChange={(ev) => handleSetItemFileChange(entry.localKey, ev)}
                                className="hidden"
                              />
                            </div>

                            {/* Metadata Inputs */}
                            <div className="md:col-span-8 space-y-3">
                              <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
                                <div className="sm:col-span-3">
                                  <label className="block text-[11px] font-medium uppercase tracking-wider text-[#dfba53] mb-1">
                                    {t.entryDesignNameLabel}
                                  </label>
                                  <input
                                    type="text"
                                    value={entry.designName}
                                    onChange={(e) =>
                                      handleUpdateSetItemField(entry.localKey, {
                                        designName: e.target.value,
                                      })
                                    }
                                    placeholder={t.entryDesignNamePlaceholder}
                                    required
                                    disabled={isSavingSet}
                                    className="w-full rounded-lg border border-[#dfba53]/35 bg-[#061710] px-3 py-2 text-xs text-[#faf6ed] placeholder-[#7f9689] focus:border-[#dfba53] focus:outline-none"
                                  />
                                </div>

                                <div>
                                  <label className="block text-[11px] font-medium uppercase tracking-wider text-[#dfba53] mb-1">
                                    {t.entrySortOrderLabel}
                                  </label>
                                  <input
                                    type="number"
                                    min={1}
                                    value={entry.sortOrder}
                                    onChange={(e) =>
                                      handleUpdateSetItemField(entry.localKey, {
                                        sortOrder: Math.max(1, Number(e.target.value) || 1),
                                      })
                                    }
                                    disabled={isSavingSet}
                                    className="w-full rounded-lg border border-[#dfba53]/35 bg-[#061710] px-3 py-2 text-xs text-[#faf6ed] focus:border-[#dfba53] focus:outline-none"
                                  />
                                </div>
                              </div>

                              <div>
                                <label className="block text-[11px] font-medium uppercase tracking-wider text-[#dfba53] mb-1">
                                  {t.entryDescriptionLabel}
                                </label>
                                <textarea
                                  value={entry.description}
                                  onChange={(e) =>
                                    handleUpdateSetItemField(entry.localKey, {
                                      description: e.target.value,
                                    })
                                  }
                                  placeholder={t.entryDescriptionPlaceholder}
                                  rows={3}
                                  disabled={isSavingSet}
                                  className="w-full rounded-lg border border-[#dfba53]/35 bg-[#061710] p-2.5 text-xs text-[#faf6ed] placeholder-[#7f9689] focus:border-[#dfba53] focus:outline-none"
                                />
                              </div>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}

                <button
                  type="button"
                  disabled={isSavingSet}
                  onClick={handleAddSetPhotoEntry}
                  className="w-full inline-flex items-center justify-center gap-2 rounded-xl border border-dashed border-[#dfba53]/55 bg-[#081c14] hover:bg-[#113628] py-3 text-xs font-semibold uppercase tracking-wider text-[#dfba53] transition-colors cursor-pointer disabled:opacity-50"
                >
                  <Plus className="w-4 h-4" />
                  <span>{editingSet ? t.addPhotoToSetBtn : t.addAnotherPhotoBtn}</span>
                </button>
              </section>

              {setFormError && (
                <div className="order-5 flex items-center gap-2 rounded-lg border border-red-400/40 bg-red-950/60 p-3 text-xs text-red-100">
                  <AlertCircle className="w-4 h-4 text-red-300 shrink-0" />
                  <span>{setFormError}</span>
                </div>
              )}

              {/* SECTION 4: FINAL ACTION */}
              <div className="order-5 flex flex-wrap items-center justify-end gap-3 pt-4 border-t border-[#dfba53]/20">
                <button
                  type="button"
                  disabled={isSavingSet}
                  onClick={closeSetModal}
                  className="px-4 py-2 rounded-lg border border-[#dfba53]/30 text-xs text-[#c9d7ce] hover:text-[#faf6ed] transition-colors cursor-pointer disabled:opacity-40"
                >
                  {setPhotosManagerMode ? t.doneCloseBtn : t.cancelBtn}
                </button>
                <button
                  type="submit"
                  disabled={isSavingSet}
                  className="px-6 py-2.5 rounded-lg bg-gradient-to-r from-[#c59e2b] via-[#dfba53] to-[#e7c75c] text-xs font-semibold uppercase tracking-wider text-[#081c14] hover:brightness-105 transition-all cursor-pointer shadow-md disabled:opacity-60"
                >
                  {isSavingSet
                    ? setSaveProgressText || t.savingSetBtn
                    : editingSet
                      ? t.saveSetChangesBtn
                      : t.createSetSubmitBtn}
                </button>
              </div>
            </form>
            )}
          </div>
        </div>
      )}

      {/* =================================================================== */}
      {/* MODAL 6: DELETE SET CONFIRMATION                                    */}
      {/* =================================================================== */}
      {deletingSet && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/75 backdrop-blur-sm animate-in fade-in duration-150">
          <div className="relative w-full max-w-md rounded-2xl border border-red-500/40 bg-gradient-to-b from-[#230b0b] to-[#120505] p-5 sm:p-6 shadow-2xl max-h-[92vh] overflow-y-auto text-[#faf6ed]">
            <div className="flex items-center gap-3 text-red-300 mb-4">
              <div className="p-2 rounded-full bg-red-950/70 border border-red-500/40">
                <Trash2 className="w-5 h-5 text-red-400" />
              </div>
              <div>
                <h3 className="font-serif text-lg font-semibold text-[#faf6ed]">
                  {t.deleteSetModalTitle}
                </h3>
                <span className="text-[11px] text-red-200/80">{t.deleteSetModalSubtitle}</span>
              </div>
            </div>

            <div className="bg-[#090202] rounded-xl border border-red-500/25 p-3.5 flex items-center gap-3.5 mb-4">
              {deletingSet.coverImageUrl && (
                <div className="h-14 w-14 rounded-lg bg-[#061710] overflow-hidden shrink-0 border border-[#dfba53]/30">
                  <img
                    src={deletingSet.coverImageUrl}
                    alt={deletingSet.name}
                    className="w-full h-full object-cover"
                  />
                </div>
              )}
              <div className="flex-1 min-w-0">
                <span className="text-[10px] uppercase tracking-wider text-[#dfba53] block">
                  {t.setDesignCountLabel(deletingSet.items.length)}
                </span>
                <h4 className="font-serif text-sm font-semibold text-[#faf6ed] truncate mt-0.5">
                  {deletingSet.name}
                </h4>
              </div>
            </div>

            <p className="text-xs text-[#d6c9c9] leading-relaxed mb-2">
              {t.deleteSetConfirmQuestion}
            </p>
            <p className="text-[11px] text-emerald-300 leading-relaxed mb-4">
              {t.deleteSetSafeNote}
            </p>

            {deleteSetError && (
              <div className="flex items-center gap-2 rounded-lg border border-red-400/40 bg-red-950/60 p-3 text-xs text-red-100 mb-4">
                <AlertCircle className="w-4 h-4 text-red-300 shrink-0" />
                <span>{deleteSetError}</span>
              </div>
            )}

            <div className="flex items-center justify-end gap-3 pt-3 border-t border-red-500/25">
              <button
                type="button"
                disabled={isDeletingSet}
                onClick={() => setDeletingSet(null)}
                className="px-4 py-2 rounded-lg border border-[#dfba53]/30 text-xs text-[#d6c9c9] hover:text-[#faf6ed] transition-colors cursor-pointer"
              >
                {t.cancelBtn}
              </button>
              <button
                type="button"
                disabled={isDeletingSet}
                onClick={handleConfirmDeleteSet}
                className="px-5 py-2 rounded-lg bg-red-700 hover:bg-red-600 text-white text-xs font-semibold uppercase tracking-wider border border-red-400/40 transition-all cursor-pointer shadow-md disabled:opacity-60"
              >
                {isDeletingSet ? t.deletingBtn : t.deleteSetBtn}
              </button>
            </div>
          </div>
        </div>
      )}

      <footer className="border-t border-[#d4af37]/30 bg-[#f4efe2] px-6 py-4 text-center text-xs text-[#5b6f63]">
        {t.footerText}
      </footer>
    </div>
  );
}

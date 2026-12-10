import { Link, useNavigate, useSearch } from "@tanstack/react-router";
import type {
  PublicJewellerySet,
  PublicJewellerySetItem,
  PublicSetDetailResponse,
  PublicShowcaseCategory,
  PublicShowcaseImage,
  PublicShowcaseResponse,
} from "@/lib/image-management";
import {
  ArrowRight,
  Award,
  CalendarDays,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Crown,
  Diamond,
  Gem,
  Globe,
  Heart,
  Mail,
  MapPin,
  Menu,
  Navigation,
  Phone,
  Search,
  ShieldCheck,
  ShoppingBag,
  Star,
  Store,
  Users,
  X,
  Eye,
  Filter,
  Layers,
} from "lucide-react";
import { createContext, useContext, useState, useEffect, useCallback, useRef, type CSSProperties, type ReactNode } from "react";
import heroPoster from "@/assets/bohras_hero_poster.jpg";
import heroPosterMobile from "@/assets/bohras_hero_poster_mobile.jpg";
import bohrasShowroomCollage from "@/assets/bohras_showroom_collage.png";
import ornateGreenAndGoldJewelleryShopCollage from "@/assets/ornate_green_and_gold_jewellery_shop_collage.png";
import ornateGoldFramedJewelleryCollage from "@/assets/Ornate_Gold-Framed_Jewellery_Collage.png";
import bohrasContactHeroStorefront from "@/assets/bohras_contact_hero_storefront.png";
import bohrasContactStorefrontShowcase from "@/assets/bohras_contact_storefront_showcase.png";
import bohrasShopfrontAndDisplay from "@/assets/bohras_shopfront_and_display.png";
import bohrasStorefrontBanner from "@/assets/bohras_storefront_banner.png";
import craftImage from "@/assets/craftsmanship.jpg";
import birthstonesImage from "@/assets/birthstones.jpg";
import pledgedGoldImage from "@/assets/pledged_gold.jpg";
import weddingMatchmakingImage from "@/assets/wedding_matchmaking.jpg";
import necklacesImage from "@/assets/necklaces.jpg";
import bohrasCollectionsHeroBackground from "@/assets/bohras_collections_real_photo_hero_background.jpg";
import earringsImage from "@/assets/earrings.jpg";
import banglesImage from "@/assets/bangles.jpg";
import ringsImage from "@/assets/rings.jpg";
import weddingOccasionImage from "@/assets/wedding_occasion.jpg";
import festiveOccasionImage from "@/assets/festive_occasion.jpg";
import dailywearOccasionImage from "@/assets/dailywear_occasion.jpg";
import giftsOccasionImage from "@/assets/gifts_occasion.jpg";
import silverJewelleryImage from "@/assets/silver_jewellery.jpg";
import goldChainImage from "@/assets/gold_chain.jpg";
import templeEarringsImage from "@/assets/temple_earrings.jpg";
import officialLogoMark from "@/assets/official_logo_mark_transparent.png";

export const BOHRAS_WHATSAPP_NUMBER = "919886145343";
export const BOHRAS_CONTACT_PHONE_DISPLAY = "+91 90357 33003";
export const BOHRAS_TEL_HREF = "tel:+919035733003";
export const BOHRAS_SECONDARY_PHONE_DISPLAY = "+91 98861 45343";
export const BOHRAS_SECONDARY_TEL_HREF = "tel:+919886145343";
export const BOHRAS_CONTACT_EMAIL = "heerabohrasjewellery@gmail.com";

export function buildDesignWhatsAppUrl(
  designName: string,
  categoryName: string,
  description?: string | null,
): string {
  const trimmedDescription = description?.trim();
  const lines = [
    "Hello, I am interested in the jewellery design:",
    `Design: ${designName}`,
    `Category: ${categoryName}`,
    ...(trimmedDescription ? [`Description: ${trimmedDescription}`] : []),
    "",
    "Could you please share more details about this design?",
  ];
  return `https://wa.me/${BOHRAS_WHATSAPP_NUMBER}?text=${encodeURIComponent(lines.join("\n"))}`;
}

export function buildSetWhatsAppUrl(
  setName: string,
  description?: string | null,
): string {
  const trimmedDescription = description?.trim();
  const lines = [
    `Hello, I am interested in the jewellery set: ${setName}.`,
    ...(trimmedDescription ? [`Description: ${trimmedDescription}`] : []),
    "",
    "Could you please share more details about this collection?",
  ];
  return `https://wa.me/${BOHRAS_WHATSAPP_NUMBER}?text=${encodeURIComponent(lines.join("\n"))}`;
}

function WhatsAppIcon({ size = 15 }: { size?: number }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="currentColor" aria-hidden="true">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L0 24l6.335-1.662a11.81 11.81 0 005.711 1.454h.005c6.554 0 11.89-5.336 11.894-11.893a11.82 11.82 0 00-3.48-8.413" />
    </svg>
  );
}

export const GOOGLE_MAPS_URL = "https://www.google.com/maps/search/?api=1&query=Bohras+Jewellery+No+373+Opposite+Sbm+Colony+Bus+Stop+80ft+Road+Srinivasanagar+Banashankari+1st+Stage+Bangalore+560050+Karnataka";
export const GOOGLE_MAPS_DIRECTIONS_URL = "https://www.google.com/maps/dir/?api=1&destination=Bohras+Jewellery+No+373+Opposite+Sbm+Colony+Bus+Stop+80ft+Road+Srinivasanagar+Banashankari+1st+Stage+Bangalore+560050+Karnataka";

export type Language = "en" | "kn";

interface LanguageContextType {
  lang: Language;
  setLang: (l: Language) => void;
  t: (key: string) => string;
}

const translations: Record<Language, Record<string, string>> = {
  en: {
    home: "Home",
    collections: "Collections",
    about: "About Brand",
    contact: "Contact Page",
    storeLocation: "Store Location",
    heroEyebrow: "Heritage 918 BIS Hallmarked Gold",
    heroTitle1: "Timeless Gold,",
    heroTitle2: "Modern Elegance",
    heroDesc: "Handcrafted 918 BIS Hallmarked gold artistry since 2008 • 18+ Years of Service.",
    exploreCollections: "Explore collections",
    bookAppointment: "Book appointment",
    showDirections: "Show directions",
    goldCertifiedTag: "100% BIS Hallmarked Certified",
    since2008Tag: "18+ Years of Trust • Est. 2008",
    yearsTrust: "18+ Years of Service",
    happyCustomers: "500+ Happy Customers",
    certifiedGold: "Certified gold",
    hallmarked: "Hallmarked",
    ourCollections: "Our Collections",
    shopByCollection: "Shop by Collection",
    filters: "Filters",
    category: "Category",
    jewelleryType: "Jewellery Type",
    goldPurity: "Gold Purity",
    occasion: "Occasion",
    quickView: "Quick view",
    bookShowroomAppointment: "Book Showroom Appointment",
    quickViewDirectCall: "Direct Call",
    quickViewWhatsApp: "WhatsApp Enquiry",
    browseByCategoryTab: "By Category",
    browseByOccasionTab: "By Occasion",
    navHeader: "Navigation",
    ourCategories: "Our Categories",
    visitShowroom: "Visit Our Showroom",
    resetFilters: "Reset all filters",
    rightsReserved: "All rights reserved.",
    fineJewelleryTag: "Handcrafted Fine Heritage Jewellery • 100% BIS Certified • Est. 2008",
    tagline: "we create your imagination",
    openMapLocation: "Open Store Location on Maps",

    // Services Banner
    birthstoneTag: "Vedic Birthstone Consultation",
    birthstoneTitle1: "Astrology Guides Through",
    birthstoneTitle2: "Birthstones",
    birthstoneDesc: "Discover the certified gemstone that aligns with your stars.",
    birthstoneBadge: "Consultation Available at Showroom",
    pledgedTag: "Gold Release & Takeover",
    pledgedTitle1: "We Release Your",
    pledgedTitle2: "Pledged Gold",
    pledgedDesc: "Instant takeover & release from banks/financiers at market rates.",
    pledgedBadge: "Instant Bank & Cash Settlement",
    marriageTag: "Vedic Marriage Matchmaking",
    marriageTitle1: "Marriage Horoscope &",
    marriageTitle2: "Kundali Matching",
    marriageDesc: "Vedic horoscope compatibility & matchmaking guidance for brides and grooms.",
    marriageBadge: "Horoscope & Kundali Consultation",

    // Collections
    NECKLACES: "NECKLACES",
    EARRINGS: "EARRINGS",
    BANGLES: "BANGLES",
    RINGS: "RINGS",
    copyNecklaces: "Timeless Beauty",
    copyEarrings: "Elegance in Every Detail",
    copyBangles: "Tradition on Your Wrist",
    copyRings: "Symbols of Eternal Love",

    // About Page
    aboutStoryEyebrow: "Our story",
    aboutTitle1: "About Bohra’s",
    aboutTitle2: "Jewellery",
    aboutSubtitle: "18+ Years of Trust & Excellence (Est. 2008)",
    aboutDesc: "Serving Banashankari 1st Stage, Bangalore since 2008 — crafting 918 BIS Hallmarked gold and 92.5 silver jewellery backed by honest weighment and 18+ years of family trust.",
    journeyEyebrow: "Our journey & legacy",
    heritageTitle: "18+ Years of Trust, Purity & Goldsmithing in Bangalore",
    heritageP1: "Located on 80ft Road in Srinivasanagar, Banashankari 1st Stage, Bohra’s Jewellery began in 2008 with a simple promise: pure 918 BIS Hallmarked gold, honest weighment, and warm showroom care for every family.",
    heritageP2: "Our ornaments are shaped by experienced artisans who honour South Indian Temple work, bridal Kundan-Polki sets, antique Nakshi detailing, and refined daily-wear gold chains built to last across generations.",
    heritageP3: "Every gram of gold carries official 918 BIS Hallmarking alongside pure 92.5 sterling silver options. We provide digital purity checks, transparent weighment, and clear daily gold rates with zero hidden charges.",
    heritageP4: "Alongside wedding trousseaus and festive jewellery, our showroom offers authentic Vedic birthstone guidance, Kundali horoscope matchmaking support, and transparent release of pledged gold at fair market rates.",
    heritageP5: "Having served over 500 happy families across Banashankari and Bangalore over 18+ years, we remain committed to personal relationships, honest pricing, and heirloom jewellery you can pass down with pride.",
    heritageStat1Num: "18+",
    heritageStat1Label: "Years of Trust (Est. 2008)",
    heritageStat2Num: "500+",
    heritageStat2Label: "Happy Showroom Families",
    heritageStat3Num: "100%",
    heritageStat3Label: "BIS Hallmarked Purity",
    heritageStat4Num: "918 & 92.5",
    heritageStat4Label: "Certified Gold & Silver",
    pillarsEyebrow: "OUR PROMISE",
    pillarsTitle: "The Pillars of Bohra’s Jewellery",
    pillarsSubtitle: "Backed by 18+ years of pure gold, skilled craftsmanship, and personal family trust.",
    pillar1Title: "Timeless Craftsmanship",
    pillar1Desc: "Handcrafted Kundan, Polki, and temple designs shaped by experienced master artisans.",
    pillar2Title: "918 BIS Hallmarked Gold",
    pillar2Desc: "Every gram carries official BIS hallmarking and laser certification for guaranteed purity.",
    pillar3Title: "Handpicked Precious Gems",
    pillar3Desc: "Natural rubies, emeralds, South Sea pearls, and certified birthstones chosen for brilliance.",
    pillar4Title: "Trust & Complete Transparency",
    pillar4Desc: "Accurate weighment, zero hidden charges, and fair daily gold rates for 500+ happy families.",

    // Footer & Miscellaneous
    footerTagline: "Crafting fine 918 BIS Hallmarked gold jewellery with passion and trust since 2008. Proudly serving 500+ happy customers.",
    bisHallmarkedBadge: "100% BIS Hallmarked Gold",
    footerNavigation: "Navigation",
    footerCategories: "Our Categories",
    footerVisitShowroom: "Visit Our Showroom",
    catNecklaces: "Necklaces & Chokers",
    catEarrings: "Earrings & Jhumkas",
    catBangles: "Bangles & Kadas",
    catRings: "Solitaire Rings",
    catChains: "Antique Chains",

    // Collections Page
    collectionsEyebrow: "Bohra's Jewellery",
    collectionsTitle1: "Our",
    collectionsTitle2: "Collections",
    collectionsDesc: "Browse our 918 BIS Hallmarked gold, bridal sets, and silver jewellery.",
    shopByCollectionKicker: "Browse categories",
    bridalTitle: "Bridal",
    bridalCopy: "Bridal sets",
    templeTitle: "Temple",
    templeCopy: "Temple jewellery",
    diamondTitle: "Diamond",
    diamondCopy: "Diamond rings & studs",
    antiqueTitle: "Antique",
    antiqueCopy: "Antique gold",
    dailyWearTitle: "Daily Wear",
    dailyWearCopy: "Everyday gold",

    // Stack Cards Discovery
    stackSectionEyebrow: "OUR COLLECTIONS",
    stackSectionTitle: "Browse by Category",
    stackSectionDesc: "Tap any category below to view designs.",
    deckSuiteLabel: "COLLECTION",
    deckOfLabel: "OF",
    deckDrawNext: "Next ↷",
    deckDrawPrev: "↶ Previous",
    deckRevealBtn: "View →",
    deckViewingBtn: "Selected ✓",
    deckDesignsLabel: "Designs",
    deckInSuiteLabel: "Designs",
    deckHint: "Tap any category to view designs below.",
    stackCardRingsTitle: "Rings",
    stackCardRingsTag: "18K & 918 BIS Hallmarked Gold",
    stackCardRingsDesc: "Solitaires, daily bands, and cocktail rings.",
    stackCardSilverTitle: "Silver & Articles",
    stackCardSilverTag: "Pure Silver",
    stackCardSilverDesc: "Silver bangles, chokers, and puja articles.",
    stackCardNecklacesTitle: "Gold Necklaces",
    stackCardNecklacesTag: "918 BIS Hallmarked",
    stackCardNecklacesDesc: "Chokers, bridal sets, and temple necklaces.",
    stackCardBanglesTitle: "Bangles & Kadas",
    stackCardBanglesTag: "918 BIS Hallmarked",
    stackCardBanglesDesc: "Kundan kadas, antique sets, and daily bangles.",
    stackCardChainsTitle: "Chains & Daily Wear",
    stackCardChainsTag: "918 BIS Hallmarked Solid Gold",
    stackCardChainsDesc: "Daily chains, temple chains, and pendants.",
    stackCardEarringsTitle: "Earrings & Jhumkas",
    stackCardEarringsTag: "918 BIS Hallmarked",
    stackCardEarringsDesc: "Jhumkas, studs, and drop earrings.",
    stackSelectedRowTitle: "Selected Category",
    stackItemsFound: "designs available",
    stackViewAllCatalog: "All Designs",
    stackClearSelection: "View All",
    stackQuickViewBtn: "Quick View",
    stackEnquireBtn: "WhatsApp",
    selectedTag: "Selected",
    viewingRowLabel: "Viewing Below ↓",
    chooseLabel: "Select →",
    exploreAllBtn: "View All 24 Designs",
    stackCardAllTitle: "All Jewellery",
    stackCardAllTag: "918 BIS Hallmarked Gold & Silver",
    stackCardAllDesc: "Browse our complete collection of 24 hallmarked pieces.",
    occasionTempleWearTitle: "Temple Wear",
    occasionTempleWearDesc: "Traditional designs for festivals and poojas",
    occasionDailyWearTitle: "Daily Wear",
    occasionDailyWearDesc: "Lightweight styles for everyday wear",
    occasionBridalWearTitle: "Bridal & Wedding",
    occasionBridalWearDesc: "Complete sets for weddings and receptions",
    occasionGiftsTitle: "Gifts & Celebrations",
    occasionGiftsDesc: "Coins, silver articles, and gifts",

    showingResults: "Showing",
    ofResults: "of",
    resultsLabel: "results",
    sortByLabel: "Sort by:",
    sortFeatured: "Featured Designs",
    sortHeavyToLight: "Weight: Heavy to Light",
    sortLightToHeavy: "Weight: Light to Heavy",

    noMatchingItems: "No items match your selected filters",
    tryClearingFilters: "Try clearing filters to see more jewellery collections.",
    resetFiltersBtn: "Reset filters",

    handcraftedTitle: "Handcrafted",
    handcraftedSub: "By skilled artisans",
    hallmarkedTitle: "100% Hallmarked",
    hallmarkedSub: "918 BIS Hallmarked Certified Gold",
    freeShippingTitle: "Free insured shipping",
    freeShippingSub: "Safe & secure delivery",
    lifetimeExchangeTitle: "Lifetime exchange",
    lifetimeExchangeSub: "Buy with confidence",
    shopByOccasion: "Shop by Occasion",

    // Filters
    filterAll: "All",
    filterNecklaces: "Necklaces",
    filterEarrings: "Earrings",
    filterBangles: "Bangles",
    filterRings: "Rings",
    filterChains: "Chains",

    filterSilver: "Silver",
    filterGold: "Gold",
    filterTempleType: "Temple",
    filterAntiqueType: "Antique Jewellery",
    filterSilverCoated: "Silver Coated",
    filterGoldChains: "Gold Chains",
    filterKundan: "Kundan",
    filterPolki: "Polki",

    filter22K: "918 BIS Hallmarked",
    filter18K: "18K Gold",

    filterWedding: "Wedding",
    filterFestival: "Festival",
    filterParty: "Party",
    filterEveryday: "Everyday",
    filterGift: "Gift",

    // Contact Page / Showroom
    welcomeEyebrow: "We’d love to welcome you",
    contactTitle1: "Visit Our",
    contactTitle2: "Showroom",
    contactDesc: "Experience our exclusive collection of handcrafted gold jewellery. Discover elegance, trust and tradition at Bohra’s Jewellery.",
    showShopDirections: "Show directions of the shop",
    openGoogleMaps: "Open in Google Maps",
    directoryEyebrow: "STORE & SHOWROOM DIRECTORY",
    addressLandmark: "Address & Landmark",
    storeHours: "Store Hours",
    directHelpline: "Direct Helpline",
    emailConcierge: "Email Concierge",
    legacyQuote1: "More Than Jewellery",
    legacyQuote2: "A Legacy of Trust",
    curatedSetsEyebrow: "CURATED SUITES",
    curatedSetsTitle: "Curated Jewellery Sets",
    curatedSetsSubtitle:
      "Complete handcrafted bridal, temple, and festive suites curated directly from our showroom collections.",
    viewSetBtn: "VIEW SET",
    includedDesignsLabel: "Included Designs",
    backToCollections: "Back to Collections",
    enquireSetWhatsApp: "Enquire in WhatsApp",
    enquirePieceWhatsApp: "Enquire Piece",
    inspectPieceBtn: "Inspect Design",
    setUnavailableTitle: "Curated Set Unavailable",
    setUnavailableDesc:
      "This curated jewellery set is currently unavailable or unpublished. Explore our live showroom collections below.",

    // Brand, Header, Footer & Contact localization
    brandName: "Bohra’s Jewellery",
    pageTitleHome: "Bohra’s Jewellery — Timeless Gold, Modern Elegance",
    pageTitleCollections: "Gold Jewellery Collections — Bohra’s Jewellery",
    pageTitleAbout: "Our Heritage — Bohra’s Jewellery",
    pageTitleContact: "Contact Page — Bohra’s Jewellery",
    mainNavAria: "Main navigation",
    mobileNavAria: "Mobile navigation",
    openMapsTitle: "Open showroom location on Google Maps",
    footerAddress: "No 373, 80ft Road, Banashankari 1st Stage, Bangalore - 560050",
    footerHours: "Mon – Sun: 10:00 AM – 8:00 PM",
    contactMapPinAddress:
      "No 373, Opp. SBM Colony Bus Stop, 80ft Road, Srinivasanagar, Banashankari 1st Stage, Bangalore - 560050",
    contactAddressLine1: "No 373, Opposite SBM Colony Bus Stop,",
    contactAddressLine2: "80ft Road, Srinivasanagar, Banashankari 1st Stage,",
    contactAddressLine3: "Bangalore - 560050, Karnataka",
    storeHoursValue: "Monday – Sunday: 10:00 AM – 8:30 PM (Open 7 Days)",
    directSocialEyebrow: "Direct Social Platforms",
    connectWithUsTitle: "Connect With Us Online",
    socialWhatsApp: "WhatsApp",
    socialInstagram: "Instagram",
    socialFacebook: "Facebook",

    // Live Atelier Showcase, Quick View & Set Detail localization
    atelierGallerySubtitle:
      "Explore our handcrafted jewellery collections from Bohra's Jewellery showroom. Select a collection or set below to browse.",
    allCategoriesTab: "All Categories",
    filterShowcaseAria: "Filter curated showcase by collection",
    galleryRefreshingNotice:
      "Our live showcase gallery is momentarily refreshing. Please browse our curated pieces below or visit our showroom.",
    galleryEmptyNotice: "Curated collections will appear here shortly.",
    atelierShowcaseLabel: "Atelier Showcase",
    signatureCollectionLabel: "Signature Collection",
    photoSingular: "Photo",
    photoPlural: "Photos",
    designSingular: "design",
    designPlural: "designs",
    deckViewCta: "VIEW",
    carouselNavAria: "Collection carousel navigation",
    prevCollectionAria: "Previous collection",
    nextCollectionAria: "Next collection",
    selectCollectionAria: "Select collection",
    noCategoryPhotosYet: "No published photographs in this category yet.",
    primaryShowcaseBadge: "Primary Showcase",
    featuredPrimaryDesign: "Featured Primary Design",
    publishedAtelierDesign: "Published Atelier Design",
    metaCollectionLabel: "Collection",
    metaSetNameLabel: "Set Name",
    metaMaterialPurityLabel: "Material / Purity",
    metaShowcaseStatusLabel: "Showcase Status",
    metaCategoryDesignLabel: "Category Design",
    metaVisualNoteLabel: "Visual Note",
    metaCollectionNotesLabel: "Collection Notes",
    metaSetGalleryLabel: "Set Gallery",
    metaSetOverviewLabel: "Set Overview",
    mainSetPhotographLabel: "Main Set Photograph",
    designPieceLabel: "Design Piece",
    atelierAssuranceTitle: "Bohra's Jewellery — Atelier Assurance",
    atelierAssuranceDesc:
      "100% BIS Hallmarked craftsmanship. Visit our Banashankari 1st Stage, Bangalore showroom (Open 7 days, 10:00 AM – 8:30 PM) or tap below to ask directly on WhatsApp for bespoke sizing, custom orders, and showroom viewing.",
    curatedAtelierSetTitle: "Bohra's Jewellery — Curated Atelier Set",
    curatedAtelierSetDesc:
      "Every design in this suite is 918 BIS Hallmarked gold or authentic heirloom silver craftsmanship, customizable at our Banashankari 1st Stage, Bangalore showroom.",
    handcraftedDesignSingular: "Handcrafted Design",
    handcraftedDesignPlural: "Handcrafted Designs",
    setItemsRefreshing:
      "Individual published pieces for this curated set are currently refreshing. Tap Enquire in WhatsApp above for bespoke showroom assistance.",
    bisHallmarkedShort: "100% BIS Hallmarked",
    setLightboxFallbackDesc:
      "Handcrafted fine jewellery design featured in our bespoke curated collection.",
    grossWeightLabel: "Gross Weight",
    certificationLabel: "Certification",
    closeModalAria: "Close modal",
    switchLangAria: "Switch language between Kannada and English",
    heroPosterAlt: "Royal 918 BIS Hallmarked Kundan and emerald gold choker set with Vedic astrology mandala",
    birthstoneAlt: "Vedic Birthstones and Astrology",
    pledgedAlt: "Release Pledged Gold and Takeover Service",
    marriageAlt: "Vedic Marriage Horoscope and Kundali Matching",
    collectionAltSuffix: "collection",
    aboutHeroAlt: "Bohra's Jewellery Luxury Showroom Showcase",
  },
  kn: {
    home: "ಮುಖಪುಟ",
    collections: "ಆಭರಣ ಸಂಗ್ರಹಣೆ",
    about: "ನಮ್ಮ ಬ್ರ್ಯಾಂಡ್",
    contact: "ಸಂಪರ್ಕ ಪುಟ",
    storeLocation: "ಷೋರೂಂ ವಿಳಾಸ",
    heroEyebrow: "ಪಾರಂಪರಿಕ 918 BIS ಹಾಲ್‌ಮಾರ್ಕ್ ಚಿನ್ನ",
    heroTitle1: "ಶಾಶ್ವತ ಚಿನ್ನ,",
    heroTitle2: "ಆಧುನಿಕ ಸೌಂದರ್ಯ",
    heroDesc: "2008 ರಿಂದ ಕರಕುಶಲ ಚಿನ್ನದ ಆಭರಣಗಳ ಸೇವೆ • 18+ ವರ್ಷಗಳ ನಂಬಿಕೆ.",
    exploreCollections: "ಆಭರಣ ವೀಕ್ಷಿಸಿ",
    bookAppointment: "ಅಪಾಯಿಂಟ್‌ಮೆಂಟ್ ಕಾಯ್ದಿರಿಸಿ",
    showDirections: "ವಿಳಾಸದ ಮಾರ್ಗ ತೋರಿಸಿ",
    goldCertifiedTag: "100% BIS ಹಾಲ್‌ಮಾರ್ಕ್ ಪ್ರಮಾಣೀಕೃತ",
    since2008Tag: "18+ ವರ್ಷಗಳ ನಂಬಿಕೆ • 2008 ರಿಂದ",
    yearsTrust: "18+ ವರ್ಷಗಳ ಸೇವೆ",
    happyCustomers: "500+ ಸಂತೃಪ್ತ ಗ್ರಾಹಕರು",
    certifiedGold: "ಪ್ರಮಾಣೀಕೃತ ಚಿನ್ನ",
    hallmarked: "ಹಾಲ್‌ಮಾರ್ಕ್ ಪ್ರಮಾಣೀಕೃತ",
    ourCollections: "ನಮ್ಮ ಆಭರಣ ಸಂಗ್ರಹಣೆಗಳು",
    shopByCollection: "ಸಂಗ್ರಹಣೆಯ ಪ್ರಕಾರ ಖರೀದಿಸಿ",
    filters: "ಶೋಧಕಗಳು",
    category: "ಆಭರಣ ವರ್ಗ",
    jewelleryType: "ಆಭರಣ ಮಾದರಿ",
    goldPurity: "ಚಿನ್ನದ ಪರಿಶುದ್ಧತೆ",
    occasion: "ಶುಭ ಸಂದರ್ಭ",
    quickView: "ಶೀಘ್ರ ವೀಕ್ಷಣೆ",
    bookShowroomAppointment: "ಷೋರೂಂ ಅಪಾಯಿಂಟ್‌ಮೆಂಟ್ ಕಾಯ್ದಿರಿಸಿ",
    quickViewDirectCall: "ನೇರ ಕರೆ",
    quickViewWhatsApp: "ವಾಟ್ಸಾಪ್ ವಿಚಾರಣೆ",
    browseByCategoryTab: "ವರ್ಗದ ಪ್ರಕಾರ",
    browseByOccasionTab: "ಸಂದರ್ಭದ ಪ್ರಕಾರ",
    navHeader: "ನೆಾವಿಗೇಷನ್",
    ourCategories: "ನಮ್ಮ ಆಭರಣ ವರ್ಗಗಳು",
    visitShowroom: "ನಮ್ಮ ಷೋರೂಂಗೆ ಭೇಟಿ ನೀಡಿ",
    resetFilters: "ಶೋಧಕಗಳನ್ನು ಮರುಹೊಂದಿಸಿ",
    rightsReserved: "ಎಲ್ಲಾ ಹಕ್ಕುಗಳನ್ನು ಕಾಯ್ದಿರಿಸಲಾಗಿದೆ.",
    fineJewelleryTag: "ಕರಕುಶಲ ಪರಂಪರೆಯ ಆಭರಣಗಳು • 100% BIS ಪ್ರಮಾಣೀಕೃತ ಚಿನ್ನ • 2008 ರಿಂದ",
    tagline: "ನಿಮ್ಮ ಕಲ್ಪನೆಗೆ ಬಂಗಾರದ ರೂಪ ನೀಡುತ್ತೇವೆ",
    openMapLocation: "ಮ್ಯಾಪ್ಸ್‌ನಲ್ಲಿ ಷೋರೂಂ ವಿಳಾಸ ನೋಡಿ",

    // Services Banner
    birthstoneTag: "ವೈದಿಕ ಜನ್ಮರತ್ನ ಸಮಾಲೋಚನೆ",
    birthstoneTitle1: "ಜ್ಯೋತಿಷ್ಯ ಮಾರ್ಗದರ್ಶನದ",
    birthstoneTitle2: "ಜನ್ಮರತ್ನಗಳು",
    birthstoneDesc: "ನಿಮ್ಮ ನಕ್ಷತ್ರಕ್ಕೆ ಸೂಕ್ತವಾದ ಪ್ರಮಾಣೀಕೃತ ಜನ್ಮರತ್ನವನ್ನು ಕಂಡುಕೊಳ್ಳಿ.",
    birthstoneBadge: "ಷೋರೂಂನಲ್ಲಿ ಸಮಾಲೋಚನೆ ಲಭ್ಯವಿದೆ",
    pledgedTag: "ಅಡಮಾನ ಚಿನ್ನ ಬಿಡುಗಡೆ ಸೇವೆ",
    pledgedTitle1: "ನಿಮ್ಮ ಅಡಮಾನ",
    pledgedTitle2: "ಚಿನ್ನ ಬಿಡುಗಡೆ ಮಾಡುತ್ತೇವೆ",
    pledgedDesc: "ಬ್ಯಾಂಕ್/ಹಣಕಾಸು ಸಂಸ್ಥೆಗಳಿಂದ ತಕ್ಷಣದ ಚಿನ್ನ ಬಿಡುಗಡೆ ಮತ್ತು ಮಾರುಕಟ್ಟೆ ದರದಲ್ಲಿ ಸ್ವೀಕಾರ.",
    pledgedBadge: "ತಕ್ಷಣ ಬ್ಯಾಂಕ್ ಮತ್ತು ನಗದು ಇತ್ಯರ್ಥ",
    marriageTag: "ವೈದಿಕ ವಿವಾಹ ಜಾತಕ ಸಮಾಲೋಚನೆ",
    marriageTitle1: "ವಿವಾಹ ಜಾತಕ ಮತ್ತು",
    marriageTitle2: "ಕುಂಡಲಿ ಮೈತ್ರಿ",
    marriageDesc: "ವಧು-ವರರ ಜಾತಕ ಹೊಂದಾಣಿಕೆ ಮತ್ತು ವಿವಾಹ ಮಾರ್ಗದರ್ಶನ ಸೇವೆ.",
    marriageBadge: "ಜಾತಕ ಮತ್ತು ಕುಂಡಲಿ ಸಮಾಲೋಚನೆ",

    // Collections
    NECKLACES: "ಹಾರಗಳು",
    EARRINGS: "ಓಲೆಗಳು",
    BANGLES: "ಬಳೆಗಳು",
    RINGS: "ಉಂಗುರಗಳು",
    copyNecklaces: "ಶಾಶ್ವತ ಸೌಂದರ್ಯ",
    copyEarrings: "ಪ್ರತಿಯೊಂದು ವಿನ್ಯಾಸದಲ್ಲೂ ಸೌಂದರ್ಯ",
    copyBangles: "ನಿಮ್ಮ ಕೈಗಳಲ್ಲಿ ಪಾರಂಪರಿಕ ಸೌಂದರ್ಯ",
    copyRings: "ಶಾಶ್ವತ ಪ್ರೀತಿಯ ಸಂಕೇತ",

    // About Page
    aboutStoryEyebrow: "ನಮ್ಮ ಕಥೆ",
    aboutTitle1: "ಬೋಹ್ರಾರವರ",
    aboutTitle2: "ಆಭರಣಗಳು",
    aboutSubtitle: "18+ ವರ್ಷಗಳ ನಂಬಿಕೆ ಮತ್ತು ಸೇವೆಯ ಪಯಣ (2008 ರಿಂದ)",
    aboutDesc: "2008 ರಿಂದ ಬೆಂಗಳೂರಿನ ಬನಶಂಕರಿ 1ನೇ ಹಂತದಲ್ಲಿ — ಪ್ರಾಮಾಣಿಕ ತೂಕ ಮತ್ತು 18+ ವರ್ಷಗಳ ಕುಟುಂಬದ ನಂಬಿಕೆಯೊಂದಿಗೆ 918 BIS ಹಾಲ್‌ಮಾರ್ಕ್ ಚಿನ್ನ ಮತ್ತು 92.5 ಬೆಳ್ಳಿಯ ಆಭರಣಗಳನ್ನು ನೀಡುತ್ತಿದ್ದೇವೆ.",
    journeyEyebrow: "ನಮ್ಮ ಪಯಣ ಮತ್ತು ಪರಂಪರೆ",
    heritageTitle: "ಬೆಂಗಳೂರಿನಲ್ಲಿ 18+ ವರ್ಷಗಳ ನಂಬಿಕೆ, ಶುದ್ಧತೆ ಮತ್ತು ಕಲಾತ್ಮಕ ಸೇವೆ",
    heritageP1: "ಬನಶಂಕರಿ 1ನೇ ಹಂತದ ಶ್ರೀನಿವಾಸನಗರದ 80 ಅಡಿ ರಸ್ತೆಯಲ್ಲಿ 2008 ರಲ್ಲಿ ಆರಂಭವಾದ ಬೋಹ್ರಾ ಜ್ಯುವೆಲರ್ಸ್, ಶುದ್ಧ 918 BIS ಹಾಲ್‌ಮಾರ್ಕ್ ಚಿನ್ನ, ಪ್ರಾಮಾಣಿಕ ತೂಕ ಮತ್ತು ಪ್ರತಿಯೊಂದು ಕುಟುಂಬಕ್ಕೂ ಆತ್ಮೀಯ ಸೇವೆಯ ಭರವಸೆಯೊಂದಿಗೆ ಬೆಳೆದಿದೆ.",
    heritageP2: "ದಕ್ಷಿಣ ಭಾರತದ ಟೆಂಪಲ್ ಆಭರಣಗಳು, ವಧುವಿನ ಕುಂದನ್-ಪೋಲ್ಕಿ ಸೆಟ್‌ಗಳು, ನಕ್ಷಿ ವಿನ್ಯಾಸಗಳು ಹಾಗೂ ದೈನಂದಿನ ಬಳಕೆಯ ಚಿನ್ನದ ಸರಗಳನ್ನು ನುರಿತ ಕುಶಲಕರ್ಮಿಗಳು ಅತ್ಯಂತ ಕಾಳಜಿಯಿಂದ ತಯಾರಿಸುತ್ತಾರೆ.",
    heritageP3: "ನಮ್ಮಲ್ಲಿ ದೊರೆಯುವ ಪ್ರತಿ ಗ್ರಾಂ ಚಿನ್ನವೂ ಅಧಿಕೃತ 918 BIS ಹಾಲ್‌ಮಾರ್ಕ್ ಪ್ರಮಾಣೀಕೃತವಾಗಿದ್ದು, ಶುದ್ಧ 92.5 ಬೆಳ್ಳಿಯ ಆಭರಣಗಳೂ ಲಭ್ಯವಿವೆ. ಕಂಪ್ಯೂಟರೀಕೃತ ಶುದ್ಧತೆ ಪರೀಕ್ಷೆ ಮತ್ತು ಯಾವುದೇ ಗುಪ್ತ ಶುಲ್ಕಗಳಿಲ್ಲದ ನ್ಯಾಯಯುತ ದರದ ಖಾತರಿ ನೀಡುತ್ತೇವೆ.",
    heritageP4: "ಮದುವೆ ಹಾಗೂ ಹಬ್ಬದ ಆಭರಣಗಳ ಜೊತೆಗೆ, ವೈದಿಕ ಜನ್ಮರತ್ನಗಳ ಮಾರ್ಗದರ್ಶನ, ಕುಂಡಲಿ ಹೊಂದಾಣಿಕೆ ಸಲಹೆ ಮತ್ತು ಬ್ಯಾಂಕ್ ಅಥವಾ ಹಣಕಾಸು ಸಂಸ್ಥೆಗಳಲ್ಲಿ ಅಡವಿಟ್ಟ ಚಿನ್ನವನ್ನು ನ್ಯಾಯಯುತ ಮಾರುಕಟ್ಟೆ ದರದಲ್ಲಿ ಬಿಡುಗಡೆ ಮಾಡುವ ಸೇವೆಯನ್ನೂ ಒದಗಿಸುತ್ತೇವೆ.",
    heritageP5: "18+ ವರ್ಷಗಳಲ್ಲಿ ಬೆಂಗಳೂರಿನ 500+ ಕ್ಕೂ ಹೆಚ್ಚು ಸಂತೃಪ್ತ ಕುಟುಂಬಗಳ ಪ್ರೀತಿ ಗಳಿಸಿರುವ ನಾವು, ಶುದ್ಧತೆ, ಪ್ರಾಮಾಣಿಕ ಬೆಲೆ ಮತ್ತು ಮುಂದಿನ ತಲೆಮಾರುಗಳಿಗೂ ಉಳಿಯುವ ಆಭರಣಗಳೊಂದಿಗೆ ಸೇವೆಯನ್ನು ಮುಂದುವರಿಸಲು ಸದಾ ಬದ್ಧರಾಗಿದ್ದೇವೆ.",
    heritageStat1Num: "18+",
    heritageStat1Label: "ವರ್ಷಗಳ ವಿಶ್ವಾಸ (2008 ರಿಂದ)",
    heritageStat2Num: "500+",
    heritageStat2Label: "ಸಂತೃಪ್ತ ಕುಟುಂಬಗಳು",
    heritageStat3Num: "100%",
    heritageStat3Label: "BIS ಹಾಲ್‌ಮಾರ್ಕ್ ಶುದ್ಧತೆ",
    heritageStat4Num: "918 & 92.5",
    heritageStat4Label: "ಪ್ರಮಾಣೀಕೃತ ಚಿನ್ನ & ಬೆಳ್ಳಿ",
    pillarsEyebrow: "ನಮ್ಮ ಭರವಸೆ",
    pillarsTitle: "ಬೋಹ್ರಾ ಜ್ಯುವೆಲರ್ಸ್‌ನ ಮೂಲಸ್ತಂಭಗಳು",
    pillarsSubtitle: "18+ ವರ್ಷಗಳ ಶುದ್ಧ ಚಿನ್ನ, ನುರಿತ ಕರಕುಶಲತೆ ಮತ್ತು ಕುಟುಂಬದ ನಂಬಿಕೆಯ ಬಲ.",
    pillar1Title: "ಶಾಶ್ವತ ಕರಕುಶಲತೆ",
    pillar1Desc: "ಪಾರಂಪರಿಕ ಕುಂದನ್, ಪೋಲ್ಕಿ ಮತ್ತು ಟೆಂಪಲ್ ವಿನ್ಯಾಸಗಳನ್ನು ನುರಿತ ಕುಶಲಕರ್ಮಿಗಳು ತಯಾರಿಸುತ್ತಾರೆ.",
    pillar2Title: "918 BIS ಹಾಲ್‌ಮಾರ್ಕ್ ಚಿನ್ನ",
    pillar2Desc: "ಪ್ರತಿ ಗ್ರಾಂ ಚಿನ್ನಕ್ಕೂ ಅಧಿಕೃತ BIS ಹಾಲ್‌ಮಾರ್ಕ್ ಮತ್ತು ಲೇಸರ್ ಪ್ರಮಾಣೀಕರಣದ ಭರವಸೆ.",
    pillar3Title: "ಆಯ್ದ ಅಪರೂಪದ ರತ್ನಗಳು",
    pillar3Desc: "ನೈಸರ್ಗಿಕ ಕೆಂಪು, ಪಚ್ಚೆ, ದಕ್ಷಿಣ ಸಮುದ್ರದ ಮುತ್ತುಗಳು ಮತ್ತು ಪ್ರಮಾಣೀಕೃತ ರತ್ನಗಳ ಆಯ್ಕೆ.",
    pillar4Title: "ಸಂಪೂರ್ಣ ಪಾರದರ್ಶಕತೆ ಮತ್ತು ನಂಬಿಕೆ",
    pillar4Desc: "ನಿಖರ ತೂಕ, ಯಾವುದೇ ಗುಪ್ತ ಶುಲ್ಕಗಳಿಲ್ಲದ ನ್ಯಾಯಯುತ ದೈನಂದಿನ ಚಿನ್ನದ ದರ.",

    // Footer & Miscellaneous
    footerTagline: "2008 ರಿಂದ 500+ ಕ್ಕೂ ಹೆಚ್ಚು ಸಂತೃಪ್ತ ಗ್ರಾಹಕರಿಗೆ 918 BIS ಹಾಲ್‌ಮಾರ್ಕ್ ಚಿನ್ನದ ಆಭರಣಗಳ ಸೇವೆಯನ್ನು ನೀಡುತ್ತಿದ್ದೇವೆ.",
    bisHallmarkedBadge: "100% BIS ಹಾಲ್‌ಮಾರ್ಕ್ ಚಿನ್ನ",
    footerNavigation: "ನೆಾವಿಗೇಷನ್",
    footerCategories: "ನಮ್ಮ ಆಭರಣ ವರ್ಗಗಳು",
    footerVisitShowroom: "ನಮ್ಮ ಷೋರೂಂಗೆ ಭೇಟಿ ನೀಡಿ",
    catNecklaces: "ಹಾರಗಳು ಮತ್ತು ಚೋಕರ್‌ಗಳು",
    catEarrings: "ಓಲೆಗಳು ಮತ್ತು ಝುಮ್ಕಾಗಳು",
    catBangles: "ಬಳೆಗಳು ಮತ್ತು ಕಡಾಗಳು",
    catRings: "ಉಂಗುರಗಳು",
    catChains: "ಆಂಟಿಕ್ ಸರಪಳಿಗಳು",

    // Collections Page
    collectionsEyebrow: "ಶಾಶ್ವತ ಸೌಂದರ್ಯದ ಪ್ರಪಂಚ",
    collectionsTitle1: "ನಮ್ಮ",
    collectionsTitle2: "ಆಭರಣ ಸಂಗ್ರಹಣೆಗಳು",
    collectionsDesc: "918 BIS ಹಾಲ್‌ಮಾರ್ಕ್ ಪಾರಂಪರಿಕ ಚಿನ್ನ, ಕುಂದನ್ ವಧುವಿನ ಆಭರಣಗಳು ಮತ್ತು ನವರತ್ನಗಳ ಸಂಗ್ರಹಣೆ.",
    shopByCollectionKicker: "ವಿಭಾಗಗಳ ಪ್ರಕಾರ ಖರೀದಿಸಿ",
    bridalTitle: "ವಧುವಿನ ಆಭರಣ",
    bridalCopy: "ಪಾರಂಪರಿಕ ವಧುವಿನ ಹಾರಗಳು",
    templeTitle: "ಟೆಂಪಲ್ ಆಭರಣ",
    templeCopy: "ಸಾಂಪ್ರದಾಯಿಕ ಟೆಂಪಲ್ ಡಿಸೈನ್ಸ್",
    diamondTitle: "ವಜ್ರದ ಆಭರಣ",
    diamondCopy: "ಆಧುನಿಕ ವಜ್ರದ ಸೌಂದರ್ಯ",
    antiqueTitle: "ಆಂಟಿಕ್ ಆಭರಣ",
    antiqueCopy: "ಪಾರಂಪರಿಕ ಕಲಾಕೃತಿಗಳು",
    dailyWearTitle: "ದೈನಂದಿನ ಬಳಕೆ",
    dailyWearCopy: "ದೈನಂದಿನ ಸುಂದರ ಸರಪಳಿಗಳು",

    // Stack Cards Discovery
    stackSectionEyebrow: "ನಮ್ಮ ಸಂಗ್ರಹಗಳು",
    stackSectionTitle: "ವಿಭಾಗವಾರು ಆಭರಣಗಳು",
    stackSectionDesc: "ವಿನ್ಯಾಸಗಳನ್ನು ನೋಡಲು ವರ್ಗವನ್ನು ಆರಿಸಿ.",
    deckSuiteLabel: "ಸಂಗ್ರಹ",
    deckOfLabel: "ರ ಪೈಕಿ",
    deckDrawNext: "ಮುಂದಿನ ↷",
    deckDrawPrev: "↶ ಹಿಂದಿನ",
    deckRevealBtn: "ಆರಿಸಿ →",
    deckViewingBtn: "ಆಯ್ಕೆಯಾಗಿದೆ ✓",
    deckDesignsLabel: "ವಿನ್ಯಾಸಗಳು",
    deckInSuiteLabel: "ವಿನ್ಯಾಸಗಳು",
    deckHint: "ವಿನ್ಯಾಸಗಳನ್ನು ಕೆಳಗೆ ನೋಡಲು ಕಾರ್ಡ್ ಮೇಲೆ ಒತ್ತಿ.",
    stackCardRingsTitle: "ಉಂಗುರಗಳು",
    stackCardRingsTag: "18K & 918 BIS ಚಿನ್ನ",
    stackCardRingsDesc: "ಸಾಲಿಟೇರ್, ಬ್ಯಾಂಡ್‌ಗಳು ಮತ್ತು ಉಂಗುರಗಳು.",
    stackCardSilverTitle: "ಬೆಳ್ಳಿಯ ಆಭರಣಗಳು",
    stackCardSilverTag: "ಶುದ್ಧ ಬೆಳ್ಳಿ",
    stackCardSilverDesc: "ಬೆಳ್ಳಿ ಬಳೆಗಳು, ಚೋಕರ್‌ಗಳು ಮತ್ತು ಪೂಜಾ ಸಾಮಗ್ರಿಗಳು.",
    stackCardNecklacesTitle: "ಚಿನ್ನದ ಹಾರಗಳು",
    stackCardNecklacesTag: "918 BIS ಹಾಲ್‌ಮಾರ್ಕ್",
    stackCardNecklacesDesc: "ಚೋಕರ್‌ಗಳು, ಬ್ರೈಡಲ್ ಸೆಟ್‌ಗಳು ಮತ್ತು ಹಾರಗಳು.",
    stackCardBanglesTitle: "ಬಳೆಗಳು ಮತ್ತು ಕಡಗಳು",
    stackCardBanglesTag: "918 BIS ಚಿನ್ನ",
    stackCardBanglesDesc: "ಕುಂದನ್ ಕಡಗಳು, ಆ್ಯಂಟಿಕ್ ಸೆಟ್‌ಗಳು ಮತ್ತು ಬಳೆಗಳು.",
    stackCardChainsTitle: "ಸರಗಳು ಮತ್ತು ಚೈನ್‌ಗಳು",
    stackCardChainsTag: "918 BIS ಚಿನ್ನ",
    stackCardChainsDesc: "ದೈನಂದಿನ ಸರಗಳು, ಟೆಂಪಲ್ ಸರಗಳು ಮತ್ತು ಪೆಂಡೆಂಟ್‌ಗಳು.",
    stackCardEarringsTitle: "ಓಲೆಗಳು ಮತ್ತು ಜುಮುಕಿಗಳು",
    stackCardEarringsTag: "918 BIS ಚಿನ್ನ",
    stackCardEarringsDesc: "ಜುಮುಕಿಗಳು, ಸ್ಟಡ್‌ಗಳು ಮತ್ತು ಡ್ರಾಪ್ ಇಯರ್‌ರಿಂಗ್ಸ್.",
    stackSelectedRowTitle: "ಆಯ್ಕೆಮಾಡಿದ ವರ್ಗ",
    stackItemsFound: "ವಿನ್ಯಾಸಗಳು ಲಭ್ಯ",
    stackViewAllCatalog: "ಎಲ್ಲಾ ಆಭರಣಗಳು",
    stackClearSelection: "ಎಲ್ಲವನ್ನೂ ವೀಕ್ಷಿಸಿ",
    stackQuickViewBtn: "ವೀಕ್ಷಿಸಿ",
    stackEnquireBtn: "ವಾಟ್ಸಾಪ್",
    selectedTag: "ಆಯ್ಕೆಯಾಗಿದೆ",
    viewingRowLabel: "ಕೆಳಗೆ ನೋಡಿ ↓",
    chooseLabel: "ಆರಿಸಿ →",
    exploreAllBtn: "ಎಲ್ಲಾ 24 ವಿನ್ಯಾಸಗಳನ್ನು ವೀಕ್ಷಿಸಿ",
    stackCardAllTitle: "ಎಲ್ಲಾ ಆಭರಣಗಳು",
    stackCardAllTag: "918 BIS ಚಿನ್ನ & ಬೆಳ್ಳಿ",
    stackCardAllDesc: "ನಮ್ಮ ಎಲ್ಲಾ 24 ಹಾಲ್‌ಮಾರ್ಕ್ ಆಭರಣಗಳನ್ನು ವೀಕ್ಷಿಸಿ.",
    occasionTempleWearTitle: "ದೇವಸ್ಥಾನದ ಆಭರಣ",
    occasionTempleWearDesc: "ಹಬ್ಬ ಮತ್ತು ಪೂಜೆಗಳಿಗೆ",
    occasionDailyWearTitle: "ದೈನಂದಿನ ಬಳಕೆ",
    occasionDailyWearDesc: "ದೈನಂದಿನ ಬಳಕೆಗೆ ಸೂಕ್ತ",
    occasionBridalWearTitle: "ವಧುವಿನ ಆಭರಣ",
    occasionBridalWearDesc: "ಮದುವೆ ಸಮಾರಂಭಗಳಿಗೆ",
    occasionGiftsTitle: "ಉಡುಗೊರೆಗಳು",
    occasionGiftsDesc: "ಚಿನ್ನ ಮತ್ತು ಬೆಳ್ಳಿ ಉಡುಗೊರೆಗಳು",

    showingResults: "ತೋರಿಸಲಾಗುತ್ತಿದೆ",
    ofResults: "ರ ಪೈಕಿ",
    resultsLabel: "ಫಲಿತಾಂಶಗಳು",
    sortByLabel: "ವಿಂಗಡಣೆ:",
    sortFeatured: "ಪ್ರಮುಖ ಆಭರಣಗಳು",
    sortHeavyToLight: "ತೂಕ: ಹೆಚ್ಚಿನಿಂದ ಕಡಿಮೆಗೆ",
    sortLightToHeavy: "ತೂಕ: ಕಡಿಮೆಯಿಂದ ಹೆಚ್ಚಿಗೆ",

    noMatchingItems: "ನೀವು ಆರಿಸಿದ ಶೋಧಕಗಳಿಗೆ ಯಾವುದೇ ಆಭರಣಗಳು ಸಿಕ್ಕಿಲ್ಲ",
    tryClearingFilters: "ಮತ್ತಷ್ಟು ಆಭರಣಗಳನ್ನು ನೋಡಲು ಶೋಧಕಗಳನ್ನು ಮರುಹೊಂದಿಸಿ.",
    resetFiltersBtn: "ಶೋಧಕಗಳನ್ನು ಮರುಹೊಂದಿಸಿ",

    handcraftedTitle: "ಕರಕುಶಲ ಕಲೆ",
    handcraftedSub: "ನುರಿತ ಕುಶಲಕರ್ಮಿಗಳಿಂದ",
    hallmarkedTitle: "100% ಹಾಲ್‌ಮಾರ್ಕ್",
    hallmarkedSub: "918 BIS ಹಾಲ್‌ಮಾರ್ಕ್ ಪ್ರಮಾಣೀಕೃತ ಚಿನ್ನ",
    freeShippingTitle: "ಉಚಿತ ವಿಮೆ ಹೊಂದಿದ ಡೆಲಿವರಿ",
    freeShippingSub: "ಸುರಕ್ಷಿತ ಡೆಲಿವರಿ",
    lifetimeExchangeTitle: "ಜೀವಮಾನದ ಎಕ್ಸ್‌ಚೇಂಜ್",
    lifetimeExchangeSub: "ನಂಬಿಕೆಯಿಂದ ಖರೀದಿಸಿ",
    shopByOccasion: "ಸಂದರ್ಭದ ಪ್ರಕಾರ ಖರೀದಿಸಿ",

    // Filters
    filterAll: "ಎಲ್ಲವೂ",
    filterNecklaces: "ಹಾರಗಳು",
    filterEarrings: "ಓಲೆಗಳು",
    filterBangles: "ಬಳೆಗಳು",
    filterRings: "ಉಂಗುರಗಳು",
    filterChains: "ಸರಪಳಿಗಳು",

    filterSilver: "ಬೆಳ್ಳಿ",
    filterGold: "ಚಿನ್ನ",
    filterTempleType: "ಟೆಂಪಲ್ ಡಿಸೈನ್",
    filterAntiqueType: "ಆಂಟಿಕ್ ಆಭರಣ",
    filterSilverCoated: "ಬೆಳ್ಳಿ ಕೋಟೆಡ್",
    filterGoldChains: "ಚಿನ್ನದ ಸರಗಳು",
    filterKundan: "ಕುಂದನ್",
    filterPolki: "ಪೋಲ್ಕಿ",

    filter22K: "918 BIS ಹಾಲ್‌ಮಾರ್ಕ್",
    filter18K: "18K ಚಿನ್ನ",

    filterWedding: "ಮದುವೆ",
    filterFestival: "ಹಬ್ಬದ ದಿನ",
    filterParty: "ಪಾರ್ಟಿ",
    filterEveryday: "ದೈನಂದಿನ ಬಳಕೆ",
    filterGift: "ಉಡುಗೊರೆ",

    // Contact Page / Showroom
    welcomeEyebrow: "ನಿಮ್ಮನ್ನು ಸುಸ್ವಾಗತಿಸುತ್ತೇವೆ",
    contactTitle1: "ನಮ್ಮ ಷೋರೂಂಗೆ",
    contactTitle2: "ಭೇಟಿ ನೀಡಿ",
    contactDesc: "ನಮ್ಮ ಕರಕುಶಲ 918 BIS ಹಾಲ್‌ಮಾರ್ಕ್ ಚಿನ್ನದ ಆಭರಣಗಳನ್ನು ಹತ್ತಿರದಿಂದ ವೀಕ್ಷಿಸಿ. ಬೋಹ್ರಾಸ್ ಜ್ಯುವೆಲ್ಲರಿಯಲ್ಲಿ ನಂಬಿಕೆ ಮತ್ತು ಪರಂಪರೆಯನ್ನು ಅನುಭವಿಸಿ.",
    showShopDirections: "ಷೋರೂಂ ವಿಳಾಸದ ಮಾರ್ಗ ನೋಡಿ",
    openGoogleMaps: "ಗೂಗಲ್ ಮ್ಯಾಪ್ಸ್‌ನಲ್ಲಿ ನೋಡಿ",
    directoryEyebrow: "ಷೋರೂಂ ಮಾಹಿತಿ ಮತ್ತು ವಿಳಾಸ",
    addressLandmark: "ವಿಳಾಸ ಮತ್ತು ಲ್ಯಾಂಡ್‌ಮಾರ್ಕ್",
    storeHours: "ಷೋರೂಂ ಕೆಲಸದ ಸಮಯ",
    directHelpline: "ನೇರ ಸಹಾಯವಾಣಿ",
    emailConcierge: "ಇಮೇಲ್ ಬೆಂಬಲ",
    legacyQuote1: "ಕೇವಲ ಆಭರಣವಲ್ಲ",
    legacyQuote2: "ಐದು ದಶಕಗಳ ನಂಬಿಕೆ",
    curatedSetsEyebrow: "ವಿಶೇಷ ಸಂಗ್ರಹಗಳು",
    curatedSetsTitle: "ವಿಶೇಷ ಆಭರಣ ಸೆಟ್‌ಗಳು",
    curatedSetsSubtitle:
      "ನಮ್ಮ ಶೋರೂಂ ಸಂಗ್ರಹಗಳಿಂದ ನೇರವಾಗಿ ಸಂಯೋಜಿಸಿದ ಸಂಪೂರ್ಣ ವಧುವಿನ, ದೇವಾಲಯದ ಮತ್ತು ಹಬ್ಬದ ಆಭರಣ ಸೆಟ್‌ಗಳು.",
    viewSetBtn: "ಸೆಟ್ ವೀಕ್ಷಿಸಿ",
    includedDesignsLabel: "ಒಳಗೊಂಡಿರುವ ವಿನ್ಯಾಸಗಳು",
    backToCollections: "ಸಂಗ್ರಹಗಳಿಗೆ ಹಿಂತಿರುಗಿ",
    enquireSetWhatsApp: "WhatsApp ನಲ್ಲಿ ವಿಚಾರಿಸಿ",
    enquirePieceWhatsApp: "ವಿನ್ಯಾಸದ ಬಗ್ಗೆ ಕೇಳಿ",
    inspectPieceBtn: "ವಿನ್ಯಾಸ ನೋಡಿ",
    setUnavailableTitle: "ವಿಶೇಷ ಸೆಟ್ ಲಭ್ಯವಿಲ್ಲ",
    setUnavailableDesc:
      "ಈ ವಿಶೇಷ ಆಭರಣ ಸೆಟ್ ಪ್ರಸ್ತುತ ಲಭ್ಯವಿಲ್ಲ ಅಥವಾ ಪ್ರಕಟಿಸಲಾಗಿಲ್ಲ. ದಯವಿಟ್ಟು ನಮ್ಮ ಲೈವ್ ಸಂಗ್ರಹಗಳನ್ನು ವೀಕ್ಷಿಸಿ.",

    // Brand, Header, Footer & Contact localization
    brandName: "ಬೋಹ್ರಾ ಜ್ಯುವೆಲರ್ಸ್",
    pageTitleHome: "ಬೋಹ್ರಾ ಜ್ಯುವೆಲರ್ಸ್ — ಶಾಶ್ವತ ಚಿನ್ನ, ಆಧುನಿಕ ಸೌಂದರ್ಯ",
    pageTitleCollections: "ಚಿನ್ನದ ಆಭರಣ ಸಂಗ್ರಹಗಳು — ಬೋಹ್ರಾ ಜ್ಯುವೆಲರ್ಸ್",
    pageTitleAbout: "ನಮ್ಮ ಪರಂಪರೆ — ಬೋಹ್ರಾ ಜ್ಯುವೆಲರ್ಸ್",
    pageTitleContact: "ಸಂಪರ್ಕ ಪುಟ — ಬೋಹ್ರಾ ಜ್ಯುವೆಲರ್ಸ್",
    mainNavAria: "ಮುಖ್ಯ ನ್ಯಾವಿಗೇಷನ್",
    mobileNavAria: "ಮೊಬೈಲ್ ನ್ಯಾವಿಗೇಷನ್",
    openMapsTitle: "ಗೂಗಲ್ ಮ್ಯಾಪ್ಸ್‌ನಲ್ಲಿ ಷೋರೂಂ ವಿಳಾಸವನ್ನು ತೆರೆಯಿರಿ",
    footerAddress: "ಸಂ. 373, 80 ಅಡಿ ರಸ್ತೆ, ಬನಶಂಕರಿ 1ನೇ ಹಂತ, ಬೆಂಗಳೂರು - 560050",
    footerHours: "ಸೋಮ – ಭಾನು: ಬೆಳಗ್ಗೆ 10:00 – ರಾತ್ರಿ 8:00",
    contactMapPinAddress:
      "ಸಂ. 373, ಎಸ್‌ಬಿಎಂ ಕಾಲೋನಿ ಬಸ್ ನಿಲ್ದಾಣದ ಎದುರು, 80 ಅಡಿ ರಸ್ತೆ, ಶ್ರೀನಿವಾಸನಗರ, ಬನಶಂಕರಿ 1ನೇ ಹಂತ, ಬೆಂಗಳೂರು - 560050",
    contactAddressLine1: "ಸಂ. 373, ಎಸ್‌ಬಿಎಂ ಕಾಲೋನಿ ಬಸ್ ನಿಲ್ದಾಣದ ಎದುರು,",
    contactAddressLine2: "80 ಅಡಿ ರಸ್ತೆ, ಶ್ರೀನಿವಾಸನಗರ, ಬನಶಂಕರಿ 1ನೇ ಹಂತ,",
    contactAddressLine3: "ಬೆಂಗಳೂರು - 560050, ಕರ್ನಾಟಕ",
    storeHoursValue: "ಸೋಮವಾರ – ಭಾನುವಾರ: ಬೆಳಗ್ಗೆ 10:00 – ರಾತ್ರಿ 8:30 (ವಾರದ 7 ದಿನವೂ ತೆರೆದಿರುತ್ತದೆ)",
    directSocialEyebrow: "ನೇರ ಸಾಮಾಜಿಕ ವೇದಿಕೆಗಳು",
    connectWithUsTitle: "ಆನ್‌ಲೈನ್‌ನಲ್ಲಿ ನಮ್ಮೊಂದಿಗೆ ಸಂಪರ್ಕಿಸಿ",
    socialWhatsApp: "ವಾಟ್ಸಾಪ್",
    socialInstagram: "ಇನ್‌ಸ್ಟಾಗ್ರಾಮ್",
    socialFacebook: "ಫೇಸ್‌ಬುಕ್",

    // Live Atelier Showcase, Quick View & Set Detail localization
    atelierGallerySubtitle:
      "ಬೋಹ್ರಾ ಜ್ಯುವೆಲರ್ಸ್ ಶೋರೂಂನಿಂದ ಕೈಯಿಂದ ತಯಾರಿಸಿದ ಆಭರಣ ಸಂಗ್ರಹಗಳನ್ನು ಅನ್ವೇಷಿಸಿ. ವೀಕ್ಷಿಸಲು ಕೆಳಗಿನ ಸಂಗ್ರಹ ಅಥವಾ ಸೆಟ್ ಅನ್ನು ಆಯ್ಕೆಮಾಡಿ.",
    allCategoriesTab: "ಎಲ್ಲಾ ವರ್ಗಗಳು",
    filterShowcaseAria: "ಸಂಗ್ರಹದ ಮೂಲಕ ಪ್ರದರ್ಶನವನ್ನು ಫಿಲ್ಟರ್ ಮಾಡಿ",
    galleryRefreshingNotice:
      "ನಮ್ಮ ಲೈವ್ ಪ್ರದರ್ಶನ ಗ್ಯಾಲರಿ ಕ್ಷಣಿಕವಾಗಿ ನವೀಕರಣಗೊಳ್ಳುತ್ತಿದೆ. ದಯವಿಟ್ಟು ಕೆಳಗಿನ ವಿನ್ಯಾಸಗಳನ್ನು ನೋಡಿ ಅಥವಾ ನಮ್ಮ ಶೋರೂಂಗೆ ಭೇಟಿ ನೀಡಿ.",
    galleryEmptyNotice: "ವಿಶೇಷ ಸಂಗ್ರಹಗಳು ಶೀಘ್ರದಲ್ಲೇ ಇಲ್ಲಿ ಕಾಣಿಸಿಕೊಳ್ಳುತ್ತವೆ.",
    atelierShowcaseLabel: "ಆಟೆಲಿಯರ್ ಪ್ರದರ್ಶನ",
    signatureCollectionLabel: "ವಿಶೇಷ ಸಂಗ್ರಹ",
    photoSingular: "ಚಿತ್ರ",
    photoPlural: "ಚಿತ್ರಗಳು",
    designSingular: "ವಿನ್ಯಾಸ",
    designPlural: "ವಿನ್ಯಾಸಗಳು",
    deckViewCta: "ವೀಕ್ಷಿಸಿ",
    carouselNavAria: "ಸಂಗ್ರಹ ಕ್ಯಾರೌಸೆಲ್ ನ್ಯಾವಿಗೇಷನ್",
    prevCollectionAria: "ಹಿಂದಿನ ಸಂಗ್ರಹ",
    nextCollectionAria: "ಮುಂದಿನ ಸಂಗ್ರಹ",
    selectCollectionAria: "ಸಂಗ್ರಹ ಆಯ್ಕೆಮಾಡಿ",
    noCategoryPhotosYet: "ಈ ವರ್ಗದಲ್ಲಿ ಇನ್ನೂ ಯಾವುದೇ ಪ್ರಕಟಿತ ಛಾಯಾಚಿತ್ರಗಳಿಲ್ಲ.",
    primaryShowcaseBadge: "ಪ್ರಮುಖ ಪ್ರದರ್ಶನ",
    featuredPrimaryDesign: "ಪ್ರಮುಖ ವಿಶೇಷ ವಿನ್ಯಾಸ",
    publishedAtelierDesign: "ಪ್ರಕಟಿತ ಆಟೆಲಿಯರ್ ವಿನ್ಯಾಸ",
    metaCollectionLabel: "ಸಂಗ್ರಹ",
    metaSetNameLabel: "ಸೆಟ್ ಹೆಸರು",
    metaMaterialPurityLabel: "ವಸ್ತು / ಶುದ್ಧತೆ",
    metaShowcaseStatusLabel: "ಪ್ರದರ್ಶನ ಸ್ಥಿತಿ",
    metaCategoryDesignLabel: "ವರ್ಗದ ವಿನ್ಯಾಸ",
    metaVisualNoteLabel: "ಚಿತ್ರದ ಟಿಪ್ಪಣಿ",
    metaCollectionNotesLabel: "ಸಂಗ್ರಹ ವಿವರಗಳು",
    metaSetGalleryLabel: "ಸೆಟ್ ಗ್ಯಾಲರಿ",
    metaSetOverviewLabel: "ಸೆಟ್ ವಿವರ",
    mainSetPhotographLabel: "ಮುಖ್ಯ ಸೆಟ್ ಛಾಯಾಚಿತ್ರ",
    designPieceLabel: "ವಿನ್ಯಾಸದ ಭಾಗ",
    atelierAssuranceTitle: "ಬೋಹ್ರಾ ಜ್ಯುವೆಲರ್ಸ್ — ಶುದ್ಧತೆಯ ಭರವಸೆ",
    atelierAssuranceDesc:
      "100% BIS ಹಾಲ್‌ಮಾರ್ಕ್ ಕರಕುಶಲತೆ. ನಮ್ಮ ಬನಶಂಕರಿ 1ನೇ ಹಂತ, ಬೆಂಗಳೂರು ಶೋರೂಂಗೆ ಭೇಟಿ ನೀಡಿ (ವಾರದ 7 ದಿನವೂ ಬೆಳಗ್ಗೆ 10:00 – ರಾತ್ರಿ 8:30) ಅಥವಾ ಕಸ್ಟಮ್ ಆರ್ಡರ್‌ಗಳು ಮತ್ತು ವೀಕ್ಷಣೆಗಾಗಿ ಕೆಳಗಿನ WhatsApp ಬಟನ್ ಒತ್ತಿ.",
    curatedAtelierSetTitle: "ಬೋಹ್ರಾ ಜ್ಯುವೆಲರ್ಸ್ — ವಿಶೇಷ ಆಭರಣ ಸೆಟ್",
    curatedAtelierSetDesc:
      "ಈ ಸೆಟ್‌ನಲ್ಲಿರುವ ಪ್ರತಿಯೊಂದು ವಿನ್ಯಾಸವೂ 918 BIS ಹಾಲ್‌ಮಾರ್ಕ್ ಚಿನ್ನ ಅಥವಾ ಶುದ್ಧ ಪರಂಪರೆಯ ಬೆಳ್ಳಿ ಕರಕುಶಲತೆಯಾಗಿದ್ದು, ನಮ್ಮ ಬನಶಂಕರಿ 1ನೇ ಹಂತ, ಬೆಂಗಳೂರು ಶೋರೂಂನಲ್ಲಿ ಕಸ್ಟಮೈಸ್ ಮಾಡಬಹುದು.",
    handcraftedDesignSingular: "ಕರಕುಶಲ ವಿನ್ಯಾಸ",
    handcraftedDesignPlural: "ಕರಕುಶಲ ವಿನ್ಯಾಸಗಳು",
    setItemsRefreshing:
      "ಈ ವಿಶೇಷ ಸೆಟ್‌ನ ಪ್ರತ್ಯೇಕ ವಿನ್ಯಾಸಗಳು ಪ್ರಸ್ತುತ ನವೀಕರಣಗೊಳ್ಳುತ್ತಿವೆ. ಸಹಾಯಕ್ಕಾಗಿ ಮೇಲಿನ WhatsApp ವಿಚಾರಣೆ ಬಟನ್ ಒತ್ತಿ.",
    bisHallmarkedShort: "100% BIS ಹಾಲ್‌ಮಾರ್ಕ್",
    setLightboxFallbackDesc:
      "ನಮ್ಮ ವಿಶೇಷ ಸಂಗ್ರಹದಲ್ಲಿ ಪ್ರದರ್ಶಿಸಲಾದ ಕೈಯಿಂದ ತಯಾರಿಸಿದ ಉತ್ತಮ ಆಭರಣ ವಿನ್ಯಾಸ.",
    grossWeightLabel: "ಒಟ್ಟು ತೂಕ",
    certificationLabel: "ಪ್ರಮಾಣೀಕರಣ",
    closeModalAria: "ಮಾಡಲ್ ಮುಚ್ಚಿ",
    switchLangAria: "ಕನ್ನಡ ಮತ್ತು ಇಂಗ್ಲಿಷ್ ನಡುವೆ ಭಾಷೆಯನ್ನು ಬದಲಾಯಿಸಿ",
    heroPosterAlt: "ವೈದಿಕ ಜ್ಯೋತಿಷ್ಯ ಮಂಡಲದೊಂದಿಗೆ ರಾಯಲ್ 918 BIS ಹಾಲ್‌ಮಾರ್ಕ್ ಕುಂದನ್ ಮತ್ತು ಪಚ್ಚೆ ಚಿನ್ನದ ಚೋಕರ್ ಸೆಟ್",
    birthstoneAlt: "ವೈದಿಕ ಜನ್ಮರತ್ನಗಳು ಮತ್ತು ಜ್ಯೋತಿಷ್ಯ ಸೇವೆ",
    pledgedAlt: "ಅಡವಿಟ್ಟ ಚಿನ್ನ ಬಿಡುಗಡೆ ಮತ್ತು ಸ್ವಾಧೀನ ಸೇವೆ",
    marriageAlt: "ವೈದಿಕ ವಿವಾಹ ಜಾತಕ ಮತ್ತು ಕುಂಡಲಿ ಹೊಂದಾಣಿಕೆ",
    collectionAltSuffix: "ಸಂಗ್ರಹ",
    aboutHeroAlt: "ಬೋಹ್ರಾ ಜ್ಯುವೆಲರ್ಸ್ ಶೋರೂಂ ಪ್ರದರ್ಶನ",
  }
};

const LanguageContext = createContext<LanguageContextType>({
  lang: "en",
  setLang: () => {},
  t: (k) => k,
});

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Language>("en");

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem("bohras_lang");
      if (saved === "kn" || saved === "en") {
        setLangState(saved);
        document.documentElement.lang = saved;
      }
    } catch {
      // Ignore storage access restrictions
    }

    const handleExternalLangChange = (e: Event) => {
      const next = (e as CustomEvent<Language>).detail;
      if (next === "en" || next === "kn") {
        setLangState(next);
        document.documentElement.lang = next;
      }
    };
    window.addEventListener("bohras-lang-change", handleExternalLangChange);
    return () => window.removeEventListener("bohras-lang-change", handleExternalLangChange);
  }, []);

  const setLang = useCallback((nextLang: Language) => {
    setLangState(nextLang);
    try {
      window.localStorage.setItem("bohras_lang", nextLang);
      document.documentElement.lang = nextLang;
      window.dispatchEvent(new CustomEvent<Language>("bohras-lang-change", { detail: nextLang }));
    } catch {
      // Ignore storage access restrictions
    }
  }, []);

  const t = useCallback(
    (key: string) => {
      return translations[lang]?.[key] ?? translations["en"]?.[key] ?? key;
    },
    [lang],
  );

  return (
    <LanguageContext.Provider value={{ lang, setLang, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}

export function LanguageSwitcher() {
  const { lang, setLang, t } = useLanguage();
  return (
    <button
      className="lang-switcher-btn"
      onClick={() => setLang(lang === "en" ? "kn" : "en")}
      title={lang === "en" ? "ಕನ್ನಡಕ್ಕೆ ಬದಲಾಯಿಸಿ" : "Switch to English"}
      aria-label={t("switchLangAria")}
    >
      <Globe size={14} />
      <span>{lang === "en" ? "ಕನ್ನಡ" : "EN"}</span>
    </button>
  );
}

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const { t } = useLanguage();

  const navItems = [
    { to: "/", label: t("home") },
    { to: "/collections", label: t("collections") },
    { to: "/about", label: t("about") },
    { to: "/contact", label: t("contact") },
  ] as const;

  return (
    <header className="site-header">
      <div className="site-shell header-inner">
        <Link to="/" className="brand" aria-label={t("brandName")}>
          <img src={officialLogoMark} alt={t("brandName")} className="brand-icon-img" />
          <div className="brand-text">
            <strong className="brand-name">{t("brandName")}</strong>
            <small className="brand-slogan">{t("tagline")}</small>
          </div>
        </Link>
        <nav className="desktop-nav" aria-label={t("mainNavAria")}>
          {navItems.map((item) => (
            <Link key={item.to} to={item.to} activeOptions={{ exact: item.to === "/" }} activeProps={{ className: "active" }}>
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="header-actions">
          <LanguageSwitcher />
          <a
            href={GOOGLE_MAPS_URL}
            target="_blank"
            rel="noreferrer"
            className="header-location-btn"
            title={t("openMapsTitle")}
          >
            <MapPin size={15} />
            <span className="location-btn-text">{t("storeLocation")}</span>
          </a>
          <button
            className="icon-button mobile-toggle"
            aria-label={open ? t("closeModalAria") : t("mainNavAria")}
            onClick={() => setOpen(!open)}
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>
      {open && (
        <nav className="mobile-nav" aria-label={t("mobileNavAria")}>
          {navItems.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              activeOptions={{ exact: item.to === "/" }}
              activeProps={{ className: "active" }}
              onClick={() => setOpen(false)}
            >
              {item.label}
            </Link>
          ))}
          <div className="mobile-actions">
            <LanguageSwitcher />
            <a
              href={GOOGLE_MAPS_URL}
              target="_blank"
              rel="noreferrer"
              className="mobile-location-link"
              onClick={() => setOpen(false)}
            >
              <MapPin size={16} /> <span>{t("openMapLocation")}</span>
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}

function Eyebrow({ children }: { children: ReactNode }) {
  return (
    <div className="eyebrow">
      <span className="eyebrow-text">{children}</span>
    </div>
  );
}

function GoldButton({ children, outline = false, onClick }: { children: ReactNode; outline?: boolean; onClick?: () => void }) {
  return <button onClick={onClick} className={outline ? "gold-button outline" : "gold-button"}>{children}<ArrowRight /></button>;
}



const collections = [
  { key: "NECKLACES", copyKey: "copyNecklaces", image: necklacesImage, category: "necklaces" },
  { key: "EARRINGS", copyKey: "copyEarrings", image: earringsImage, category: "earrings" },
  { key: "BANGLES", copyKey: "copyBangles", image: banglesImage, category: "bangles" },
  { key: "RINGS", copyKey: "copyRings", image: ringsImage, category: "rings" },
];

function CollectionCard({
  item,
  liveCategory,
  onClick,
}: {
  item: (typeof collections)[number];
  liveCategory?: PublicShowcaseCategory | undefined;
  onClick?: () => void;
}) {
  const { t } = useLanguage();
  const [imgFailed, setImgFailed] = useState(false);
  const title = t(item.key);
  const copy = t(item.copyKey);
  const resolvedSrc =
    !imgFailed && liveCategory?.primaryImageUrl ? liveCategory.primaryImageUrl : item.image;
  const resolvedAlt =
    !imgFailed && liveCategory?.primaryImageUrl && liveCategory.primaryAltText
      ? liveCategory.primaryAltText
      : `${title} ${t("collectionAltSuffix")}`;

  return (
    <Link to="/collections" search={{ category: item.category }} className="collection-card" onClick={onClick}>
      <div className="collection-card-thumb">
        <img
          src={resolvedSrc}
          alt={resolvedAlt}
          loading="eager"
          decoding="async"
          width={500}
          height={400}
          onError={() => setImgFailed(true)}
        />
      </div>
      <div className="collection-card-details">
        <h3>{title}</h3>
        <p>{copy}</p>
        <span className="collection-arrow-circle">
          <ArrowRight size={13} />
        </span>
      </div>
    </Link>
  );
}


export function HumanCraftedGoldFrame() {
  return (
    <div className="human-crafted-gold-frame" aria-hidden="true">
      <div className="corner-bracket top-left" />
      <div className="corner-bracket top-right" />
      <div className="corner-bracket bottom-left" />
      <div className="corner-bracket bottom-right" />
    </div>
  );
}

function HeroCinematicVideo() {
  const { t } = useLanguage();
  const [isMobile, setIsMobile] = useState(false);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(typeof window !== "undefined" && window.innerWidth <= 768);
    };
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  useEffect(() => {
    const videoEl = videoRef.current;
    if (!videoEl) return;
    videoEl.muted = true;
    videoEl.defaultMuted = true;
    const playPromise = videoEl.play();
    if (playPromise && typeof playPromise.catch === "function") {
      playPromise.catch(() => {
        // Ignore browser autoplay rejection when low-power mode or policy restricts playback
      });
    }
  }, [isMobile]);

  const videoMp4 = isMobile ? "/bohras_hero_cinematic_mobile.mp4" : "/bohras_hero_cinematic.mp4";
  const videoWebm = isMobile ? "/bohras_hero_cinematic_mobile.webm" : "/bohras_hero_cinematic.webm";
  const posterImg = isMobile ? heroPosterMobile : heroPoster;

  return (
    <div className="hero-slider-bg" aria-hidden="true">
      <div className="hero-slide-video-wrap active" aria-hidden="true">
        <video
          ref={videoRef}
          key={isMobile ? "hero-video-mobile" : "hero-video-desktop"}
          className="hero-slide-video"
          autoPlay
          loop
          muted
          playsInline
          poster={posterImg}
          preload="auto"
          aria-hidden="true"
          tabIndex={-1}
        >
          <source src={videoMp4} type="video/mp4" />
          <source src={videoWebm} type="video/webm" />
          <img
            src={posterImg}
            alt={t("heroPosterAlt")}
            className="hero-slide-img active"
          />
        </video>
        <img
          src={posterImg}
          alt={t("heroPosterAlt")}
          className="hero-reduced-motion-poster"
        />
      </div>
    </div>
  );
}

export function HomePage({ showcase }: { showcase?: PublicShowcaseResponse }) {
  const { lang, t } = useLanguage();
  useEffect(() => {
    if (typeof document !== "undefined") {
      document.title = t("pageTitleHome");
    }
  }, [lang, t]);
  const categoryBySlug = new Map<string, PublicShowcaseCategory>(
    (showcase?.categories ?? []).map((cat) => [cat.slug.toLowerCase(), cat]),
  );
  return (
    <>
      <section className="home-hero">
        <HeroCinematicVideo />
        <div className="hero-shade" />
        <div className="site-shell hero-content">
          <div className="hero-header-block">
            <Eyebrow>{t("heroEyebrow")}</Eyebrow>
            <h1>
              {t("heroTitle1")}
              <br />
              <em>{t("heroTitle2")}</em>
            </h1>
            <p>{t("heroDesc")}</p>
          </div>
          <div className="hero-actions-block">
            <div className="hero-buttons">
              <Link to="/collections" style={{ textDecoration: "none" }}>
                <GoldButton>{t("exploreCollections")}</GoldButton>
              </Link>
              <a href={GOOGLE_MAPS_DIRECTIONS_URL} target="_blank" rel="noreferrer" className="gold-button outline" style={{ textDecoration: "none" }}>
                <Navigation size={15} />{t("showDirections")}
              </a>
            </div>
            <div className="hero-trust-tags">
              <div className="hero-trust-tag">
                <Award size={13} className="hero-tag-icon" />
                <span>{t("goldCertifiedTag")}</span>
              </div>
              <div className="hero-trust-tag">
                <ShieldCheck size={13} className="hero-tag-icon" />
                <span>{t("since2008Tag")}</span>
              </div>
              <div className="hero-trust-tag">
                <Users size={13} className="hero-tag-icon" />
                <span>{t("happyCustomers")}</span>
              </div>
            </div>
          </div>
        </div>
      </section>
      <main className="ivory-page">
        <section className="merged-services-banner site-shell">
          <div className="merged-banner-col">
            <div className="banner-top-row">
              <div className="banner-thumb">
                <img src={birthstonesImage} alt={t("birthstoneAlt")} loading="lazy" width={320} height={240} />
              </div>
              <div className="banner-content">
                <span className="banner-tag">{t("birthstoneTag")}</span>
                <h2>
                  {t("birthstoneTitle1")} <em>{t("birthstoneTitle2")}</em>
                </h2>
              </div>
            </div>
            <p>{t("birthstoneDesc")}</p>
            <div className="banner-consult">{t("birthstoneBadge")}</div>
          </div>

          <div className="merged-banner-col">
            <div className="banner-top-row">
              <div className="banner-thumb">
                <img src={pledgedGoldImage} alt={t("pledgedAlt")} loading="lazy" width={320} height={240} />
              </div>
              <div className="banner-content">
                <span className="banner-tag">{t("pledgedTag")}</span>
                <h2>
                  {t("pledgedTitle1")} <em>{t("pledgedTitle2")}</em>
                </h2>
              </div>
            </div>
            <p>{t("pledgedDesc")}</p>
            <div className="banner-consult">{t("pledgedBadge")}</div>
          </div>

          <div className="merged-banner-col">
            <div className="banner-top-row">
              <div className="banner-thumb">
                <img src={weddingMatchmakingImage} alt={t("marriageAlt")} loading="lazy" width={320} height={240} />
              </div>
              <div className="banner-content">
                <span className="banner-tag">{t("marriageTag")}</span>
                <h2>
                  {t("marriageTitle1")} <em>{t("marriageTitle2")}</em>
                </h2>
              </div>
            </div>
            <p>{t("marriageDesc")}</p>
            <div className="banner-consult">{t("marriageBadge")}</div>
          </div>
        </section>
        <section className="site-shell collection-row">
          {collections.map((item) => (
            <CollectionCard
              key={item.key}
              item={item}
              liveCategory={categoryBySlug.get(item.category.toLowerCase())}
            />
          ))}
        </section>
      </main>
    </>
  );
}

export function AboutPage() {
  const { lang, t } = useLanguage();
  useEffect(() => {
    if (typeof document !== "undefined") {
      document.title = t("pageTitleAbout");
    }
  }, [lang, t]);
  return (
    <>
      <section className="about-hero split-hero">
        <img
          src={ornateGreenAndGoldJewelleryShopCollage}
          alt={t("aboutHeroAlt")}
          width={1920}
          height={1088}
        />
        <div className="hero-shade" />
        <div className="site-shell hero-content">
          <Eyebrow>{t("aboutStoryEyebrow")}</Eyebrow>
          <h1>{t("aboutTitle1")}<br /><em>{t("aboutTitle2")}</em></h1>
          <h2>{t("aboutSubtitle")}</h2>
          <p>{t("aboutDesc")}</p>
          <div className="hero-buttons" style={{ marginTop: "20px" }}>
            <Link to="/collections" className="gold-button" style={{ textDecoration: "none" }}>
              {t("exploreCollections")}
            </Link>
            <a href={GOOGLE_MAPS_DIRECTIONS_URL} target="_blank" rel="noreferrer" className="gold-button outline" style={{ textDecoration: "none" }}>
              <Navigation size={15} /> {t("showDirections")}
            </a>
          </div>
        </div>
      </section>

      <main className="ivory-page">
        <section className="site-shell story-section">
          <div className="story-header">
            <Eyebrow>{t("journeyEyebrow")}</Eyebrow>
            <h2>{t("heritageTitle")}</h2>
          </div>
          <div className="story-lead-quote">
            "{t("heritageP1")}"
          </div>
          <div className="story-paragraphs-grid">
            <p>{t("heritageP2")}</p>
            <p>{t("heritageP3")}</p>
            {t("heritageP4").trim() ? <p>{t("heritageP4")}</p> : null}
            {t("heritageP5").trim() ? <p>{t("heritageP5")}</p> : null}
          </div>
          <div className="story-stats-strip">
            <div className="story-stat-card">
              <div className="story-stat-number">{t("heritageStat1Num")}</div>
              <div className="story-stat-text">{t("heritageStat1Label")}</div>
            </div>
            <div className="story-stat-card">
              <div className="story-stat-number">{t("heritageStat2Num")}</div>
              <div className="story-stat-text">{t("heritageStat2Label")}</div>
            </div>
            <div className="story-stat-card">
              <div className="story-stat-number">{t("heritageStat3Num")}</div>
              <div className="story-stat-text">{t("heritageStat3Label")}</div>
            </div>
            <div className="story-stat-card">
              <div className="story-stat-number">{t("heritageStat4Num")}</div>
              <div className="story-stat-text">{t("heritageStat4Label")}</div>
            </div>
          </div>
        </section>

        <section className="site-shell about-values-section">
          <div className="pillars-royal-header">
            <div className="atelier-royal-eyebrow-row" style={{ justifyContent: "center" }}>
              <span className="atelier-royal-rule" aria-hidden="true" />
              <span className="atelier-royal-gem" aria-hidden="true">◆</span>
              <span className="atelier-royal-eyebrow">{t("pillarsEyebrow")}</span>
              <span className="atelier-royal-gem" aria-hidden="true">◆</span>
              <span className="atelier-royal-rule" aria-hidden="true" />
            </div>
            <h2 className="pillars-royal-title">
              {t("pillarsTitle")}
            </h2>
            <p className="pillars-royal-subtitle">
              {t("pillarsSubtitle")}
            </p>
          </div>

          <div className="values-grid">
            <ValueCard icon={<Diamond />} title={t("pillar1Title")}>
              {t("pillar1Desc")}
            </ValueCard>
            <ValueCard icon={<ShieldCheck />} title={t("pillar2Title")}>
              {t("pillar2Desc")}
            </ValueCard>
            <ValueCard icon={<Gem />} title={t("pillar3Title")}>
              {t("pillar3Desc")}
            </ValueCard>
            <ValueCard icon={<Heart />} title={t("pillar4Title")}>
              {t("pillar4Desc")}
            </ValueCard>
          </div>
        </section>
      </main>
    </>
  );
}

function ValueCard({ icon, title, children }: { icon: ReactNode; title: string; children: ReactNode }) {
  return (
    <div className="value-card">
      <div className="value-icon">{icon}</div>
      <h3>{title}</h3>
      <div className="value-divider" aria-hidden="true">
        <span className="value-divider-line" />
        <span className="value-divider-gem">◆</span>
        <span className="value-divider-line" />
      </div>
      <p>{children}</p>
    </div>
  );
}

function Value({ icon, title, children }: { icon: ReactNode; title: string; children: ReactNode }) {
  return <div className="value"><span>{icon}</span><div><strong>{title}</strong><p>{children}</p></div></div>;
}

export interface Product {
  id: string;
  name: string;
  category: string;
  type: string;
  purity: string;
  occasion: string;
  price: string;
  rawPrice: number;
  weight: string;
  image: string;
  description: string;
  images?: string[] | undefined;
}

export const productsData: Product[] = [
  {
    id: "1",
    name: "Royal Nizam Polki Necklace",
    category: "Necklaces",
    type: "Polki",
    purity: "918 BIS Hallmarked",
    occasion: "Wedding",
    price: "₹4,65,000",
    rawPrice: 465000,
    weight: "41.6 g",
    image: necklacesImage,
    description: "Handcrafted 918 BIS Hallmarked gold Polki necklace set with uncut diamonds and ruby drops."
  },
  {
    id: "2",
    name: "Traditional Kundan Kada",
    category: "Bangles",
    type: "Kundan",
    purity: "918 BIS Hallmarked",
    occasion: "Festival",
    price: "₹2,32,000",
    rawPrice: 232000,
    weight: "19.8 g",
    image: banglesImage,
    description: "Intricate floral 918 BIS Hallmarked gold kadas embedded with premium Kundan stones."
  },
  {
    id: "3",
    name: "Diamond Solitaire Ring",
    category: "Rings",
    type: "Gold",
    purity: "18K Gold",
    occasion: "Gift",
    price: "₹2,80,000",
    rawPrice: 280000,
    weight: "5.2 g",
    image: ringsImage,
    description: "Brilliant cushion-cut solitaire diamond ring set in 18K gold filigree."
  },
  {
    id: "4",
    name: "Bridal Kundan Necklace Set",
    category: "Necklaces",
    type: "Temple",
    purity: "918 BIS Hallmarked",
    occasion: "Wedding",
    price: "₹8,65,000",
    rawPrice: 865000,
    weight: "92.5 g",
    image: weddingOccasionImage,
    description: "Bridal Kundan choker necklace set with ruby and pearl clusters."
  },
  {
    id: "5",
    name: "Antique Temple Gold Chain",
    category: "Chains",
    type: "Gold Chains",
    purity: "918 BIS Hallmarked",
    occasion: "Festival",
    price: "₹1,45,000",
    rawPrice: 145000,
    weight: "18.5 g",
    image: goldChainImage,
    description: "Traditional 918 BIS Hallmarked gold temple chain featuring hand-carved motifs."
  },
  {
    id: "6",
    name: "Royal Emerald Festive Set",
    category: "Necklaces",
    type: "Antique Jewellery",
    purity: "918 BIS Hallmarked",
    occasion: "Festival",
    price: "₹5,25,000",
    rawPrice: 525000,
    weight: "73.2 g",
    image: festiveOccasionImage,
    description: "Vibrant festival gold necklace with genuine emerald teardrops."
  },
  {
    id: "7",
    name: "Polki Earring Drops",
    category: "Earrings",
    type: "Polki",
    purity: "918 BIS Hallmarked",
    occasion: "Party",
    price: "₹1,18,000",
    rawPrice: 118000,
    weight: "12.3 g",
    image: earringsImage,
    description: "Exquisite Indian gold jhumka drops with pearls and emerald studs."
  },
  {
    id: "8",
    name: "Silver Coated Heritage Choker",
    category: "Necklaces",
    type: "Silver Coated",
    purity: "Silver Coated",
    occasion: "Everyday",
    price: "₹28,000",
    rawPrice: 28000,
    weight: "14.2 g",
    image: silverJewelleryImage,
    description: "Silver coated antique gold finish choker with brilliant zircon accents."
  },
  {
    id: "9",
    name: "Pure Silver Temple Bangle",
    category: "Bangles",
    type: "Silver",
    purity: "Silver Coated",
    occasion: "Festival",
    price: "₹45,000",
    rawPrice: 45000,
    weight: "32.0 g",
    image: silverJewelleryImage,
    description: "Sterling silver temple design bangles with oxidized antique finish."
  },
  {
    id: "10",
    name: "Minimalist Gold Chain",
    category: "Chains",
    type: "Gold Chains",
    purity: "918 BIS Hallmarked",
    occasion: "Everyday",
    price: "₹72,000",
    rawPrice: 72000,
    weight: "8.6 g",
    image: goldChainImage,
    description: "Sleek 918 BIS Hallmarked gold chain with modern minimalist bar pendant."
  },
  {
    id: "11",
    name: "Vintage Antique Jhumkas",
    category: "Earrings",
    type: "Antique Jewellery",
    purity: "918 BIS Hallmarked",
    occasion: "Festival",
    price: "₹95,000",
    rawPrice: 95000,
    weight: "15.4 g",
    image: templeEarringsImage,
    description: "Heavy antique gold jhumka earrings with traditional temple filigree."
  },
  {
    id: "12",
    name: "Luxury Diamond Pendant Box",
    category: "Necklaces",
    type: "Gold",
    purity: "18K Gold",
    occasion: "Gift",
    price: "₹1,85,000",
    rawPrice: 185000,
    weight: "9.8 g",
    image: giftsOccasionImage,
    description: "Sparkling round solitaire pendant set in 18K gold presentation box."
  },
  {
    id: "13",
    name: "Sterling Silver Filigree Earrings",
    category: "Earrings",
    type: "Silver",
    purity: "Silver Coated",
    occasion: "Everyday",
    price: "₹18,500",
    rawPrice: 18500,
    weight: "7.8 g",
    image: silverJewelleryImage,
    description: "Handcrafted 925 sterling silver filigree drop earrings."
  },
  {
    id: "14",
    name: "Divine Lakshmi Temple Earrings",
    category: "Earrings",
    type: "Temple",
    purity: "918 BIS Hallmarked",
    occasion: "Wedding",
    price: "₹1,35,000",
    rawPrice: 135000,
    weight: "18.2 g",
    image: templeEarringsImage,
    description: "Traditional Goddess Lakshmi temple earrings handcrafted in pure 918 BIS Hallmarked gold."
  },
  {
    id: "15",
    name: "Classic 18K Gold Daily Chain",
    category: "Chains",
    type: "Gold Chains",
    purity: "18K Gold",
    occasion: "Everyday",
    price: "₹54,000",
    rawPrice: 54000,
    weight: "6.5 g",
    image: goldChainImage,
    description: "Lightweight 18K gold daily wear chain with diamond-cut finish."
  },
  {
    id: "16",
    name: "Royal Kundan Statement Ring",
    category: "Rings",
    type: "Kundan",
    purity: "918 BIS Hallmarked",
    occasion: "Party",
    price: "₹88,000",
    rawPrice: 88000,
    weight: "11.4 g",
    image: ringsImage,
    description: "Regal Kundan statement cocktail ring with meenakari backing."
  },
  {
    id: "17",
    name: "Elegant Antique Gold Bangles",
    category: "Bangles",
    type: "Antique Jewellery",
    purity: "918 BIS Hallmarked",
    occasion: "Wedding",
    price: "₹3,40,000",
    rawPrice: 340000,
    weight: "42.0 g",
    image: banglesImage,
    description: "Set of two antique finish 918 BIS Hallmarked gold bangles with intricate ruby inlay."
  },
  {
    id: "18",
    name: "Silver Coated Party Necklace",
    category: "Necklaces",
    type: "Silver Coated",
    purity: "Silver Coated",
    occasion: "Party",
    price: "₹36,000",
    rawPrice: 36000,
    weight: "19.5 g",
    image: silverJewelleryImage,
    description: "Designer silver coated statement necklace studded with cz diamonds."
  },
  {
    id: "19",
    name: "Heritage Temple Choker",
    category: "Necklaces",
    type: "Temple",
    purity: "918 BIS Hallmarked",
    occasion: "Festival",
    price: "₹3,95,000",
    rawPrice: 395000,
    weight: "48.0 g",
    image: weddingOccasionImage,
    description: "Traditional South Indian temple design gold choker with pearl drops."
  },
  {
    id: "20",
    name: "Polki & Pearl Party Drops",
    category: "Earrings",
    type: "Polki",
    purity: "18K Gold",
    occasion: "Party",
    price: "₹1,05,000",
    rawPrice: 105000,
    weight: "10.8 g",
    image: earringsImage,
    description: "Contemporary Polki diamond earrings with natural freshwater pearls."
  },
  {
    id: "21",
    name: "Sterling Silver Solitaire Ring",
    category: "Rings",
    type: "Silver",
    purity: "Silver Coated",
    occasion: "Gift",
    price: "₹15,000",
    rawPrice: 15000,
    weight: "4.5 g",
    image: ringsImage,
    description: "Charming silver solitaire ring with brilliant cushion-cut stone."
  },
  {
    id: "22",
    name: "Daily Wear Gold Band Ring",
    category: "Rings",
    type: "Gold",
    purity: "18K Gold",
    occasion: "Everyday",
    price: "₹32,000",
    rawPrice: 32000,
    weight: "3.8 g",
    image: ringsImage,
    description: "Sleek 18K solid gold band ring with polished glossy finish."
  },
  {
    id: "23",
    name: "Kundan & Emerald Gift Necklace",
    category: "Necklaces",
    type: "Kundan",
    purity: "918 BIS Hallmarked",
    occasion: "Gift",
    price: "₹2,10,000",
    rawPrice: 210000,
    weight: "24.5 g",
    image: giftsOccasionImage,
    description: "Elegant Kundan gold necklace set with carved emerald beads."
  },
  {
    id: "24",
    name: "Silver Coated Heavy Chain",
    category: "Chains",
    type: "Silver Coated",
    purity: "Silver Coated",
    occasion: "Everyday",
    price: "₹12,500",
    rawPrice: 12500,
    weight: "16.0 g",
    image: silverJewelleryImage,
    description: "Stylish silver coated rope chain crafted for effortless everyday style."
  }
];

function ProductCardItem({
  product,
  onQuickView,
}: {
  product: Product;
  onQuickView: (product: Product) => void;
}) {
  const { t } = useLanguage();
  return (
    <article className="product-card">
      <div className="product-image">
        <img src={product.image} alt={product.name} loading="lazy" width={800} height={600} />
        <span className="purity">{product.purity}</span>
      </div>
      <h3>{product.name}</h3>
      <div className="price-row" style={{ justifyContent: "flex-end" }}>
        <small>{product.weight}</small>
      </div>
      <div className="product-actions" style={{ gridTemplateColumns: "1fr" }}>
        <button onClick={() => onQuickView(product)}>{t("quickView")}</button>
      </div>
    </article>
  );
}

export function CollectionsPage({ showcase }: { showcase?: PublicShowcaseResponse }) {
  const { lang, t } = useLanguage();
  useEffect(() => {
    if (typeof document !== "undefined") {
      document.title = t("pageTitleCollections");
    }
  }, [lang, t]);
  const routeSearch = useSearch({ strict: false }) as { category?: unknown };
  const rawRouteCat =
    typeof routeSearch?.category === "string" ? routeSearch.category.toLowerCase() : "";
  const initialMatchedCat = rawRouteCat
    ? showcase?.categories.find((c) => c.slug.toLowerCase() === rawRouteCat)
    : undefined;
  const initialMatchedSet =
    rawRouteCat && !initialMatchedCat
      ? showcase?.sets?.find((s) => s.slug.toLowerCase() === rawRouteCat)
      : undefined;
  const initialAtelierSlug = initialMatchedCat?.slug ?? initialMatchedSet?.slug ?? "all";
  const [atelierCategorySlug, setAtelierCategorySlug] = useState<string>(initialAtelierSlug);
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedType, setSelectedType] = useState("All");
  const [selectedPurity, setSelectedPurity] = useState("All");
  const [selectedOccasion, setSelectedOccasion] = useState("All");
  const [sort, setSort] = useState("Featured Designs");

  const [activeProduct, setActiveProduct] = useState<Product | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Occasion card selection state (null by default so no occasion drawer is opened until user clicks)
  const [selectedStackId, setSelectedStackId] = useState<string | null>(null);
  const [activeStackIndex, setActiveStackIndex] = useState(-1);
  const curatedRowRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (typeof routeSearch?.category === "string") {
      const normalized = routeSearch.category.toLowerCase();
      const matchedCat = showcase?.categories.find(
        (c) => c.slug.toLowerCase() === normalized,
      );
      if (matchedCat) {
        setAtelierCategorySlug(matchedCat.slug);
        return;
      }
      const matchedSet = showcase?.sets?.find(
        (s) => s.slug.toLowerCase() === normalized,
      );
      if (matchedSet) {
        setAtelierCategorySlug(matchedSet.slug);
        return;
      }
    }
    if (!routeSearch?.category) {
      setAtelierCategorySlug("all");
    }
  }, [routeSearch?.category, showcase?.categories, showcase?.sets]);

  const occasionItems = [
    {
      id: "occasion-temple",
      name: "Temple Wear",
      suiteNo: "O1",
      shortName: "Temple Wear",
      titleKey: "occasionTempleWearTitle",
      tagKey: "occasionTempleWearTitle",
      copyKey: "occasionTempleWearDesc",
      descKey: "occasionTempleWearDesc",
      image: festiveOccasionImage,
      badge: "918 BIS Festive & Temple",
      categoryFilter: "All",
      typeFilter: "Temple",
      occasionFilter: "Festival",
      filterFn: (p: Product) => p.occasion === "Festival" || p.type === "Temple" || p.type === "Antique Jewellery",
    },
    {
      id: "occasion-daily",
      name: "Daily Wear",
      suiteNo: "O2",
      shortName: "Daily Wear",
      titleKey: "occasionDailyWearTitle",
      tagKey: "occasionDailyWearTitle",
      copyKey: "occasionDailyWearDesc",
      descKey: "occasionDailyWearDesc",
      image: dailywearOccasionImage,
      badge: "Lightweight Gold",
      categoryFilter: "All",
      typeFilter: "Gold Chains",
      occasionFilter: "Everyday",
      filterFn: (p: Product) => p.occasion === "Everyday" || p.type === "Gold Chains" || (p.category === "Rings" && p.rawPrice < 50000),
    },
    {
      id: "occasion-bridal",
      name: "Bridal Wear",
      suiteNo: "O3",
      shortName: "Bridal & Wedding",
      titleKey: "occasionBridalWearTitle",
      tagKey: "occasionBridalWearTitle",
      copyKey: "occasionBridalWearDesc",
      descKey: "occasionBridalWearDesc",
      image: weddingOccasionImage,
      badge: "Royal Bridal Sets",
      categoryFilter: "All",
      typeFilter: "All",
      occasionFilter: "Wedding",
      filterFn: (p: Product) => p.occasion === "Wedding" || p.type === "Polki" || p.rawPrice >= 300000,
    },
    {
      id: "occasion-gifts",
      name: "Gifts & Celebrations",
      suiteNo: "O4",
      shortName: "Gifts & Articles",
      titleKey: "occasionGiftsTitle",
      tagKey: "occasionGiftsTitle",
      copyKey: "occasionGiftsDesc",
      descKey: "occasionGiftsDesc",
      image: giftsOccasionImage,
      badge: "Pure Silver & Gifts",
      categoryFilter: "All",
      typeFilter: "Silver",
      occasionFilter: "Gift",
      filterFn: (p: Product) => p.occasion === "Gift" || p.type === "Silver" || p.type === "Silver Coated" || p.category === "Silver",
    },
  ];

  const currentStackCard = selectedStackId
    ? occasionItems.find((c) => c.id === selectedStackId) || null
    : null;

  const suitableProducts = currentStackCard
    ? productsData.filter(currentStackCard.filterFn)
    : [];

  const handleApplyToCatalog = (card: any) => {
    setSelectedCategory(card.categoryFilter);
    setSelectedType(card.typeFilter);
    setSelectedPurity("All");
    setSelectedOccasion(card.occasionFilter || "All");
    document.getElementById("product-grid-section")?.scrollIntoView({ behavior: "smooth" });
  };

  const scrollCurated = (direction: "left" | "right") => {
    if (curatedRowRef.current) {
      const scrollAmount = direction === "left" ? -340 : 340;
      curatedRowRef.current.scrollBy({ left: scrollAmount, behavior: "smooth" });
    }
  };

  const resetFilters = () => {
    setSelectedCategory("All");
    setSelectedType("All");
    setSelectedPurity("All");
    setSelectedOccasion("All");
    setSort("Featured Designs");
  };

  // Dynamic Filtering Logic
  let filtered = productsData.filter((p) => {
    if (selectedCategory !== "All" && p.category !== selectedCategory) return false;
    if (selectedType !== "All" && p.type !== selectedType) return false;
    if (selectedPurity !== "All" && p.purity !== selectedPurity) return false;
    if (selectedOccasion !== "All" && p.occasion !== selectedOccasion) return false;
    return true;
  });

  // Sorting Logic
  if (sort === "Weight: Heavy to Light") {
    filtered = [...filtered].sort((a, b) => parseFloat(b.weight) - parseFloat(a.weight));
  } else if (sort === "Weight: Light to Heavy") {
    filtered = [...filtered].sort((a, b) => parseFloat(a.weight) - parseFloat(b.weight));
  }

  return (
    <>
      <main className="ivory-page collections-page">
        <section className="collections-hero">
          <img src={ornateGoldFramedJewelleryCollage} alt="Ornate Gold-Framed Jewellery Collage" width={1920} height={1088} />
          <div className="hero-shade" />
          <div className="site-shell hero-content">
            <Eyebrow>{t("collectionsEyebrow")}</Eyebrow>
            <h1>{t("collectionsTitle1")} <em>{t("collectionsTitle2")}</em></h1>
            <p>{t("collectionsDesc")}</p>
          </div>
        </section>

        {/* Live Curated Supabase Category Showcase & Studio Gallery */}
        <AtelierShowcaseGallery
          showcase={showcase}
          activeSlug={atelierCategorySlug}
          onSelectSlug={setAtelierCategorySlug}
        />

        {/* Hallmarked Promise Strip - Always Visible Assurance */}
        <div className="site-shell" style={{ paddingBlock: "10px 30px" }}>
          <div className="promise-strip">
            <Value icon={<Gem />} title={t("handcraftedTitle")}>{t("handcraftedSub")}</Value>
            <Value icon={<ShieldCheck />} title={t("hallmarkedTitle")}>{t("hallmarkedSub")}</Value>
            <Value icon={<ShoppingBag />} title={t("freeShippingTitle")}>{t("freeShippingSub")}</Value>
            <Value icon={<Heart />} title={t("lifetimeExchangeTitle")}>{t("lifetimeExchangeSub")}</Value>
          </div>
        </div>
      </main>

      {/* Quick View Modal */}
      {activeProduct && (
        <div className="quickview-overlay" onClick={() => setActiveProduct(null)}>
          <div className="quickview-modal" onClick={(e) => e.stopPropagation()}>
            <button className="quickview-close" aria-label={t("closeModalAria")} onClick={() => setActiveProduct(null)}>
              <X />
            </button>
            <div className="quickview-image">
              <img src={activeProduct.image} alt={activeProduct.name} />
            </div>
            <div className="quickview-details">
              <div>
                <div className="quickview-tags">
                  <span>{activeProduct.category}</span>
                  <span>{activeProduct.type}</span>
                  <span>{activeProduct.purity}</span>
                </div>
                <h2>{activeProduct.name}</h2>
                <p className="quickview-desc">{activeProduct.description}</p>
                <div className="quickview-meta" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "10px 14px", fontSize: "11px" }}>
                  <div><strong>{t("category")}:</strong> {activeProduct.category}</div>
                  <div><strong>{t("jewelleryType")}:</strong> {activeProduct.type}</div>
                  <div><strong>{t("goldPurity")}:</strong> {activeProduct.purity}</div>
                  <div><strong>{t("grossWeightLabel")}:</strong> {activeProduct.weight}</div>
                  <div><strong>{t("occasion")}:</strong> {activeProduct.occasion}</div>
                  <div><strong>{t("certificationLabel")}:</strong> {t("bisHallmarkedShort")}</div>
                </div>
              </div>
              <div className="quickview-actions">
                <a
                  href={BOHRAS_TEL_HREF}
                  className="quickview-action-btn quickview-call-btn"
                  aria-label={t("quickViewDirectCall")}
                >
                  <Phone size={15} />
                  <span>{t("quickViewDirectCall")}</span>
                </a>
                <a
                  href={`https://wa.me/${BOHRAS_WHATSAPP_NUMBER}?text=${encodeURIComponent(
                    `Hi Bohra's Jewellery, I would like to enquire about ${activeProduct.name} (${activeProduct.purity}, ${activeProduct.weight}) from your collection.${activeProduct.description ? `\nDescription: ${activeProduct.description}` : ""}`
                  )}`}
                  target="_blank"
                  rel="noreferrer"
                  className="quickview-action-btn quickview-whatsapp-btn"
                  aria-label={t("quickViewWhatsApp")}
                >
                  <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L0 24l6.335-1.662a11.81 11.81 0 005.711 1.454h.005c6.554 0 11.89-5.336 11.894-11.893a11.82 11.82 0 00-3.48-8.413"/>
                  </svg>
                  <span>{t("quickViewWhatsApp")}</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Toast Notification Banner */}
      {toastMessage && (
        <div className="toast-banner">
          <CheckCircle2 size={18} />
          <span>{toastMessage}</span>
        </div>
      )}
    </>
  );
}

const CATEGORY_FALLBACK_IMAGES: Record<string, string> = {
  necklaces: necklacesImage,
  bangles: banglesImage,
  rings: ringsImage,
  chains: goldChainImage,
  earrings: templeEarringsImage,
};

const CATEGORY_MATERIAL_BADGES: Record<string, string> = {
  necklaces: "918 BIS Hallmarked",
  bangles: "918 BIS Hallmarked",
  rings: "18K & 918 BIS",
  chains: "918 BIS Solid Gold",
  earrings: "918 BIS Hallmarked",
};

const CATEGORY_MATERIAL_BADGES_KN: Record<string, string> = {
  necklaces: "918 BIS ಹಾಲ್‌ಮಾರ್ಕ್",
  bangles: "918 BIS ಚಿನ್ನ",
  rings: "18K & 918 BIS",
  chains: "918 BIS ಶುದ್ಧ ಚಿನ್ನ",
  earrings: "918 BIS ಚಿನ್ನ",
};

const PUBLIC_CATEGORY_KN_NAMES: Record<string, string> = {
  necklaces: "ನೆಕ್ಲೆಸ್‌ಗಳು",
  bangles: "ಬಳೆಗಳು",
  rings: "ಉಂಗುರಗಳು",
  chains: "ಚೈನ್‌ಗಳು",
  earrings: "ಕಿವಿಯೋಲೆಗಳು",
};

const PUBLIC_CATEGORY_KN_DESCRIPTIONS: Record<string, string> = {
  necklaces: "ಪಾರಂಪರಿಕ ಪೋಲ್ಕಿ, ಕುಂದನ್ ಮತ್ತು 918 BIS ಹಾಲ್‌ಮಾರ್ಕ್ ಚಿನ್ನದ ವಧುವಿನ ಚೋಕರ್‌ಗಳು ಹಾಗೂ ರಾಜಮನೆತನದ ನೆಕ್ಲೆಸ್‌ಗಳು.",
  bangles: "ಕೈಯಿಂದ ತಯಾರಿಸಿದ ಸಾಂಪ್ರದಾಯಿಕ ಕುಂದನ್ ಕಡಾಗಳು ಮತ್ತು ಪ್ರಾಚೀನ 918 BIS ಹಾಲ್‌ಮಾರ್ಕ್ ಚಿನ್ನದ ದೇವಾಲಯದ ಬಳೆಗಳು.",
  rings: "ಸಾಲಿಟೇರ್‌ಗಳು, ಆಕರ್ಷಕ ಕುಂದನ್ ಉಂಗುರಗಳು ಮತ್ತು ದೈನಂದಿನ ಧಾರಣೆಯ 918 BIS ಹಾಲ್‌ಮಾರ್ಕ್ ಚಿನ್ನದ ಉಂಗುರಗಳು.",
  chains: "ಪ್ರಾಚೀನ ದೇವಾಲಯದ ಚಿನ್ನದ ಚೈನ್‌ಗಳು ಮತ್ತು ದೈನಂದಿನ ಧಾರಣೆಯ 18K / 918 BIS ಹಾಲ್‌ಮಾರ್ಕ್ ಚಿನ್ನದ ಚೈನ್‌ಗಳು.",
  earrings: "ಪಾರಂಪರಿಕ ಪ್ರಾಚೀನ ಜುಮಕಿಗಳು, ಲಕ್ಷ್ಮಿ ದೇವಾಲಯದ ಕಿವಿಯೋಲೆಗಳು ಮತ್ತು ಪೋಲ್ಕಿ ಡ್ರಾಪ್‌ಗಳು.",
};

function localizePublicCategoryName(
  lang: Language,
  slug: string | undefined,
  fallbackName: string,
): string {
  if (lang !== "kn" || !slug) return fallbackName;
  return PUBLIC_CATEGORY_KN_NAMES[slug.toLowerCase()] ?? fallbackName;
}

function localizePublicCategoryDescription(
  lang: Language,
  slug: string | undefined,
  fallbackDescription: string,
): string {
  if (lang !== "kn" || !slug) return fallbackDescription;
  return PUBLIC_CATEGORY_KN_DESCRIPTIONS[slug.toLowerCase()] ?? fallbackDescription;
}

function localizeCategoryMaterialBadge(lang: Language, slug: string): string {
  const key = slug.toLowerCase();
  if (lang === "kn") {
    return CATEGORY_MATERIAL_BADGES_KN[key] ?? "918 BIS ಹಾಲ್‌ಮಾರ್ಕ್";
  }
  return CATEGORY_MATERIAL_BADGES[key] ?? "918 BIS Hallmarked";
}

function formatSlideCounter(lang: Language, current: number, total: number): string {
  return lang === "kn" ? `${current} / ${total}` : `${current} of ${total}`;
}

function ShowcaseCategoryPhoto({
  category,
}: {
  category: PublicShowcaseCategory;
}) {
  const [imgFailed, setImgFailed] = useState(false);
  const fallbackSrc =
    CATEGORY_FALLBACK_IMAGES[category.slug.toLowerCase()] ?? necklacesImage;
  const resolvedSrc =
    !imgFailed && category.primaryImageUrl ? category.primaryImageUrl : fallbackSrc;
  const resolvedAlt =
    !imgFailed && category.primaryImageUrl && category.primaryAltText
      ? category.primaryAltText
      : category.name;

  return (
    <img
      src={resolvedSrc}
      alt={resolvedAlt}
      loading="lazy"
      decoding="async"
      width={480}
      height={340}
      onError={() => setImgFailed(true)}
    />
  );
}

function getCircularSlotOffset(index: number, centerIndex: number, total: number): number {
  if (total <= 1) return 0;
  const half = Math.floor(total / 2);
  let diff = index - centerIndex;
  if (diff > half) diff -= total;
  if (diff < -half) diff += total;
  return diff;
}

function formatSlotOffsetClass(offset: number): string {
  if (offset === 0) return "slot-offset-0";
  return offset < 0 ? `slot-offset-m${Math.abs(offset)}` : `slot-offset-p${offset}`;
}

function AtelierSafeImage({
  src,
  alt,
  categorySlug,
  className,
  width = 720,
  height = 540,
}: {
  src: string | null | undefined;
  alt: string;
  categorySlug: string;
  className?: string;
  width?: number;
  height?: number;
}) {
  const [imgFailed, setImgFailed] = useState(false);
  useEffect(() => {
    setImgFailed(false);
  }, [src]);

  const fallbackSrc =
    CATEGORY_FALLBACK_IMAGES[categorySlug.toLowerCase()] ?? necklacesImage;
  const resolvedSrc = !imgFailed && src ? src : fallbackSrc;

  return (
    <img
      src={resolvedSrc}
      alt={alt}
      className={className}
      loading="lazy"
      decoding="async"
      width={width}
      height={height}
      onError={() => setImgFailed(true)}
    />
  );
}

function CategoryProductShowcase({
  category,
  photos,
}: {
  category: PublicShowcaseCategory;
  photos: PublicShowcaseImage[];
}) {
  const { lang, t } = useLanguage();
  const [activeIndex, setActiveIndex] = useState(0);
  const touchStartX = useRef<number | null>(null);
  const touchStartY = useRef<number | null>(null);
  const localizedCategoryName = localizePublicCategoryName(lang, category.slug, category.name);
  const localizedCategoryDesc = localizePublicCategoryDescription(
    lang,
    category.slug,
    category.description,
  );

  useEffect(() => {
    setActiveIndex(0);
  }, [category.id, photos.length]);

  if (photos.length === 0) {
    return (
      <div className="atelier-category-empty">
        {t("noCategoryPhotosYet")}
      </div>
    );
  }

  const safeIndex = Math.min(activeIndex, photos.length - 1);
  const activePhoto = photos[safeIndex]!;
  const hasMultiple = photos.length > 1;

  const stepPhoto = (delta: number) => {
    if (!hasMultiple) return;
    setActiveIndex((prev) => (prev + delta + photos.length) % photos.length);
  };

  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    if (!hasMultiple || e.touches.length === 0) return;
    touchStartX.current = e.touches[0]!.clientX;
    touchStartY.current = e.touches[0]!.clientY;
  };

  const handleTouchEnd = (e: React.TouchEvent<HTMLDivElement>) => {
    if (!hasMultiple || touchStartX.current === null || touchStartY.current === null) {
      return;
    }
    const endTouch = e.changedTouches[0];
    if (!endTouch) return;
    const dx = endTouch.clientX - touchStartX.current;
    const dy = endTouch.clientY - touchStartY.current;
    touchStartX.current = null;
    touchStartY.current = null;

    if (Math.abs(dx) >= 40 && Math.abs(dx) > Math.abs(dy)) {
      stepPhoto(dx < 0 ? 1 : -1);
    }
  };

  const handleStageKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (!hasMultiple) return;
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      stepPhoto(-1);
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      stepPhoto(1);
    }
  };

  const photoDescription = activePhoto.description || localizedCategoryDesc;
  const showCategoryOverview =
    Boolean(localizedCategoryDesc) &&
    localizedCategoryDesc.trim().toLowerCase() !== photoDescription.trim().toLowerCase();
  const showAltText =
    Boolean(activePhoto.altText) &&
    activePhoto.altText!.trim().toLowerCase() !== activePhoto.designName.trim().toLowerCase();

  return (
    <div className="atelier-category-showcase-wrap">
      {/* Featured Swipeable Jewellery Stage */}
      <div
        className="atelier-featured-stage"
        tabIndex={hasMultiple ? 0 : undefined}
        onKeyDown={handleStageKeyDown}
        aria-roledescription={hasMultiple ? "carousel" : undefined}
        aria-label={localizedCategoryName}
      >
        <div
          className="atelier-stage-media-column"
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          <div className="atelier-stage-media">
            <AtelierSafeImage
              key={activePhoto.id}
              src={activePhoto.imageUrl}
              alt={activePhoto.altText || activePhoto.designName}
              categorySlug={activePhoto.categorySlug}
              className="atelier-stage-img"
              width={760}
              height={620}
            />

            {activePhoto.isPrimary && (
              <span className="atelier-primary-badge">
                <Star size={11} fill="currentColor" /> {t("primaryShowcaseBadge")}
              </span>
            )}

            {hasMultiple && (
              <>
                <span className="atelier-stage-counter" aria-live="polite">
                  {formatSlideCounter(lang, safeIndex + 1, photos.length)}
                </span>
                <button
                  type="button"
                  className="atelier-stage-arrow prev"
                  onClick={() => stepPhoto(-1)}
                  aria-label={t("prevCollectionAria")}
                >
                  <ChevronLeft size={18} />
                </button>
                <button
                  type="button"
                  className="atelier-stage-arrow next"
                  onClick={() => stepPhoto(1)}
                  aria-label={t("nextCollectionAria")}
                >
                  <ChevronRight size={18} />
                </button>
              </>
            )}
          </div>

          {hasMultiple && (
            <div className="atelier-thumb-strip" role="tablist" aria-label={localizedCategoryName}>
              {photos.map((photo, idx) => (
                <button
                  key={photo.id}
                  type="button"
                  role="tab"
                  aria-selected={idx === safeIndex}
                  aria-label={`${photo.designName} (${formatSlideCounter(lang, idx + 1, photos.length)})`}
                  className={`atelier-thumb-btn ${idx === safeIndex ? "active" : ""}`}
                  onClick={() => setActiveIndex(idx)}
                >
                  <AtelierSafeImage
                    src={photo.imageUrl}
                    alt={photo.altText || photo.designName}
                    categorySlug={photo.categorySlug}
                    width={96}
                    height={96}
                  />
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="atelier-stage-info">
          <div className="atelier-stage-details-stack">
            <div className="atelier-stage-tags">
              <span className="atelier-stage-category-tag">
                {localizePublicCategoryName(lang, activePhoto.categorySlug, activePhoto.categoryName)}
              </span>
              {activePhoto.isPrimary && (
                <span className="atelier-stage-primary-tag">{t("featuredPrimaryDesign")}</span>
              )}
            </div>

            <h4 className="atelier-stage-title">{activePhoto.designName}</h4>

            {photoDescription && (
              <p className="atelier-stage-desc">{photoDescription}</p>
            )}

            <dl className="atelier-stage-meta">
              <div>
                <dt>{t("metaCollectionLabel")}</dt>
                <dd>{localizedCategoryName}</dd>
              </div>
              <div>
                <dt>{t("metaShowcaseStatusLabel")}</dt>
                <dd>
                  {activePhoto.isPrimary
                    ? t("featuredPrimaryDesign")
                    : t("publishedAtelierDesign")}
                </dd>
              </div>
              {hasMultiple && (
                <div>
                  <dt>{t("metaCategoryDesignLabel")}</dt>
                  <dd>
                    {formatSlideCounter(lang, safeIndex + 1, photos.length)}
                  </dd>
                </div>
              )}
              {showAltText && (
                <div className="atelier-stage-meta-wide">
                  <dt>{t("metaVisualNoteLabel")}</dt>
                  <dd>{activePhoto.altText}</dd>
                </div>
              )}
              {showCategoryOverview && (
                <div className="atelier-stage-meta-wide">
                  <dt>{t("metaCollectionNotesLabel")}</dt>
                  <dd>{localizedCategoryDesc}</dd>
                </div>
              )}
            </dl>

            <div className="atelier-stage-showroom-info">
              <div className="atelier-showroom-badge-row">
                <ShieldCheck size={15} />
                <strong>{t("atelierAssuranceTitle")}</strong>
              </div>
              <p>
                {t("atelierAssuranceDesc")}
              </p>
            </div>
          </div>

          <div className="atelier-stage-actions">
            <a
              href={buildDesignWhatsAppUrl(activePhoto.designName, activePhoto.categoryName, photoDescription)}
              target="_blank"
              rel="noreferrer"
              className="atelier-whatsapp-btn atelier-whatsapp-btn-extended"
              aria-label={`${t("enquireSetWhatsApp")}: ${activePhoto.designName}`}
            >
              <WhatsAppIcon size={16} />
              <span>{t("enquireSetWhatsApp")}</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

interface CustomSetSlide {
  key: string;
  imageUrl: string | null;
  altText: string;
  title: string;
  description: string;
  isCover: boolean;
  designNumber: number | null;
}

function SingleSetShowcase({ set }: { set: PublicJewellerySet }) {
  const { lang, t } = useLanguage();
  const [activeSlideIndex, setActiveSlideIndex] = useState(0);
  const touchStartX = useRef<number | null>(null);
  const touchStartY = useRef<number | null>(null);

  useEffect(() => {
    setActiveSlideIndex(0);
  }, [set.id, set.items.length, set.coverImageUrl]);

  const slides: CustomSetSlide[] = [];
  if (set.coverImageUrl) {
    slides.push({
      key: `cover-${set.id}`,
      imageUrl: set.coverImageUrl,
      altText: set.coverAltText || set.name,
      title: set.name,
      description: set.description,
      isCover: true,
      designNumber: null,
    });
  }
  set.items.forEach((item, idx) => {
    slides.push({
      key: item.setItemId || item.id,
      imageUrl: item.imageUrl,
      altText: item.altText || item.designName,
      title: item.designName,
      description: item.description || set.description,
      isCover: false,
      designNumber: idx + 1,
    });
  });

  if (slides.length === 0) {
    slides.push({
      key: `fallback-${set.id}`,
      imageUrl: null,
      altText: set.name,
      title: set.name,
      description: set.description,
      isCover: true,
      designNumber: null,
    });
  }

  const safeSlideIndex = Math.min(activeSlideIndex, slides.length - 1);
  const activeSlide = slides[safeSlideIndex]!;
  const hasMultipleSlides = slides.length > 1;

  const stepSlide = (delta: number) => {
    if (!hasMultipleSlides) return;
    setActiveSlideIndex((prev) => (prev + delta + slides.length) % slides.length);
  };

  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    if (!hasMultipleSlides || e.touches.length === 0) return;
    touchStartX.current = e.touches[0]!.clientX;
    touchStartY.current = e.touches[0]!.clientY;
  };

  const handleTouchEnd = (e: React.TouchEvent<HTMLDivElement>) => {
    if (!hasMultipleSlides || touchStartX.current === null || touchStartY.current === null) {
      return;
    }
    const endTouch = e.changedTouches[0];
    if (!endTouch) return;
    const dx = endTouch.clientX - touchStartX.current;
    const dy = endTouch.clientY - touchStartY.current;
    touchStartX.current = null;
    touchStartY.current = null;

    if (Math.abs(dx) >= 40 && Math.abs(dx) > Math.abs(dy)) {
      stepSlide(dx < 0 ? 1 : -1);
    }
  };

  const handleStageKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (!hasMultipleSlides) return;
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      stepSlide(-1);
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      stepSlide(1);
    }
  };

  const showSetOverview =
    !activeSlide.isCover &&
    Boolean(set.description) &&
    set.description.trim().toLowerCase() !== activeSlide.description.trim().toLowerCase();

  const whatsappHref = activeSlide.isCover
    ? buildSetWhatsAppUrl(set.name, activeSlide.description || set.shortDescription)
    : buildDesignWhatsAppUrl(activeSlide.title, set.name, activeSlide.description);

  return (
    <div className="atelier-category-showcase-wrap">
      {/* Large Featured Jewellery Set Stage (Identical Structure & CSS to Categories) */}
      <div
        className="atelier-featured-stage"
        tabIndex={hasMultipleSlides ? 0 : undefined}
        onKeyDown={handleStageKeyDown}
        aria-roledescription={hasMultipleSlides ? "carousel" : undefined}
        aria-label={`${set.name} jewellery showcase`}
      >
        <div
          className="atelier-stage-media-column"
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          <div className="atelier-stage-media">
            <AtelierSafeImage
              key={activeSlide.key}
              src={activeSlide.imageUrl}
              alt={activeSlide.altText}
              categorySlug="necklaces"
              className="atelier-stage-img"
              width={760}
              height={620}
            />

            {activeSlide.isCover && (
              <span className="atelier-primary-badge">
                <Star size={11} fill="currentColor" /> {t("primaryShowcaseBadge")}
              </span>
            )}

            {hasMultipleSlides && (
              <>
                <span className="atelier-stage-counter" aria-live="polite">
                  {formatSlideCounter(lang, safeSlideIndex + 1, slides.length)}
                </span>
                <button
                  type="button"
                  className="atelier-stage-arrow prev"
                  onClick={() => stepSlide(-1)}
                  aria-label={t("prevCollectionAria")}
                >
                  <ChevronLeft size={18} />
                </button>
                <button
                  type="button"
                  className="atelier-stage-arrow next"
                  onClick={() => stepSlide(1)}
                  aria-label={t("nextCollectionAria")}
                >
                  <ChevronRight size={18} />
                </button>
              </>
            )}
          </div>

          {hasMultipleSlides && (
            <div className="atelier-thumb-strip" role="tablist" aria-label={set.name}>
              {slides.map((slide, idx) => (
                <button
                  key={slide.key}
                  type="button"
                  role="tab"
                  aria-selected={idx === safeSlideIndex}
                  aria-label={
                    slide.isCover
                      ? `${set.name} — ${t("mainSetPhotographLabel")}`
                      : `${slide.title} (${formatSlideCounter(lang, idx + 1, slides.length)})`
                  }
                  className={`atelier-thumb-btn ${idx === safeSlideIndex ? "active" : ""}`}
                  onClick={() => setActiveSlideIndex(idx)}
                >
                  <AtelierSafeImage
                    src={slide.imageUrl}
                    alt={slide.altText}
                    categorySlug="necklaces"
                    width={96}
                    height={96}
                  />
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="atelier-stage-info">
          <div className="atelier-stage-details-stack">
            {(set.collectionLabel || set.materialPurity) && (
              <div className="atelier-stage-tags">
                {set.collectionLabel && (
                  <span className="atelier-stage-category-tag">{set.collectionLabel}</span>
                )}
                {set.materialPurity && (
                  <span className="atelier-stage-primary-tag">{set.materialPurity}</span>
                )}
              </div>
            )}

            <h4 className="atelier-stage-title">{activeSlide.title}</h4>

            {activeSlide.description && (
              <p className="atelier-stage-desc">{activeSlide.description}</p>
            )}

            <dl className="atelier-stage-meta">
              {set.collectionLabel && (
                <div>
                  <dt>{t("metaCollectionLabel")}</dt>
                  <dd>{set.collectionLabel}</dd>
                </div>
              )}
              <div>
                <dt>{t("metaSetNameLabel")}</dt>
                <dd>{set.name}</dd>
              </div>
              {set.materialPurity && (
                <div>
                  <dt>{t("metaMaterialPurityLabel")}</dt>
                  <dd>{set.materialPurity}</dd>
                </div>
              )}
              <div>
                <dt>{t("metaShowcaseStatusLabel")}</dt>
                <dd>
                  {activeSlide.isCover
                    ? t("mainSetPhotographLabel")
                    : `${t("designPieceLabel")} ${formatSlideCounter(lang, activeSlide.designNumber ?? 1, set.items.length)}`}
                </dd>
              </div>
              {hasMultipleSlides && (
                <div>
                  <dt>{t("metaSetGalleryLabel")}</dt>
                  <dd>
                    {formatSlideCounter(lang, safeSlideIndex + 1, slides.length)}
                  </dd>
                </div>
              )}
              {showSetOverview && (
                <div className="atelier-stage-meta-wide">
                  <dt>{t("metaSetOverviewLabel")}</dt>
                  <dd>{set.description}</dd>
                </div>
              )}
            </dl>

            <div className="atelier-stage-showroom-info">
              <div className="atelier-showroom-badge-row">
                <ShieldCheck size={15} />
                <strong>{t("atelierAssuranceTitle")}</strong>
              </div>
              <p>
                {t("atelierAssuranceDesc")}
              </p>
            </div>
          </div>

          <div className="atelier-stage-actions">
            <a
              href={whatsappHref}
              target="_blank"
              rel="noreferrer"
              className="atelier-whatsapp-btn atelier-whatsapp-btn-extended"
              aria-label={`${t("enquireSetWhatsApp")}: ${activeSlide.title}`}
            >
              <WhatsAppIcon size={16} />
              <span>{t("enquireSetWhatsApp")}</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

interface AtelierPileCardProps {
  wrapperClassName: string;
  wrapperStyle?: CSSProperties | undefined;
  suiteCode: string;
  imageNode: ReactNode;
  tagText: string;
  eyetag: string;
  title: string;
  summary: string;
  countText: string;
  isSelected?: boolean;
  selectedLabel?: string;
  animDelayMs: number;
  onMouseEnter?: () => void;
  onFocus?: () => void;
  onBlur?: () => void;
  onClick?: () => void;
  onKeyDown?: (e: React.KeyboardEvent<HTMLDivElement>) => void;
  ariaLabel: string;
  ctaNode: ReactNode;
}

function AtelierPileCard({
  wrapperClassName,
  wrapperStyle,
  suiteCode,
  imageNode,
  tagText,
  eyetag,
  title,
  summary,
  countText,
  isSelected,
  selectedLabel,
  animDelayMs,
  onMouseEnter,
  onFocus,
  onBlur,
  onClick,
  onKeyDown,
  ariaLabel,
  ctaNode,
}: AtelierPileCardProps) {
  return (
    <div
      className={wrapperClassName}
      style={wrapperStyle}
      onMouseEnter={onMouseEnter}
      onFocus={onFocus}
      onBlur={onBlur}
      onClick={onClick}
      onKeyDown={onKeyDown}
      role="button"
      tabIndex={0}
      aria-pressed={isSelected}
      aria-label={ariaLabel}
    >
      <article
        className="pile-card-surface"
        style={{ animationDelay: `${animDelayMs}ms` }}
      >
        <div className="pile-card-topbar">
          <span className="pile-suite-code">{suiteCode}</span>
        </div>

        <div className="pile-photo-frame">
          {imageNode}
          <div className="pile-photo-shade" />
          {tagText && <span className="pile-purity-tag">{tagText}</span>}
          {isSelected && selectedLabel && (
            <span className="pile-active-tag">
              <Check size={12} /> {selectedLabel}
            </span>
          )}
        </div>

        <div className="pile-card-body">
          <div className="pile-card-titles">
            {eyetag && <span className="pile-card-eyetag">{eyetag}</span>}
            <h3>{title}</h3>
          </div>
          {summary && <p className="pile-card-summary">{summary}</p>}

          <div className="pile-card-bottom-action">
            <div className="pile-count-indicator">
              <span>{countText}</span>
            </div>
            {ctaNode}
          </div>
        </div>
      </article>
    </div>
  );
}

function AtelierShowcaseGallery({
  showcase,
  activeSlug,
  onSelectSlug,
}: {
  showcase?: PublicShowcaseResponse | undefined;
  activeSlug: string;
  onSelectSlug: (slug: string) => void;
}) {
  const { lang, t } = useLanguage();
  const navigate = useNavigate();
  const categories = showcase?.categories ?? [];
  const images = showcase?.images ?? [];
  const allSets = showcase?.sets ?? [];

  type DeckEntry =
    | { kind: "category"; id: string; slug: string; name: string; category: PublicShowcaseCategory }
    | { kind: "set"; id: string; slug: string; name: string; set: PublicJewellerySet };

  const deckEntries: DeckEntry[] = [
    ...categories.map((category) => ({
      kind: "category" as const,
      id: category.id,
      slug: category.slug,
      name: category.name,
      category,
    })),
    ...allSets.map((set) => ({
      kind: "set" as const,
      id: set.id,
      slug: set.slug,
      name: set.name,
      set,
    })),
  ];

  const deckCount = deckEntries.length;
  const fixedSlotCenter = deckCount > 0 ? Math.floor(deckCount / 2) : 0;

  const selectedCategoryEntry =
    activeSlug === "all"
      ? null
      : categories.find((c) => c.slug.toLowerCase() === activeSlug.toLowerCase()) ?? null;

  const selectedSet =
    activeSlug === "all" || selectedCategoryEntry
      ? null
      : allSets.find((s) => s.slug.toLowerCase() === activeSlug.toLowerCase()) ?? null;

  const selectedIndex =
    activeSlug === "all"
      ? -1
      : selectedCategoryEntry
        ? deckEntries.findIndex(
            (entry) => entry.kind === "category" && entry.id === selectedCategoryEntry.id,
          )
        : selectedSet
          ? deckEntries.findIndex(
              (entry) => entry.kind === "set" && entry.id === selectedSet.id,
            )
          : -1;

  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [isRevealed, setIsRevealed] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);
  const spreadStageRef = useRef<HTMLDivElement>(null);

  // Entrance scroll-reveal trigger for the fanned card deck
  useEffect(() => {
    const el = spreadStageRef.current ?? sectionRef.current;
    if (!el || typeof IntersectionObserver === "undefined") {
      setIsRevealed(true);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setIsRevealed(true);
          observer.disconnect();
        }
      },
      { threshold: 0.01 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Scroll horizontally to keep the selected card visible on mobile carousels and multi-set horizontal decks
  useEffect(() => {
    if (!spreadStageRef.current || deckCount === 0 || selectedIndex < 0) return;
    if (
      typeof window !== "undefined" &&
      window.innerWidth > 768 &&
      deckCount <= 6
    ) {
      return;
    }
    const stage = spreadStageRef.current;
    const selectedCard = stage.querySelector<HTMLElement>(".pile-spread-card.is-selected-card");
    if (selectedCard) {
      const cardCenter = selectedCard.offsetLeft + selectedCard.offsetWidth / 2;
      const scrollTarget = cardCenter - stage.offsetWidth / 2;
      stage.scrollTo({ left: Math.max(0, scrollTarget), behavior: "smooth" });
    }
  }, [selectedIndex, deckCount]);

  const handleSelectCategoryTab = (slug: string, shouldScroll = true) => {
    onSelectSlug(slug);
    void navigate({
      to: "/collections",
      search: slug === "all" ? {} : { category: slug },
      resetScroll: false,
    });
    if (shouldScroll && slug !== "all") {
      setTimeout(() => {
        document
          .getElementById("atelier-gallery-photos")
          ?.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 60);
    }
  };

  const stepDeck = (delta: number) => {
    if (deckEntries.length === 0) return;
    const baseIdx = selectedIndex >= 0 ? selectedIndex : fixedSlotCenter;
    const nextIdx = (baseIdx + delta + deckEntries.length) % deckEntries.length;
    const nextEntry = deckEntries[nextIdx];
    if (nextEntry) {
      handleSelectCategoryTab(nextEntry.slug, false);
    }
  };

  const visibleCategories =
    activeSlug === "all"
      ? categories
      : selectedCategoryEntry
        ? [selectedCategoryEntry]
        : [];

  const visibleSets =
    activeSlug === "all"
      ? allSets
      : selectedSet
        ? [selectedSet]
        : [];

  const deckStageClass =
    deckCount > 6 ? `deck-count-${deckCount} deck-count-multi` : `deck-count-${deckCount}`;

  return (
    <section
      ref={sectionRef}
      className={`site-shell pile-discovery-section atelier-gallery-section ${
        isRevealed ? "is-deck-revealed" : ""
      }`}
      id="atelier-gallery"
    >
      <div className="pile-discovery-header">
        <span className="section-kicker">{t("stackSectionEyebrow")}</span>
        <h2>{t("stackSectionTitle")}</h2>
        <p className="pile-discovery-subtitle">
          {t("atelierGallerySubtitle")}
        </p>
      </div>

      {!showcase?.unavailable && categories.length > 0 && (
        <div className="atelier-filter-bar" role="tablist" aria-label={t("filterShowcaseAria")}>
          <button
            type="button"
            role="tab"
            aria-selected={activeSlug === "all"}
            className={`collection-view-tab ${activeSlug === "all" ? "active" : ""}`}
            onClick={() => handleSelectCategoryTab("all", false)}
          >
            <span>{t("allCategoriesTab")}</span>
            <small>({images.length})</small>
          </button>
          {categories.map((cat) => {
            const isTabActive = Boolean(
              selectedCategoryEntry && selectedCategoryEntry.id === cat.id,
            );
            const catLabel = localizePublicCategoryName(lang, cat.slug, cat.name);
            return (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={isTabActive}
                className={`collection-view-tab ${isTabActive ? "active" : ""}`}
                onClick={() => handleSelectCategoryTab(cat.slug, true)}
              >
                <span>{catLabel}</span>
                <small>({cat.publishedCount})</small>
              </button>
            );
          })}
          {allSets.map((set) => {
            const isSetTabActive = Boolean(selectedSet && selectedSet.id === set.id);
            return (
              <button
                key={set.id}
                type="button"
                role="tab"
                aria-selected={isSetTabActive}
                title={set.name}
                className={`collection-view-tab ${isSetTabActive ? "active" : ""}`}
                onClick={() => handleSelectCategoryTab(set.slug, true)}
              >
                <span>{set.name}</span>
                <small>({set.publishedDesignCount})</small>
              </button>
            );
          })}
        </div>
      )}

      {showcase?.unavailable ? (
        <div className="atelier-gallery-empty">
          {t("galleryRefreshingNotice")}
        </div>
      ) : categories.length === 0 && allSets.length === 0 ? (
        <div className="atelier-gallery-empty">
          {t("galleryEmptyNotice")}
        </div>
      ) : (
        <>
          {/* Dynamic Fanned Collection Deck: 5 Categories + All Published Custom Sets */}
          <div className="pile-showcase-container">
            <div
              className={`pile-spread-stage ${deckStageClass} ${
                hoveredIndex !== null ? "has-card-hover" : ""
              }`}
              ref={spreadStageRef}
              onMouseLeave={() => setHoveredIndex(null)}
            >
              {deckEntries.map((entry, idx) => {
                const isMulti = deckCount > 6;
                const slotOffset = getCircularSlotOffset(idx, fixedSlotCenter, deckCount);
                const slotClass = isMulti ? `spread-pos-${idx % 6}` : formatSlotOffsetClass(slotOffset);
                const isCentered = isMulti ? idx === fixedSlotCenter : slotOffset === 0;
                const isHovered = hoveredIndex === idx;
                const collectionCode = String(idx + 1).padStart(2, "0");

                const multiStyle: CSSProperties | undefined = isMulti
                  ? ({
                      "--card-tilt": `${(((idx % 5) - 2) * 1.9).toFixed(1)}deg`,
                      "--card-lift": `${Math.abs((idx % 5) - 2) * 4}px`,
                      "--card-z": `${(idx % 5) + 1}`,
                    } as CSSProperties)
                  : undefined;

                if (entry.kind === "category") {
                  const cat = entry.category;
                  const isViewing = Boolean(
                    selectedCategoryEntry && selectedCategoryEntry.id === cat.id,
                  );
                  const materialBadge = localizeCategoryMaterialBadge(lang, cat.slug);
                  const localizedCatName = localizePublicCategoryName(lang, cat.slug, cat.name);
                  const localizedCatDesc = localizePublicCategoryDescription(
                    lang,
                    cat.slug,
                    cat.description,
                  );
                  const photoUnit =
                    cat.publishedCount === 1 ? t("photoSingular") : t("photoPlural");

                  return (
                    <AtelierPileCard
                      key={`cat-${cat.id}`}
                      wrapperClassName={`pile-card-wrapper pile-spread-card ${slotClass} ${
                        isCentered ? "is-center-card" : ""
                      } ${isHovered ? "is-card-hovered" : ""} ${
                        isViewing ? "is-selected-card" : ""
                      }`}
                      wrapperStyle={multiStyle}
                      suiteCode={`${t("deckSuiteLabel")} ${collectionCode}`}
                      imageNode={<ShowcaseCategoryPhoto category={cat} />}
                      tagText={materialBadge}
                      eyetag={
                        cat.publishedCount > 0
                          ? t("atelierShowcaseLabel")
                          : t("signatureCollectionLabel")
                      }
                      title={localizedCatName}
                      summary={localizedCatDesc}
                      countText={`${cat.publishedCount} ${photoUnit}`}
                      isSelected={isViewing}
                      selectedLabel={t("selectedTag")}
                      animDelayMs={idx * 65}
                      onMouseEnter={() => setHoveredIndex(idx)}
                      onFocus={() => setHoveredIndex(idx)}
                      onBlur={() => setHoveredIndex((prev) => (prev === idx ? null : prev))}
                      onClick={() => handleSelectCategoryTab(cat.slug, true)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" || e.key === " ") {
                          e.preventDefault();
                          handleSelectCategoryTab(cat.slug, true);
                        }
                      }}
                      ariaLabel={`${localizedCatName} (${cat.publishedCount} ${photoUnit})`}
                      ctaNode={
                        <Link
                          to="/collections"
                          search={{ category: cat.slug }}
                          activeOptions={{ exact: true, includeSearch: true }}
                          resetScroll={false}
                          className={`pile-reveal-cta ${isViewing ? "viewing" : ""}`}
                          onClick={(e) => {
                            e.stopPropagation();
                            handleSelectCategoryTab(cat.slug, true);
                          }}
                        >
                          <span>{t("deckViewCta")}</span>
                          <ArrowRight size={11} />
                        </Link>
                      }
                    />
                  );
                }

                const set = entry.set;
                const isViewing = Boolean(selectedSet && selectedSet.id === set.id);
                const fallbackSlug = set.items[0]?.categorySlug ?? "necklaces";
                const setCountLabel =
                  lang === "kn"
                    ? `${set.publishedDesignCount} ${set.publishedDesignCount === 1 ? "ಚಿತ್ರ" : "ಚಿತ್ರಗಳು"}`
                    : `${set.publishedDesignCount} ${set.publishedDesignCount === 1 ? "Photo" : "Photos"}`;

                return (
                  <AtelierPileCard
                    key={`set-${set.id}`}
                    wrapperClassName={`pile-card-wrapper pile-spread-card pile-spread-set-card ${slotClass} ${
                      isCentered ? "is-center-card" : ""
                    } ${isHovered ? "is-card-hovered" : ""} ${
                      isViewing ? "is-selected-card" : ""
                    }`}
                    wrapperStyle={multiStyle}
                    suiteCode={`${t("deckSuiteLabel")} ${collectionCode}`}
                    imageNode={
                      <AtelierSafeImage
                        src={set.coverImageUrl || set.items[0]?.imageUrl}
                        alt={set.coverAltText || set.name}
                        categorySlug={fallbackSlug}
                        width={480}
                        height={340}
                      />
                    }
                    tagText={set.materialPurity}
                    eyetag={set.collectionLabel}
                    title={set.name}
                    summary={set.shortDescription}
                    countText={setCountLabel}
                    isSelected={isViewing}
                    selectedLabel={t("selectedTag")}
                    animDelayMs={idx * 65}
                    onMouseEnter={() => setHoveredIndex(idx)}
                    onFocus={() => setHoveredIndex(idx)}
                    onBlur={() => setHoveredIndex((prev) => (prev === idx ? null : prev))}
                    onClick={() => handleSelectCategoryTab(set.slug, true)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        handleSelectCategoryTab(set.slug, true);
                      }
                    }}
                      ariaLabel={`${set.name} (${setCountLabel})`}
                      ctaNode={
                        <Link
                          to="/collections"
                          search={{ category: set.slug }}
                          activeOptions={{ exact: true, includeSearch: true }}
                          resetScroll={false}
                          className={`pile-reveal-cta ${isViewing ? "viewing" : ""}`}
                          onClick={(e) => {
                            e.stopPropagation();
                            handleSelectCategoryTab(set.slug, true);
                          }}
                        >
                          <span>{t("deckViewCta")}</span>
                          <ArrowRight size={11} />
                        </Link>
                      }
                  />
                );
              })}
            </div>

            {deckCount > 1 && (
              <div className="atelier-deck-controls" aria-label={t("carouselNavAria")}>
                <button
                  type="button"
                  className="atelier-deck-btn"
                  onClick={() => stepDeck(-1)}
                  aria-label={t("prevCollectionAria")}
                >
                  <ChevronLeft size={16} />
                </button>
                <div className="atelier-deck-dots" role="tablist" aria-label={t("selectCollectionAria")}>
                  {deckEntries.map((entry, idx) => {
                    const entryLabel =
                      entry.kind === "category"
                        ? localizePublicCategoryName(lang, entry.slug, entry.name)
                        : entry.name;
                    return (
                      <button
                        key={`${entry.kind}-${entry.id}`}
                        type="button"
                        role="tab"
                        aria-selected={idx === selectedIndex}
                        aria-label={entryLabel}
                        className={`atelier-deck-dot ${idx === selectedIndex ? "active" : ""}`}
                        onClick={() => handleSelectCategoryTab(entry.slug, true)}
                      />
                    );
                  })}
                </div>
                <button
                  type="button"
                  className="atelier-deck-btn"
                  onClick={() => stepDeck(1)}
                  aria-label={t("nextCollectionAria")}
                >
                  <ChevronRight size={16} />
                </button>
              </div>
            )}
          </div>

          {/* Live Published Jewellery Showcase + Dynamic Set Showcases */}
          <div id="atelier-gallery-photos" className="atelier-photos-anchor">
            <div className="atelier-category-groups">
              {visibleCategories.map((cat) => {
                const catPhotos = images.filter((img) => img.categoryId === cat.id);
                const localizedCatName = localizePublicCategoryName(lang, cat.slug, cat.name);
                const localizedCatDesc = localizePublicCategoryDescription(
                  lang,
                  cat.slug,
                  cat.description,
                );
                const localizedBadge = localizeCategoryMaterialBadge(lang, cat.slug);
                return (
                  <div key={cat.id} className="atelier-category-group">
                    <AtelierGroupHeader
                      eyebrow={`${localizedBadge} • ${t("atelierShowcaseLabel")}`}
                      title={localizedCatName}
                      description={localizedCatDesc}
                      designCount={catPhotos.length}
                      showAllActive={activeSlug !== "all"}
                      totalImagesCount={images.length}
                      onShowAll={() => handleSelectCategoryTab("all", false)}
                      t={t}
                    />

                    <CategoryProductShowcase
                      category={cat}
                      photos={catPhotos}
                    />
                  </div>
                );
              })}

              {visibleSets.map((set) => {
                const setEyebrowParts = [
                  set.collectionLabel?.trim() || t("signatureCollectionLabel"),
                  set.materialPurity?.trim(),
                ].filter(Boolean);
                return (
                  <div
                    key={set.id}
                    id={`atelier-set-${set.slug}`}
                    className="atelier-category-group atelier-set-group"
                  >
                    <AtelierGroupHeader
                      eyebrow={setEyebrowParts.join(" • ")}
                      title={set.name}
                      description={set.description}
                      designCount={set.publishedDesignCount}
                      showAllActive={activeSlug !== "all"}
                      totalImagesCount={images.length}
                      onShowAll={() => handleSelectCategoryTab("all", false)}
                      t={t}
                    />

                    <SingleSetShowcase key={set.id} set={set} />
                  </div>
                );
              })}
            </div>
          </div>
        </>
      )}
    </section>
  );
}

function AtelierGroupHeader({
  eyebrow,
  title,
  description,
  designCount,
  showAllActive,
  totalImagesCount,
  onShowAll,
  t,
}: {
  eyebrow: string;
  title: string;
  description: string | null | undefined;
  designCount: number;
  showAllActive: boolean;
  totalImagesCount: number;
  onShowAll: () => void;
  t: (key: string) => string;
}) {
  return (
    <div className="atelier-category-header atelier-royal-header">
      <div className="atelier-royal-heading-block">
        <div className="atelier-royal-eyebrow-row">
          <span className="atelier-royal-rule" aria-hidden="true" />
          <span className="atelier-royal-gem" aria-hidden="true">◆</span>
          <span className="atelier-royal-eyebrow">{eyebrow}</span>
          <span className="atelier-royal-gem" aria-hidden="true">◆</span>
          <span className="atelier-royal-rule" aria-hidden="true" />
        </div>
        <h3 className="atelier-royal-title">{title}</h3>
        {description && <p className="atelier-royal-desc">{description}</p>}
      </div>
      <div className="atelier-category-header-actions atelier-royal-actions">
        {showAllActive && (
          <button
            type="button"
            className="atelier-show-all-link"
            onClick={onShowAll}
          >
            {t("allCategoriesTab")} ({totalImagesCount})
          </button>
        )}
        <span className="atelier-count-pill atelier-royal-seal">
          <span className="atelier-seal-gem" aria-hidden="true">✦</span>
          <span>
            {designCount}{" "}
            {designCount === 1 ? t("designSingular") : t("designPlural")}
          </span>
        </span>
      </div>
    </div>
  );
}

export function SetDetailPage({ detail }: { detail: PublicSetDetailResponse }) {
  const { lang, t } = useLanguage();
  const [inspectIndex, setInspectIndex] = useState<number | null>(null);
  const set = detail.set;
  const setItems = set?.items ?? [];

  useEffect(() => {
    if (inspectIndex === null || setItems.length === 0) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setInspectIndex(null);
      } else if (e.key === "ArrowLeft") {
        setInspectIndex((prev) =>
          prev === null ? null : (prev - 1 + setItems.length) % setItems.length,
        );
      } else if (e.key === "ArrowRight") {
        setInspectIndex((prev) =>
          prev === null ? null : (prev + 1) % setItems.length,
        );
      }
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [inspectIndex, setItems.length]);

  useEffect(() => {
    if (typeof document !== "undefined") {
      document.title = set
        ? `${set.name} — ${t("brandName")}`
        : `${t("setUnavailableTitle")} — ${t("brandName")}`;
    }
  }, [lang, set, t]);

  if (!set) {
    return (
      <main className="ivory-page set-detail-page">
        <div className="site-shell set-unavailable-wrap">
          <div className="set-unavailable-card">
            <Eyebrow>{t("curatedSetsEyebrow")}</Eyebrow>
            <h1>{t("setUnavailableTitle")}</h1>
            <p>{t("setUnavailableDesc")}</p>
            <Link to="/collections" className="gold-button" style={{ textDecoration: "none" }}>
              <ChevronLeft size={14} />
              <span>{t("backToCollections")}</span>
            </Link>
          </div>
        </div>
      </main>
    );
  }

  const heroCategorySlug = set.items[0]?.categorySlug ?? "necklaces";
  const countLabel = `${set.publishedDesignCount} ${
    set.publishedDesignCount === 1
      ? t("handcraftedDesignSingular")
      : t("handcraftedDesignPlural")
  }`;

  const inspectItem =
    inspectIndex !== null && inspectIndex >= 0 && inspectIndex < setItems.length
      ? setItems[inspectIndex]!
      : null;

  return (
    <main className="ivory-page set-detail-page">
      <div className="site-shell set-detail-shell">
        <div className="set-detail-breadcrumb">
          <Link to="/collections" className="set-back-link">
            <ChevronLeft size={15} />
            <span>{t("backToCollections")}</span>
          </Link>
        </div>

        <section className="set-hero-card">
          <div className="set-hero-media">
            <AtelierSafeImage
              src={set.coverImageUrl}
              alt={set.coverAltText || set.name}
              categorySlug={heroCategorySlug}
              width={800}
              height={640}
            />
          </div>

          <div className="set-hero-info">
            <div className="set-hero-badges">
              {set.collectionLabel && (
                <span className="atelier-stage-category-tag">{set.collectionLabel}</span>
              )}
              {set.materialPurity && (
                <span className="atelier-stage-primary-tag">{set.materialPurity}</span>
              )}
              <span className="atelier-stage-primary-tag">{countLabel}</span>
            </div>

            <h1 className="set-hero-title">{set.name}</h1>

            {set.description && (
              <p className="set-hero-desc">{set.description}</p>
            )}

            {set.items.length > 0 && (
              <div className="set-hero-pieces-preview">
                <span className="set-pieces-label">{t("includedDesignsLabel")}</span>
                <div className="set-pieces-chips">
                  {set.items.map((item, idx) => (
                    <span key={item.id} className="set-piece-chip">
                      {idx + 1}. {item.designName}
                    </span>
                  ))}
                </div>
              </div>
            )}

            <div className="atelier-stage-showroom-info">
              <div className="atelier-showroom-badge-row">
                <ShieldCheck size={15} />
                <strong>{t("curatedAtelierSetTitle")}</strong>
              </div>
              <p>
                {t("curatedAtelierSetDesc")}
              </p>
            </div>

            <div className="set-hero-actions">
              <a
                href={buildSetWhatsAppUrl(set.name, set.description || set.shortDescription)}
                target="_blank"
                rel="noreferrer"
                className="atelier-whatsapp-btn atelier-whatsapp-btn-extended"
                aria-label={`${t("enquireSetWhatsApp")}: ${set.name}`}
              >
                <WhatsAppIcon size={16} />
                <span>{t("enquireSetWhatsApp")}</span>
              </a>
              <a href={BOHRAS_TEL_HREF} className="set-call-btn">
                <Phone size={15} />
                <span>{BOHRAS_CONTACT_PHONE_DISPLAY}</span>
              </a>
            </div>
          </div>
        </section>

        <section className="set-items-section" aria-label={t("includedDesignsLabel")}>
          <div className="set-items-header">
            <h2>{t("includedDesignsLabel")}</h2>
            <span className="atelier-count-pill">{countLabel}</span>
          </div>

          {set.items.length === 0 ? (
            <div className="atelier-category-empty">
              {t("setItemsRefreshing")}
            </div>
          ) : (
            <div className="set-items-grid">
              {set.items.map((item, idx) => (
                <article key={item.setItemId} className="set-item-card">
                  <button
                    type="button"
                    className="set-item-media-btn"
                    onClick={() => setInspectIndex(idx)}
                    aria-label={`${t("inspectPieceBtn")}: ${item.designName}`}
                  >
                    <div className="set-item-media">
                      <AtelierSafeImage
                        src={item.imageUrl}
                        alt={item.altText || item.designName}
                        categorySlug={item.categorySlug}
                        width={600}
                        height={480}
                      />
                      <span className="set-item-order-pill">#{idx + 1}</span>
                      <span className="set-item-category-pill">
                        {localizePublicCategoryName(lang, item.categorySlug, item.categoryName)}
                      </span>
                    </div>
                  </button>

                  <div className="set-item-body">
                    <div>
                      <h3>{item.designName}</h3>
                      {item.description && <p>{item.description}</p>}
                    </div>

                    <div className="set-item-actions">
                      <button
                        type="button"
                        className="set-item-inspect-btn"
                        onClick={() => setInspectIndex(idx)}
                      >
                        <Eye size={14} />
                        <span>{t("inspectPieceBtn")}</span>
                      </button>
                      <a
                        href={buildDesignWhatsAppUrl(item.designName, item.categoryName, item.description)}
                        target="_blank"
                        rel="noreferrer"
                        className="set-item-wa-btn"
                      >
                        <WhatsAppIcon size={14} />
                        <span>{t("enquirePieceWhatsApp")}</span>
                      </a>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>
      </div>

      {inspectItem && inspectIndex !== null && (
        <div className="quickview-overlay" onClick={() => setInspectIndex(null)}>
          <div className="quickview-modal" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="quickview-close"
              aria-label={t("closeModalAria")}
              onClick={() => setInspectIndex(null)}
            >
              <X />
            </button>
            <div className="quickview-image set-lightbox-image-wrap">
              <AtelierSafeImage
                src={inspectItem.imageUrl}
                alt={inspectItem.altText || inspectItem.designName}
                categorySlug={inspectItem.categorySlug}
                width={760}
                height={640}
              />
              {setItems.length > 1 && (
                <>
                  <span className="atelier-stage-counter">
                    {formatSlideCounter(lang, inspectIndex + 1, setItems.length)}
                  </span>
                  <button
                    type="button"
                    className="atelier-stage-arrow prev"
                    aria-label={t("prevCollectionAria")}
                    onClick={() =>
                      setInspectIndex((inspectIndex - 1 + setItems.length) % setItems.length)
                    }
                  >
                    <ChevronLeft size={18} />
                  </button>
                  <button
                    type="button"
                    className="atelier-stage-arrow next"
                    aria-label={t("nextCollectionAria")}
                    onClick={() =>
                      setInspectIndex((inspectIndex + 1) % setItems.length)
                    }
                  >
                    <ChevronRight size={18} />
                  </button>
                </>
              )}
            </div>
            <div className="quickview-details">
              <div>
                <div className="quickview-tags">
                  <span>
                    {localizePublicCategoryName(
                      lang,
                      inspectItem.categorySlug,
                      inspectItem.categoryName,
                    )}
                  </span>
                  <span>{set.name}</span>
                  <span>{t("bisHallmarkedShort")}</span>
                </div>
                <h2>{inspectItem.designName}</h2>
                <p className="quickview-desc">
                  {inspectItem.description || t("setLightboxFallbackDesc")}
                </p>
              </div>
              <div className="quickview-actions">
                <a
                  href={BOHRAS_TEL_HREF}
                  className="quickview-action-btn quickview-call-btn"
                >
                  <Phone size={15} />
                  <span>{t("quickViewDirectCall")}</span>
                </a>
                <a
                  href={buildDesignWhatsAppUrl(inspectItem.designName, inspectItem.categoryName, inspectItem.description)}
                  target="_blank"
                  rel="noreferrer"
                  className="quickview-action-btn quickview-whatsapp-btn"
                >
                  <WhatsAppIcon size={16} />
                  <span>{t("quickViewWhatsApp")}</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}

function FilterGroup({
  title,
  items,
  selected,
  onChange,
}: {
  title: string;
  items: { value: string; label: string }[] | string[];
  selected: string;
  onChange: (val: string) => void;
}) {
  const [isOpen, setIsOpen] = useState(true);

  return (
    <div className="filter-group">
      <strong
        className="filter-group-header"
        onClick={() => setIsOpen(!isOpen)}
        style={{ cursor: "pointer", display: "flex", justifyContent: "space-between", alignItems: "center", userSelect: "none" }}
        aria-expanded={isOpen}
      >
        <span>{title}</span>
        <ChevronDown style={{ transform: isOpen ? "rotate(180deg)" : "rotate(0deg)", transition: "transform 0.25s ease" }} />
      </strong>
      {isOpen && (
        <div className="filter-items-container">
          {items.map((item) => {
            const val = typeof item === "string" ? item : item.value;
            const label = typeof item === "string" ? item : item.label;
            return (
              <label key={val} className="filter-label" onClick={() => onChange(val)}>
                <span className="filter-radio">
                  {selected === val && <i className="radio-dot" />}
                </span>
                <span className="filter-text">{label}</span>
              </label>
            );
          })}
        </div>
      )}
    </div>
  );
}

export function ContactPage() {
  const { lang, t } = useLanguage();
  useEffect(() => {
    if (typeof document !== "undefined") {
      document.title = t("pageTitleContact");
    }
  }, [lang, t]);
  return <main className="ivory-page contact-page">
    <section className="contact-hero">
      <img src={bohrasShopfrontAndDisplay} alt={t("brandName")} width={1920} height={864} />
      <div className="contact-shade" />
      <div className="site-shell hero-content">
        <Eyebrow>{t("welcomeEyebrow")}</Eyebrow>
        <h1>{t("contactTitle1")} <em>{t("contactTitle2")}</em></h1>
        <p>{t("contactDesc")}</p>
        <a href={GOOGLE_MAPS_DIRECTIONS_URL} target="_blank" rel="noreferrer" className="gold-button" style={{ textDecoration: "none" }}>
          <Navigation size={16} />{t("showShopDirections")}
        </a>
      </div>
    </section>
    <section className="site-shell concierge-grid">
      <div className="map-card-container">
        <iframe
          src={`https://maps.google.com/maps?q=12.935142,77.552528&hl=${lang}&z=16&output=embed`}
          width="100%"
          height="100%"
          className="map-iframe"
          allowFullScreen
          loading="lazy"
          title={t("storeLocation")}
        />
        <a
          href={GOOGLE_MAPS_URL}
          target="_blank"
          rel="noreferrer"
          className="map-pin-address-card"
          aria-label={t("openMapsTitle")}
        >
          <div className="map-pin-title">
            <MapPin size={15} />
            <strong>{t("brandName")}</strong>
          </div>
          <p className="map-pin-address">
            {t("contactMapPinAddress")}
          </p>
          <span className="map-pin-cta">{t("openGoogleMaps")} <ArrowRight size={12} /></span>
        </a>

        <a
          href={GOOGLE_MAPS_DIRECTIONS_URL}
          target="_blank"
          rel="noreferrer"
          className="map-directions-floating-btn"
        >
          <Navigation size={14} /> {t("showDirections")}
        </a>
      </div>

      <div className="concierge-card">
        <div>
          <Eyebrow>{t("directoryEyebrow")}</Eyebrow>
          <h2>{t("brandName")}</h2>
        </div>

        <div className="contact-details-list">
          <ContactLine icon={<MapPin />} label={t("addressLandmark")}>
            <a
              href={GOOGLE_MAPS_URL}
              target="_blank"
              rel="noreferrer"
              className="address-map-link"
            >
              {t("contactAddressLine1")}<br />
              {t("contactAddressLine2")}<br />
              {t("contactAddressLine3")}
            </a>
          </ContactLine>
          <ContactLine icon={<Phone />} label={t("directHelpline")}>
            <span className="contact-phone-pair">
              <a href={BOHRAS_TEL_HREF} className="contact-link">{BOHRAS_CONTACT_PHONE_DISPLAY}</a>
              <span className="contact-phone-sep" aria-hidden="true">/</span>
              <a href={BOHRAS_SECONDARY_TEL_HREF} className="contact-link">{BOHRAS_SECONDARY_PHONE_DISPLAY}</a>
            </span>
          </ContactLine>
          <ContactLine icon={<Mail />} label={t("emailConcierge")}>
            <a href={`mailto:${BOHRAS_CONTACT_EMAIL}`} className="contact-link">{BOHRAS_CONTACT_EMAIL}</a>
          </ContactLine>
          <ContactLine icon={<CalendarDays />} label={t("storeHours")}>{t("storeHoursValue")}</ContactLine>
        </div>

        <a
          href={GOOGLE_MAPS_DIRECTIONS_URL}
          target="_blank"
          rel="noreferrer"
          className="gold-button showroom-directions-btn"
          style={{ textDecoration: "none" }}
        >
          <Navigation size={16} /> {t("showShopDirections")}
        </a>
      </div>
    </section>
    <section className="site-shell social-connect-section">
      <div className="section-header-center">
        <Eyebrow>{t("directSocialEyebrow")}</Eyebrow>
        <h2>{t("connectWithUsTitle")}</h2>
      </div>

      <div className="social-logos-row">
        <a
          href={`https://wa.me/${BOHRAS_WHATSAPP_NUMBER}?text=${encodeURIComponent("Hi Bohra's Jewellery, I would like to enquire about your jewellery collection.")}`}
          target="_blank"
          rel="noreferrer"
          className="social-logo-btn"
          aria-label={t("socialWhatsApp")}
        >
          <div className="social-logo-icon whatsapp">
            <svg viewBox="0 0 24 24" width="32" height="32" fill="currentColor">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L0 24l6.335-1.662a11.81 11.81 0 005.711 1.454h.005c6.554 0 11.89-5.336 11.894-11.893a11.82 11.82 0 00-3.48-8.413"/>
            </svg>
          </div>
          <span>{t("socialWhatsApp")}</span>
        </a>

        <a
          href="https://www.instagram.com/bohrasjewellery?utm_source=qr&hvrq=MXB5ajJrMTk0MnE5Ng=="
          target="_blank"
          rel="noreferrer"
          className="social-logo-btn"
          aria-label={t("socialInstagram")}
        >
          <div className="social-logo-icon instagram">
            <svg viewBox="0 0 24 24" width="32" height="32" fill="currentColor">
              <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
            </svg>
          </div>
          <span>{t("socialInstagram")}</span>
        </a>

        <a
          href="https://www.facebook.com/share/1A58yJ9buJ/"
          target="_blank"
          rel="noreferrer"
          className="social-logo-btn"
          aria-label={t("socialFacebook")}
        >
          <div className="social-logo-icon facebook">
            <svg viewBox="0 0 24 24" width="32" height="32" fill="currentColor">
              <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
            </svg>
          </div>
          <span>{t("socialFacebook")}</span>
        </a>
      </div>
    </section>
    <section className="site-shell contact-trust">
      <blockquote style={{ margin: "0" }}>{t("legacyQuote1")}<br /><em>{t("legacyQuote2")}</em></blockquote>
    </section>
  </main>;
}

function ContactLine({ icon, label, children }: { icon: ReactNode; label: string; children: ReactNode }) {
  return (
    <div className="contact-line">
      <span className="contact-line-icon">{icon}</span>
      <div className="contact-line-content">
        <strong className="contact-line-label">{label}</strong>
        <div className="contact-line-value">{children}</div>
      </div>
    </div>
  );
}

export function SiteFooter() {
  const { t } = useLanguage();
  return (
    <footer className="site-footer">
      <div className="site-shell footer-inner">
        <div className="footer-col brand-col">
          <Link to="/" className="brand" aria-label={t("brandName")}>
            <img src={officialLogoMark} alt={t("brandName")} className="brand-icon-img" />
            <div className="brand-text">
              <strong className="brand-name">{t("brandName")}</strong>
              <small className="brand-slogan">{t("tagline")}</small>
            </div>
          </Link>
          <p className="footer-tagline">
            {t("footerTagline")}
          </p>
          <div className="footer-badge">
            <ShieldCheck size={15} /> <span>{t("bisHallmarkedBadge")}</span>
          </div>
        </div>

        <div className="footer-col">
          <h4>{t("footerNavigation")}</h4>
          <ul className="footer-links">
            <li><Link to="/">{t("home")}</Link></li>
            <li><Link to="/collections">{t("collections")}</Link></li>
            <li><Link to="/about">{t("about")}</Link></li>
            <li><Link to="/contact">{t("contact")}</Link></li>
          </ul>
        </div>

        <div className="footer-col">
          <h4>{t("footerCategories")}</h4>
          <ul className="footer-links">
            <li><Link to="/collections">{t("catNecklaces")}</Link></li>
            <li><Link to="/collections">{t("catEarrings")}</Link></li>
            <li><Link to="/collections">{t("catBangles")}</Link></li>
            <li><Link to="/collections">{t("catRings")}</Link></li>
            <li><Link to="/collections">{t("catChains")}</Link></li>
          </ul>
        </div>

        <div className="footer-col contact-col">
          <h4>{t("footerVisitShowroom")}</h4>
          <ul className="footer-contact-list">
            <li>
              <a href={GOOGLE_MAPS_URL} target="_blank" rel="noreferrer" className="footer-contact-item">
                <MapPin size={16} className="contact-icon" />
                <span>{t("footerAddress")}</span>
              </a>
            </li>
            <li>
              <a href={BOHRAS_TEL_HREF} className="footer-contact-item">
                <Phone size={16} className="contact-icon" />
                <span>{BOHRAS_CONTACT_PHONE_DISPLAY}</span>
              </a>
            </li>
            <li>
              <a href={`mailto:${BOHRAS_CONTACT_EMAIL}`} className="footer-contact-item">
                <Mail size={16} className="contact-icon" />
                <span>{BOHRAS_CONTACT_EMAIL}</span>
              </a>
            </li>
            <li>
              <div className="footer-contact-item static">
                <CalendarDays size={16} className="contact-icon" />
                <span>{t("footerHours")}</span>
              </div>
            </li>
          </ul>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="site-shell bottom-inner">
          <p>© {new Date().getFullYear()} {t("brandName")}. {t("rightsReserved")}</p>
          <p>{t("fineJewelleryTag")}</p>
        </div>
      </div>
    </footer>
  );
}
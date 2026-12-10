import fs from "node:fs";
import path from "node:path";
import { createClient } from "@supabase/supabase-js";

const BUCKET_NAME = "jewellery-images";

const MIGRATION_ENTRIES = [
  // Necklaces (5)
  {
    categorySlug: "necklaces",
    categoryId: "3a54e152-9f5f-44bd-8727-f0ed6a1c8043",
    localAssetPath: "src/assets/necklaces.jpg",
    storagePath: "necklaces/royal-nizam-polki-necklace.jpg",
    designName: "Royal Nizam Polki Necklace",
    description:
      "Handcrafted 22K gold Polki necklace set with uncut diamonds and ruby drops.",
    isPrimary: true,
    isPublished: true,
    sortOrder: 1,
  },
  {
    categorySlug: "necklaces",
    categoryId: "3a54e152-9f5f-44bd-8727-f0ed6a1c8043",
    localAssetPath: "src/assets/wedding_occasion.jpg",
    storagePath: "necklaces/bridal-kundan-necklace-set.jpg",
    designName: "Bridal Kundan Necklace Set",
    description:
      "Bridal Kundan choker necklace set with ruby and pearl clusters.",
    isPrimary: false,
    isPublished: true,
    sortOrder: 2,
  },
  {
    categorySlug: "necklaces",
    categoryId: "3a54e152-9f5f-44bd-8727-f0ed6a1c8043",
    localAssetPath: "src/assets/festive_occasion.jpg",
    storagePath: "necklaces/royal-emerald-festive-set.jpg",
    designName: "Royal Emerald Festive Set",
    description:
      "Vibrant festival gold necklace with genuine emerald teardrops.",
    isPrimary: false,
    isPublished: true,
    sortOrder: 3,
  },
  {
    categorySlug: "necklaces",
    categoryId: "3a54e152-9f5f-44bd-8727-f0ed6a1c8043",
    localAssetPath: "src/assets/silver_jewellery.jpg",
    storagePath: "necklaces/silver-coated-heritage-choker.jpg",
    designName: "Silver Coated Heritage Choker",
    description:
      "Silver coated antique gold finish choker with brilliant zircon accents.",
    isPrimary: false,
    isPublished: true,
    sortOrder: 4,
  },
  {
    categorySlug: "necklaces",
    categoryId: "3a54e152-9f5f-44bd-8727-f0ed6a1c8043",
    localAssetPath: "src/assets/gifts_occasion.jpg",
    storagePath: "necklaces/luxury-diamond-pendant-box.jpg",
    designName: "Luxury Diamond Pendant Box",
    description:
      "Sparkling round solitaire pendant set in 18K gold presentation box.",
    isPrimary: false,
    isPublished: true,
    sortOrder: 5,
  },

  // Bangles (2)
  {
    categorySlug: "bangles",
    categoryId: "f29b4864-c168-48a8-8e6a-2c7a80853eb8",
    localAssetPath: "src/assets/bangles.jpg",
    storagePath: "bangles/traditional-kundan-kada.jpg",
    designName: "Traditional Kundan Kada",
    description:
      "Intricate floral 22K gold kadas embedded with premium Kundan stones.",
    isPrimary: true,
    isPublished: true,
    sortOrder: 1,
  },
  {
    categorySlug: "bangles",
    categoryId: "f29b4864-c168-48a8-8e6a-2c7a80853eb8",
    localAssetPath: "src/assets/silver_jewellery.jpg",
    storagePath: "bangles/pure-silver-temple-bangle.jpg",
    designName: "Pure Silver Temple Bangle",
    description:
      "Sterling silver temple design bangles with oxidized antique finish.",
    isPrimary: false,
    isPublished: true,
    sortOrder: 2,
  },

  // Rings (1)
  {
    categorySlug: "rings",
    categoryId: "19a056a8-07ea-4611-a2fc-605955d31e93",
    localAssetPath: "src/assets/rings.jpg",
    storagePath: "rings/diamond-solitaire-ring.jpg",
    designName: "Diamond Solitaire Ring",
    description:
      "Brilliant cushion-cut solitaire diamond ring set in 18K gold filigree.",
    isPrimary: true,
    isPublished: true,
    sortOrder: 1,
  },

  // Chains (2)
  {
    categorySlug: "chains",
    categoryId: "3ae8a8d1-1e26-4cc2-a2af-3a0106824db2",
    localAssetPath: "src/assets/gold_chain.jpg",
    storagePath: "chains/antique-temple-gold-chain.jpg",
    designName: "Antique Temple Gold Chain",
    description:
      "Traditional 22K gold temple chain featuring hand-carved motifs.",
    isPrimary: true,
    isPublished: true,
    sortOrder: 1,
  },
  {
    categorySlug: "chains",
    categoryId: "3ae8a8d1-1e26-4cc2-a2af-3a0106824db2",
    localAssetPath: "src/assets/silver_jewellery.jpg",
    storagePath: "chains/silver-coated-heavy-chain.jpg",
    designName: "Silver Coated Heavy Chain",
    description:
      "Stylish silver coated rope chain crafted for effortless everyday style.",
    isPrimary: false,
    isPublished: true,
    sortOrder: 2,
  },

  // Earrings (3)
  {
    categorySlug: "earrings",
    categoryId: "68ca4bb2-4d8c-452f-a1b0-b0f3edf6c8eb",
    localAssetPath: "src/assets/earrings.jpg",
    storagePath: "earrings/polki-earring-drops.jpg",
    designName: "Polki Earring Drops",
    description:
      "Exquisite Indian gold jhumka drops with pearls and emerald studs.",
    isPrimary: true,
    isPublished: true,
    sortOrder: 1,
  },
  {
    categorySlug: "earrings",
    categoryId: "68ca4bb2-4d8c-452f-a1b0-b0f3edf6c8eb",
    localAssetPath: "src/assets/temple_earrings.jpg",
    storagePath: "earrings/vintage-antique-jhumkas.jpg",
    designName: "Vintage Antique Jhumkas",
    description:
      "Heavy antique gold jhumka earrings with traditional temple filigree.",
    isPrimary: false,
    isPublished: true,
    sortOrder: 2,
  },
  {
    categorySlug: "earrings",
    categoryId: "68ca4bb2-4d8c-452f-a1b0-b0f3edf6c8eb",
    localAssetPath: "src/assets/silver_jewellery.jpg",
    storagePath: "earrings/sterling-silver-filigree-earrings.jpg",
    designName: "Sterling Silver Filigree Earrings",
    description:
      "Handcrafted 925 sterling silver filigree drop earrings.",
    isPrimary: false,
    isPublished: true,
    sortOrder: 3,
  },
];

function loadServerEnv() {
  if (typeof process.loadEnvFile === "function") {
    try {
      process.loadEnvFile(".env.local");
    } catch {
      // Ignore if already loaded
    }
  }
  const rawUrl = (process.env.SUPABASE_URL || "").trim();
  const serviceKey = (process.env.SUPABASE_SERVICE_ROLE_KEY || "").trim();
  if (!rawUrl || !serviceKey) {
    throw new Error("Missing SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY in .env.local");
  }
  const parsed = new URL(rawUrl);
  if (parsed.protocol !== "https:") {
    throw new Error("SUPABASE_URL must use https:");
  }
  return { origin: parsed.origin, serviceKey };
}

async function runMigration() {
  const { origin, serviceKey } = loadServerEnv();
  const supabase = createClient(origin, serviceKey, {
    auth: { persistSession: false, autoRefreshToken: false, detectSessionInUrl: false },
  });

  // Pre-check 1: Verify bucket
  const { data: bucket, error: bucketError } = await supabase.storage.getBucket(BUCKET_NAME);
  if (bucketError || !bucket || !bucket.public) {
    throw new Error(`Pre-check failed: bucket '${BUCKET_NAME}' missing or not public.`);
  }

  // Pre-check 2: Verify categories match expected UUIDs
  const { data: categories, error: catError } = await supabase
    .from("jewellery_categories")
    .select("id, name, slug");
  if (catError || !categories) {
    throw new Error("Pre-check failed: could not read public.jewellery_categories.");
  }
  const catById = new Map(categories.map((c) => [c.id, c]));
  for (const entry of MIGRATION_ENTRIES) {
    const cat = catById.get(entry.categoryId);
    if (!cat || cat.slug !== entry.categorySlug) {
      throw new Error(
        `Pre-check failed: category mismatch for ${entry.designName} (${entry.categorySlug}).`,
      );
    }
    const resolvedLocal = path.resolve(process.cwd(), entry.localAssetPath);
    fs.accessSync(resolvedLocal, fs.constants.R_OK);
  }

  console.log(`Pre-checks passed. Processing ${MIGRATION_ENTRIES.length} entries...`);

  let uploadedCount = 0;
  let skippedUploadCount = 0;
  let insertedDbCount = 0;
  let skippedDbCount = 0;

  for (const [index, entry] of MIGRATION_ENTRIES.entries()) {
    const stepLabel = `[${index + 1}/${MIGRATION_ENTRIES.length}] ${entry.designName} -> ${entry.storagePath}`;

    // 1. Storage upload (idempotent check)
    const { data: existsAlready, error: existsErr } = await supabase.storage
      .from(BUCKET_NAME)
      .exists(entry.storagePath);

    if (existsErr && existsErr.statusCode !== "404" && existsErr.code !== "NoSuchKey") {
      throw new Error(`Stage [storage.exists] failed for ${stepLabel}: ${existsErr.message}`);
    }

    if (existsAlready) {
      skippedUploadCount += 1;
      console.log(`SKIP UPLOAD (already exists): ${stepLabel}`);
    } else {
      const fileBuffer = fs.readFileSync(path.resolve(process.cwd(), entry.localAssetPath));
      const { error: uploadError } = await supabase.storage
        .from(BUCKET_NAME)
        .upload(entry.storagePath, fileBuffer, {
          contentType: "image/jpeg",
          cacheControl: "3600",
          upsert: false,
        });

      if (uploadError) {
        throw new Error(`Stage [storage.upload] failed for ${stepLabel}: ${uploadError.message}`);
      }

      const { data: infoData, error: infoError } = await supabase.storage
        .from(BUCKET_NAME)
        .info(entry.storagePath);

      if (infoError || !infoData) {
        throw new Error(`Stage [storage.verify] failed for ${stepLabel}`);
      }

      uploadedCount += 1;
      console.log(`UPLOADED (${infoData.size} bytes): ${stepLabel}`);
    }

    // 2. Database insert (idempotent check by unique storage_path)
    const { data: existingRow, error: lookupError } = await supabase
      .from("jewellery_images")
      .select("id")
      .eq("storage_path", entry.storagePath)
      .maybeSingle();

    if (lookupError) {
      throw new Error(`Stage [db.lookup] failed for ${stepLabel}: ${lookupError.message}`);
    }

    if (existingRow) {
      skippedDbCount += 1;
      console.log(`SKIP DB (row exists): ${stepLabel}`);
    } else {
      const { error: insertError } = await supabase.from("jewellery_images").insert({
        category_id: entry.categoryId,
        design_name: entry.designName,
        description: entry.description,
        storage_path: entry.storagePath,
        alt_text: entry.designName,
        is_primary: entry.isPrimary,
        is_published: entry.isPublished,
        sort_order: entry.sortOrder,
      });

      if (insertError) {
        throw new Error(`Stage [db.insert] failed for ${stepLabel}: ${insertError.message}`);
      }

      insertedDbCount += 1;
      console.log(`INSERTED DB ROW: ${stepLabel}`);
    }
  }

  console.log("\nMigration complete:");
  console.log(`- Storage uploaded: ${uploadedCount}, skipped (existing): ${skippedUploadCount}`);
  console.log(`- Database inserted: ${insertedDbCount}, skipped (existing): ${skippedDbCount}`);
}

runMigration().catch((err) => {
  console.error("MIGRATION FAILED:", err.message || err);
  process.exit(1);
});

// One-time, re-runnable import of Dayna Harris's active RAM/MLS listings.
// Usage:  node scripts/sync-listings.mjs
// Re-runs reuse already-downloaded photos (delete public/images/listings to refetch).
import { mkdir, writeFile, rm, rename, readdir, readFile } from "node:fs/promises";
import { createHash } from "node:crypto";
import sharp from "sharp";
import { parseCards, extractCardsHtml, photoUrl, fetchDetail } from "./lib/ram.mjs";
import { areaFor, coordsFor } from "../lib/listings-area.mjs";

// Manual field overrides, keyed by MLS uid, for listings the RAM feed reports
// incompletely. The feed omits baths for some estates, so its parser falls back
// to 0; patch confirmed values here. Verified against the MLS sheet.
const OVERRIDES = {
  // 2160 Kamehameha V Hwy — feed publishes no bath count; confirmed 2.5 (2026-07-03).
  c327bb93f6a00daba183df8c503587b1: { baths: 2.5 },
  // 50 Kepuhi Pl 202 (Ke Nani Kai 202, MLS 409834): reduced to $209,000 per Dayna
  // 2026-08-06, while RAM's public feed and property page both still read $239,000.
  // Delete this line once the feed catches up.
  "017d78e6c5843669bbccc96e56d3da89": { price: 209000 },
  // 7489 Kamehameha V Hwy (MLS 411005): feed publishes no bath count; the MLS
  // remarks and detail table both say 1.5 (2026-10-08).
  b6d0a466392cbd48bbf8c70be31b84d3: { baths: 1.5 },
  // 370 Onioni Dr (MLS 411117, listed 2026-10-19): feed publishes no bath count;
  // RAM's detail table says Bathroom Total Count 3.5. Dayna's HomeASAP digest of
  // 2026-10-22 says 4 bath. MLS sheet not seen yet, so 3.5 follows RAM (2026-10-22).
  "13addfdcb54191ef76ccef632c1afecb": { baths: 3.5 },
  // 1000 Kamehameha V Hwy 317B (MLS 409150): reduced to $400,000 per the broker
  // 2026-11-10 (7b0cfc2), set in the generated file only. Delete this line once
  // RAM's feed reads $400,000.
  "8dc720e3c0d45ca170f6fec94767108e": { price: 400000 },
  // 67 Ala Malama Ave (MLS 411727, Big Daddy's building): RAM's card has no beds,
  // baths or sqft, so typeFor calls it Land. RAM's detail says Commercial-For Sale
  // and Dayna's 2026-12-04 listing update says 1628 s/f per tax records.
  b30aa157a06901e951424845ff5f87b2: { type: "Commercial", sqft: 1628 },
  // 120 Uluanui Rd (MLS 411937): feed publishes no bath count; the MLS copy on
  // hawaiilife.com says 2.5 (2026-12-26).
  af6997601816c2e8960e4fc766d35906: { baths: 2.5 },
  // 15 Kawela Way (MLS 410492) carried a { baths: 1 } override from 2026-08-19
  // to 2026-09-02. RAM then rewrote the listing's own remarks to "2-bath" to
  // match its table, and Tanner chose to trust RAM, so the feed's 2 stands.
};

// Listings under contract, keyed by MLS uid. RAM's feed only ever returns
// active listings (its transactionType parameter is ignored, measured 2026-09-02),
// so a pending sale usually vanishes from it, and is then carried over from the
// previous lib/listings.generated.json. Some stay in the feed for a while after
// going pending; those are marked Pending in place. Either way the site shows
// them under Pending Sales. Remove the line once it closes (it then drops off
// the site, and belongs in lib/sold.ts) or if it comes back on the market.
const PENDING = new Set([
  // 1300 Kamehameha V Hwy 202 (Hotel Molokai): pending per Dayna 2026-09-02.
  "1d6dcf4788b7282076e8ca6d4eee5030",
  // (1700 Okana St closed 10-28, 94 Noho Lio Rd 157 closed 10-30 and 1715 Kamehameha V Hwy
  // closed 11-16, all now in lib/sold.ts.)
  // (370 Onioni Dr closed 12-09, now in lib/sold.ts.)
  // 7489 Kamehameha V Hwy: pending per Dayna 2026-11-06, MLS Status PENDING on RAM
  // and still in its active feed that day.
  "b6d0a466392cbd48bbf8c70be31b84d3",
  // Kaana St 499 (MLS 407347): PENDING - CONT. TO SHOW on RAM 2026-11-17, per Dayna's email
  // seen 2026-11-16, and still in its active feed that day.
  "a05ae9e9fcbb23aa727a36d91c353808",
]);

const PERSONNEL = 320830, BROKER = 817050, PAGES = 6, MAX_PHOTOS = 20;
const ORIGIN = "https://www.ramaui.com";
const REF = `${ORIGIN}/Real-Estate-Agent/320830/Dayna-Harris`;
const ENDPOINT = `${ORIGIN}/Shared/Webservices/Core.asmx/GetAgentListings`;
const UA = "Mozilla/5.0";

async function getPage(n) {
  const res = await fetch(ENDPOINT, {
    method: "POST",
    headers: { "Content-Type": "application/json; charset=utf-8", Referer: REF, "User-Agent": UA },
    body: JSON.stringify({ personnelId: PERSONNEL, brokerId: BROKER, websiteId: 0, pageSize: 5, pageNumber: n, transactionType: "Active" }),
  });
  return extractCardsHtml(await res.text());
}

async function downloadPhotos(uid) {
  const dir = `public/images/listings/${uid}`;
  // Reuse already-downloaded photos so re-runs are fast (data-only).
  try {
    const existing = (await readdir(dir)).filter((f) => /^\d+\.jpg$/.test(f)).sort();
    if (existing.length > 0) return existing.map((f) => `/images/listings/${uid}/${f}`);
  } catch { /* dir doesn't exist yet */ }

  await mkdir(dir, { recursive: true });
  const paths = [];
  let prevHash = "";
  for (let i = 0; i < MAX_PHOTOS; i++) {
    let buf;
    try {
      const r = await fetch(photoUrl(uid, i), { headers: { "User-Agent": UA } });
      if (!r.ok) break;
      buf = Buffer.from(await r.arrayBuffer());
    } catch { break; }
    const hash = createHash("md5").update(buf).digest("hex");
    if (hash === prevHash) break; // clamp = end of gallery
    prevHash = hash;
    const name = String(i).padStart(2, "0") + ".jpg";
    try {
      await sharp(buf).resize({ width: 1280, withoutEnlargement: true }).jpeg({ quality: 72 }).toFile(`${dir}/${name}`);
      paths.push(`/images/listings/${uid}/${name}`);
    } catch { /* skip an undecodable image */ }
  }
  return paths;
}

function slugify(address, city, uid) {
  const base = `${address} ${city}`.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
  return `${base}-${uid.slice(0, 6)}`;
}

const COMPLEX_AREAS = new Set(["Molokai Shores", "Ke Nani Kai", "Paniolo Hale", "Wavecrest", "Hotel Molokai"]);
function typeFor({ beds, baths, sqft, address }, area) {
  // Land only when there's no structure at all (no beds, no baths, no living area).
  if (beds === 0 && baths === 0 && sqft === 0) return "Land";
  if (COMPLEX_AREAS.has(area) || /\bunit\b|kepuhi|kaluakoi|hotel\s*moloka/i.test(address)) return "Condo";
  return "Home";
}

async function main() {
  const cards = [];
  for (let n = 1; n <= PAGES; n++) {
    try {
      const got = parseCards(await getPage(n));
      cards.push(...got);
      console.log(`page ${n}: +${got.length}`);
    } catch (e) {
      console.error(`page ${n} failed:`, e.message);
    }
  }
  const seen = new Set();
  const unique = cards.filter((c) => (seen.has(c.uid) ? false : (seen.add(c.uid), true)));
  console.log(`\nParsed ${unique.length} unique active listings\n`);

  const listings = [];
  let photoTotal = 0;
  for (const c of unique) {
    try {
      const photos = await downloadPhotos(c.uid);
      const d = await fetchDetail(c.detailPath);
      const ov = OVERRIDES[c.uid] || {};
      const beds = ov.beds ?? (c.beds || d.beds || 0);
      const baths = ov.baths ?? (c.baths || d.baths || 0);
      const sqft = ov.sqft ?? (d.sqft || 0);
      const area = areaFor(c.address, c.city);
      const type = ov.type ?? typeFor({ beds, baths, sqft, address: c.address }, area);
      const [lat, lng] = coordsFor(area, c.uid);
      photoTotal += photos.length;
      listings.push({
        id: c.uid,
        slug: slugify(c.address, c.city, c.uid),
        title: c.address,
        address: c.address, city: c.city, region: c.region, postal: c.postal,
        price: ov.price ?? c.price, beds, baths, sqft,
        type, status: PENDING.has(c.uid) ? "Pending" : "For Sale",
        image: photos[0] || "/images/molokai-bay.jpg",
        photos,
        imageAlt: `${c.address}, ${c.city}, Molokaʻi`,
        description: d.remarks || "",
        remarks: d.remarks,
        ramUrl: ORIGIN + c.detailPath,
        area, lat, lng,
      });
      console.log(`  ✓ ${c.address} — ${type}, ${beds}bd/${baths}ba${sqft ? `, ${sqft}sqft` : ""}, ${photos.length} photos`);
    } catch (e) {
      console.error(`  ✗ skip ${c.uid}:`, e.message);
    }
  }

  const previous = JSON.parse(await readFile("lib/listings.generated.json", "utf8"));
  for (const uid of PENDING) {
    if (seen.has(uid)) continue; // still in the feed: already marked Pending above
    const prev = previous.find((l) => l.id === uid);
    if (!prev) { console.error(`  x pending ${uid}: not in previous snapshot, nothing to carry over`); continue; }
    listings.push({ ...prev, status: "Pending" });
    console.log(`  ~ ${prev.address} carried over as Pending`);
  }

  if (listings.length === 0) {
    console.error("\nNo listings parsed — refusing to overwrite generated data.");
    process.exit(1);
  }
  const tmp = "lib/listings.generated.json.tmp";
  await writeFile(tmp, JSON.stringify(listings, null, 2));
  await rm("lib/listings.generated.json", { force: true });
  await rename(tmp, "lib/listings.generated.json");
  console.log(`\nDone: ${listings.length} listings, ${photoTotal} photos.`);
}

main().catch((e) => { console.error("FATAL:", e); process.exit(1); });

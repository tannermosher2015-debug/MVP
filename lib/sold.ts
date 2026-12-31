/**
 * ============================================================================
 *  RECENTLY SOLD  —  manual snapshot
 * ============================================================================
 *  The most-recent Molokaʻi Vacation Properties team sales, captured from
 *  Dayna Harris's public Zillow agent page:
 *      https://www.zillow.com/profile/Dayna%20Harris   (#listings-and-sales)
 *
 *  This is a STATIC snapshot, not a live feed — unlike the active for-sale
 *  listings in `lib/listings.ts` (which auto-pull from RAM). Refresh it by
 *  re-scraping the Zillow profile and editing the array below + the photos in
 *  `public/images/sold/`.
 *
 *  Notes on the data:
 *   - `soldDate` is approximate (Zillow shows relative labels like "2 months
 *     ago", not exact dates) — rendered as month + year only.
 *   - `represented` reflects which side of the deal the team was on (Buyer,
 *     Seller, or both), per Zillow's badge.
 *   - `beds`/`baths`/`sqft` of 0 mean Zillow did not publish that figure.
 * ============================================================================
 */

export type SoldType = "Home" | "Condo" | "Land";
export type SoldSide = "Buyer" | "Seller" | "Buyer & Seller";

export interface SoldListing {
  slug: string;
  title: string; // street address
  city: string;
  region: string;
  price: number;
  beds: number;
  baths: number;
  sqft: number;
  type?: SoldType; // omitted when Zillow published no property-type signal
  represented?: SoldSide; // omitted when the side is not confirmed, never guessed
  soldDate: string; // ISO YYYY-MM (approx)
  image: string;
  imageAlt: string;
}

export const SOLD_LISTINGS: SoldListing[] = [
  {
    // MLS 411966, CLOSED 12/24/2026 at $449,000, read off Dayna's ramaui.com detail page 2026-12-31.
    // Dayna was both list agent and buyer agent. Never listed on this site. Photo is the MLS lead shot.
    slug: "11-kamakana-pl",
    title: "11 Kamakana Pl",
    city: "Kaunakakai",
    region: "HI",
    price: 449000,
    beds: 3,
    baths: 2,
    sqft: 1056,
    type: "Home",
    represented: "Buyer & Seller",
    soldDate: "2026-12",
    image: "/images/sold/11-kamakana-pl.jpg",
    imageAlt: "Sold home at 11 Kamakana Pl, Kaunakakai, Molokaʻi",
  },
  {
    // MLS 407347, CLOSED 12/21/2026 at $65,000 (was pending at $67,500), read off Dayna's ramaui.com
    // detail page 2026-12-31. Dayna was both list agent and buyer agent. Photo is the MLS lead shot.
    slug: "499-kaana-st",
    title: "499 Kaana St",
    city: "Maunaloa",
    region: "HI",
    price: 65000,
    beds: 0,
    baths: 0,
    sqft: 0,
    type: "Land",
    represented: "Buyer & Seller",
    soldDate: "2026-12",
    image: "/images/sold/499-kaana-st.jpg",
    imageAlt: "Sold vacant land at 499 Kaana St, Maunaloa, Molokaʻi",
  },
  {
    // MLS 411005, CLOSED 12/18/2026 at $462,000 (was pending at $475,000), read off Dayna's ramaui.com
    // detail page 2026-12-31. Dayna was both list agent and buyer agent. Her text said "4789", but RAM
    // shows no such sale; this is the match. Photo is the MLS lead shot.
    slug: "7489-kamehameha-v-hwy",
    title: "7489 Kamehameha V Hwy",
    city: "Kaunakakai",
    region: "HI",
    price: 462000,
    beds: 3,
    baths: 1.5,
    sqft: 1296,
    type: "Home",
    represented: "Buyer & Seller",
    soldDate: "2026-12",
    image: "/images/sold/7489-kamehameha-v-hwy.jpg",
    imageAlt: "Sold home at 7489 Kamehameha V Hwy, Kaunakakai, Molokaʻi",
  },
  {
    // MLS 411134, CLOSED 12/11/2026 at $165,000, read off Dayna's ramaui.com page 2026-12-31. Listed by
    // Keller Williams Realty Maui; Dayna was the buyer's agent, so the side is Buyer. Photo is the MLS
    // lead shot (the listing office's photo).
    slug: "1717-okana-st",
    title: "1717 Okana St",
    city: "Kualapuu",
    region: "HI",
    price: 165000,
    beds: 2,
    baths: 1,
    sqft: 624,
    type: "Home",
    represented: "Buyer",
    soldDate: "2026-12",
    image: "/images/sold/1717-okana-st.jpg",
    imageAlt: "Sold home at 1717 Okana St, Kualapuu, Molokaʻi",
  },
  {
    // MLS 411117, CLOSED 12/9/2026 at $980,000 (was pending, listed $1,099,000), read off Dayna's
    // ramaui.com detail page 2026-12-16. List office and buyer office are both Molokai Vacation
    // Properties, so Buyer & Seller. Photo is the lead shot of the earlier listing.
    slug: "370-onioni-dr",
    title: "370 Onioni Dr",
    city: "Kaunakakai",
    region: "HI",
    price: 980000,
    beds: 4,
    baths: 3.5,
    sqft: 3007,
    type: "Home",
    represented: "Buyer & Seller",
    soldDate: "2026-12",
    image: "/images/sold/370-onioni-dr.jpg",
    imageAlt: "Sold home at 370 Onioni Dr, Kaunakakai, Molokaʻi",
  },
  {
    // MLS 410298, status SOLD, CLOSED 11/16/2026 at $150,000 (list $199,900), read off Dayna's
    // ramaui.com detail page 2026-11-17. Dayna was both list agent and buyer agent. Photo is the
    // lead shot of the earlier listing.
    slug: "1715-kamehameha-v-hwy",
    title: "1715 Kamehameha V Hwy",
    city: "Kaunakakai",
    region: "HI",
    price: 150000,
    beds: 0,
    baths: 0,
    sqft: 0,
    type: "Land",
    represented: "Buyer & Seller",
    soldDate: "2026-11",
    image: "/images/sold/1715-kamehameha-v-hwy.jpg",
    imageAlt: "Sold vacant land at 1715 Kamehameha V Hwy, Kaunakakai, Molokaʻi",
  },
  {
    // MLS 409585, CLOSED 10/30/2026 at $480,000 (was pending at $545,000), read off Dayna's
    // ramaui.com detail page 2026-10-31. Dayna was both listing and buyer agent. Photo is the
    // lead shot of the earlier listing.
    slug: "94-noho-lio-rd-157",
    title: "94 Noho Lio Rd 157",
    city: "Maunaloa",
    region: "HI",
    price: 480000,
    beds: 1,
    baths: 1,
    sqft: 864,
    type: "Home",
    represented: "Buyer & Seller",
    soldDate: "2026-10",
    image: "/images/sold/94-noho-lio-rd-157.jpg",
    imageAlt: "Sold home at 94 Noho Lio Rd 157, Maunaloa, Molokaʻi",
  },
  {
    // MLS 406288, CLOSED 10/28/2026 at $270,000 (list $309,000), read off Dayna's ramaui.com
    // Recently Sold table 2026-10-29. Dayna listed it; the buyer's agent was Molokai Realty
    // LLC, so the side is Seller. Photo is the lead shot of the earlier active listing.
    slug: "1700-okana-st",
    title: "1700 Okana St",
    city: "Kualapuu",
    region: "HI",
    price: 270000,
    beds: 3,
    baths: 1,
    sqft: 816,
    type: "Home",
    represented: "Seller",
    soldDate: "2026-10",
    image: "/images/sold/1700-okana-st.jpg",
    imageAlt: "Sold home at 1700 Okana St, Kualapuu, Molokaʻi",
  },
  {
    // MLS 410276, CLOSED 10/28/2026 at $465,000, read off Dayna's ramaui.com page 2026-10-29.
    // Dayna was both listing and buyer agent. Photo is the MLS lead shot.
    slug: "311-kikipua-st",
    title: "311 Kikipua St",
    city: "Kaunakakai",
    region: "HI",
    price: 465000,
    beds: 3,
    baths: 1,
    sqft: 864,
    type: "Home",
    represented: "Buyer & Seller",
    soldDate: "2026-10",
    image: "/images/sold/311-kikipua-st.jpg",
    imageAlt: "Sold home at 311 Kikipua St, Kaunakakai, Molokaʻi",
  },
  {
    // MLS 411052, CLOSED 10/12/2026 at $195,000, read off Dayna's ramaui.com page 2026-10-29.
    // Dayna was both listing and buyer agent. Photo is the MLS lead shot.
    slug: "1747-alahula-st",
    title: "1747 Alahula St",
    city: "Kualapuu",
    region: "HI",
    price: 195000,
    beds: 3,
    baths: 1,
    sqft: 816,
    type: "Home",
    represented: "Buyer & Seller",
    soldDate: "2026-10",
    image: "/images/sold/1747-alahula-st.jpg",
    imageAlt: "Sold home at 1747 Alahula St, Kualapuu, Molokaʻi",
  },
  {
    // MLS 409322, status SOLD, 154 days on market. Read off Tanner's screenshot of Dayna's
    // Paragon MLS 2026-09-18; it was not on her Zillow profile yet. The side is NOT confirmed,
    // so `represented` is left out rather than guessed. The photo is cropped from that same
    // screenshot. The MLS lot size (7,227 sq ft) is not shown: no lot-size line on the card.
    slug: "2700-kamehameha-v-hwy",
    title: "2700 Kamehameha V Hwy",
    city: "Kaunakakai",
    region: "HI",
    price: 175000,
    beds: 0,
    baths: 0,
    sqft: 0,
    type: "Land",
    soldDate: "2026-09",
    image: "/images/sold/2700-kamehameha-v-hwy.jpg",
    imageAlt: "Sold vacant land at 2700 Kamehameha V Hwy, Kaunakakai, Molokaʻi",
  },
  {
    // Confirmed on Dayna Harris's Zillow profile, read 2026-09-16 ("Sold 3 days ago").
    slug: "205-kolapa-pl",
    title: "205 Kolapa Pl",
    city: "Kaunakakai",
    region: "HI",
    price: 465000,
    beds: 3,
    baths: 2,
    sqft: 1230,
    type: "Home",
    represented: "Buyer & Seller",
    soldDate: "2026-09",
    image: "/images/sold/205-kolapa-pl.jpg",
    imageAlt: "Sold home at 205 Kolapa Pl, Kaunakakai, Molokaʻi",
  },
  {
    // Confirmed on Dayna Harris's Zillow profile, read 2026-09-16 ("Sold 7 days ago").
    slug: "3820-kaluakoi-rd",
    title: "3820 Kaluakoi Rd",
    city: "Maunaloa",
    region: "HI",
    price: 1350000,
    beds: 3,
    baths: 3,
    sqft: 2027,
    type: "Home",
    represented: "Buyer",
    soldDate: "2026-09",
    image: "/images/sold/3820-kaluakoi-rd.jpg",
    imageAlt: "Sold home at 3820 Kaluakoi Rd, Maunaloa, Molokaʻi",
  },
  {
    // MLS 410095, listed by Hawaii Life at $600,000; closed 2026-08-31 with the
    // team on the buyer side (Redfin and Zillow, read 2026-09-02).
    slug: "2655-kamehameha-v-hwy",
    title: "2655 Kamehameha V Hwy",
    city: "Kaunakakai",
    region: "HI",
    price: 550000,
    beds: 3,
    baths: 2,
    sqft: 875,
    type: "Home",
    represented: "Buyer",
    soldDate: "2026-08",
    image: "/images/sold/2655-kamehameha-v-hwy.jpg",
    imageAlt: "Sold oceanfront cottage at 2655 Kamehameha V Hwy, Kaunakakai, Molokaʻi",
  },
  {
    slug: "1633-farrington-ave",
    title: "1633 Farrington Ave",
    city: "Kualapuu",
    region: "HI",
    price: 550000,
    beds: 2,
    baths: 2,
    sqft: 1120,
    type: "Home",
    represented: "Buyer & Seller",
    soldDate: "2026-08",
    image: "/images/sold/1633-farrington-ave.jpg",
    imageAlt: "Sold home at 1633 Farrington Ave, Kualapuu, Molokaʻi",
  },
  {
    slug: "1000-kam-v-hwy-223b",
    title: "1000 Kamehameha V Hwy #223B",
    city: "Kaunakakai",
    region: "HI",
    price: 160000,
    beds: 1,
    baths: 1,
    sqft: 562,
    type: "Condo",
    represented: "Buyer & Seller",
    soldDate: "2026-08",
    image: "/images/sold/1000-kam-v-hwy-223b.jpg",
    imageAlt: "Sold condo at 1000 Kamehameha V Hwy #223B, Kaunakakai, Molokaʻi",
  },
  {
    slug: "50-kepuhi-pl-206",
    title: "50 Kepuhi Pl #206",
    city: "Maunaloa",
    region: "HI",
    price: 240000,
    beds: 2,
    baths: 2,
    sqft: 990,
    type: "Condo",
    represented: "Buyer",
    soldDate: "2026-07",
    image: "/images/sold/50-kepuhi-pl-206.jpg",
    imageAlt: "Sold condo at 50 Kepuhi Pl #206, Maunaloa, Molokaʻi",
  },
  {
    slug: "1000-kam-v-hwy-126b",
    title: "1000 Kamehameha V Hwy #126B",
    city: "Kaunakakai",
    region: "HI",
    price: 210000,
    beds: 1,
    baths: 1,
    sqft: 562,
    type: "Condo",
    represented: "Buyer & Seller",
    soldDate: "2026-06",
    image: "/images/sold/1000-kam-v-hwy-126b.jpg",
    imageAlt: "Sold condo at 1000 Kamehameha V Hwy #126B, Kaunakakai, Molokaʻi",
  },
  {
    slug: "50-kamiloloa-pl",
    title: "50 Kamiloloa Pl",
    city: "Kaunakakai",
    region: "HI",
    price: 70000,
    beds: 0,
    baths: 0,
    sqft: 0,
    represented: "Buyer",
    soldDate: "2026-06",
    image: "/images/sold/50-kamiloloa-pl.jpg",
    imageAlt: "Sold property at 50 Kamiloloa Pl, Kaunakakai, Molokaʻi",
  },
  {
    slug: "50-kepuhi-pl-122",
    title: "50 Kepuhi Pl #122",
    city: "Maunaloa",
    region: "HI",
    price: 150000,
    beds: 1,
    baths: 1,
    sqft: 681,
    type: "Condo",
    represented: "Seller",
    soldDate: "2026-06",
    image: "/images/sold/50-kepuhi-pl-122.jpg",
    imageAlt: "Sold condo at 50 Kepuhi Pl #122, Maunaloa, Molokaʻi",
  },
  {
    slug: "115-ulua-rd",
    title: "115 Ulua Rd",
    city: "Kaunakakai",
    region: "HI",
    price: 999000,
    beds: 3,
    baths: 2,
    sqft: 2204,
    type: "Home",
    represented: "Buyer",
    soldDate: "2026-06",
    image: "/images/sold/115-ulua-rd.jpg",
    imageAlt: "Sold home at 115 Ulua Rd, Kaunakakai, Molokaʻi",
  },
  {
    slug: "79-kaana-st",
    title: "79 Kaana St",
    city: "Maunaloa",
    region: "HI",
    price: 520000,
    beds: 3,
    baths: 2,
    sqft: 1451,
    type: "Home",
    represented: "Seller",
    soldDate: "2026-06",
    image: "/images/sold/79-kaana-st.jpg",
    imageAlt: "Sold home at 79 Kaana St, Maunaloa, Molokaʻi",
  },
  {
    slug: "255-kepuhi-pl-4a",
    title: "255 Kepuhi Pl #4A",
    city: "Maunaloa",
    region: "HI",
    price: 195000,
    beds: 0,
    baths: 1,
    sqft: 378,
    type: "Condo",
    represented: "Buyer & Seller",
    soldDate: "2026-05",
    image: "/images/sold/255-kepuhi-pl-4a.jpg",
    imageAlt: "Sold studio condo at 255 Kepuhi Pl #4A, Maunaloa, Molokaʻi",
  },
  {
    slug: "7146-kam-v-hwy-c104",
    title: "7146 Kamehameha V Hwy #C104",
    city: "Kaunakakai",
    region: "HI",
    price: 195000,
    beds: 1,
    baths: 1,
    sqft: 604,
    type: "Condo",
    represented: "Buyer",
    soldDate: "2026-04",
    image: "/images/sold/7146-kam-v-hwy-c104.jpg",
    imageAlt: "Sold condo at 7146 Kamehameha V Hwy #C104, Kaunakakai, Molokaʻi",
  },
  {
    slug: "kam-v-hwy-312a",
    title: "Kamehameha V Hwy #312A",
    city: "Kaunakakai",
    region: "HI",
    price: 235000,
    beds: 1,
    baths: 1,
    sqft: 562,
    type: "Condo",
    represented: "Buyer",
    soldDate: "2026-04",
    image: "/images/sold/kam-v-hwy-312a.jpg",
    imageAlt: "Sold condo at Kamehameha V Hwy #312A, Kaunakakai, Molokaʻi",
  },
  {
    slug: "kam-v-hwy-600",
    title: "Kamehameha V Hwy",
    city: "Kaunakakai",
    region: "HI",
    price: 600000,
    beds: 0,
    baths: 0,
    sqft: 0,
    represented: "Buyer & Seller",
    soldDate: "2026-04",
    image: "/images/sold/kam-v-hwy-600.jpg",
    imageAlt: "Sold property on Kamehameha V Hwy, Kaunakakai, Molokaʻi",
  },
  {
    slug: "22-kawela-way",
    title: "22 Kawela Way",
    city: "Kaunakakai",
    region: "HI",
    price: 425000,
    beds: 2,
    baths: 1,
    sqft: 1296,
    type: "Home",
    represented: "Buyer & Seller",
    soldDate: "2026-04",
    image: "/images/sold/22-kawela-way.jpg",
    imageAlt: "Sold home at 22 Kawela Way, Kaunakakai, Molokaʻi",
  },
];

/** Lowest and highest sold price in the snapshot, for the section's range line. */
export const SOLD_PRICE_RANGE = {
  min: Math.min(...SOLD_LISTINGS.map((l) => l.price)),
  max: Math.max(...SOLD_LISTINGS.map((l) => l.price)),
};

/** "2026-06" -> "Jun 2026" (sold dates are month-precision approximations). */
export function formatSoldDate(iso: string): string {
  const [y, m] = iso.split("-").map(Number);
  const month = new Date(2000, m - 1, 1).toLocaleDateString("en-US", { month: "short" });
  return `${month} ${y}`;
}

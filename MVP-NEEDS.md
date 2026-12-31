# MVP (Real Estate on Molokai) - client needs

Running list of client asks that need an answer, plus what was noticed and left alone.
Round 2026-09-02: Dayna's email "New listing. Hotel Molokai is pending." plus Tanner's
"Make a pending page or spot on website".

## Waiting on Dayna

- [ ] "000 Kamehameha V Hwy 1B" ($159,000, 1.8 acre lot, MLS 406631) dropped off the RAM
  active feed the same day, and Dayna did not mention it. Its RAM page no longer loads a
  detail block. Dayna's Zillow profile, read 2026-09-02, does NOT list it as sold, so it
  is pending or withdrawn. Following the feed, it is OFF the site this round. Ask her: is
  it pending (then add its uid `de606207398f1b5b70617192dae96b48` to `PENDING` in
  `scripts/sync-listings.mjs` and re-run), or withdrawn (nothing to do)?
- [x] 2655 Kamehameha V Hwy, Kaunakakai: sold 2026-08-31 at $550,000, 3 bd / 2 ba / 875 sqft,
  buyer side (Redfin and Zillow). Added to `lib/sold.ts` on Tanner's yes, 2026-09-02, photo
  from the MLS 410095 lead shot.
- [x] 205 Kolapa Pl, Kaunakakai: sold ~2026-09-13 at $465,000, 3 bd / 2 ba / 1,230 sqft,
  buyer & seller side. 3820 Kaluakoi Rd, Maunaloa: sold ~2026-09-09 at $1,350,000, 3 bd / 3 ba /
  2,027 sqft, buyer side. Both confirmed on Dayna's Zillow profile, read 2026-09-16, and added to
  `lib/sold.ts` with the lead photo from each Zillow listing.
- [x] 15 Kawela Way baths: Tanner chose to trust RAM on 2026-09-02. Both overrides removed,
  the site now says 2 baths and the remarks read "2-bedroom, 2-bath". The lot-size
  correction stays.
- [ ] Hotel Molokai 202 closes: remove its line from `PENDING` in `scripts/sync-listings.mjs`,
  re-run the sync, and add it to `lib/sold.ts` with the closing price once she gives it.

- [ ] (Okana, Kikipua, Alahula built locally 2026-10-29, unpushed; Noho Lio 157 still to do after 10-30) Closings per Dayna's email 2026-10-29: 1700 Okana St and 311 Kikipua closed 10-29; 94 Noho Lio
  Rd 157 closes 10-30. For each: remove its uid from `PENDING` (Okana `e1164a56...`, Noho Lio
  `08c01eed...`; Kikipua was never on the site), re-run the sync, add it to `lib/sold.ts` with the
  closing price and a photo. RAM 'Recently Sold' table (ramaui.com agent page): Okana $270,000, Kikipua $465,000, both 10/28; 1747 Alahula St $195,000 (10/12) is also missing from `lib/sold.ts`. Side unknown. Not started, nothing pushed.

## Noticed, not changed

- The nav has no "Pending" link. The spot lives at `/listings#pending` and only renders when
  something is pending, so a nav link would point at nothing most of the year. Tanner's call.
- RAM's `GetAgentListings` ignores `transactionType` (measured 2026-09-02: "Pending" and
  "Active" return the same rows), so pending status can never come from the feed. It is
  hand-held in `PENDING`.

## Done this round

- 0 Makanui Rd 241 (MLS 410702, $205,000, 2 acre Kawela Plantation lot) added by feed sync (requested)
- 1300 Kamehameha V Hwy 202 (Hotel Molokai) kept with status Pending instead of vanishing (requested)
- "Pending Sales" section at the bottom of `/listings`, only shown when a pending listing exists (requested)
- Pending listings excluded from the for-sale grid, the featured property, the landing pages and the sitemap; detail page still builds and shows a Pending badge (requested)
- Detail page JSON-LD availability reads LimitedAvailability for a pending listing instead of InStock (defect: a pending sale marked in stock)

## 2026-09-18: 2700 Kamehameha V Hwy added to recently sold

- [x] 2700 Kamehameha V Hwy, Kaunakakai: vacant land, sold at $175,000 (MLS 409322, 154 days on
  market), read off Tanner's screenshot of Dayna's Paragon MLS. Added to `lib/sold.ts` with the
  photo cropped from that screenshot. It was not on her Zillow profile yet.
- [ ] Which side did Dayna represent on it? Not confirmed, so the card shows no "Represented" line
  (the field is optional now). Paragon's agent and office lines will say. Also settles the photo:
  if she was only the buyer's agent, it is another agent's listing photo.
- [ ] Sold month is "2026-09" on Tanner's word ("just sold"); the screenshot shows no close date.

## 2026-11-06: two houses pending (Dayna by text, "Two houses in the end")

- [x] 370 Onioni Dr and 7489 Kamehameha V Hwy marked Pending: both read `MLS Status: PENDING` on
  their RAM pages 2026-11-06, and they are the two houses at the ends of the row in her screenshot.
  uids added to `PENDING`, status flipped in `lib/listings.generated.json` in place (no full
  re-sync, so the two drops below did not ship under her ask).
- [ ] 2452 Kamehameha V Hwy (home, $899,000) and 1000 Kamehameha V Hwy 229C (condo, $99,000) are
  both gone from RAM's active feed on 2026-11-06 and their RAM pages load no detail. Still on the
  site as For Sale. Ask Dayna: pending (add uid `5981989131fba9175b7ec3f777625701` /
  `525ae45ad7bf6a2715b3998a32ab8f38` to `PENDING`), sold (to `lib/sold.ts`), or withdrawn (drop)?

## 2026-12-03: Molokai Shores page (/molokai-shores)

- [ ] Dayna said yes to the page. Still open: anything about Molokai Shores she always tells buyers (not answered, nothing added). Hotel (H-1) zoning and rentals are left off the page until she says.

## 2026-12-05: price cut and 50 Kepuhi Pl 107 back (Dayna's email "Yes to both!!", 12-04 10:23 PM HST)

Held: Dayna, LIVE site. Batch: her reply to Tanner's 12-04 email "Big Daddy's listing is on your site" (two MLS questions), plus her 12-05 "Redirect Notice" screenshot and a 12-04 Zillow forward with no words.

Done this round
- 0 Kamehameha V Hwy 22 (MLS 407575): $500,000 to $450,000 (requested). The RAM feed already reads $450,000, so no `OVERRIDES` entry is needed.
- 50 Kepuhi Pl 107, Ke Nani Kai (MLS 411515, new uid `3445505ae766e444bbcefa29dccf63ea`): back on the site at $130,000, 1 bd / 1 ba / 681 sq ft, 20 photos, detail block scraped for this one listing only (requested).
- Built as HEAD plus those two records, not a full re-sync.

Noticed, not changed
- The 12-05 feed also: re-lists 2452 Kamehameha V Hwy under a NEW uid `fd0b1efb5a7483b3cbe42fbd85104dac` (same $899,000; the site still serves the old uid `5981989...`), drops Off Mapulehu Fish Pond Ln 4 and 1000 Kam V Hwy 229C (both kept on Dayna's earlier word), and renames "255 Kepuhi Pl 1280B/2222" to "12B08/2222". None asked for. The untracked photo folder `public/images/listings/fd0b1efb.../` was deleted 2026-12-11; `scripts/sync-listings.mjs` downloads it again if that uid is ever applied.
- "Redirect Notice": the link in Tanner's 12-04 email was itself a google.com/url wrapper, so her iPhone showed Google's notice. The live page loads (200, checked 12-05). No site change.

Waiting on Dayna
- [x] Her 12-04 forward of a Zillow "A Kihei home for you" email (294 Kaiola Pl #A-102, a Coldwell Banker listing in Kihei) has no words from her. ANSWERED 12-05 9:20 PM HST: "That condo I forwarded was the one that you were looking at." For Tanner, not the site. No change.

## 2026-12-05: HOA line on listings (Dayna's email "It be great of you can add the HOA.", 12-05 9:21 PM HST)

Held: Dayna, LIVE site. Batch: her reply to Tanner's "Your 100 Lio Pl listing is on your site". Checkpoint (Tanner's cards 12-05): build now with the amounts we have and ask her for the rest; stage and show before deploy.

Done this round (requested, NOT pushed yet)
- New "HOA" line on each listing card and in the facts row of each listing page (`lib/listings.ts` `withHoa` + `formatHoa`, `ListingCard.tsx`, `app/listings/[slug]/page.tsx`). Shows only when an amount is known; never guessed.
- Source order: `HOA_FROM_BROKER` in `lib/listings.ts` (Dayna's number, survives a re-sync) first, else RAM's detail "Association Fee" plus "Association Fee Frequency".
- 8 listings show it: 100 Lio Pl N-4 $1,201/mo (Dayna's 12-05 email to a buyer; she expects it to rise in January), and 7 lots/homes from RAM: 370 Onioni Dr, 0 Makanui Rd 241, 12 Kupaia Pl 41 ($800/qtr), 340 Onioni Dr 101, Uluanui Rd 126 ($799/qtr), 0 Waiokama Pl, 0 Uluanui Rd 147 ($752/qtr).

Waiting on Dayna
- [ ] HOA amounts for the 13 condos RAM sends with "Monthly" and no amount: 50 Kepuhi Pl 228, 202, 242, 107; 1000 Kam V Hwy 317B, A113, A205, 229C, 230C, 232C; 255 Kepuhi Pl 16B02/1182, 255 Kepuhi Pl 1280B/2222; 1300 Kam V Hwy 202. Each answer is one line in `HOA_FROM_BROKER`.
- [ ] 100 Lio Pl: the new January HOA amount, when she has it.

Noticed, not changed
- Condo detail pages already print "Association Fee Frequency: Monthly" with no amount in the MLS details block (`ListingDetails.tsx`). Left alone; it goes away on its own only if RAM adds the amount.

## 2026-12-16: 370 Onioni Dr closed (Dayna forwarded a realtor.com email, "We Sold this one")

- [x] 370 Onioni Dr is no longer Pending (see 2026-11-06 above). RAM page reads MLS 411117, SOLD, closed 12/9/2026 at $980,000 (listed $1,099,000), read 2026-12-16. Both list and buyer office are Molokai Vacation Properties, so the card says Buyer & Seller. Added to `lib/sold.ts`, dropped from PENDING and both generated JSON files, commit bdc2f2d, live-checked.
- [ ] Baths: RAM says 3.5, realtor.com says 4. The card uses 3.5.

## 2026-12-31: four December closings (Dayna by text)

- [x] 11 Kamakana Pl ($449,000, 12/24), 499 Kaana St ($65,000, 12/21), 7489 Kamehameha V Hwy
  ($462,000, 12/18) and 1717 Okana St ($165,000, 12/11, buyer side) added to `lib/sold.ts`, all read
  as SOLD on RAM 2026-12-31. Kaana and 7489 taken out of Pending. Her text said "4789 Kamehameha V
  Hwy"; RAM shows no such sale, so it was read as 7489.

import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import Contact from "@/components/Contact";
import MobileBar from "@/components/MobileBar";
import Eyebrow from "@/components/Eyebrow";
import { Reveal } from "@/components/motion";
import MapFigure from "@/components/MapFigure";
import { complexes } from "@/lib/maps";
import { pageOpenGraph } from "@/lib/og";
import { getListings, categoryFor, categorySlug, LISTING_CATEGORIES } from "@/lib/listings";

const title = "Resort & Community Maps";
const description =
  "Maps, aerials and floor plans for Molokaʻi's resorts: Molokai Shores, Ke Nani Kai, Paniolo Hale, Kepuhi Beach Resort, Wavecrest, Pāpōhaku Ranchlands and Kawela.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/maps" },
  openGraph: pageOpenGraph("/maps", title, description),
};

export default async function MapsPage() {
  // Units for sale per complex, counted the way the /listings ?area= filter buckets them,
  // so a "See the N" link always lands on a tab with exactly those N cards.
  const forSale = new Map<string, number>();
  for (const l of await getListings()) {
    const c = categoryFor(l);
    forSale.set(c, (forSale.get(c) ?? 0) + 1);
  }
  return (
    <>
      <Nav solid />
      <main id="main-content" className="pt-20">
        {/* Header */}
        <section className="bg-espresso py-20 text-ivory sm:py-24">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <Reveal>
              <Eyebrow tone="light">For buyers</Eyebrow>
              <h1 className="mt-5 text-display-sm font-display text-ivory">
                Resort &amp; community maps
              </h1>
              <p className="measure mt-5 text-lg text-ivory/75">
                Find your way around Molokaʻi&apos;s resorts and subdivisions - site
                maps, aerial views and floor plans so you can picture a unit, and
                exactly where it sits, before you ever set foot on island. Tap any
                image to enlarge.
              </p>
            </Reveal>
          </div>
        </section>

        {/* Maps */}
        <section className="bg-ivory py-24 sm:py-32">
          <div className="mx-auto max-w-7xl space-y-20 px-5 sm:px-8">
            {complexes.map((c, i) => (
              <Reveal key={c.name}>
                <div className="border-t border-ink/10 pt-12 first:border-0 first:pt-0">
                  <Eyebrow index={String(i + 1).padStart(2, "0")}>{c.area}</Eyebrow>
                  <div className="mt-3 flex flex-wrap items-end justify-between gap-4">
                    <h2 className="text-display-sm font-display text-ink">{c.name}</h2>
                    <p className="text-base text-taupe">{c.note}</p>
                  </div>
                  {LISTING_CATEGORIES.includes(c.name) && (
                    <p className="mt-4 text-sm tracking-wide-2 uppercase">
                      {forSale.get(c.name) ? (
                        <Link
                          href={`/listings?area=${categorySlug(c.name)}`}
                          className="inline-flex items-center gap-2 border-b border-bronze/50 pb-1 text-bronze-deep transition-colors hover:border-bronze hover:text-bronze"
                        >
                          See the {forSale.get(c.name)} for sale at {c.name}
                          <ArrowRight className="h-4 w-4" aria-hidden />
                        </Link>
                      ) : (
                        <Link
                          href="#contact"
                          className="inline-flex items-center gap-2 border-b border-bronze/50 pb-1 text-bronze-deep transition-colors hover:border-bronze hover:text-bronze"
                        >
                          None listed right now. Ask Dayna to watch {c.name}
                          <ArrowRight className="h-4 w-4" aria-hidden />
                        </Link>
                      )}
                    </p>
                  )}
                  <div
                    className={`mt-8 grid gap-7 ${c.aerial || c.floorplan ? "lg:grid-cols-2" : "max-w-4xl"}`}
                  >
                    <MapFigure img={c.map} label="Site map" of={c.name} />
                    {(c.aerial || c.floorplan) && (
                      <div className="space-y-7">
                        {c.aerial && (
                          <MapFigure img={c.aerial} label="Aerial view" of={c.name} />
                        )}
                        {c.floorplan && (
                          <MapFigure img={c.floorplan} label="Floor plans" of={c.name} />
                        )}
                      </div>
                    )}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        {/* CTA */}
        <section className="bg-cream py-20 text-center sm:py-28">
          <div className="mx-auto max-w-2xl px-5">
            <h2 className="font-display text-3xl text-ink sm:text-4xl">
              See something you love?
            </h2>
            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <Link
                href="/listings"
                className="group inline-flex items-center gap-3 rounded-full bg-ink px-8 py-4 text-xs tracking-luxe uppercase text-ivory transition-colors duration-300 hover:bg-bronze"
              >
                View listings
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
              <Link
                href="#contact"
                className="inline-flex items-center rounded-full border border-ink/30 px-8 py-4 text-xs tracking-luxe uppercase text-ink transition-all duration-300 hover:border-bronze hover:bg-bronze hover:text-ivory"
              >
                Ask Dayna
              </Link>
            </div>
          </div>
        </section>
        <Contact />
      </main>
      <Footer />
      <MobileBar />
    </>
  );
}

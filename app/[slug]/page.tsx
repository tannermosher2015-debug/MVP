import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import Contact from "@/components/Contact";
import MobileBar from "@/components/MobileBar";
import Eyebrow from "@/components/Eyebrow";
import PhotoHero from "@/components/PhotoHero";
import ListingsBrowser from "@/components/ListingsBrowser";
import LandingLinks from "@/components/LandingLinks";
import MarketSnapshot from "@/components/MarketSnapshot";
import MapFigure from "@/components/MapFigure";
import { Reveal } from "@/components/motion";
import { getListings } from "@/lib/listings";
import { LANDING_PAGES, getLandingPage } from "@/lib/landing";
import { SITE } from "@/lib/site";
import { pageOpenGraph } from "@/lib/og";
import { complexes } from "@/lib/maps";

// Only the configured landing slugs render; any other top-level path 404s.
export const dynamicParams = false;

export function generateStaticParams() {
  return LANDING_PAGES.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const page = getLandingPage(slug);
  if (!page) return {};
  return {
    title: page.title,
    description: page.metaDescription,
    alternates: { canonical: `/${page.slug}` },
    openGraph: pageOpenGraph(`/${page.slug}`, page.title, page.metaDescription),
  };
}

export default async function LandingPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const page = getLandingPage(slug);
  if (!page) notFound();

  const listings = (await getListings()).filter(page.match);
  const maps = complexes.find((c) => c.name === page.complex?.name);

  const breadcrumb = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE.url },
      { "@type": "ListItem", position: 2, name: "Listings", item: `${SITE.url}/listings` },
      { "@type": "ListItem", position: 3, name: page.h1, item: `${SITE.url}/${page.slug}` },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }}
      />
      <Nav solid />
      <main id="main-content" className="pt-20">
        {/* Hero */}
        <PhotoHero src={page.hero} alt={page.heroAlt}>
            <Reveal>
              <Eyebrow tone="photo">{page.eyebrow}</Eyebrow>
              <h1 className="mt-5 font-display text-display-sm text-ivory">{page.h1}</h1>
              <p className="measure mt-5 text-lg text-ivory/85">{page.intro}</p>
            </Reveal>
        </PhotoHero>

        {/* Listings */}
        <section className="bg-ivory py-20 sm:py-28">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <h2 className="text-display-sm font-display text-ink">
                {listings.length} {listings.length === 1 ? "property" : "properties"} for sale
              </h2>
              <Link
                href="/listings"
                className="group inline-flex items-center gap-2 border-b border-ink/20 pb-1 text-sm tracking-wide-2 uppercase text-ink transition-colors hover:border-bronze hover:text-bronze-deep"
              >
                View all listings
                <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden />
              </Link>
            </div>

            {/* No category tabs here: the page itself is already one category. */}
            <ListingsBrowser
              listings={listings}
              emptyState={
                <div className="mt-10 rounded-2xl border border-ink/10 bg-cream/60 px-6 py-16 text-center">
                  <p className="text-lg text-cocoa">
                    No {page.complex ? `${page.complex.name} condos` : page.eyebrow.toLowerCase()} are listed right now. New listings reach the
                    market often, so check back soon or reach out and we will watch for you.
                  </p>
                  <Link
                    href="#contact"
                    className="mt-4 inline-block text-sm tracking-wide-2 uppercase text-bronze-deep underline"
                  >
                    Contact Dayna
                  </Link>
                </div>
              }
            />
          </div>
        </section>

        {page.complex && maps?.aerial && maps.floorplan && (
          <section className="border-t border-ink/10 bg-ivory py-14 sm:py-16" aria-labelledby="complex-heading">
            <div className="mx-auto max-w-3xl space-y-4 px-5 text-lg leading-relaxed text-cocoa sm:px-8">
              <h2 id="complex-heading" className="font-display text-display-sm text-ink">
                About {page.complex.name}
              </h2>
              {page.complex.about.map((text) => (
                <p key={text}>{text}</p>
              ))}
              <p>
                Comparing complexes? Read{" "}
                <Link
                  href="/blog/molokai-condo-communities"
                  className="text-bronze-deep underline decoration-bronze underline-offset-4 hover:text-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-bronze-deep"
                >
                  Molokaʻi&apos;s Condo Communities
                </Link>
                .
              </p>
            </div>
            <div className="mx-auto mt-12 max-w-7xl px-5 sm:px-8">
              <h2 className="font-display text-display-sm text-ink">Site map, aerial view and floor plans</h2>
              <div className="mt-8 grid gap-7 lg:grid-cols-2">
                <MapFigure img={maps.map} label="Site map" of={maps.name} />
                <div className="space-y-7">
                  <MapFigure img={maps.aerial} label="Aerial view" of={maps.name} />
                  <MapFigure img={maps.floorplan} label="Floor plans" of={maps.name} />
                </div>
              </div>
            </div>
          </section>
        )}

        {page.snapshot && (
          <MarketSnapshot
            heading={`${page.h1}: at a glance`}
            snapshot={page.snapshot}
            listings={listings}
          />
        )}

        <LandingLinks exclude={page.slug} heading="Browse more Molokaʻi real estate" />
        <Contact />
      </main>
      <Footer />
      <MobileBar />
    </>
  );
}

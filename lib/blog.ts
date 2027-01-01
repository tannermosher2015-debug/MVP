/**
 * ============================================================================
 *  BLOG  -  island guides and buyer explainers
 * ============================================================================
 *  Each entry becomes a real, server-rendered, indexable page at /blog/<slug>
 *  (see app/blog/[slug]/page.tsx), listed on /blog.
 *
 *  WHY POSTS ARE DATA, NOT MARKDOWN: the repo has no MDX pipeline and no
 *  markdown parser, and adding one to publish three articles is not worth a
 *  dependency. The `body` block union below renders to semantic HTML through
 *  components/PostBody.tsx - the same shape lib/landing.ts already uses for
 *  page copy.
 *
 *  COPY RULE, same as everywhere else on this site: nothing invented. No market
 *  statistics, no median prices, no drive times, no tax or permit specifics, no
 *  superlatives that cannot be sourced. Every geographic and community claim
 *  below traces to SITE.areas in lib/site.ts or to copy already published on
 *  /our-island and the landing pages. See [[build-no-invented-facts]].
 *
 *  AUTHORSHIP: drafted in-house and published under the brokerage's name, which
 *  Tanner manages on Dayna's behalf. That is why the copy rule above is strict:
 *  anything invented here is published as the brokerage saying it.
 * ============================================================================
 */

/** One rendered chunk of a post body. */
export type Block =
  | { kind: "p"; text: string }
  | { kind: "h2"; text: string }
  | { kind: "list"; items: readonly string[] }
  | { kind: "pull"; text: string }
  /** A sentence ending in one internal link; `text` is the lead-in, so readMinutes counts it. */
  | { kind: "link"; text: string; label: string; href: string };

export interface Post {
  slug: string;
  /** <title> - the layout template appends the site name. */
  title: string;
  h1: string;
  metaDescription: string;
  eyebrow: string;
  /** Card copy on /blog, and the og:description on the post itself. */
  excerpt: string;
  /** ISO date. Rendered, and fed to BlogPosting datePublished. */
  published: string;
  /** Set only when a post is materially revised, not for typo fixes. */
  updated?: string;
  /** Existing /public/images photo. Alt text must describe the real photo. */
  hero: string;
  heroAlt: string;
  body: readonly Block[];
}

const POSTS_RAW: Post[] = [
  {
    slug: "getting-to-molokai-to-see-real-estate",
    // `title` is the <title> tag only; app/layout.tsx appends " | Real Estate on
    // Molokai" (25 chars). 35 + 25 = 60. h1 equals title on purpose.
    title: "Flying In to See Molokai Real Estate",
    h1: "Flying In to See Molokai Real Estate",
    metaDescription:
      "Flying over to look at Molokaʻi real estate? What Lanai Air's new Molokaʻi to Honolulu service means for a trip, and how we plan showings around your flights.",
    eyebrow: "Buying on Molokaʻi",
    excerpt:
      "Lanai Air began Molokaʻi to Honolulu flights in August 2026. If you are flying in to look at property, here is what was reported and how to plan the trip around it.",
    published: "2026-10-02",
    hero: "/images/reef-aerial.jpg",
    heroAlt:
      "Aerial view of Molokaʻi's lush green mountains rising above a vast turquoise coral reef and calm Pacific shallows",
    body: [
      {
        kind: "p",
        text: "Most people who look at Molokaʻi real estate start somewhere else. The listings are easy to browse from home. The practical question comes right after: how do you get here to see them?",
      },
      {
        kind: "p",
        text: "There is news on that front, so this post is about the flights. We are a real estate office, not a travel agency, so we will stick to what has been reported, point you to the source, and leave the booking to you.",
      },
      { kind: "h2", text: "A new Molokaʻi to Honolulu route" },
      {
        kind: "p",
        text: "On August 14, 2026, Hawaii Public Radio reported that Lanai Air had launched a route between Molokaʻi and Honolulu. According to that report, the scheduled service began on Wednesday, August 12, and Lanai Air is offering \"two round trips in the morning and two in the afternoon.\"",
      },
      {
        kind: "p",
        text: "The same report says the flights are on the airline's 19-seat twin-engine Cessna SkyCourier, and quotes a fare of $169 per person each way. Those are Hawaii Public Radio's figures from mid-August, not ours.",
      },
      {
        kind: "pull",
        text: "Schedules and fares can change. Check with the airline before you book anything.",
      },
      {
        kind: "p",
        text: "That is not a hedge for show. We have no way to see the airline's current schedule or prices, and a fare printed in an article on one date can be different on the day you search. Read the full report, then look at the airline's own booking page for what is actually offered for your dates.",
      },
      { kind: "h2", text: "Why the arrival time matters to a house hunt" },
      {
        kind: "p",
        text: "A property trip runs on a small number of hours. If your flight lands in the morning, the rest of that day can be spent looking. If it lands late, that day is mostly travel. The same is true on the way out: a flight home in the middle of the day shortens the last morning, which is often the morning you wanted for a second look.",
      },
      {
        kind: "p",
        text: "So it is worth choosing flights with the property side in mind, not only the price. Think about what you want your first and last hours on the island to be.",
      },
      { kind: "h2", text: "Tell us your times, and we will plan around them" },
      {
        kind: "p",
        text: "Once you know when you arrive and when you leave, tell us. We will plan showings around those times. That is the whole offer, and it is a simple one: you give us the edges of the trip, and we work inside them.",
      },
      {
        kind: "p",
        text: "If you have not booked yet and are weighing your options, call anyway. We would rather hear your dates before you commit to them than after.",
      },
      { kind: "h2", text: "Use the trip to see the whole island" },
      {
        kind: "p",
        text: "Molokaʻi is 38 miles long, and the two ends barely feel like the same place. A trip that only visits the listings misses that. Before the first showing, decide what the trip is for: to look at particular properties, or to work out which part of the island suits you. Both are sensible, and they are different trips.",
      },
      {
        kind: "p",
        text: "We cover the whole island, from Kaunakakai and the south shore to the West End, so the showings can follow your answer instead of the other way around.",
      },
      { kind: "h2", text: "Questions to settle before you fly" },
      {
        kind: "list",
        items: [
          "Is this trip to see particular properties, or to choose an end of the island?",
          "Which are you buying: a condominium, a house or land? Each asks something different of you.",
          "What are your arrival and departure times, and how much of each day do they leave?",
          "Do you want a day kept open at the end for a second look at the place you cannot stop thinking about?",
          "If you will need a loan, have you talked to a lender before you fly?",
        ],
      },
      {
        kind: "p",
        text: "Our earlier guides go further on each of these. For the full trip plan, read our guide to planning a house-hunting trip to Molokaʻi. For what to ask about a particular home, see our guide to buying a house on Molokaʻi.",
      },
      { kind: "h2", text: "Who you would be working with" },
      {
        kind: "p",
        text: "Our office has been working on Molokaʻi since 2002. It is local and family-run, on Kamehameha V Highway in Kaunakakai, with full MLS access across the whole island. Dayna E. Harris is the principal broker, John Warring is a broker on the team and Clare Mawae is a REALTOR with us.",
      },
      {
        kind: "p",
        text: "If you are planning a trip to see Molokaʻi real estate, tell us your arrival and departure times and we will plan showings around them.",
      },
    ],
  },
  {
    slug: "buying-a-house-on-molokai",
    title: "Buying a House on Molokaʻi",
    h1: "Buying a House on Molokaʻi: What to Ask Before You Offer",
    metaDescription:
      "Looking at homes for sale on Molokaʻi? What to ask about a house before you offer: its history, who will keep it up, and which end of the island it is on.",
    eyebrow: "Buying on Molokaʻi",
    excerpt:
      "Houses are the hardest way to own on Molokaʻi to shop for, because so few come up. When one does, people decide quickly. These are the questions worth asking before you do.",
    published: "2026-09-25",
    hero: "/images/west-end-cottage.jpg",
    heroAlt:
      "The view from under a covered lanai on Molokaʻi, across kiawe trees and a fenced green pasture to the ocean on the horizon",
    body: [
      {
        kind: "p",
        text: "Of the three ways to own on Molokaʻi, a house is the hardest to shop for, simply because there are so few of them. Single-family homes here are few and rarely listed. They run from plantation-era cottages in town to oceanfront family compounds on the south shore, and when one comes up that fits, people tend to decide quickly.",
      },
      {
        kind: "p",
        text: "Deciding quickly is fine. Deciding without asking is where people get surprised. This is not an inspection checklist and it is not advice about a particular property. It is the set of questions we would want answered about any house on this island, and the reasons they matter more here than they would somewhere with a hundred comparable houses down the road.",
      },
      { kind: "h2", text: "Ask what the house has been through" },
      {
        kind: "p",
        text: "Every house has a history. On an island it matters more than usual, because the next repair is slower and harder to arrange. Ask what has been repaired, added or changed since the current owner bought it, and whether there is paperwork for it. A replaced roof, an addition, a fence line that moved: those are the things a careful seller gathers before listing, and the things a careful buyer asks about before offering.",
      },
      {
        kind: "p",
        text: "A vague answer is not automatically a problem. It is a reason to ask the next question, and to look more closely at the part of the house nobody could describe.",
      },
      { kind: "h2", text: "Upkeep is its own subject here" },
      {
        kind: "p",
        text: "A house gives you the yard, the privacy and the room, and it hands you the maintenance in return. Island maintenance is its own subject: most building materials come from off-island, and the list of tradespeople you can call is short. That changes the math on a house that needs work. Before you price in a project, ask who on the island does that kind of work, and how far ahead they are booked.",
      },
      {
        kind: "pull",
        text: "On Molokaʻi the question is not only what a house needs. It is who will do it, and when.",
      },
      { kind: "h2", text: "Decide who looks after it while you are away" },
      {
        kind: "p",
        text: "A lot of people who buy here do not live here year round. Owning a house on Molokaʻi works best if you are here often, or if you have someone local you trust to keep an eye on it between visits. Work out who that is before you buy, not after the first thing goes wrong in a month you are on the mainland.",
      },
      {
        kind: "p",
        text: "If the honest answer is that you will be here a few weeks a year and nobody will be watching the place, that is worth hearing early. It may point you toward a condominium instead, where the grounds are looked after and you can lock the door and fly home.",
      },
      { kind: "h2", text: "Pick the end of the island before the house" },
      {
        kind: "p",
        text: "Molokaʻi is 38 miles long and the two ends of it barely feel like the same place. A house is a location as much as a building, so decide which end fits the way you want to live before you fall for a particular kitchen. Include the drive to the store in how you judge it. A house that is perfect on its lot and wrong for your week is still the wrong house.",
      },
      {
        kind: "p",
        text: "If you are flying over to look, drive the whole island first, not just the listings. It is the quickest way to find out which end you actually want.",
      },
      { kind: "h2", text: "Five questions to ask about any house" },
      {
        kind: "list",
        items: [
          "What has been repaired, added or changed since the current owner bought it, and is there paperwork?",
          "What is likely to need doing in the next few years, and who on the island does that kind of work?",
          "How many weeks a year will you really be here?",
          "Who looks after the house in the months you are away?",
          "Is it on the end of the island you actually want to live on?",
        ],
      },
      {
        kind: "p",
        text: "None of those is a trick. They are the questions that come up anyway, and asking them before you offer is how a house purchase here stays straightforward instead of stalling while somebody hunts for an answer.",
      },
      { kind: "h2", text: "Who you would be working with" },
      {
        kind: "p",
        text: "Our team handles buying and selling across the whole island with full MLS access. Dayna Harris is the principal broker and has been on Molokaʻi for over thirty years, John Warring is a broker on the team, and Clare Mawae is a REALTOR with us. The office is local and family-run, on Kamehameha V Highway in Kaunakakai.",
      },
      {
        kind: "p",
        text: "If you have seen a house you like, or you want to know what we would ask about one before you look, call the office. That costs you a phone call, and it means the questions above get answered by people who know the island.",
      },
      {
        kind: "link",
        text: "To see what is on the market now:",
        label: "Molokaʻi homes for sale",
        href: "/molokai-homes-for-sale",
      },
    ],
  },

  {
    slug: "buying-land-on-molokai",
    title: "Buying Land on Molokaʻi",
    h1: "Buying Land on Molokaʻi: What to Ask Before You Fall for a Lot",
    metaDescription:
      "Thinking about land on Molokaʻi? The questions to ask about a specific lot before you fall for the view: access, water, power, the build and who looks after it.",
    eyebrow: "Buying on Molokaʻi",
    excerpt:
      "Land is the most Molokaʻi way to own here, and it asks the most of you. Here are the questions we would want answered about a lot before anybody falls for the view.",
    published: "2026-09-18",
    hero: "/images/molokai-cliffs.jpg",
    heroAlt:
      "Steep green sea cliffs on Molokaʻi dropping into deep blue ocean, with a rock islet offshore",
    body: [
      {
        kind: "p",
        text: "Of the three ways to own on Molokaʻi, land is the one people dream about. Ranch acreage, ocean-view lots, and parcels where you can still build exactly the life you imagined. It is also the one that asks the most of you, and the one where a buyer from off-island is most likely to be surprised.",
      },
      {
        kind: "p",
        text: "The surprise is almost never the view. It is the practical questions underneath it, and on Molokaʻi those questions have different answers from one lot to the next. So here is what we would want answered about a specific parcel before anybody falls in love with it.",
      },
      {
        kind: "link",
        text: "Looking for lots now? See what is listed:",
        label: "Molokaʻi land for sale",
        href: "/molokai-land-for-sale",
      },
      { kind: "h2", text: "Ask about that lot, not about the island" },
      {
        kind: "p",
        text: "The most common mistake is asking a general question and getting a general answer. How is the water out west? What is the power like upcountry? Those are fair questions, and they are the wrong ones, because the answer that matters belongs to the one parcel you are looking at.",
      },
      {
        kind: "pull",
        text: "On Molokaʻi the answers change parcel by parcel. Ask them about that lot, and ask them early.",
      },
      { kind: "h2", text: "Access: how do you actually reach it?" },
      {
        kind: "p",
        text: "Start with the road. Ask how you get from the highway to the lot, what the road is, and who looks after it. A parcel that looks close on a map can sit at the end of a long, rough approach, and a lot with a beautiful view is a very different proposition if the only way in is one you would not want to drive every day.",
      },
      {
        kind: "p",
        text: "Then drive it yourself, ideally more than once. Do it in the car you would actually own here, at the time of day you would actually be coming home.",
      },
      { kind: "h2", text: "Water: how does it get there?" },
      {
        kind: "p",
        text: "Ask how water reaches the lot today, or how it would. Do not assume the answer from the neighbors, and do not assume it from the last lot you looked at. On an island this size, water is one of the questions that most often separates a lot that is ready to build on from one that is a longer project.",
      },
      { kind: "h2", text: "Power: is it at the lot, or down the road?" },
      {
        kind: "p",
        text: "The same question again, for electricity. Is power already at the property line, or would it need to be brought in? Some buyers want to be off the grid and plan for it from the start. That is a real choice here, but it should be a choice you make, not something you find out after closing.",
      },
      { kind: "h2", text: "The build: what will it really take?" },
      {
        kind: "p",
        text: "Before you fall in love with a lot, ask what it would genuinely take to put a house on it, and what you are allowed to build there. Then think about the island itself. Most building materials come from off-island, and the list of tradespeople you can call here is short. That is not a reason not to build. It is a reason to know the names of a surveyor, an inspector and a contractor before you need them, and to plan the build on an island timeline rather than a mainland one.",
      },
      {
        kind: "p",
        text: "Ask yourself honestly whether you are willing to manage a build from here, or from wherever you live now. Some people love that project. Some people discover halfway through that they wanted a house, not a construction job, and a condominium or a finished home would have suited them better.",
      },
      { kind: "h2", text: "Where the land is decides your days" },
      {
        kind: "p",
        text: "Molokaʻi is 38 miles long, and the two ends barely feel like the same place. The weather changes noticeably in twenty minutes of highway. That matters more on land than anywhere else, because you are choosing the ground itself.",
      },
      {
        kind: "list",
        items: [
          "Kawela, just east of Kaunakakai: two-acre hillside lots, every one of them looking out over the reef and across the channel, close enough to town for daily life.",
          "Kualapuʻu and Kalae, upcountry: pasture, coffee fields and macadamia farms, with cooler air than the shoreline below. This is where people go who want land around them and do not mind the drive to town.",
          "Maunaloa and the West End: ranch country, dry, golden and quiet, with the long beaches at Kepuhi and Pāpōhaku below it and a real trip to the store.",
          "Manaʻe and the East End: the lush, rainy side, with taro, fishponds along the shore and the road out to Hālawa. Green, quiet and a real drive to town.",
        ],
      },
      {
        kind: "p",
        text: "We can talk about Kawela from the inside. Dayna bought land there in 1990 and built her family's homes there in 1994, so the questions on this page are ones she has answered for herself.",
      },
      { kind: "h2", text: "Walk it twice before you decide" },
      {
        kind: "p",
        text: "A lot that reads perfectly on paper can feel wrong once you are standing on it, and the reverse happens just as often. Walk the parcel, then come back at a different time of day, when the light, the wind and the road outside are different. If you are flying in to look, keep a day open for that second visit. It is far easier to arrange while you are still here than once you are home.",
      },
      { kind: "h2", text: "Five questions to answer before you buy" },
      {
        kind: "list",
        items: [
          "How do you reach this lot, and who looks after the road?",
          "How does water get to it, and how does power?",
          "What would it genuinely take to put a house on it, and what are you allowed to build?",
          "Are you willing to manage a build on an island timeline?",
          "Who looks after the land in the months you are away?",
        ],
      },
      {
        kind: "p",
        text: "If you can answer all five for a specific lot, you are ready to make a decision about it. If you cannot, those are the questions to bring to us.",
      },
      { kind: "h2", text: "Who you would be working with" },
      {
        kind: "p",
        text: "Our office has been working on Molokaʻi since 2002. It is local and family-run, on Kamehameha V Highway in Kaunakakai, with full MLS access across the whole island, so every lot listed for sale is one we can show you. Dayna E. Harris is the principal broker and has been on the island for over thirty years. John Warring is a broker on the team and Clare Mawae is a REALTOR with us.",
      },
      {
        kind: "p",
        text: "Vacant land here moves quietly. If there is a part of the island you keep coming back to, tell us which one and what you picture building there, and we will tell you what is realistic before you book a flight.",
      },
      {
        kind: "link",
        text: "To see the lots listed right now:",
        label: "Molokaʻi land for sale",
        href: "/molokai-land-for-sale",
      },
    ],
  },
  {
    slug: "house-hunting-trip-to-molokai",
    // `title` is the <title> tag only and app/layout.tsx appends
    // " | Real Estate on Molokai" (25 chars) to it, so keep this under 37 or Google
    // cuts the brand off. This read 41 and rendered a 66-character title link until
    // 2026-09-14. `h1` below is the visible heading and is deliberately left long.
    title: "House-Hunting Trip to Molokaʻi",
    h1: "Planning a House-Hunting Trip to Molokaʻi",
    metaDescription:
      "Flying over to look at property on Molokaʻi? How to plan the trip: which end of the island, which kind of property, and what to ask before you land.",
    eyebrow: "Buying on Molokaʻi",
    excerpt:
      "Plenty of Molokaʻi buyers start from somewhere else and fly in to look. The trip is short and the island is not, so here is how we would spend it.",
    published: "2026-09-11",
    hero: "/images/rental/kepuhi-beach.jpg",
    heroAlt:
      "Golden sand and turquoise surf at Kepuhi Beach, with pale rock outcrops and palms along the bluff",
    body: [
      {
        kind: "p",
        text: "A lot of the people who buy on Molokaʻi start from somewhere else. They have read the listings, looked at the photographs and narrowed things down from a screen. Then comes the trip: a few days on the island to find out whether any of it is real.",
      },
      {
        kind: "p",
        text: "Those few days go quickly, and the island is bigger than it looks on a map. Here is how we would spend them.",
      },
      { kind: "h2", text: "Before you book, decide what the trip is for" },
      {
        kind: "p",
        text: "A trip to see three particular listings and a trip to work out which end of the island suits you are different trips. Both are sensible. The mistake is doing the second one while calling it the first, and flying home having seen three properties in a part of the island you never actually chose.",
      },
      {
        kind: "p",
        text: "If you are not sure yet, say so. Tell us where you think you want to be and what you think you want before you come, and we will build the time around showing you why you are right, or why you are not.",
      },
      { kind: "h2", text: "Drive the whole island, not just the listings" },
      {
        kind: "p",
        text: "Molokaʻi is 38 miles long, and the two ends of it barely feel like the same place. The weather changes noticeably in twenty minutes of highway. In one trip you can see all of it:",
      },
      {
        kind: "list",
        items: [
          "Kaunakakai and the south shore: the main town and harbor, the wharf, the shops and the calm water inside the reef.",
          "Kawela: two-acre hillside lots just east of town, looking out over the reef and across the channel.",
          "Kualapuʻu and Kalae, upcountry: pasture, coffee fields and macadamia farms, and cooler air than the shoreline below.",
          "Maunaloa and the West End: ranch country, the golden beaches at Kepuhi and Pāpōhaku, and the resort communities.",
          "Manaʻe and the East End: the lush, rainy side, with taro, fishponds along the shore and the road out to Hālawa.",
        ],
      },
      {
        kind: "p",
        text: "Drive all of it, ideally before your first showing. A place that reads perfectly in a listing can feel wrong the moment you are standing on the road outside it, and the reverse happens just as often.",
      },
      {
        kind: "pull",
        text: "The island decides more of your days here than the floor plan does. See the island first, then the property.",
      },
      { kind: "h2", text: "See one of each, even if you think you know" },
      {
        kind: "p",
        text: "There are really three ways to own here: a condominium, a house or a piece of land. It is worth standing in one of each even if you arrive certain, because each asks something different of you, and the difference is easier to feel than to read about.",
      },
      {
        kind: "p",
        text: "A condo is the turnkey way to be near the water: the grounds are looked after and you can lock the door and fly home. A house gives you the yard, the privacy and the room, and hands you the maintenance in return. Land asks the most of you, and on land the questions are access, water and power, answered for that specific lot rather than for the island in general.",
      },
      { kind: "h2", text: "Ask the questions before you land" },
      {
        kind: "p",
        text: "The trip is short, so the more you ask before it, the more of it you spend looking. Depending on what you are after:",
      },
      {
        kind: "list",
        items: [
          "For a condominium, ask for the association documents early: what the rules allow for rentals and pets, and what the dues cover.",
          "For a house, ask what has been repaired, added or changed, and by whom. Most building materials come from off-island and the list of tradespeople is short, so the history of the house matters.",
          "For land, ask for the access, water and power answers on each parcel you plan to walk, so you are not standing on a lot wondering.",
          "For anything, ask who you would call for an inspection, a survey or a contractor. On an island this size those lists are short, and it helps to know the names before you need them.",
          "If you will need a loan, talk to a lender before you fly, so that if the right place turns up on day two you are in a position to act on it.",
        ],
      },
      { kind: "h2", text: "Where to stay while you look" },
      {
        kind: "p",
        text: "Dayna rents one unit of her own, a studio at Kepuhi Beach on the West End. It is a comfortable home base while you visit or house-hunt, and it puts you at the dry, golden end of the island with the rest of it a drive away. To be clear about what it is: one studio and a vacation stay, not a rental program.",
      },
      {
        kind: "link",
        text: "Photos of the studio and the availability form are on its own page:",
        label: "the Kepuhi Beach studio",
        href: "/vacation-rentals",
      },
      { kind: "h2", text: "Leave a day for the second look" },
      {
        kind: "p",
        text: "The most useful thing you can put in the schedule is nothing. Keep the last day open. The property you keep thinking about on the drive back deserves a second visit at a different time of day, when the light and the road outside are different, and that is far easier to arrange while you are still here than once you are home.",
      },
      { kind: "h2", text: "Who you would be working with" },
      {
        kind: "p",
        text: "Our office has been working on Molokaʻi since 2002. It is local and family-run, on Kamehameha V Highway in Kaunakakai, with full MLS access across the whole island. Dayna E. Harris is the principal broker and has been on the island for over thirty years. John Warring is a broker on the team and Clare Mawae is a REALTOR with us.",
      },
      {
        kind: "p",
        text: "If you are only at the thinking stage, call anyway. Tell us roughly when you might come and what you have in mind, and we will tell you what is realistic before you book anything.",
      },
    ],
  },

  {
    slug: "working-with-a-molokai-realtor",
    title: "Working With a Realtor on Molokaʻi",
    h1: "Working With a Realtor on Molokaʻi",
    metaDescription:
      "What a real estate agent on Molokaʻi actually does, why it is a different job on an island this size, and the questions worth asking before you pick one.",
    eyebrow: "Island guide",
    excerpt:
      "Searching for a Molokaʻi realtor turns up a short list, because the island is small. Here is what the job actually involves out here, and what to ask before you choose anybody.",
    published: "2026-09-08",
    hero: "/images/intro-aerial.jpg",
    heroAlt:
      "Aerial view of Kaunakakai and the south shore of Molokaʻi at sunset",
    body: [
      {
        kind: "p",
        text: "If you searched for a Molokaʻi realtor, you will have noticed the list is short. That is not a gap in the search results. Roughly 8,000 people live on this island, and the whole real estate profession here fits in a room.",
      },
      {
        kind: "p",
        text: "That changes the job in ways worth understanding before you pick anybody, whichever office you end up in. This is a description of the work, not a pitch.",
      },
      { kind: "h2", text: "Why it is a different job here" },
      {
        kind: "p",
        text: "On most of the mainland an agent is standing on top of a deep pile of data. Dozens of comparable sales down the same street, a fresh set every month, and a big brokerage bench behind them. Here there is none of that. Some months almost nothing changes hands.",
      },
      {
        kind: "p",
        text: "So the information lives in people rather than in a database. Who owns the lot behind that one. Which parcel has water and which one has a promise of water. Which association changed its rules two years ago. An agent who has been here for decades is not just better connected, they are holding most of the record there is.",
      },
      {
        kind: "pull",
        text: "On an island this small, the agent is the comparable sales database. That is the whole reason local matters more here than it does anywhere else.",
      },
      { kind: "h2", text: "What the work actually involves" },
      {
        kind: "p",
        text: "Stripped of the brochure language, this is what an agent on Molokaʻi is doing for you:",
      },
      {
        kind: "list",
        items: [
          "MLS access, so you are seeing what is genuinely on the market rather than what a national website has cached.",
          "Answering access, water and power for a specific parcel, because on land those answers change lot by lot and not island wide.",
          "Knowing the condominium associations apart: what each one allows for rentals and pets, and what the dues cover.",
          "Knowing which end of the island a property is really on, which decides your weather, your view and your drive to the store.",
          "Knowing who to call for an inspection, a survey or a contractor, on an island where the list of people who do each of those is short.",
          "Telling you when the answer is no. A property that is wrong for you wastes months, and the person who says so early is worth more than the one who does not.",
        ],
      },
      { kind: "h2", text: "Questions worth asking any agent here" },
      {
        kind: "p",
        text: "Ask these of whoever you are considering. They are not trick questions and a good answer is quick.",
      },
      {
        kind: "list",
        items: [
          "How long have you actually lived on Molokaʻi, and where?",
          "Have you sold in the part of the island I am looking at?",
          "If I am looking at land, what are the access, water and power answers for this parcel specifically?",
          "What would make you tell me not to buy this?",
          "Who else is involved on your side, and who do I talk to when you are unavailable?",
        ],
      },
      {
        kind: "p",
        text: "That last one matters more on a small island than people expect. A one-person operation is fine until the week you need somebody and there is nobody.",
      },
      { kind: "h2", text: "Who you would be working with here" },
      {
        kind: "p",
        text: "Our office has been working on Molokaʻi since 2002, and it is local and family-run, on Kamehameha V Highway in Kaunakakai. Dayna E. Harris is the principal broker and has been on the island for over thirty years, having bought land at Kawela Plantation in 1990 and raised two sons here. John Warring is a broker on the team and Clare Mawae is a REALTOR with us.",
      },
      {
        kind: "p",
        text: "Between them the team has sold more properties than any other firm in Maui County. We say that about the firm rather than about any one person, because that is what it is: a team record built over more than twenty years of a small island's worth of transactions.",
      },
      {
        kind: "p",
        text: "The work covers the whole island, from Kaunakakai and the hillside lots at Kawela, up through Kualapuʻu and Kalae, out to Maunaloa and the West End, and along the east end road through Manaʻe toward Hālawa. Beachfront property at one end of the range, building sites and commercial property at the other.",
      },
      { kind: "h2", text: "What we do not do, so you are not sent in circles" },
      {
        kind: "p",
        text: "We do not manage long term rentals. If that is what you are looking for, ask anyway and you will be pointed toward a Molokaʻi property manager who does, without a pitch attached. On the vacation side, Dayna rents exactly one unit of her own, the studio at Kepuhi Beach, which is a comfortable base while you are here looking around and is not a solution to housing.",
      },
      {
        kind: "p",
        text: "Being clear about that is part of the job too. On an island where everybody knows everybody, sending someone somewhere useful costs nothing and being vague costs a reputation.",
      },
      { kind: "h2", text: "If you are only at the thinking stage" },
      {
        kind: "p",
        text: "That is a perfectly good reason to call. Ask what is realistic for what you have in mind, which end of the island would suit you, and what you should be gathering now. You are not committing to anything by asking, and the answers are more useful before you have fallen for a particular view than after.",
      },
    ],
  },

  {
    slug: "selling-a-property-on-molokai",
    title: "Selling a Property on Molokaʻi",
    h1: "Selling a Property on Molokaʻi",
    metaDescription:
      "Thinking about selling on Molokaʻi? What we will ask you first, what to gather before you list, and how the island changes the job for a condo, house or land.",
    eyebrow: "Selling on Molokaʻi",
    excerpt:
      "Most of what is written about Molokaʻi real estate is written for buyers. This one is for the other side of the table: what to have ready before you list, and the questions we will ask you in the first conversation.",
    published: "2026-09-04",
    hero: "/images/kamehameha-2452.jpg",
    heroAlt:
      "A covered lanai on a Molokaʻi home, with a wooden table and chairs on a painted deck, looking past a palm tree and a white railing to the ocean and a distant island on the horizon",
    body: [
      {
        kind: "p",
        text: "Almost everything written about real estate on this island is written for buyers. Fair enough, there are more of them. But every one of those buyers needs somebody on the other side of the table, and if that is going to be you, the first conversation goes a lot better when you have already thought about a few things.",
      },
      {
        kind: "p",
        text: "This is not a valuation and it is not advice about your particular property. It is the list of things we ask about, and the reasons the answers matter more here than they would somewhere with a hundred comparable houses down the road.",
      },
      { kind: "h2", text: "Start with what you actually own" },
      {
        kind: "p",
        text: "This sounds like a strange place to start until you have watched it hold up a sale. Gather the deed, whatever survey or site plan came with the property, and any records of work that has been done to it. If a previous owner added on, moved a fence line, or replaced a roof, the paperwork is worth finding before somebody asks for it rather than after.",
      },
      {
        kind: "p",
        text: "If the property is a condominium, that list becomes the association documents: the rules, the dues, and anything the association has decided recently. Buyers here ask about association details early, and a seller who can answer on the spot looks like a seller who has their house in order, because they do.",
      },
      { kind: "h2", text: "If you are selling land, answer the three questions first" },
      {
        kind: "p",
        text: "Access, water and power. Those are the questions any serious buyer of Molokaʻi land will ask, and the answers change lot by lot rather than island wide. We say the same thing to buyers, in the same words, in our guide to choosing between a condo, a home and a piece of land.",
      },
      {
        kind: "p",
        text: "So have the answers for your parcel specifically. A lot with clear answers sells as a buildable site. A lot where nobody can say sells as a question mark, and a question mark takes longer no matter what it is worth.",
      },
      {
        kind: "pull",
        text: "A buyer who cannot get an answer will assume the worst one. On land, that assumption is usually what costs you the sale.",
      },
      { kind: "h2", text: "The photographs do the walking" },
      {
        kind: "p",
        text: "A great many of the people who will look at your property will look at it from somewhere else first. That is simply the shape of an island market. It puts more weight on the listing than it would carry on the mainland, because the listing is standing in for a drive-past that nobody is going to make.",
      },
      {
        kind: "p",
        text: "What that means practically: get the place looking like itself before the camera comes out. Clear the lanai. Cut back whatever has grown over the view. If the best thing about the property is the light at a particular time of day, say so, because that is the kind of detail a photograph can be timed around.",
      },
      { kind: "h2", text: "Be honest about the island part" },
      {
        kind: "p",
        text: "Molokaʻi is 38 miles long and the two ends of it barely feel like the same place. Whichever end yours is on, the buyer who is right for it is buying the location as much as the building: the calm water inside the reef at Kaunakakai, the upcountry pastures at Kualapuʻu and Kalae, the sunsets and open ranch land out at Maunaloa and the West End, or the taro and fishponds along the East End road out to Hālawa.",
      },
      {
        kind: "p",
        text: "Selling the wrong idea of your property to the wrong buyer wastes months. Describing it accurately, including the drive to the store, finds the person it was always going to suit.",
      },
      { kind: "h2", text: "Five questions we will ask you" },
      {
        kind: "list",
        items: [
          "What is your actual timeline, and is it fixed by something?",
          "Are you selling the property empty, or with what is in it?",
          "Has anything been repaired, added or changed since you bought it?",
          "For land: what are the access, water and power answers for this parcel?",
          "For a condominium: what do the association documents say, and are the dues current?",
        ],
      },
      {
        kind: "p",
        text: "None of those is a test. They are the things that come up anyway, and getting them out early is the difference between a straightforward closing and one that stalls twice while somebody looks for a document.",
      },
      { kind: "h2", text: "Who you would be working with" },
      {
        kind: "p",
        text: "Our team handles buying and selling across the whole island with full MLS access, from beachfront property to building sites and commercial property. Dayna Harris is the principal broker and has been on Molokaʻi for over thirty years, John Warring is a broker on the team, and Clare Mawae is a REALTOR with us. The office is local and family-run, on Kamehameha V Highway in Kaunakakai.",
      },
      {
        kind: "p",
        text: "If you are only thinking about it, that is a fine reason to call. Ask what we would want to know about your property and what we would want you to gather. That costs you a phone call, and it means that when you do decide, you are not starting from scratch.",
      },
    ],
  },

  {
    slug: "where-to-live-on-molokai",
    title: "Where to Live on Molokaʻi",
    h1: "Where to Live on Molokaʻi",
    metaDescription:
      "A guide to Molokaʻi's towns, coastlines and resort communities, from Kaunakakai and Kawela to the upcountry, the West End and the road out to Hālawa.",
    eyebrow: "Island guide",
    excerpt:
      "Molokaʻi is 38 miles long and 10 miles wide, and each end of it keeps its own weather, its own pace and its own kind of property. Here is how the island divides up.",
    published: "2026-08-25",
    hero: "/images/oceanfront-compound.jpg",
    heroAlt:
      "A red-roofed oceanfront home on a Molokaʻi beach, framed by tall palms, with the dry hillside and scattered houses rising behind it",
    body: [
      {
        kind: "p",
        text: "Molokaʻi is small enough to drive end to end in an afternoon and varied enough that the two ends barely feel like the same island. Roughly 8,000 people live here, the majority of Hawaiian ancestry, and there is not a single building taller than a coconut palm. Where you choose to live decides your weather, your view, your drive to the grocery store and, more than anything, your neighbors.",
      },
      { kind: "h2", text: "Kaunakakai and the south shore" },
      {
        kind: "p",
        text: "Kaunakakai is the island's main town and harbor, and the friendly heart of everything: the main street of shops, the long wharf, and the calm water inside the reef. Most of Molokaʻi's real estate sits along this stretch, from in-town homes on quiet streets to the oceanfront condominiums at Molokai Shores. If you want to walk to the store and be in the water five minutes later, this is your side of the island.",
      },
      { kind: "h2", text: "Kawela, on the hillside above the reef" },
      {
        kind: "p",
        text: "Just east of town, Kawela Plantation rises off the highway in two-acre lots, and every one of them looks out over the reef and across the channel. It is quiet, green and residential, close enough to Kaunakakai for daily life and far enough up the hill for the view to open all the way out. Dayna bought land here in 1990 and built her family's homes here in 1994, so this is a neighborhood we can talk about from the inside.",
      },
      { kind: "h2", text: "Kualapuʻu and Kalae, upcountry" },
      {
        kind: "p",
        text: "Head inland and up, and the air cools. Kualapuʻu and Kalae are pasture, coffee fields and macadamia farms, a genuinely different climate from the shoreline a few miles below. This is where people go who want land around them and do not mind the drive to town.",
      },
      { kind: "h2", text: "Maunaloa and the West End" },
      {
        kind: "p",
        text: "Past the old plantation town of Maunaloa, the island opens into ranch country and then falls away to the golden sands of Kepuhi and Pāpōhaku, the island's longest beaches. The resort communities are out here: Ke Nani Kai, Paniolo Hale and Kepuhi Beach Resort. The West End is dry, golden and quiet, and it is the part of Molokaʻi most people are picturing when they picture a getaway.",
      },
      { kind: "h2", text: "Manaʻe and the East End" },
      {
        kind: "p",
        text: "East of Kawela the highway narrows and the rain arrives. Manaʻe is the lush end of Molokaʻi: taro, fishponds along the shoreline, and a road that winds all the way out to Hālawa. Wavecrest sits along this stretch, oceanfront garden condominiums right on the water. Living out here means green, quiet and a real drive to town, which is exactly the trade some people are looking for.",
      },
      { kind: "h2", text: "How to actually choose" },
      {
        kind: "pull",
        text: "You choose by driving it. The weather here changes noticeably in twenty minutes of highway.",
      },
      {
        kind: "p",
        text: "A lot that reads perfectly on paper can feel wrong once you are standing on it, and the reverse happens just as often. If you are planning a trip to look, tell us where you think you want to be before you come. We will build the day around showing you why you are right, or why you are not.",
      },
    ],
  },

  {
    slug: "condo-home-or-land-on-molokai",
    title: "Condo, Home or Land on Molokaʻi",
    h1: "Condo, Home or Land",
    metaDescription:
      "The three ways to own on Molokaʻi and what each one really asks of you: a turnkey beachfront condominium, a single-family home, or a lot to build on.",
    eyebrow: "Buying on Molokaʻi",
    excerpt:
      "There are really only three doors into owning on Molokaʻi. Each asks something different of you, and the right one usually becomes obvious once you say out loud how you plan to use the place.",
    published: "2026-08-25",
    hero: "/images/west-end-cottage.jpg",
    heroAlt:
      "The view from under a covered lanai on Molokaʻi, across kiawe trees and a fenced green pasture to the ocean on the horizon",
    body: [
      {
        kind: "p",
        text: "Almost every conversation we have with a first-time Molokaʻi buyer comes down to the same fork. Condo, house, or land. The listings look different, the timelines are wildly different, and the honest answer usually depends less on budget than on how much of your own time you want to spend on the place.",
      },
      { kind: "h2", text: "A condo, if you want it simple" },
      {
        kind: "p",
        text: "Molokaʻi's condominiums cluster into a handful of beachfront communities: Molokai Shores near Kaunakakai, Wavecrest out east, and Ke Nani Kai, Paniolo Hale and Kepuhi Beach Resort on the West End. They are the island's most turnkey way to own a place by the water. The grounds are looked after, the unit is generally ready to use, and you can lock the door and fly home. For people who will be here a few weeks a year, this is usually the right door.",
      },
      {
        kind: "link",
        text: "Current listings:",
        label: "Molokaʻi condos for sale",
        href: "/molokai-condos-for-sale",
      },
      { kind: "h2", text: "A house, if you want to actually live here" },
      {
        kind: "p",
        text: "Single-family homes on Molokaʻi are few and rarely listed. They run from plantation-era cottages in town to oceanfront family compounds on the south shore. A house gives you the yard, the privacy and the room, and it hands you the maintenance in return. Island maintenance is its own subject: most building materials come from off-island, and the list of tradespeople you can call is short. Owning a house here works best if you are here often, or if you have someone local you trust.",
      },
      {
        kind: "link",
        text: "Current listings:",
        label: "Molokaʻi homes for sale",
        href: "/molokai-homes-for-sale",
      },
      { kind: "h2", text: "Land, if you have time and a picture in your head" },
      {
        kind: "p",
        text: "Vacant land is the most Molokaʻi of the three: ranch acreage, ocean-view lots, and parcels where you can still build exactly the life you imagined. It also asks the most of you. Before you fall in love with a lot, the questions that matter are access, water, power, and what it will genuinely take to put a house on it. Those answers vary parcel by parcel here, so ask them early, and ask them about that specific lot rather than about the island in general.",
      },
      {
        kind: "link",
        text: "Current listings:",
        label: "Molokaʻi land for sale",
        href: "/molokai-land-for-sale",
      },
      { kind: "h2", text: "Five questions we would ask you" },
      {
        kind: "list",
        items: [
          "How many weeks a year will you really be here?",
          "Do you want to walk to town, or is a drive fine?",
          "Is this a place to use, a place to retire to, or something to hold?",
          "Are you willing to manage a build, on an island timeline?",
          "Who looks after the property in the months you are away?",
        ],
      },
      {
        kind: "p",
        text: "Answer those five out loud and the door usually picks itself. If you would rather just talk it through, call the office and ask. That conversation is free, and it saves people a great deal of wasted looking.",
      },
    ],
  },

  {
    slug: "molokai-condo-communities",
    title: "Molokai Shores & Condo Communities",
    h1: "Molokaʻi's Condo Communities, Explained",
    metaDescription:
      "Molokai Shores, Wavecrest, Ke Nani Kai, Paniolo Hale and Kepuhi Beach Resort: where each condo community sits, and the buyer each one tends to suit.",
    eyebrow: "Condos",
    excerpt:
      "Five names come up again and again in Molokaʻi condo listings. Here is where each one sits, what the setting is like, and the kind of buyer each tends to suit.",
    published: "2026-08-25",
    hero: "/images/molokai-shores.jpg",
    heroAlt:
      "Oceanfront condominium grounds on Molokaʻi with palms beside the shoreline",
    body: [
      {
        kind: "p",
        text: "If you have been reading Molokaʻi condo listings for more than a week, the same five names keep appearing. They are not interchangeable. They sit at different ends of a 38-mile island with genuinely different weather, and that difference will shape your days here far more than the floor plans will.",
      },
      {
        kind: "link",
        text: "Ready to look at units? See what is listed now:",
        label: "Molokaʻi condos for sale",
        href: "/molokai-condos-for-sale",
      },
      { kind: "h2", text: "Molokai Shores condos" },
      {
        kind: "p",
        text: "Oceanfront condominiums steps from Kaunakakai, on the calm south-shore water inside the reef. This is the one to look at if you want town within reach: the store, the wharf and the restaurants are all close. The setting is green and low-rise, with lawn running down toward the shoreline.",
      },
      {
        kind: "link",
        text: "See the units listed at this complex:",
        label: "Molokai Shores condos for sale",
        href: "/molokai-shores",
      },
      { kind: "h2", text: "Wavecrest" },
      {
        kind: "p",
        text: "Out on the East End, Wavecrest is oceanfront garden condominiums directly on the water. This is the lush, rainy side of the island, where the highway winds through valleys on its way to Hālawa. It is quiet in a way the West End is not, and it is a real drive to town, which for the right buyer is the entire point.",
      },
      { kind: "h2", text: "Ke Nani Kai" },
      {
        kind: "p",
        text: "On the West End near Kepuhi Beach, Ke Nani Kai sits above the shoreline in open lawn and palms. The West End is the dry, golden end of Molokaʻi, and this is the resort-style side of island living: space, sunsets, and the beach a short walk down.",
      },
      { kind: "h2", text: "Paniolo Hale" },
      {
        kind: "p",
        text: "Also on the West End, Paniolo Hale is townhomes nestled in the trees, with a quieter and more tucked-away feel than its neighbors. People who like it tend to like it very specifically, and they usually know the property by name before they ever call us.",
      },
      { kind: "h2", text: "Kepuhi Beach Resort" },
      {
        kind: "p",
        text: "The West End's shoreline property, right at Kepuhi, where the wild west-end coast meets the greens. This is the closest thing on Molokaʻi to waking up in the surf.",
      },
      { kind: "h2", text: "Which one is right" },
      {
        kind: "pull",
        text: "The question that sorts all five is how you feel about a drive.",
      },
      {
        kind: "p",
        text: "East End means green, wet and remote. West End means dry, golden and a genuine trip to the grocery store. Kaunakakai means everything is close. Everything after that is detail, and the detail gets much easier to sort once you have stood in all three. If you tell us which of those three sentences sounds like your morning, we can narrow the search to a handful of units before you even book a flight.",
      },
      {
        kind: "link",
        text: "To see what is on the market in these communities right now:",
        label: "Molokaʻi condos for sale",
        href: "/molokai-condos-for-sale",
      },
    ],
  },

  {
    slug: "long-term-rentals-on-molokai",
    title: "Long-Term Rentals on Molokaʻi",
    h1: "Long-Term Rentals on Molokaʻi: The Honest Answer",
    metaDescription:
      "Looking for a long-term or monthly rental on Molokaʻi? We do not manage them. Who to ask instead, where you would be living, and how renting leads to buying.",
    eyebrow: "Island guide",
    excerpt:
      "A lot of people arrive here searching for somewhere to live on Molokaʻi rather than somewhere to buy. Here is the straight answer about rentals, and the help we can actually give you.",
    published: "2026-08-28",
    hero: "/images/community-hero.jpg",
    heroAlt:
      "A wide golden-sand beach on Molokaʻi curving toward a rocky point, with turquoise water, dark lava rock and palm fronds in the foreground and a green headland in the distance",
    body: [
      {
        kind: "p",
        text: "The straight answer first, because you should not have to scroll for it. We do not manage long-term rentals on Molokaʻi. Dayna did years ago and no longer does. What she will do, gladly, is point you toward a Molokaʻi property manager who does.",
      },
      {
        kind: "p",
        text: "That sentence is already on our services page. The trouble is that it sits underneath the sales work, and most people searching for somewhere to live never scroll that far. So this page says it plainly at the top, and then tries to be genuinely useful to you anyway, because you are the reason it exists.",
      },
      { kind: "h2", text: "Who to ask instead" },
      {
        kind: "p",
        text: "Ask us. That is not a brush-off. Send a message saying what you are looking for and roughly when you need it, and we will point you at a property manager who actually handles that side. It costs you one message and we are not going to try to sell you a house instead.",
      },
      {
        kind: "p",
        text: "The reason it is worth asking a person rather than only searching is that Molokaʻi is small. Roughly 8,000 people live here. A name from somebody who lives on the island and has been working here for thirty years is a different quality of lead than a listing you found from the mainland, and it costs you nothing to collect.",
      },
      { kind: "h2", text: "If you are coming to look" },
      {
        kind: "p",
        text: "Dayna rents her own condo at Kepuhi Beach, on the West End. It is a comfortable home base while you visit or house-hunt. To be clear about what that is: it is a vacation stay, not a long-term rental, so it does not solve the housing question by itself. But if you are flying in to see the island before you commit to living here, it is a place to land while you look around.",
      },
      {
        kind: "link",
        text: "Photos of the studio and the availability form are on its own page:",
        label: "the Kepuhi Beach studio",
        href: "/vacation-rentals",
      },
      { kind: "h2", text: "Where you would actually be living" },
      {
        kind: "p",
        text: "This is the part worth reading even if your rental search goes somewhere else entirely, because Molokaʻi is 38 miles long and the two ends of it barely feel like the same island. Where you end up decides your weather, your view and your drive to the grocery store. These are the areas we work in:",
      },
      {
        kind: "list",
        items: [
          "Kaunakakai, the island’s friendly main town and harbor. Everything close, the wharf, the shops, calm water inside the reef.",
          "Kawela, two-acre hillside lots just east of town, all of them looking out over the reef and across the channel.",
          "Kualapuʻu and Kalae, the cool upcountry: pastures, coffee fields and macadamia farms, a genuinely different climate from the shoreline.",
          "Maunaloa and the West End, sunsets, golden beaches and open ranch land. Dry, quiet, and a real trip to the store.",
          "Manaʻe and the East End, the lush and rainy side: taro, fishponds along the shore, and the road out to Hālawa.",
          "The condominium communities: Molokai Shores oceanfront near town, Ke Nani Kai near Kepuhi Beach, Paniolo Hale townhomes in the trees, and Wavecrest garden condominiums on the east-end water.",
        ],
      },
      {
        kind: "pull",
        text: "The weather here changes noticeably in twenty minutes of highway. Whatever you rent, drive the island first.",
      },
      {
        kind: "p",
        text: "That last point is the one people underestimate from off-island. A place that reads perfectly in a listing can feel wrong the moment you are standing on the road outside it, and the reverse happens just as often. If you can, drive all three of the town, the West End and the East End before you sign anything.",
      },
      { kind: "h2", text: "When renting is really step one" },
      {
        kind: "p",
        text: "Some people rent here on purpose, to test the island for a year before deciding anything. That is a sensible way to do it and we would not talk anybody out of it.",
      },
      {
        kind: "p",
        text: "Other people rent because buying looks out of reach, and they have never actually checked. That one is worth a conversation, because our team handles buying and selling across the whole island with full MLS access, and the range is wider than most people expect: beachfront property at one end, building sites and commercial property at the other. We have been doing it here for over thirty years and the office is local and family-run.",
      },
      {
        kind: "p",
        text: "So ask either way. If the honest answer to your question is a property manager’s phone number, that is a completely fine outcome and you will get it without a pitch attached. If the honest answer is that you should be looking at what is for sale, you will get that too. Either way you get pointed somewhere real, which is more than a search results page is going to do for you.",
      },
    ],
  },
  {
    slug: "water-for-land-on-molokai",
    title: "Water for Land on Molokaʻi",
    h1: "Water Meters and Land on Molokaʻi: What to Check First",
    metaDescription:
      "Buying land on Molokaʻi? Who supplies water, what to ask about a water meter, what changed for county applications in 2026, and what catchment asks of you.",
    eyebrow: "Buying on Molokaʻi",
    excerpt:
      "The island does not run on one water system. Here is who to ask about a lot, and what to get in writing before you offer.",
    published: "2026-12-04",
    hero: "/images/intro-aerial.jpg",
    heroAlt:
      "Aerial view at dusk of a Molokaʻi shoreline town with a long wharf, calm water and a broad hillside behind",
    body: [
      { kind: "p", text: "If you are looking at land on Molokaʻi, ask about water early. Not the view of it, the supply of it. The island does not run on one water system, and the answer for one lot tells you very little about the next one." },
      { kind: "p", text: "This is a plain starting guide for buyers. It is built from public sources we read in December 2026, and some of them are several years old. It does not tell you whether a meter is available for any particular parcel. Only the water provider can tell you that." },
      { kind: "h2", text: "Molokaʻi has more than one water system" },
      { kind: "p", text: "A 2009 report in The Molokai Dispatch described the island's drinking water as run by several different systems: the County of Maui Department of Water Supply, the Department of Hawaiian Home Lands, private systems belonging to Kawela Plantation and to Molokai Ranch's utility companies, and some small privately owned systems. It also noted that the state's Molokai Irrigation System is for agricultural water. Ownership and service areas can change, so treat that as a map of who to ask, not a final answer." },
      { kind: "list", items: [
          "County of Maui. The county runs public water service on the island, including in the Kaunakakai area.",
          "Hawaiian Home Lands. The department owns the Hoʻolehua Water System. It says the system serves over 2,400 customers, including about 500 homesteads in Hoʻolehua-Pālaʻau, Kalamaʻula and Moʻomomi.",
          "Molokai Ranch utilities. A 2022 state Water Commission staff report described a ranch-owned drinking water system serving the Kalaʻe, Kualapuʻu, Hoʻolehua, Maunaloa and Kaluakoʻi areas, among others.",
          "Kawela Plantation. A private system on the mauka side of the highway east of Kaunakakai, supplied by two wells according to its 2025 water quality report.",
          "No system. Some places rely on their own supply, such as rain catchment.",
        ] },
      { kind: "p", text: "An area name is not proof of service. A lot can sit in a named area and still have no connection. Get the answer for the parcel, by its tax map key." },
      { kind: "h2", text: "Ask who, then ask whether" },
      { kind: "p", text: "The first question is who supplies water to this exact lot. The second is whether there is a meter on it now. The third, if there is no meter, is whether the provider will issue one. Those are three separate questions, and a yes to the first does not answer the other two." },
      { kind: "pull", text: "A water line near a lot is not the same thing as a meter for that lot." },
      { kind: "p", text: "If the listing says a meter is installed, ask for the account details, the meter size and what use it was approved for. If it says there is no meter, ask the provider for a written answer before you write an offer, or make your offer depend on getting one." },
      { kind: "p", text: "We did not find a current public statement saying whether new county meters are available on Molokaʻi. We also did not find current connection terms for the private systems. Do not let anyone fill that gap with a guess, including us." },
      { kind: "h2", text: "What changed for county applications in 2026" },
      { kind: "p", text: "The county changed how it estimates water demand. According to Maui News and Maui Now in January 2026, the new method applies to building permit applications and requests for new or additional water service submitted on or after January 1, 2026. It does not affect existing accounts." },
      { kind: "p", text: "The unit it uses is called an Equivalent Single Dwelling, or ESD, which is 300 gallons of water a day. The county also moved its water development fee toward this daily-use basis. We are not printing a dollar figure, because we did not confirm the adopted rate. Ask the Department of Water Supply what your planned house would be counted as and what it would cost today." },
      { kind: "h2", text: "Homestead water is a separate case" },
      { kind: "p", text: "The Hawaiian Home Lands system serves its department's lands and follows the department's own rules for meters. If you are looking at ordinary fee simple property, do not assume that system is an option for you. If you are a homestead lessee or applicant, ask the department directly about priority and availability." },
      { kind: "h2", text: "If the lot depends on catchment" },
      { kind: "p", text: "The Hawaiʻi Department of Health says rainwater catchment systems on individual homes are not regulated by the department. That puts the care of the water on the owner. The department recommends screening tests for E. coli bacteria, turbidity, lead and copper using an approved laboratory, and it has a program that helps pay for lead and copper testing at homes on catchment. Ask the department about its current terms." },
      { kind: "p", text: "Also ask your lender and your insurer how they treat a home on catchment before you count on either one. Find out what tank and filter equipment is there, how old it is and who has been looking after it." },
      { kind: "h2", text: "Irrigation water is not drinking water" },
      { kind: "p", text: "If a farm lot mentions the Molokai Irrigation System, that is agricultural water. Ask about it for your crops or animals, and ask a separate question about water for the house." },
      { kind: "h2", text: "A short checklist for any lot" },
      { kind: "list", items: [
          "Who supplies drinking water to this tax map key?",
          "Is there a meter now? What size, and is the account active?",
          "If there is no meter, will the provider issue one? Get it in writing.",
          "What will connecting cost, and does any reservation or approval expire?",
          "For a private system: what are the current rates, and can we read the latest water quality report?",
          "For catchment: when was the water last tested?",
        ] },
      { kind: "p", text: "Water is one of the questions that most often separates a lot you can build on soon from one that is a longer project. If you have a parcel in mind, call our office before you fly over, and we will help you work out which provider to ask." },
      { kind: "link", text: "For the other questions to ask about a lot, read:", label: "Buying land on Molokaʻi", href: "/blog/buying-land-on-molokai" },
    ],
  },

  {
    slug: "moving-to-molokai-by-barge",
    // title + 25-char site suffix must stay at 60 or under.
    title: "Moving to Molokaʻi by Barge",
    h1: "Moving to Molokaʻi: Shipping a Car and Furniture by Barge",
    metaDescription:
      "Moving to Molokaʻi? How the Young Brothers barge handles cars and household goods, what to ask before you ship, and why to plan it around your closing date.",
    eyebrow: "Moving to Molokaʻi",
    excerpt:
      "Almost everything that arrives on Molokaʻi comes by barge. Here is what to know before you ship a car or a houseful of furniture.",
    published: "2026-12-20",
    hero: "/images/reef-aerial.jpg",
    heroAlt:
      "Aerial view of a Molokaʻi shoreline with turquoise reef flats and a mountain ridge rising behind a small coastal settlement",
    body: [
      { kind: "p", text: "You found the house or condo. Now the practical question: how does your car and everything in your living room get to a small island? For most people the answer is the barge, and it is worth understanding before you set a moving date." },
      { kind: "p", text: "This is a starting guide, built from public sources we read in December 2026. It has no prices in it on purpose, because shipping rates change. Get a quote from the carrier for your own move." },
      { kind: "h2", text: "Why the barge matters here" },
      { kind: "p", text: "Young Brothers is the barge carrier that serves Kaunakakai. The Molokai Dispatch has described the island as dependent on it for cargo, with air freight as the much costlier alternative. For a car, a pallet of boxes or a container of furniture, plan on the barge." },
      { kind: "h2", text: "Shipping a car" },
      { kind: "p", text: "Young Brothers runs a vehicle service with its own process. Its published steps ask you to deliver the car with a quarter tank of fuel or less. They also say a car not picked up within two days of the barge arriving pays storage. So the day you collect your car matters, not just the day it ships." },
      { kind: "p", text: "Ask the carrier to confirm that its vehicle service covers Kaunakakai harbor for your dates. The company has a price estimator on its website for a vehicle. Use it, and do not rely on a number from an old fact sheet, a forum post or a friend." },
      { kind: "h2", text: "Rates change" },
      { kind: "p", text: "State law lets the carrier raise its rates by up to 5 percent a year. Maui Now reported a 3 percent increase that began on July 1, 2026. We will not print a shipping price here, because any figure goes out of date." },
      { kind: "pull", text: "Get a quote for your own move, in writing, the same month you ship." },
      { kind: "h2", text: "Plan the move around the closing" },
      { kind: "list", items: [
          "Do not ship before you own the home, unless you have a safe place for the goods and the car.",
          "Ask when the next sailing is and when it arrives. Barges run on a schedule, not on your schedule.",
          "Ask how furniture should be packed, and what the carrier needs from you at drop-off and pick-up.",
          "Check your insurance for goods in transit. Do not assume it is covered.",
          "Line up someone to be at the harbor or the house when things arrive, if you are not on the island yet.",
        ] },
      { kind: "h2", text: "What you may not need to ship" },
      { kind: "p", text: "Some buyers choose to buy the big pieces on island or buy a home that comes furnished, then ship only what matters most. That is a real option with a condo, and we can tell you which listings include furnishings." },
      { kind: "p", text: "A move to Molokaʻi runs on island time, and it goes smoothest when the closing date, the barge date and your move-in date are planned together. Call Dayna and the team at 808.553.8335 before you book a sailing. We will help you line up the closing so the car and the furniture do not arrive before the keys do." },
      { kind: "link", text: "If you are still planning the first trip, read:", label: "Flying in to see Molokaʻi real estate", href: "/blog/getting-to-molokai-to-see-real-estate" },
    ],
  },

  {
    slug: "power-water-internet-on-molokai",
    title: "Utilities at a Molokaʻi Home",
    h1: "Power, Water, Internet and Cell Service at a Molokaʻi Home",
    metaDescription:
      "What to ask before you buy a Molokaʻi house or condo: who supplies power and water, whether fiber internet reaches it, and how to check cell signal yourself.",
    eyebrow: "Buying on Molokaʻi",
    excerpt:
      "Utilities are not the same from one Molokaʻi address to the next. Here is what to check for power, water, internet and cell service.",
    published: "2026-12-20",
    hero: "/images/west-end-cottage.jpg",
    heroAlt:
      "View from under a covered porch across green kiawe trees and pasture to a distant strip of ocean on Molokaʻi",
    body: [
      { kind: "p", text: "On Molokaʻi, the answer to \"does it have power, water and internet?\" depends on the address. A condo in town and a house on a rural lot can be very different. Here is what to ask before you make an offer." },
      { kind: "p", text: "This guide is built from public sources we read in December 2026, and some are older. It cannot tell you what a specific property has. The provider or the listing can." },
      { kind: "h2", text: "Electricity" },
      { kind: "p", text: "Hawaiian Electric serves Molokaʻi through its Maui Electric territory. To start service in your name, the company has an online Start New Service option, and asks you to contact it at least one business day ahead. The Molokaʻi customer line listed in the company's Maui County directory is (808) 871-8461." },
      { kind: "p", text: "If a lot has no service, or a house needs a bigger service, the process runs through an Electrical Service Request Form. The company says to start early. A 2021 Civil Beat report also noted that some Molokaʻi residents live off the grid. Ask whether a house is on the utility grid, on its own solar system, or both, and ask to see the equipment." },
      { kind: "h2", text: "Water" },
      { kind: "p", text: "Water is the question with the most variety on this island. The county, the Department of Hawaiian Home Lands, Molokai Ranch utilities and some private systems each serve different areas, and some places rely on rain catchment. We wrote a full guide to that." },
      { kind: "link", text: "Read it before you look at any lot:", label: "Water meters and land on Molokaʻi", href: "/blog/water-for-land-on-molokai" },
      { kind: "h2", text: "Internet" },
      { kind: "p", text: "Hawaiian Telcom said in January 2024 that its fiber internet reached about 95 percent of Molokaʻi, in four of the island's five zip codes. That is good news for remote workers, but it is a statement about the island, not about your driveway. Ask the provider to confirm service at the exact address before you count on it." },
      { kind: "p", text: "Hawaiian Home Lands homesteads are a separate case. Civil Beat reported that Sandwich Isles service on homestead lands ended in June 2024, with grant-funded repairs planned over several years. If a property is on homestead land, ask what internet service is available there now." },
      { kind: "h2", text: "Cell service" },
      { kind: "p", text: "We could not find a source we trust that says which carrier works best on Molokaʻi. Online comparisons disagree with each other. The reliable test is simple: check each carrier's coverage map for the address, then stand on the property with your own phone." },
      { kind: "h2", text: "A short checklist" },
      { kind: "list", items: [
          "Is the home on utility power, solar, or both?",
          "Who supplies water to this exact address, and is there a meter?",
          "Will the internet provider confirm service at this address in writing?",
          "How many bars do you get on your own phone, inside and outside?",
          "For a condo: which of these does the association fee already include?",
        ] },
      { kind: "p", text: "We help buyers get these answers before they are committed. Call Dayna and the team at 808.553.8335 and tell us which property you are looking at." },
      { kind: "link", text: "To see what is on the market now:", label: "Molokaʻi homes for sale", href: "/molokai-homes-for-sale" },
    ],
  },

  {
    slug: "kawela-plantation-molokai",
    title: "Kawela: Molokai Homes for Sale",
    h1: "Kawela Plantation: Molokaʻi Homes and Land for Sale",
    metaDescription:
      "Kawela Plantation is two-acre hillside lots just east of Kaunakakai, looking out over the reef. What owners share, and what to ask before you buy there.",
    eyebrow: "Island guide",
    excerpt:
      "Two-acre lots on the hillside just east of town, all looking out over the reef. Here is what owners share and what to ask before you buy.",
    published: "2027-01-01",
    hero: "/images/maps/kawela-view.jpg",
    heroAlt:
      "View from the Kawela hillside on Molokaʻi, with dry grass and low brush in front, a line of trees at the shore, and the channel and neighboring islands beyond",
    body: [
      { kind: "p", text: "If you have been looking at Molokaʻi homes for sale or land with a view, Kawela Plantation will keep coming up. It is the hillside just east of Kaunakakai, and it is one of the places on the island where people buy a lot and build." },
      { kind: "p", text: "We know it from the inside. Dayna bought land at Kawela in 1990 and built her family's homes there in 1994. This guide covers what the place is like, what owners share, and the questions to settle before you write an offer. We do not quote prices here, because they change." },
      { kind: "h2", text: "Where it is" },
      { kind: "p", text: "Kawela Plantation rises off Kamehameha V Highway, on the uphill side, a short way east of town. The lots are about two acres each, and they look out over the reef and across the channel toward Lānaʻi. From some of them you can see Maui as well." },
      { kind: "p", text: "It was laid out in three units, and the roads are the easiest way to tell where a lot sits. Look for Onioni Drive, Kupaia Place, Uluanui Road and Makanui Road. Listings there usually carry a Kaunakakai address, so the word Kawela may only show up in the description." },
      { kind: "link", text: "See the plat map and a view from the lots:", label: "Molokaʻi maps and aerials", href: "/maps" },
      { kind: "h2", text: "What it is like" },
      { kind: "p", text: "Quiet, open and residential. You are close enough to Kaunakakai for daily life and far enough up the hill for the view to open. In the winter months, owners watch for humpback whales in the channel." },
      { kind: "p", text: "Two lots on the same road can feel different. One catches the trade winds and the next is tucked out of them. One is fairly level and another falls away. That is why we tell people to stand on the lot, not just look at the map." },
      { kind: "pull", text: "Go once in the morning and once late in the day. The light, the wind and the view all change." },
      { kind: "h2", text: "What owners share" },
      { kind: "p", text: "Kawela Plantation has an owners' association, and that is a real part of what you are buying. Our listings there describe three things owners share:" },
      { kind: "list", items: [
          "A private oceanfront park for owners.",
          "Thousands of acres of common land above the lots, used for hiking and hunting under the association's rules.",
          "A private water system that serves the lots.",
        ] },
      { kind: "p", text: "Shared things come with shared costs and shared rules. Ask for the association documents, the current dues and the rules for the park and the common land. Read them before your inspection period ends." },
      { kind: "h2", text: "What tends to be for sale" },
      { kind: "p", text: "When we wrote this in January 2027, most of our Kawela Plantation listings were vacant lots, along with a home. That is a snapshot, not a promise. What is listed when you read this will be different." },
      { kind: "p", text: "So decide early which search you are on. A finished home lets you see exactly what you are getting. A lot lets you choose the ground and the view, but you take on the building, the timeline and the questions below." },
      { kind: "link", text: "See everything listed on the island now:", label: "Molokaʻi listings", href: "/listings" },
      { kind: "h2", text: "Ask about water first" },
      { kind: "p", text: "Water here comes from the plantation's own system, not the county's. Ask whether this exact lot has a meter in the ground today, what it costs to connect if it does not, and what the monthly bill looks like. A neighbor's meter tells you nothing about yours." },
      { kind: "p", text: "If you hope to farm or plant an orchard, ask how much water a lot may use and whether there are limits in a dry spell." },
      { kind: "link", text: "For the water question across the island, read:", label: "Water for land on Molokaʻi", href: "/blog/water-for-land-on-molokai" },
      { kind: "h2", text: "Ask what you can build" },
      { kind: "p", text: "Our listings at Kawela describe the lots as agricultural land. What that allows on a given parcel is a question for two offices. The County of Maui Planning Department can tell you about zoning and permits. The association can tell you about its own rules, which may be stricter." },
      { kind: "list", items: [
          "How many dwellings are allowed on this lot, and what else may be built?",
          "Does the association have to approve the plans?",
          "Has anything already been approved or built here, and is the paperwork on file?",
          "How will the home handle wastewater?",
          "Is power at the street, and what would it take to bring it to the house site?",
        ] },
      { kind: "h2", text: "Walk the ground" },
      { kind: "p", text: "These are hillside lots, so look at the slope before you fall for the view. Ask where a driveway could go, where the level ground is, and where water runs in a heavy rain. Look for boulders. They can make a handsome garden, and they can also make a foundation more work." },
      { kind: "link", text: "For land anywhere on the island, start here:", label: "Buying land on Molokaʻi", href: "/blog/buying-land-on-molokai" },
      { kind: "h2", text: "Who Kawela suits" },
      { kind: "p", text: "It tends to suit people who want room, a wide ocean view and town close by. It is a harder fit if you want to walk to the store, step onto a beach from your door, or have no yard to look after. For those, look at homes in town or an oceanfront condo." },
      { kind: "link", text: "To weigh the areas side by side, read:", label: "Where to live on Molokaʻi", href: "/blog/where-to-live-on-molokai" },
      { kind: "h2", text: "Talk to someone who has done it" },
      { kind: "p", text: "Dayna has answered these questions for her own family, on her own lot. Call 808.553.8335 and tell us whether you want a home or a place to build one, and we will tell you what is for sale at Kawela now." },
      { kind: "link", text: "Browse land across the island:", label: "Molokaʻi land for sale", href: "/molokai-land-for-sale" },
    ],
  },

  {
    slug: "molokai-east-end-homes-for-sale",
    title: "Molokai East End Homes for Sale",
    h1: "Homes for Sale on Molokaʻi's East End: What to Know First",
    metaDescription:
      "Looking at homes for sale on Molokaʻi's East End? What Manaʻe is like, why listings say Kaunakakai, and what to ask about water, flood zones and permits.",
    eyebrow: "Island guide",
    excerpt:
      "The East End is the green, rainy, quiet side of Molokaʻi. Here is what it is like to buy there and what to ask before you do.",
    published: "2026-12-25",
    hero: "/images/maps/wavecrest-aerial.jpg",
    heroAlt:
      "Aerial view of the Wavecrest condominiums on Molokaʻi's East End, long buildings with teal roofs on a green lawn at the water's edge, with trees behind",
    body: [
      { kind: "p", text: "Most people start a search for Molokaʻi homes for sale in Kaunakakai or out west. The East End, called Manaʻe, is the part they often hear about later, and it is not like either one. This guide covers what the area is like, how to find its listings, and the questions to settle before you write an offer." },
      { kind: "p", text: "We do not quote prices here, because they change. For what is for sale today, use the listings or ask us." },
      { kind: "h2", text: "What the East End is like" },
      { kind: "p", text: "East of Kawela the highway narrows and the rain arrives. Manaʻe is the lush side of the island: taro, fishponds along the shoreline, and a road that winds through green valleys all the way out to Hālawa." },
      { kind: "p", text: "It is quiet, and it is a real drive to town. Kaunakakai has the island's main shops and its only hospital, so think about how often you would make that trip. For some buyers the distance is the drawback. For others it is the whole reason to look here." },
      { kind: "pull", text: "Drive the road to town and back before you decide. Do it once in the rain." },
      { kind: "h2", text: "Why the listing says Kaunakakai" },
      { kind: "p", text: "This one confuses people who search from far away. Many East End homes carry a Kaunakakai mailing address, even when they are well outside of town. If you filter by town alone, a home on the East End and a home a few blocks from the wharf can look like neighbors." },
      { kind: "p", text: "Look at the street address and the map instead. Kamehameha V Highway runs from Kaunakakai out along the east side, so on that road the house number matters. Place names in the description help too. Watch for Ualapuʻe, Pūkoʻo, Mapulehu and Wavecrest." },
      { kind: "link", text: "See everything listed on the island now:", label: "Molokaʻi listings", href: "/listings" },
      { kind: "h2", text: "What tends to be for sale" },
      { kind: "p", text: "When we wrote this in December 2026, our East End listings were a mix. There was a farm-style home on nearly an acre, a smaller updated home on a gated drive, and a level lot of about half an acre with agricultural zoning. That is a snapshot, not a promise. What is listed when you read this will be different." },
      { kind: "p", text: "Condos are possible here as well. Wavecrest is the East End's oceanfront condominium community, with garden grounds right on the water. If you like the idea of this side of the island but do not want land to look after, start there." },
      { kind: "link", text: "To compare it with the other complexes, read:", label: "Molokaʻi's condo communities, explained", href: "/blog/molokai-condo-communities" },
      { kind: "h2", text: "Ask about flood zones" },
      { kind: "p", text: "The East End road follows the shore, and at least one lot we list there is in a flood zone. Check the exact address. FEMA's Flood Map Service Center and the state's DLNR map viewer both let you type an address in. Then ask your insurer and your lender what that zone means for your cost." },
      { kind: "h2", text: "Ask if it is in the Special Management Area" },
      { kind: "p", text: "The Special Management Area, or SMA, is a zone along the shoreline where the state set special controls on development. Some East End parcels are inside it. The state says an SMA permit is the first permit required for development within that area, and on this island the Molokaʻi Planning Commission is the authority for it." },
      { kind: "p", text: "That matters most if you plan to build, add on or finish a project someone else started. Ask the County of Maui Planning Department whether the parcel is in the SMA and what your plans would need. Do it before your inspection period ends, not after closing." },
      { kind: "h2", text: "Ask about water, wastewater and power" },
      { kind: "list", items: [
          "Who supplies the water, and is there a meter on this parcel today? Do not go by the neighbor's answer.",
          "How does the home handle wastewater? If there is a cesspool, ask what upgrading it would involve.",
          "Is electricity at the house or the lot line, or would it have to be brought in?",
          "How is the road in, and who looks after it?",
        ] },
      { kind: "link", text: "For the water question in detail, read:", label: "Water for land on Molokaʻi", href: "/blog/water-for-land-on-molokai" },
      { kind: "h2", text: "Ask about every building on the property" },
      { kind: "p", text: "Rural properties sometimes come with more than one structure. A second building can be a real plus, or it can be a project that still needs permits and work. Ask which buildings are permitted, for what use, and get the answer in writing. A good inspector can tell you about condition, but the county is the one to ask about permits." },
      { kind: "link", text: "Here is what to ask an inspector:", label: "What a Molokaʻi home inspection looks at", href: "/blog/molokai-home-inspection-checklist" },
      { kind: "h2", text: "Who the East End suits" },
      { kind: "p", text: "It tends to suit people who want green and quiet, room for a garden or fruit trees, and fewer reasons to be in town every day. It is a harder fit if you want to walk to the store, or if dry, sunny weather is the point of moving. For that, look at the West End." },
      { kind: "link", text: "To weigh the areas side by side, read:", label: "Where to live on Molokaʻi", href: "/blog/where-to-live-on-molokai" },
      { kind: "h2", text: "See it before you choose" },
      { kind: "p", text: "Photos do not show you the road, the rain or the drive. Set aside a full day for this side of the island, go all the way out to Hālawa, and stop at the places you are considering on the way back." },
      { kind: "p", text: "Dayna has been on Molokaʻi for over thirty years, and our office works the whole island, including the east end road. Call 808.553.8335, tell us what you picture, and we will tell you what is for sale out there now." },
      { kind: "link", text: "Browse homes across the island:", label: "Molokaʻi homes for sale", href: "/molokai-homes-for-sale" },
    ],
  },

  {
    slug: "buying-molokai-property-from-the-mainland",
    title: "Buying Molokaʻi From the Mainland",
    h1: "Buying Molokaʻi Property From the Mainland",
    metaDescription:
      "You can buy on Molokaʻi without being here at closing. How Hawaiʻi escrow, signing from afar, inspections, the seller disclosure and wire safety work.",
    eyebrow: "Buying on Molokaʻi",
    excerpt:
      "You can buy on Molokaʻi without being here on closing day. Here is how escrow, signing, inspections and wire safety work.",
    published: "2026-12-20",
    hero: "/images/molokai-bay.jpg",
    heroAlt:
      "A green Molokaʻi valley opening onto a curved beach and bay, with a steep headland and deep blue ocean beyond",
    body: [
      { kind: "p", text: "Many people who buy on Molokaʻi live somewhere else when the deal closes. That is normal in Hawaiʻi. This post is only about the paperwork when you cannot be here." },
      { kind: "p", text: "It is built from public sources we read in December 2026. It is not legal or tax advice, and your escrow officer has the final word on how your closing works." },
      { kind: "h2", text: "Hawaiʻi uses escrow" },
      { kind: "p", text: "Hawaiʻi is an escrow state, not an attorney-closing state. A neutral escrow company holds the money and the papers until everything is done." },
      { kind: "h2", text: "Signing from a distance" },
      { kind: "p", text: "Your escrow officer sends the documents to you. You sign them, have them notarized where you live, and return them to escrow before the deadline. Ask your escrow officer exactly how they want the signed originals sent, and how early." },
      { kind: "h2", text: "Plan around the closing clock" },
      { kind: "p", text: "A Hawaiʻi closing happens two full business days after escrow receives the buyer's final funds. That means wiring early, not on the last day." },
      { kind: "h2", text: "Wire fraud is real" },
      { kind: "pull", text: "Call your escrow company at a number you found yourself before you send a wire." },
      { kind: "p", text: "Criminals send fake wire instructions that look like they came from escrow. Never trust new instructions in an email. Look up the escrow company's phone number on your own, call, and confirm the instructions out loud." },
      { kind: "h2", text: "Inspections when you are not here" },
      { kind: "p", text: "Hawaiʻi does not license home inspectors, so ask each one for credentials, such as ASHI or InterNACHI, and for references. Some inspectors cover Molokaʻi from Maui or Oʻahu. Ask whether they travel here and what they charge before you write your offer, because your inspection window is short." },
      { kind: "p", text: "That window is whatever is filled in on the purchase contract. Hawaiʻi contracts commonly use about 7 to 14 days, but yours is the number on your contract. Missing the deadline can put your earnest money at risk." },
      { kind: "h2", text: "The seller's disclosure" },
      { kind: "p", text: "By law the seller must give you a disclosure statement within 10 days after the contract is accepted. After you receive it, you have 15 days to decide whether to cancel." },
      { kind: "h2", text: "Title and recording" },
      { kind: "p", text: "A title company searches the property's records and issues a preliminary title report. The seller commonly pays for the owner's policy and the buyer for the lender's policy, but the contract can change that. Ask what is usual on Molokaʻi and what your contract says." },
      { kind: "p", text: "The state also charges a fee to record each document. We are not printing the amounts here, because they can change. Your escrow officer will list them." },
      { kind: "h2", text: "If the seller lives out of state" },
      { kind: "p", text: "A seller who is not a Hawaiʻi resident may have state tax withheld at closing. That is the seller's matter, but it is why escrow may ask a seller for tax forms." },
      { kind: "p", text: "Talk to Dayna before you write an offer from afar. She can line up an inspector, introduce an escrow company, and walk you through the contract. Call 808.553.8335." },
      { kind: "link", text: "For the trip itself, read:", label: "House-hunting trip to Molokaʻi", href: "/blog/house-hunting-trip-to-molokai" },
    ],
  },

  {
    slug: "molokai-home-inspection-checklist",
    title: "Molokaʻi Home Inspection Guide",
    h1: "What a Molokaʻi Home Inspection Looks At",
    metaDescription:
      "Buying a Molokaʻi home? What to ask an inspector to check: termites, roof, wastewater or cesspool, water supply and flood zone, plus how to find an inspector.",
    eyebrow: "Buying on Molokaʻi",
    excerpt:
      "A Molokaʻi inspection is more than a walk through the rooms. Here are the items worth asking about, from termites to flood zones.",
    published: "2026-12-20",
    hero: "/images/kamehameha-2452.jpg",
    heroAlt:
      "Covered wooden deck of an oceanfront Molokaʻi home with a teak table and chairs, white railing and a palm leaning over a calm sea",
    body: [
      { kind: "p", text: "A home inspection is your chance to learn what is wrong with a house before it is yours. On Molokaʻi, some of the items are different from a mainland checklist. This guide lists what to ask about." },
      { kind: "p", text: "It is built from public sources we read in December 2026. It is not an inspection and it cannot judge any property. Only a qualified inspector can do that." },
      { kind: "h2", text: "Finding an inspector" },
      { kind: "p", text: "Hawaiʻi does not license home inspectors. Ask for credentials, such as ASHI or InterNACHI membership, and for references. Some inspectors cover Molokaʻi from Maui or Oʻahu. Ask each one whether they come here and what they charge, before you write your offer." },
      { kind: "h2", text: "Termites" },
      { kind: "p", text: "Sources describe two main kinds in Hawaiʻi: drywood termites and ground, or subterranean, termites. Inspectors look for frass, the small droppings drywood termites leave, and for mud tubes, a sign of subterranean termites. They also look for damage in places you cannot see, such as attic framing and behind shower walls. The state sets minimum standards for how a termite inspection is done in its administrative rules." },
      { kind: "h2", text: "The roof" },
      { kind: "p", text: "Ask the inspector to look at the roof covering, the flashing, the gutters and the ceilings below for signs of leaks. Ask the seller how old the roof is and whether any repairs were done. We are not putting a lifespan on any roof type here, because it depends on the house." },
      { kind: "h2", text: "Wastewater: sewer, septic or cesspool" },
      { kind: "p", text: "Find out how the house handles wastewater. Hawaiʻi law, as the statute now reads, requires cesspools to be upgraded, converted or connected before January 1, 2050. The Department of Health says a licensed engineer completes a cesspool card where a cesspool exists. Lawmakers have considered bills that would change the dates, so check current law with the Department of Health." },
      { kind: "p", text: "If there is a cesspool, ask the seller what is known about it, and ask a qualified professional what upgrading would involve. Get that answer before your inspection period ends." },
      { kind: "h2", text: "Water supply" },
      { kind: "p", text: "Ask who supplies the water. If the house runs on rain catchment, the Department of Health says individual catchment systems are not regulated by the department, and it recommends testing the water. Ask when it was last tested, and look at the tank and the filters." },
      { kind: "link", text: "More on water supply here:", label: "Water meters and land on Molokaʻi", href: "/blog/water-for-land-on-molokai" },
      { kind: "h2", text: "Flood zone" },
      { kind: "p", text: "Flood zones come from FEMA maps. FEMA's Flood Map Service Center and the state's DLNR map viewer let you type in an address. Kaunakakai has both coastal and stream flood areas on the maps, which were updated for Molokaʻi in November 2015. Check the exact address, and ask your insurer what a flood zone means for your cost and for your lender." },
      { kind: "h2", text: "Your timeline" },
      { kind: "p", text: "Your inspection period is whatever the contract says. The seller must give a disclosure statement within 10 days after the contract is accepted, and you then have 15 days to decide whether to cancel. Plan the inspector's visit early in that period." },
      { kind: "pull", text: "A short inspection window and an inspector who has to fly over do not mix. Book early." },
      { kind: "p", text: "We can help you line up an inspector, read the report and decide what to ask the seller for. Call Dayna and the team at 808.553.8335." },
      { kind: "link", text: "To see the whole process in order:", label: "Buying a house on Molokaʻi", href: "/blog/buying-a-house-on-molokai" },
    ],
  },

  {
    slug: "molokai-property-tax-home-exemption",
    title: "Molokaʻi Property Tax Basics",
    h1: "Property Tax on Molokaʻi: The Home Exemption in Plain English",
    metaDescription:
      "Molokaʻi is in Maui County, so the county sets your property taxes. How the home exemption works, what owner-occupied means, and the dates to remember.",
    eyebrow: "Buying on Molokaʻi",
    excerpt:
      "Molokaʻi is in Maui County, so Maui County sets your property tax. Here is how the home exemption works and which dates matter.",
    published: "2026-12-20",
    hero: "/images/molokai-pool.jpg",
    heroAlt:
      "A swimming pool at a Molokaʻi hillside home, with a wide view over the ocean toward a distant island",
    body: [
      { kind: "p", text: "Molokaʻi property is taxed by the County of Maui. The Molokaʻi assessment office is at 100 Ainoa Street in Kaunakakai, and its phone number is (808) 553-3221." },
      { kind: "p", text: "This is a plain starting guide, built from county pages we read in December 2026. It prints no tax rates, because rates change every year. Check current rates and forms with the county before you rely on any number." },
      { kind: "h2", text: "How the county sets your bill" },
      { kind: "p", text: "Each year the county assesses your property at its market value. For the 2026 assessment year, the county used arm's length sales recorded through June 30, 2025. The County Council then sets tax rates for each class of property. The class matters. Maui County lists classes such as owner-occupied, non-owner-occupied, long-term rental, agricultural and commercial." },
      { kind: "h2", text: "What owner-occupied means" },
      { kind: "p", text: "The county defines it as property you own and live in as your principal home, with a home exemption filed and granted. Owner-occupied property is taxed in its own class. Properties with a short-term rental or bed and breakfast permit cannot qualify for the home exemption." },
      { kind: "h2", text: "The dates that matter" },
      { kind: "p", text: "These come from the county's Dates to Remember page:" },
      { kind: "list", items: [
          "September 30: deadline for late filing of the Home Exemption or Long Term Rental Exemption.",
          "December 31: deadline for filing exemption claims and ownership documents.",
          "December 31: deadline for Circuit Breaker applications for the next fiscal year.",
          "January 1: assessed values are set for the next tax year.",
          "March 15: assessment notices are mailed. April 9 is the deadline to file an appeal.",
          "July 1: the tax year starts. Bills come in two halves, due August 20 and February 20.",
        ] },
      { kind: "h2", text: "The Circuit Breaker credit" },
      { kind: "p", text: "This is a credit for owners who already have the home exemption. You may be eligible if you held the exemption in at least 5 of the last 6 tax years and your property tax is more than 2.0 percent of your gross income. You apply every year, between August 1 and December 31, with IRS transcripts." },
      { kind: "h2", text: "If you are buying a home to live in" },
      { kind: "p", text: "The exemption has to be claimed on the county's schedule, and the rules say it must be met every year. If you are buying a home to live in, ask your agent or the Molokaʻi assessment office when to file so you do not miss a date." },
      { kind: "pull", text: "Ask when to file before you close, not after." },
      { kind: "p", text: "We cannot give tax advice, but we can tell you which questions to bring to the county and to your tax professional. Call Dayna and the team at 808.553.8335." },
      { kind: "link", text: "For the whole buying process, read:", label: "Buying a house on Molokaʻi", href: "/blog/buying-a-house-on-molokai" },
    ],
  },

  {
    slug: "kaunakakai-town-homes",
    title: "Homes in Kaunakakai Town",
    h1: "Living in Kaunakakai: What to Know Before You Buy a Town Home",
    metaDescription:
      "Thinking of a home in Kaunakakai, Molokaʻi's main town? What the setting offers, what to check on flood zones and water, and how to see what is for sale.",
    eyebrow: "Island guide",
    excerpt:
      "Kaunakakai is the island's main town and harbor. Here is what the setting is like and what to check before you buy a home there.",
    published: "2026-12-20",
    hero: "/images/intro-aerial.jpg",
    heroAlt:
      "Aerial view at dusk of a Molokaʻi shoreline town with a long wharf, calm water and a broad hillside behind",
    body: [
      { kind: "p", text: "Kaunakakai is the island's main town and harbor. It is where the shops, the wharf and most of the island's services are, and where many buyers who want everyday life close at hand end up looking first." },
      { kind: "p", text: "This guide does not quote prices or sizes, because we do not publish a market number we cannot source. For what is for sale right now, ask us or use the listings." },
      { kind: "h2", text: "What the town offers" },
      { kind: "p", text: "Kaunakakai has a main street of shops and a long wharf, with calm water inside the reef. Ala Malama Avenue is the main street, and the island's Friendly Market is there. Most of Molokaʻi's real estate sits along this south-shore stretch, from in-town homes on quiet streets to the oceanfront condominiums at Molokai Shores. If you want to walk to the store and be in the water five minutes later, this is your side of the island." },
      { kind: "h2", text: "Services close by" },
      { kind: "list", items: [
          "Molokai General Hospital is in Kaunakakai, at 280 Home Olu Place. It is the island's only hospital.",
          "Kaunakakai Elementary is at 30 Ailoa Street.",
          "The Maui County Molokaʻi assessment office is at 100 Ainoa Street.",
          "Our own office is on Kamehameha V Highway, in town.",
        ] },
      { kind: "h2", text: "Check the flood zone" },
      { kind: "p", text: "Kaunakakai has both a coastal flood area and a flood area along its stream on the FEMA maps, which were updated for Molokaʻi in November 2015. Type the exact address into FEMA's Flood Map Service Center or the state's DLNR map viewer. Then ask your insurer and lender what the zone means for you." },
      { kind: "h2", text: "Ask about water and wastewater" },
      { kind: "p", text: "The county runs public water service in the Kaunakakai area. Still ask who supplies the water to the exact home and whether the meter is active. Ask how the house handles wastewater too, since that is part of any inspection." },
      { kind: "link", text: "See what to ask an inspector:", label: "What a Molokaʻi home inspection looks at", href: "/blog/molokai-home-inspection-checklist" },
      { kind: "h2", text: "Town or somewhere else?" },
      { kind: "p", text: "Town living on Molokaʻi means a short drive to nearly everything. It does not mean the quiet of Kawela's hillside, the cool air upcountry or the dry golden West End. The right place depends on how you want your days to go." },
      { kind: "link", text: "To compare the parts of the island, read:", label: "Where to live on Molokaʻi", href: "/blog/where-to-live-on-molokai" },
      { kind: "p", text: "If you want a home in or near Kaunakakai, tell Dayna and the team what you are looking for at 808.553.8335. We will tell you what is for sale and what is coming up." },
      { kind: "link", text: "Browse what is listed now:", label: "Molokaʻi homes for sale", href: "/molokai-homes-for-sale" },
    ],
  },

  {
    slug: "daily-life-on-molokai-for-new-owners",
    title: "Daily Life for New Molokaʻi Owners",
    h1: "Daily Life on Molokaʻi: Groceries, Health Care and Schools",
    metaDescription:
      "Moving to Molokaʻi? Where people buy groceries, where the island's hospital is, which public schools serve the island, and what to confirm before you move.",
    eyebrow: "Moving to Molokaʻi",
    excerpt:
      "Before you buy a home here, it helps to know how the basics work. Here are groceries, health care and public schools on Molokaʻi.",
    published: "2026-12-20",
    hero: "/images/molokai-cliffs.jpg",
    heroAlt:
      "Steep green sea cliffs on Molokaʻi's north shore dropping to dark blue water, with a small sea stack offshore",
    body: [
      { kind: "p", text: "Buying a home is one decision. Living here day to day is another. Here is how three basics work on Molokaʻi, so there are no surprises after you close." },
      { kind: "p", text: "This guide lists names and places from public sources we read in December 2026. It does not rate any of them. Hours, services and school boundaries change, so confirm each before you rely on it." },
      { kind: "h2", text: "Groceries" },
      { kind: "p", text: "Kaunakakai is where most people shop. Visit Molokai's directory of grocery stores lists Friendly Market (90 Ala Malama Avenue), Misaki's and Molokai Minimart (35 Mohala Street). Hours change, so call ahead. Because nearly everything arrives by barge, ask neighbors how they stock up and how they handle weather delays." },
      { kind: "link", text: "To see how the barge works for a move, read:", label: "Moving to Molokaʻi by barge", href: "/blog/moving-to-molokai-by-barge" },
      { kind: "h2", text: "Health care" },
      { kind: "p", text: "Molokai General Hospital, at 280 Home Olu Place in Kaunakakai, is the island's only hospital. If you have ongoing medical needs, ask your own doctors and your insurer how care would work for you here before you commit. We cannot answer that for you, and we would not guess." },
      { kind: "h2", text: "Public schools" },
      { kind: "p", text: "The Hawaiʻi Department of Education lists these public schools on the island: Molokaʻi High (in Hoʻolehua), Molokaʻi Middle, Kaunakakai Elementary (pre-kindergarten to grade 6, at 30 Ailoa Street), Kilohana Elementary, Kualapuʻu Elementary and Maunaloa Elementary. We are not printing enrollment numbers or ratings, because they differ from site to site." },
      { kind: "p", text: "If schools matter to your decision, contact the Department of Education about which school serves the exact address, and visit if you can." },
      { kind: "h2", text: "Where you live changes the routine" },
      { kind: "p", text: "A home in Kaunakakai puts the store, the hospital and an elementary school close. A home on the West End or up in Kawela means more driving. That is not good or bad, it is just a tradeoff worth deciding on purpose." },
      { kind: "pull", text: "Drive your daily errands before you decide where to buy." },
      { kind: "p", text: "Dayna has lived on Molokaʻi for over thirty years and raised two sons here. Call her and the team at 808.553.8335, and tell us how you want your days to go. We will match that to the homes and condos for sale." },
      { kind: "link", text: "To compare the parts of the island, read:", label: "Where to live on Molokaʻi", href: "/blog/where-to-live-on-molokai" },
    ],
  },

  {
    slug: "west-end-condos-kepuhi-ke-nani-kai-paniolo-hale",
    title: "West End Condos on Molokaʻi",
    h1: "West End Condos: Kepuhi, Ke Nani Kai and Paniolo Hale",
    metaDescription:
      "Comparing Molokaʻi West End condos? What sets Kepuhi Beach Resort, Ke Nani Kai and Paniolo Hale apart, and what to ask about fees, rules and documents.",
    eyebrow: "Condos",
    excerpt:
      "Three West End condo communities come up again and again. Here is how they differ and what to ask before you buy in any of them.",
    published: "2026-12-20",
    hero: "/images/ke-nani-kai.jpg",
    heroAlt:
      "Tall palms on a green lawn at Ke Nani Kai, with a sandy beach and ocean in the distance on Molokaʻi's West End",
    body: [
      { kind: "p", text: "The West End is the dry, golden end of Molokaʻi, with quiet roads, long beaches and big sunsets. Three condo communities near Kepuhi Beach tend to come up first: Kepuhi Beach Resort, Ke Nani Kai and Paniolo Hale. They are not the same, and the buyer who loves one may not love another." },
      { kind: "p", text: "This guide does not print prices or fees, because they change and listing sites disagree. Ask us for the current numbers on any unit." },
      { kind: "h2", text: "Kepuhi Beach Resort" },
      { kind: "p", text: "Right where the West End shoreline meets the greens. Listings may call it West Molokai Resort or Kaluakoi Resort, and it is all the same place. One listing site describes its condos as about 100 yards from the ocean. Dayna rents her own condo here, which is a good way to try the area before you buy." },
      { kind: "link", text: "See her place for a stay:", label: "Vacation rental at Kepuhi", href: "/vacation-rentals" },
      { kind: "h2", text: "Ke Nani Kai" },
      { kind: "p", text: "Ke Nani Kai sits above the shoreline in open lawn and palms, a short walk from Kepuhi Beach. A listing we checked described two-bedroom, two-bath units with a pool and tennis. Details vary by unit, so confirm for the one you are considering. It is the resort-style side of island living: space, sunsets and the beach nearby." },
      { kind: "h2", text: "Paniolo Hale" },
      { kind: "p", text: "Paniolo Hale is townhomes nestled in the trees, with a quieter, more tucked-away feel than its neighbors. People who like it tend to like it very specifically. Listings give different numbers for its fees and units, so we will not print any. Ask for the association's own documents." },
      { kind: "h2", text: "What to ask before you buy a condo" },
      { kind: "list", items: [
          "What does the association fee cover? Some listings say a complex's fee includes utilities such as water, sewer, garbage or electricity. Get the fee breakdown in writing for your unit.",
          "Are the dues current, and are any special assessments planned or underway?",
          "What do the governing documents say about renting a unit, short term or long term?",
          "Who manages the association, and can you read recent meeting minutes and the budget?",
          "What does the association insure, and what must you insure yourself?",
          "What utilities, internet and cell service does the unit have?",
        ] },
      { kind: "pull", text: "The listing is not the rulebook. Read the association's documents." },
      { kind: "h2", text: "The West End is a drive" },
      { kind: "p", text: "The West End is a genuine trip to the grocery store and the hospital in Kaunakakai. For some buyers that is the whole point. Drive it once, both ways, before you decide." },
      { kind: "link", text: "For the full comparison of every condo community, read:", label: "Molokaʻi's condo communities, explained", href: "/blog/molokai-condo-communities" },
      { kind: "p", text: "Dayna and the team know these complexes. Call 808.553.8335, tell us what matters to you, and we will narrow the list to units worth a visit." },
      { kind: "link", text: "To see what is for sale now:", label: "Molokaʻi condos for sale", href: "/molokai-condos-for-sale" },
    ],
  },
];

/** Newest first. Sorted once at module load, not per request. */
export const POSTS: readonly Post[] = [...POSTS_RAW].sort((a, b) =>
  b.published.localeCompare(a.published),
);

export function getPost(slug: string): Post | undefined {
  return POSTS.find((p) => p.slug === slug);
}

/**
 * Reading time, computed rather than stored so it can never drift out of sync
 * with an edited body. 200 wpm, rounded up, floored at 1.
 */
export function readMinutes(post: Post): number {
  const words = post.body.reduce((n, block) => {
    const text = block.kind === "list" ? block.items.join(" ") : block.text;
    return n + text.trim().split(/\s+/).length;
  }, 0);
  return Math.max(1, Math.round(words / 200));
}

/** "August 25, 2026" - parsed as UTC so the date never slips a day by timezone. */
export function formatDate(iso: string): string {
  return new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  });
}

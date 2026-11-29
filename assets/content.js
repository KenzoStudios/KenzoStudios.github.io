/* ============================================================
   CONTENT. Edit this file to update the whole site.
   - Leave a link empty ("") to hide it.
   - Add a project by adding an object to PROJECTS with a matching `section`.
     Newest first is a good habit: the homepage shows the first three of each
     section, and a "View more" tile opens that section's own page.
   - File paths (cover, shots, href) are relative to the site root,
     e.g. "games/echo/play.html". They work from every page.
   - Sections always show in alphabetical order.
   ============================================================ */
const SITE = {
  github: "https://github.com/KenzoStudios",
  linkedin: "https://www.linkedin.com/in/oscar-mb/",
  email: ""       // e.g. "hello@yourdomain.com"
};

const SECTIONS = [
  { id: "agents",        name: "Agents",        blurb: "AI agents built with Claude Code, each with its source.", soon: "First agents land soon, each with a link to the code." },
  { id: "applications",  name: "Applications",  blurb: "Desktop apps for Mac and Windows, with downloads.", soon: "Desktop apps are on their way, each with a download.", alias: "apps" },
  { id: "games",         name: "Games",         blurb: "Games that run in the browser. No download, no install.", soon: "More games are in production." },
  { id: "presentations", name: "Presentations", blurb: "Decks and talks you can page through in the browser.", soon: "Decks and talks are on their way." },
  { id: "skills",        name: "Skills",        blurb: "Claude skills written to automate design, writing and research work.", soon: "Skills are being written up with examples of what each one produces." },
  { id: "websites",      name: "Websites",      blurb: "Sites in HTML, CSS and JavaScript. Each one opens as a live page.", soon: "Sample websites are on their way, each one a live page you can click through." }
];

const PROJECTS = [
  {
    id: "revolut-commerce-network", section: "presentations",
    title: "Revolut Commerce Network", subtitle: "From super-app to financial operating system",
    summary: "A 48-slide strategy deck on how Revolut could turn 80 million consumers and 0.8 million businesses into one closed-loop commerce network by 2031, built from a 21-page strategic report.",
    body: "Revolut has won the race for customers but not yet the relationship. This deck makes the case for the Revolut Commerce Network, 2027-2031: swapping an advantage rivals can copy (product breadth) for one they cannot easily copy (network effects), so that every Revolut business is paid by, pays and employs Revolut consumers on Revolut's own ledger. It runs from diagnosis (growth, peers, valuation, capabilities) through six strategic options scored against the same criteria, to a five-part recommendation with a flywheel, a base case adding about £1.57bn of annual revenue by 2031, a £1.5bn programme that breaks even around 2029, a risk register, a pre-mortem and a sequenced implementation plan. The deck is built from the strategic report, which is available below as a PDF.",
    tags: ["Deck", "Strategy", "Fintech", "HTML"],
    cover: "presentations/revolut-commerce-network/shots/title.webp",
    shots: [
      { src: "presentations/revolut-commerce-network/shots/title.webp", alt: "Title slide: From super-app to financial operating system, with 2025 revenue, profit, customers and valuation", cap: "From super-app to financial operating system." },
      { src: "presentations/revolut-commerce-network/shots/revenue.webp", alt: "Slide: revenue compounded 63% a year to £4.5bn while net margin rose from 4% to 29%", cap: "Revenue grew 63% a year to £4.5bn." },
      { src: "presentations/revolut-commerce-network/shots/peers.webp", alt: "Slide comparing Revolut with peers on revenue per customer and loans as a share of balances", cap: "Most profitable against peers, but the least earned per customer." },
      { src: "presentations/revolut-commerce-network/shots/valuation.webp", alt: "Slide: Revolut is priced like a platform but still earns like a bank", cap: "Priced like a platform, earning like a bank." },
      { src: "presentations/revolut-commerce-network/shots/thesis.webp", alt: "Statement slide: every Revolut business should be paid by, pay, and employ Revolut consumers on Revolut's own ledger", cap: "The recommendation in one sentence." },
      { src: "presentations/revolut-commerce-network/shots/flywheel.webp", alt: "Slide showing a six-step flywheel with payroll closing the circle between the two sides", cap: "The flywheel: six reinforcing steps." },
      { src: "presentations/revolut-commerce-network/shots/base-case.webp", alt: "Slide: in the base case the network adds £1.57bn of annual revenue by 2031", cap: "The base case: +£1.57bn of annual revenue by 2031." },
      { src: "presentations/revolut-commerce-network/shots/programme.webp", alt: "Slide: a £1.5bn programme breaks even annually around 2029", cap: "A £1.5bn programme that breaks even around 2029." },
      { src: "presentations/revolut-commerce-network/shots/sequencing.webp", alt: "Slide: the sequencing is the strategy, trust first, then density, then credit, then agents", cap: "Sequencing: trust, density, credit, then agents." }
    ],
    facts: [
      ["Question", "How could Revolut convert its consumer scale into a durable, network-based advantage in business and commerce banking by 2031?"],
      ["Recommendation", "The Revolut Commerce Network: a five-part, closed-loop network across consumers and businesses"],
      ["Covers", "Performance, peers, valuation, capabilities, megatrends, six options, the flywheel, financials, risks, pre-mortem and implementation"],
      ["Format", "48 slides in one self-contained page that runs in the browser"],
      ["Source", "A 21-page strategic report dated 27 November 2026, included as a PDF"]
    ],
    actions: [
      { label: "Open the deck", note: "48 slides. Use the arrow keys, scroll or swipe to move through it.", href: "presentations/revolut-commerce-network/", primary: true },
      { label: "Read the strategic report", note: "The 21-page report the deck is built from, as a PDF.", href: "presentations/revolut-commerce-network/revolut-strategic-report.pdf" }
    ],
    controls: [[["→","Space"],"Next slide"],[["←"],"Previous slide"]]
  },
  {
    id: "website-presentation-hero", section: "skills",
    title: "Website Presentation Hero", subtitle: "Websites that look designed, not generated",
    summary: "A Claude skill that takes a brief to an art-directed website or web presentation, then checks it in a real browser. Watch the deck to see how it works, then download it.",
    body: "WebsitePresentationHero combines five sources into one workflow: Taste Skill and Image-to-Code by Leonxlnx, 84 DESIGN.md analyses of real sites from VoltAgent's awesome-design-md, Vercel's Web Interface Guidelines and Microsoft's playwright-cli. Every job runs the same six moves. It reads the brief and states a one-line Design Read with three dials, gets a visual reference instead of free-designing, plans sections and locks one theme, accent, radius and type pairing, builds to strict hero rules, screenshots the page at desktop, laptop and phone sizes, and finishes with an accessibility audit and a pre-flight that bans the usual AI-design tells. The deck in this panel was made with the skill itself, in its web-presentation mode, and shows the Porsche, Glencore and Massimo Dutti concepts it produced.",
    tags: ["Skill", "Claude", "Web design", "Playwright"],
    cover: "skills/website-presentation-hero/shots/title.webp",
    shots: [
      { src: "skills/website-presentation-hero/shots/title.webp", alt: "Deck title slide: Websites that look designed, not generated, beside screenshots of the Porsche and Glencore concepts", cap: "The deck: a tour of the skill, built with the skill." },
      { src: "skills/website-presentation-hero/shots/tells.webp", alt: "Slide listing banned AI design defaults as struck-through tags", cap: "It names the AI-design defaults and bans them." },
      { src: "skills/website-presentation-hero/shots/sources.webp", alt: "Slide showing the five sources in a bento grid", cap: "Five sources combined into one workflow." },
      { src: "skills/website-presentation-hero/shots/workflow.webp", alt: "Slide with the six moves on a line: read, reference, plan, build, see, audit", cap: "Six moves, always in this order." },
      { src: "skills/website-presentation-hero/shots/design-read.webp", alt: "Slide with a one-line Design Read and three dial values 8, 9 and 2", cap: "A one-line Design Read sets three dials." },
      { src: "skills/website-presentation-hero/shots/hero-rules.webp", alt: "Slide with the hero rules annotated on a real hero screenshot", cap: "The hero rules, shown on a real page." },
      { src: "skills/website-presentation-hero/shots/see-it.webp", alt: "Slide with playwright-cli commands beside desktop and phone screenshots", cap: "Every page is checked in a real browser." },
      { src: "skills/website-presentation-hero/shots/preflight.webp", alt: "Slide listing the pre-flight checks and their results", cap: "The checks a reviewer would run." },
      { src: "skills/website-presentation-hero/shots/made-with-it.webp", alt: "Slide with a sideways reel of the Porsche, Glencore and Massimo Dutti concepts", cap: "Work made with the skill." },
      { src: "skills/website-presentation-hero/shots/all-slides.webp", alt: "All twelve slides of the deck in a grid", cap: "All twelve slides." },
      { src: "skills/website-presentation-hero/shots/phone.webp", alt: "Two phone screenshots of the deck", cap: "The deck works on phones too." }
    ],
    facts: [
      ["Workflow", "Read the brief, get a reference, plan, build, see it in a browser, audit and hand over"],
      ["Sources", "Taste Skill and Image-to-Code (Leonxlnx), awesome-design-md (VoltAgent), Web Interface Guidelines (Vercel), playwright-cli (Microsoft)"],
      ["Design library", "84 DESIGN.md analyses of real sites, from Apple and Stripe to Ferrari and Raycast"],
      ["Checks", "Screenshots at 1440, 1280 and 390, no sideways overflow, clean console, contrast, reduced motion, zero em dashes"],
      ["Install", "Unzip into ~/.claude/skills/ and type /website-presentation-hero in Claude Code. Needs playwright-cli for the browser checks."],
      ["Licences", "Third-party parts keep their own licences (MIT and Apache 2.0), included in the zip"]
    ],
    actions: [
      { label: "Watch the deck", note: "Twelve slides on how the skill works, made with the skill. Use the arrow keys or scroll.", href: "skills/website-presentation-hero/deck/", primary: true },
      { label: "Download the skill", note: "A 0.8 MB zip with SKILL.md and its reference library. Unzip it into ~/.claude/skills/.", href: "skills/website-presentation-hero/website-presentation-hero.zip" }
    ]
  },
  {
    id: "glencore-concept", section: "websites",
    title: "Glencore, Elemental Concept", subtitle: "A corporate concept redesign of the Glencore site",
    summary: "An unofficial eight-page redesign of glencore.com that treats its commodities as a periodic table: an element that opens into a scene, a value chain that draws itself and an emissions chart that plots as you scroll. Content is a snapshot, not mine.",
    body: "This is a concept redesign built purely to show what can be done with HTML design. It is not affiliated with or endorsed by Glencore. The text, figures, news headlines, share prices and Glencore photographs were taken as a snapshot from glencore.com on 27 November 2026; they belong to Glencore and none of them are mine. A few extra industry photographs come from Unsplash. The design is dark graphite with a copper accent, built around the idea of elements. On the home page a Cu tile opens into a full-screen copper scene, and a pinned value chain draws a route through produce, process, move, market and recycle. Who we are stacks the six values, What we do has a commodity explorer that follows the list as you scroll, and Sustainability plots the emissions targets from a 2019 baseline to the net zero ambition. Careers, investors, news and an about page complete the site. Share prices are a static copy, not live data.",
    tags: ["Website", "Concept", "Corporate", "GSAP"],
    cover: "websites/glencore-concept/shots/copper-zoom.webp",
    shots: [
      { src: "websites/glencore-concept/shots/copper-zoom.webp", alt: "A Cu element tile opened into a full-screen photo of copper cathodes with the word Copper", cap: "Home: the Cu element tile opens into a full-screen copper scene." },
      { src: "websites/glencore-concept/shots/home.webp", alt: "Home page with the headline The commodities that advance everyday life beside a periodic table of twelve commodities", cap: "The hero: Glencore's commodities as a periodic table." },
      { src: "websites/glencore-concept/shots/value-chain.webp", alt: "Pinned value chain section with a copper route line and the Produce stage over an open-pit mine", cap: "The value chain draws itself as you scroll: produce, process, move, market, recycle." },
      { src: "websites/glencore-concept/shots/value-chain-2.webp", alt: "Value chain at the Process stage with molten metal at a smelter", cap: "Each stop changes the scene and the story." },
      { src: "websites/glencore-concept/shots/explorer.webp", alt: "What we do page with a full-height photo, an element tile and a list of commodities", cap: "Commodity explorer: scroll the list and the photo and element follow." },
      { src: "websites/glencore-concept/shots/emissions.webp", alt: "Line chart of Glencore's emissions targets from a 2019 baseline to net zero by 2050", cap: "Sustainability: the emissions targets plot themselves as you read." },
      { src: "websites/glencore-concept/shots/values.webp", alt: "Values cards stacking on scroll, showing Simplicity", cap: "Who we are: the six values stack as you scroll." },
      { src: "websites/glencore-concept/shots/news.webp", alt: "Latest news list with dates in two columns", cap: "Real headlines, each linking to the release on glencore.com." },
      { src: "websites/glencore-concept/shots/phone.webp", alt: "Six phone screenshots of the Glencore concept", cap: "Built for phones as well as desktops." }
    ],
    facts: [
      ["What it is", "An unofficial concept redesign, made purely to show what can be done with HTML design"],
      ["Snapshot", "Text, figures, headlines and Glencore photos from glencore.com, taken on 27 November 2026. None of it is mine."],
      ["Pages", "Home, who we are, what we do, sustainability, careers, investors, news and about"],
      ["Scroll mechanics", "Element tile zoom, a self-drawing value chain, counters, stacking values cards, a commodity explorer and a plotted emissions chart"],
      ["Images", "Glencore's own photography plus industry photography from Unsplash"],
      ["Not affiliated", "Glencore's name, content and photos belong to Glencore. Every section links to glencore.com."]
    ],
    actions: [
      { label: "Open the site", note: "Eight pages. Best on a laptop: scroll slowly from the top. Photos load from Glencore's and Unsplash's servers, so it needs a connection.", href: "websites/glencore-concept/", primary: true }
    ]
  },
  {
    id: "porsche-concept", section: "websites",
    title: "Porsche, Studio Chroma Concept", subtitle: "A cinematic concept redesign of the Porsche site",
    summary: "An unofficial ten-page redesign of porsche.com built around scroll: a zoom-out reveal, a walkaround, colour chapters that repaint the page, and a variant explorer with real figures. Images and data are a snapshot, not mine.",
    body: "This is a concept redesign built purely to show what can be done with HTML design. It is not affiliated with or endorsed by Porsche AG. All model names, photographs, cut-outs and specifications were taken as a snapshot from porsche.com on 26 November 2026; they belong to Porsche AG, none of them are mine, and nothing on the site can be bought or configured. The home page is the cinematic part: Mission S zooms out of a tight crop, details pan sideways, a walkaround cuts between angles, and the whole page changes colour chapter by chapter, papaya for Panamera, violet for Taycan, graphite for the 911. The other pages keep a calm white studio look. A models overview slides each line in as you scroll, and each of the six model pages has a variant explorer: scroll the list of every version and the car and its 0 to 100, power and top speed figures follow along. There are 93 versions across 911, 718, Taycan, Panamera, Macan and Cayenne, plus Mission S and an about page. It is plain HTML, CSS and JavaScript with GSAP ScrollTrigger; photos load from Porsche's own image servers.",
    tags: ["Website", "Concept", "Scroll", "GSAP"],
    cover: "websites/porsche-concept/shots/walkaround.webp",
    shots: [
      { src: "websites/porsche-concept/shots/walkaround.webp", alt: "Porsche Mission S concept in a white studio with the words Walk around it", cap: "Home: the Mission S walkaround, cut together as you scroll." },
      { src: "websites/porsche-concept/shots/home.webp",       alt: "Home page opening on a tight crop of the Mission S rear before it zooms out", cap: "The page opens on a tight crop and zooms out as you scroll." },
      { src: "websites/porsche-concept/shots/papaya.webp",     alt: "The page turned papaya orange with a large Papaya heading for the Panamera chapter", cap: "Colour chapters repaint the whole page: papaya for Panamera." },
      { src: "websites/porsche-concept/shots/violet.webp",     alt: "Violet Taycan Turbo GT revealed through an expanding circle", cap: "Violet for Taycan, revealed through an opening circle." },
      { src: "websites/porsche-concept/shots/range.webp",      alt: "The range section panning sideways through six Porsche model lines", cap: "The range pans sideways and links into each model page." },
      { src: "websites/porsche-concept/shots/models.webp",     alt: "Models overview page with a large Models heading and filters for electric, hybrid and petrol", cap: "Models overview with real figures for each line." },
      { src: "websites/porsche-concept/shots/explorer.webp",   alt: "911 variant explorer with a side view of the car, three figures and a scrolling list of versions", cap: "Variant explorer: scroll the list and the car and figures follow." },
      { src: "websites/porsche-concept/shots/cayenne.webp",    alt: "Cayenne model page hero at night", cap: "Every model line gets its own page." },
      { src: "websites/porsche-concept/shots/phone.webp",      alt: "Four phone screenshots of the 911 and Cayenne pages", cap: "On a phone the explorer stays pinned above the list." }
    ],
    facts: [
      ["What it is", "An unofficial concept redesign, made purely to show what can be done with HTML design"],
      ["Snapshot", "Images, names and figures from porsche.com, taken on 26 November 2026. None of it is mine and nothing is for sale."],
      ["Pages", "Home, models, 911, 718, Taycan, Panamera, Macan, Cayenne, Mission S and about"],
      ["Scroll mechanics", "Pinned zoom-out, sideways pans, scrubbed walkaround, circle reveals, colour chapters, opposing columns and a scroll-linked variant explorer"],
      ["Built with", "HTML, CSS and JavaScript with GSAP ScrollTrigger and Lenis. Motion turns off for reduced-motion settings."],
      ["Not affiliated", "Porsche, its model names and photographs belong to Porsche AG. Each model links to porsche.com."]
    ],
    actions: [
      { label: "Open the site", note: "Ten pages. Best on a laptop: scroll slowly from the top. Photos load from Porsche's image servers, so it needs a connection.", href: "websites/porsche-concept/", primary: true }
    ]
  },
  {
    id: "massimo-dutti-concept", section: "websites",
    title: "Massimo Dutti, Rail Concept", subtitle: "A concept redesign of a fashion store in one HTML file",
    summary: "An unofficial redesign of the Massimo Dutti store showing what one HTML file can do: swipeable product rails, a woman and man filter and a quick-view panel. Products are a snapshot, not mine.",
    body: "This is a concept redesign built purely to show what can be done with HTML design. It is not affiliated with or endorsed by Massimo Dutti. The products, names, prices and photos were taken as a snapshot from massimodutti.com on 26 November 2026; they belong to Massimo Dutti and Inditex, none of them are mine, and nothing on the page is for sale. The page covers ten sections, five for woman and five for man, with five items each, one of each type: for example a sandal, a stiletto, a ballet flat, a tall boot and a trainer in women's shoes. Each section is a horizontal rail you can swipe or step through with arrow buttons, a pill switch filters by woman or man, and every product opens a quick-view panel with model, product and fabric photos and a link to its page on massimodutti.com. It is a single self-contained HTML file with no framework; photos load from Massimo Dutti's own image server.",
    tags: ["Website", "Concept", "HTML", "E-commerce"],
    cover: "websites/massimo-dutti-concept/shots/home.webp",
    shots: [
      { src: "websites/massimo-dutti-concept/shots/home.webp",          alt: "Concept home page with a disclaimer banner, an all, woman and man filter, and two large photos for woman and man", cap: "Home: a woman and a man entry, with the filter in the header." },
      { src: "websites/massimo-dutti-concept/shots/coats-rail.webp",    alt: "Coats and jackets rail with a large model photo followed by product photos of a wool coat, quilted leather jacket and down jacket", cap: "Each section is a rail: one model photo, then the pieces." },
      { src: "websites/massimo-dutti-concept/shots/shoes-rail.webp",    alt: "Women's shoes rail with a bow heel sandal, a stiletto, ballet flats, a knee-high boot and a trainer", cap: "Women's shoes: one of each type." },
      { src: "websites/massimo-dutti-concept/shots/knitwear-rail.webp", alt: "Men's knitwear rail with a cardigan, a zip mock neck, a knit polo, a crew neck and a cashmere sweater", cap: "Men's knitwear in five shapes." },
      { src: "websites/massimo-dutti-concept/shots/man-filter.webp",    alt: "The page filtered to man, showing the men's coats and jackets rail", cap: "The filter switches between woman, man and all." },
      { src: "websites/massimo-dutti-concept/shots/quick-view.webp",    alt: "Quick-view panel for a nappa leather satchel with a model photo, price, colour and a link to massimodutti.com", cap: "Quick view: photos, price and colour, with a link to the real product page." },
      { src: "websites/massimo-dutti-concept/shots/mobile.webp",        alt: "Two phone screenshots of the concept: the home page and the dresses and skirts rail", cap: "On a phone, rails swipe and the filter stays in reach." }
    ],
    facts: [
      ["What it is", "An unofficial concept redesign, made purely to show what can be done with HTML design"],
      ["Products", "A snapshot from massimodutti.com taken on 26 November 2026. None of the products are mine and nothing is for sale."],
      ["Sections", "Woman: coats, knitwear, dresses and skirts, shoes, bags. Man: coats, knitwear, shirts, trousers, shoes. Five items each."],
      ["Features", "Swipeable rails, a woman and man filter, quick-view panels and photo swap on hover"],
      ["Built with", "One HTML file with hand-written CSS and JavaScript, no framework"],
      ["Not affiliated", "Massimo Dutti names and photos belong to Massimo Dutti and Inditex. Each product links to its page on their site."]
    ],
    actions: [
      { label: "Open the site", note: "One HTML page of about 90 KB. Photos load from Massimo Dutti's image server, so it needs a connection.", href: "websites/massimo-dutti-concept/", primary: true }
    ]
  },
  {
    id: "document-analyst", section: "skills",
    title: "Document Analyst", subtitle: "Turn any corporate document into an analyst report",
    summary: "A Claude skill that reads a quarterly or annual report, 10-K, financial statement or any corporate document and returns a deep analysis: red flags, inferences, next steps, financial health, then charts and tables.",
    body: "Document Analyst reads a corporate document end to end and pulls out everything it contains. It starts with a one-to-two page overview: a financial-health verdict, key figures, a nine-point scorecard, ranked red flags and green flags, inferences tagged by confidence, likely next steps and questions to put to management. It then goes deep: income statement, revenue and profit bridges, segments and geography, margins and operating leverage, cash flow and earnings quality, working capital, balance sheet, liquidity, obligations, capital allocation, a risk map, tie-out checks and sources. Every claim cites a page, and facts, inferences and speculation are labelled. Reports use the navy palette of the Report Generator skill. The sample is built from Apple's real FY2026 10-K, filed 3 November 2026: 14 pages of charts and tables.",
    tags: ["Skill", "Claude", "Analysis", "Finance"],
    cover: "skills/document-analyst/shots/overview.webp", coverFit: "contain", coverBg: "#e6ebf3",
    shots: [
      { src: "skills/document-analyst/shots/cover.webp", alt: "Apple FY2026 10-K analysis, page one: title band, financial-health verdict, eight key figures and the points the filing makes", cap: "Part A overview, page one: verdict, key figures and what the filing says." },
      { src: "skills/document-analyst/shots/overview.webp", alt: "Pages one and two of the analysis: verdict panel, key figures, scorecard of nine dimensions and the first ranked red flags", cap: "The overview: verdict, scorecard and the ranked red flags." },
      { src: "skills/document-analyst/shots/red-flags.webp", alt: "Red flags with severity and evidence, green flags, inferences tagged with confidence, and questions for management", cap: "Red flags, green flags, inferences and questions to put to management." },
      { src: "skills/document-analyst/shots/income-statement.webp", alt: "Three-year income statement table with revenue and operating-income bridge charts", cap: "Part B: the income statement and two bridge charts." },
      { src: "skills/document-analyst/shots/segments-margins.webp", alt: "Regional sales table and chart, margin trend line chart, products versus services margin and operating leverage", cap: "Segments, geography, margins and operating leverage." },
      { src: "skills/document-analyst/shots/cash-flow-balance-sheet.webp", alt: "Cash flow table, working-capital days and balances charts, then the balance sheet summary", cap: "Cash flow, working capital and the balance sheet." },
      { src: "skills/document-analyst/shots/liquidity-capital.webp", alt: "Ratio table, liquidity chart, contractual obligations table and a waterfall of where free cash flow went", cap: "Liquidity, obligations and where the free cash flow went." },
      { src: "skills/document-analyst/shots/risks-appendix.webp", alt: "Risk factor map, tie-out checks, formulas and sources", cap: "Risk map, tie-out checks, formulas and sources." },
      { src: "skills/document-analyst/shots/all-pages.webp", alt: "All fourteen pages of the report side by side", cap: "The full 14-page report." }
    ],
    facts: [
      ["Reads", "10-K and 10-Q filings, annual and quarterly reports, earnings releases, financial statements, investor decks and other business documents"],
      ["Part A", "Verdict, key figures, scorecard, ranked red and green flags, inferences with confidence, next steps and questions for management"],
      ["Part B", "Statements, bridges, segments, margins, cash flow, balance sheet, liquidity, capital allocation, risks, tie-outs and formulas"],
      ["Style", "Navy palette from the Report Generator skill, with charts built as inline SVG. Exports HTML and PDF."],
      ["Sample", "Apple Inc. FY2026 Form 10-K: 14 pages. Figures come from the filing; ratios are calculated and shown."],
      ["Install", "Unzip both folders into ~/.claude/skills/ and type /document-analyst in Claude Code"],
      ["Needs", "Claude Code, plus Google Chrome for PDF output. Analysis of a document only, not investment advice."]
    ],
    actions: [
      { label: "Download the skill", note: "A zip with Document Analyst and the Report Generator style files it depends on. Unzip both folders into ~/.claude/skills/.", href: "skills/document-analyst/document-analyst.zip", primary: true },
      { label: "Read the Apple sample", note: "The full 14-page analysis of Apple's FY2026 10-K as a PDF.", href: "skills/document-analyst/samples/apple-fy2026-10k-analysis.pdf" }
    ]
  },
  {
    id: "report-generator", section: "skills",
    title: "Report Generator", subtitle: "Professional reports in six colour palettes",
    summary: "A Claude skill that turns data into a formatted report with charts, tables and KPIs. Type /report-generator, pick a palette from a visual grid and get a styled HTML or PDF report.",
    body: "Report Generator is a Claude skill for building clean, consistent data reports. When you type /report-generator it shows all six colour palettes as a clickable grid, then builds the report in the one you choose: a title band, key figures, charts, tables, callouts and recommendations, exported as HTML or a print-ready PDF. One shared stylesheet and one chart theme keep every report on the same palette, so charts, tables and headings always match. The download includes a two-page sample of the same report in each palette.",
    tags: ["Skill", "Claude", "Reports", "Design"],
    cover: "skills/report-generator/shots/palettes.webp", coverFit: "contain", coverBg: "#f6f5f2",
    shots: [
      { src: "skills/report-generator/shots/palettes.webp",         alt: "Six colour palette cards in a grid: maroon, forest, navy, plum, terracotta and graphite, each with swatches and hex codes", cap: "The palette picker: all six palettes at once, with their colours." },
      { src: "skills/report-generator/shots/full-report-all.webp", alt: "The same full report in all six palettes: title band, key figures, bar and line charts, a category chart, a table, callouts and recommendations", cap: "One full report, the same content in all six palettes." },
      { src: "skills/report-generator/shots/full-report-maroon.webp", alt: "Full sample report in the maroon palette with charts, a table, callouts and text", cap: "Full report in Maroon: Warm and formal, the default." },
      { src: "skills/report-generator/shots/full-report-forest.webp", alt: "Full sample report in the forest palette with charts, a table, callouts and text", cap: "Full report in Forest: Calm and steady, good for finance." },
      { src: "skills/report-generator/shots/full-report-navy.webp", alt: "Full sample report in the navy palette with charts, a table, callouts and text", cap: "Full report in Navy: Corporate and trustworthy." },
      { src: "skills/report-generator/shots/full-report-plum.webp", alt: "Full sample report in the plum palette with charts, a table, callouts and text", cap: "Full report in Plum: Creative and premium." },
      { src: "skills/report-generator/shots/full-report-terracotta.webp", alt: "Full sample report in the terracotta palette with charts, a table, callouts and text", cap: "Full report in Terracotta: Warm and editorial." },
      { src: "skills/report-generator/shots/full-report-graphite.webp", alt: "Full sample report in the graphite palette with charts, a table, callouts and text", cap: "Full report in Graphite: Neutral and technical." },
      { src: "skills/report-generator/shots/page1-all.webp",        alt: "Page one of the sample report in each of the six palettes, showing a title band, key figures, a callout and a bar chart", cap: "Page one of the same report in every palette." },
      { src: "skills/report-generator/shots/page2-all.webp",        alt: "Page two of the sample report in each of the six palettes, showing a table, a line chart, an example callout and recommendations", cap: "Page two: table, chart, callout and recommendations." },
      { src: "skills/report-generator/shots/forest-spread.webp",    alt: "Both pages of the sample report in the forest palette", cap: "Forest: calm and steady, good for finance." },
      { src: "skills/report-generator/shots/terracotta-spread.webp",alt: "Both pages of the sample report in the terracotta palette", cap: "Terracotta: warm and editorial." }
    ],
    facts: [
      ["Palettes", "Maroon (default), forest, navy, plum, terracotta and graphite"],
      ["Outputs", "Self-contained HTML, print-ready PDF through headless Chrome, and matplotlib charts"],
      ["Consistent", "One stylesheet and one chart theme, so every report keeps to a single palette"],
      ["Includes", "SKILL.md, the stylesheet, the chart theme, the palette picker and six two-page samples"],
      ["Install", "Unzip into ~/.claude/skills/ and type /report-generator in Claude Code"],
      ["Needs", "Claude Code. Python with matplotlib for charts, and Google Chrome for PDF output."]
    ],
    actions: [
      { label: "Download the skill", note: "A zip with the skill folder and six sample reports. Unzip it into ~/.claude/skills/.", href: "skills/report-generator/report-generator.zip", primary: true },
      { label: "View a sample PDF", note: "The two-page sample report in the forest palette.", href: "skills/report-generator/samples/sample-forest.pdf" }
    ]
  },
  {
    id: "dealscout-2", section: "applications",
    title: "DealScout 2.0", subtitle: "The offline LBO analyzer for Mac",
    summary: "A desktop app that answers one question fast: what needs to be true for this LBO to work? Fully offline, with no AI, no account and no server.",
    body: "DealScout 2.0 is a macOS desktop app for private equity analysts. Enter a deal, paste in financials or upload a PDF, and see IRR, MOIC and the full annual progression of EBITDA, debt, cash flow and equity, with a returns attribution waterfall. The IRR Map takes a target return and shows the maximum entry multiple, the growth you need, a verdict and a heatmap across entry multiple and growth. An Operating Model builds revenue through to levered free cash flow year by year, FCF Analysis tracks debt service cover, and Scenarios compares bear, base and bull cases side by side. A deal library saves up to 50 deals and exports them to files, and results export to a one-page PDF. It is a separate, smaller app than DealScout. DealScout is a browser-based valuation tool that reads documents with optional AI and blends many methods (DCF, LBO, comps, precedents, NAV and more) into a suggested price range. DealScout 2.0 does one thing in depth, LBO returns, and everything runs on your own computer: the font is bundled, PDFs are read locally, and nothing is sent anywhere. The screenshots use fictional companies and the app's built-in sector presets.",
    tags: ["App", "Electron", "React", "Finance"],
    cover: "applications/dealscout-2/shots/cover.webp",
    shots: [
      { src: "applications/dealscout-2/shots/cover.webp",          alt: "DealScout 2.0 start screen with four ways to begin: upload a PDF, enter data, pick an industry preset or load a saved deal", cap: "Start from a PDF, your own numbers, a sector preset or a saved deal." },
      { src: "applications/dealscout-2/shots/standard-lbo.webp",   alt: "Standard LBO tab for a fictional company with 17.0% IRR and 2.19x MOIC, an annual progression table and a returns attribution waterfall", cap: "Standard LBO: returns, the annual progression and where the value comes from." },
      { src: "applications/dealscout-2/shots/irr-map.webp",        alt: "IRR Map: a heatmap of IRR across entry multiple and EBITDA growth with a target contour and a verdict that the deal does not work at 20%", cap: "IRR Map: what entry price and growth the deal needs to hit your target." },
      { src: "applications/dealscout-2/shots/operating-model.webp",alt: "Operating Model: revenue to levered free cash flow for each of five years", cap: "Operating Model: revenue through to levered free cash flow, year by year." },
      { src: "applications/dealscout-2/shots/fcf.webp",            alt: "FCF Analysis: levered free cash flow bars with a DSCR line and a table of annual cash flow and debt", cap: "FCF Analysis: free cash flow and whether the debt can be serviced." },
      { src: "applications/dealscout-2/shots/scenarios.webp",      alt: "Scenarios: current, bear, base and bull cases compared side by side with IRR and MOIC", cap: "Scenarios: bear, base and bull side by side, generated in one click." },
      { src: "applications/dealscout-2/shots/import.webp",         alt: "Import: pasted income statement text and the detected revenue, EBITDA, D&A, capex and tax rate with source snippets to accept or override", cap: "Import: values are pulled from pasted text or a PDF, with the source shown." },
      { src: "applications/dealscout-2/shots/library.webp",        alt: "Deal Library with three fictional deals showing enterprise value, EBITDA, IRR and MOIC", cap: "Deal Library: save, compare and export up to 50 deals." }
    ],
    facts: [
      ["Versus DealScout", "DealScout is a broad valuation tool that reads documents (with optional AI) and suggests a price range. DealScout 2.0 only models LBO returns, in more depth."],
      ["Runs", "As a native Mac app (Electron), not in a browser. DealScout runs as a local web app."],
      ["Offline", "No AI, no API keys, no server and no network. Fonts are bundled, PDFs are read on your computer and deals are stored in a local file."],
      ["Reads", "Pasted text or a PDF, using rules. DealScout also reads Excel, Word, tagged filings and scans."],
      ["Outputs", "IRR, MOIC, IRR map, sensitivities, FCF and DSCR, scenarios and a one-page PDF. DealScout also exports Excel and PowerPoint."],
      ["Needs", "Node.js 18 or later to run from source. Build a .dmg with npm run package. Not code-signed."],
      ["Status", "Version 2.0. Indicative estimates only, not investment advice."]
    ],
    actions: [
      { label: "Download DealScout 2.0", note: "A 170 KB zip of the source. Unzip it, run npm install and npm run dev, or build a Mac app with npm run package. The README has the steps.", href: "applications/dealscout-2/dealscout-2.zip", primary: true }
    ]
  },
  {
    id: "dealscout", section: "applications",
    title: "DealScout", subtitle: "A first-pass company valuation on your own computer",
    summary: "Reads a company's filings and produces a fast first-pass analysis with an indicative acquisition price range, a football field and an Excel workbook. Local, with no login.",
    body: "DealScout is a local web app for investment professionals (private equity, M&A, corporate development, equity research and family offices). Add a company and drop in its annual reports; it reads PDF, Excel, Word, HTML, tagged filings and scans, shows every extracted value next to its source with a confidence level, and flags figures that differ between documents. It then runs ratio analysis and a set of valuation methods (DCF, LBO, trading comps, precedent transactions, NAV and sum of the parts, and more) on one football field, and suggests an acquisition price range with implied multiples, a data quality score and a rationale whose numbers all come from the engine. Results export to an Excel workbook with a live DCF model, a PDF tear sheet, a PowerPoint one-pager or JSON. It runs on 127.0.0.1 with no hosted server, and you connect your own AI provider (Claude, OpenAI, Gemini and others) or use it without AI. Outputs are indicative estimates for internal screening, not investment advice or a fairness opinion. The screenshots use a fictional company.",
    tags: ["App", "Python", "Next.js", "Finance"],
    cover: "applications/dealscout/shots/acquisition-price.webp",
    shots: [
      { src: "applications/dealscout/shots/acquisition-price.webp", alt: "Acquisition price screen for a fictional company: a suggested equity range of GBP 1.6bn to 2.3bn, a data quality score of 80, implied multiples and a football field", cap: "Acquisition price: a suggested range, a data quality score and the football field." },
      { src: "applications/dealscout/shots/new-deal.webp",          alt: "New deal form with company name, country, sector, currency, valuation date and buyer perspective", cap: "Start a deal: the company, currency and whether you are a sponsor or a strategic buyer." },
      { src: "applications/dealscout/shots/documents.webp",         alt: "Documents tab with a drop zone for annual reports and one fictional annual report already read", cap: "Drop in annual reports, filings or management accounts. Files stay on your computer." },
      { src: "applications/dealscout/shots/review.webp",            alt: "Review screen listing extracted income statement values with their periods and confidence levels", cap: "Review: every extracted value with its confidence, checked against its source." },
      { src: "applications/dealscout/shots/valuation.webp",         alt: "Valuation summary with a DCF football field, revenue and EBITDA chart and an assumptions panel", cap: "Valuation: a DCF with sensitivities and editable assumptions." }
    ],
    facts: [
      ["Runs on", "Mac, Windows or Linux, at 127.0.0.1 in your browser. No hosted server and no login."],
      ["Reads", "PDF, Excel, CSV, Word, HTML, tagged filings (SEC iXBRL, EU ESEF, XBRL) and scans with Tesseract"],
      ["Methods", "DCF, LBO, trading comps, precedent transactions, NAV and sum of the parts, dividend discount and more"],
      ["Exports", "Excel workbook with a live DCF, PDF tear sheet, PowerPoint one-pager, JSON"],
      ["AI", "Optional. Bring your own key for Claude, OpenAI, Azure OpenAI, Gemini, xAI, Perplexity or your own endpoint."],
      ["Needs", "uv and Node.js 20 or later. Tesseract and LibreOffice are optional."],
      ["Status", "Release candidate. Licensed under MIT. Indicative estimates only, not investment advice."],
      ["See also", "DealScout 2.0: a smaller, fully offline Mac app that models LBO returns in more depth."]
    ],
    actions: [
      { label: "Download DealScout", note: "A 2.4 MB zip of the source. Unzip it and run start.sh (macOS, Linux) or start.ps1 (Windows). The README has the steps.", href: "applications/dealscout/dealscout.zip", primary: true }
    ]
  },
  {
    id: "job-hunter", section: "applications",
    title: "Job Hunter", subtitle: "A job search that runs itself",
    summary: "Finds roles every weekday, writes a cover letter in your own voice, picks the right CV and tracks every application. It runs on your own computer with Claude.",
    body: "Job Hunter is a job-search app that runs on your own computer, with Claude doing the searching and writing. Setup takes about 15 minutes: you add your details, your CVs, up to five cover letters you have written and the industries you want. Claude learns how you write, builds a profile of facts it may use, and schedules a search for weekday mornings. Each role comes with a fit score and the reasons for it, the pay and deadline, which CV to attach, a ready-made cover letter as PDF and Word, and an Apply link. A Chrome extension can fill application forms and attach your files, but it never presses Submit for you. The screenshots show a made-up demo profile (Joe Bloggs, applying to accountancy firms), and this download is the shareable copy: the app with none of the author's personal data, ready for you to set up as your own.",
    tags: ["App", "Claude Code", "Chrome extension"],
    cover: "applications/job-hunter/shots/title.webp", coverFit: "contain", coverBg: "#0e0f11",
    shots: [
      { src: "applications/job-hunter/shots/title.webp",     alt: "Job Hunter title screen: the green target logo and wordmark, with today's date and a count of roles to apply for, follow-ups due and roles closing soon", cap: "Job Hunter opens on a one-line summary of your day." },
      { src: "applications/job-hunter/shots/briefing.webp",  alt: "The Briefing: six roles to apply for, one closing soon, two follow-ups due, and an assessment at Deloitte and an interview at EY coming up", cap: "The Briefing: what to apply for, who to chase and what is coming up." },
      { src: "applications/job-hunter/shots/to-apply.webp",  alt: "To apply: a ranked list of roles with fit scores and pay, and a detail view with the apply steps", cap: "To apply: roles ranked by deadline and fit, with the four apply steps." },
      { src: "applications/job-hunter/shots/interview.webp", alt: "Applications: an EY interview with the stage progress and the interview details", cap: "Applications: every stage, with interviews and tests on a timeline." },
      { src: "applications/job-hunter/shots/offer.webp",     alt: "Applications: a PwC offer at the top of the list, with stage progress and a reminder to note the reply deadline", cap: "An offer, with the stages that led to it." },
      { src: "applications/job-hunter/shots/tracker.webp",   alt: "Tracker: ten applications with status bars, last contact, days waiting and the latest update, from an offer at PwC to a rejection from KPMG", cap: "The Tracker: every application in one table, exportable to Excel." },
      { src: "applications/job-hunter/shots/setup.webp",     alt: "Setup: the details step with a sample profile for Joe Bloggs, and the other steps marked done", cap: "Setup takes about 15 minutes. These screens use a made-up profile." }
    ],
    facts: [
      ["Runs on", "Mac or Windows, through the Claude desktop app's Code tab"],
      ["Setup", "About 15 minutes: your details, CVs, up to five cover letters and the industries you want"],
      ["Each day", "A weekday search with a fit score, pay, deadline, CV choice and a cover letter for every role"],
      ["Autofill", "A Chrome extension fills forms and attaches files. It never submits for you."],
      ["Needs", "The Claude desktop app, and Google Chrome for autofill"],
      ["Privacy", "Runs on your computer. This copy ships with none of the author's personal data."]
    ],
    actions: [
      { label: "Download Job Hunter", note: "A 3.5 MB zip. Unzip it, open the folder in the Claude desktop app's Code tab and type run.", href: "applications/job-hunter/job-hunter.zip", primary: true }
    ]
  },
  {
    id: "central-bank-watch", section: "agents",
    title: "Central Bank Watch", subtitle: "A daily central bank agent",
    summary: "Drop one file into a Claude chat and it sets up a weekday brief on 13 major central banks: every rate decision, the reasons each bank gave, and what is coming up.",
    body: "Central Bank Watch is a one-step setup file. Give it to Claude, type \"set this up\", choose which banks to follow and a delivery time, and Claude creates a scheduled task that runs every weekday. It covers the Fed, the ECB, the Bank of England, the Bank of Japan, the People's Bank of China, the Swiss National Bank, the Bank of Canada, the Reserve Bank of Australia, the Reserve Bank of New Zealand, the Riksbank, Norges Bank, the Reserve Bank of India and the Banco Central do Brasil. Each run checks the banks' own websites first and reports any rate decision with the new rate, the change and the vote split, a short overview of why the bank says it acted, taken only from its statement, press conference or minutes, and any change in guidance. It adds speeches, minutes and balance sheet moves, and a table of the week ahead. On a quiet day the brief is a few lines. It never invents a rate or a reason, never predicts policy and never gives investment advice.",
    tags: ["Agent", "Claude", "Scheduled task"],
    cover: "agents/central-bank-watch/shots/title.webp", coverFit: "contain", coverBg: "#0a0d17",
    shots: [
      { src: "agents/central-bank-watch/shots/title.webp",  alt: "Central Bank Watch title card beside an outline of the brief: in brief, decisions, speeches and the week ahead", cap: "Central Bank Watch: every decision, every weekday." },
      { src: "agents/central-bank-watch/shots/format.webp", alt: "Six cards describing the brief: decisions, why they did it, what changed, speeches and minutes, the week ahead, and hard rules", cap: "The decision, and the bank's own reasons." },
      { src: "agents/central-bank-watch/shots/banks.webp",  alt: "Grid of the thirteen central banks covered, from the Fed to the Banco Central do Brasil", cap: "Thirteen major central banks. Follow all or pick a few." }
    ],
    facts: [
      ["Schedule", "Monday to Friday at the time you choose, 7:00 by default"],
      ["Banks", "Fed, ECB, Bank of England, Bank of Japan, PBoC, SNB, Bank of Canada, RBA, RBNZ, Riksbank, Norges Bank, RBI and Banco Central do Brasil"],
      ["Why", "A short overview of the reasons for each decision, taken only from what the bank has published: its statement, press conference or minutes"],
      ["Sources", "The central banks' own websites first, with Reuters, Bloomberg, the FT and others only for context"],
      ["Rules", "Every item links to a page it opened. No invented rates or reasons, no forecasts, no investment advice. Only reads public information."],
      ["Needs", "A paid Claude plan for the daily schedule. On a free plan it can still write a brief on request."]
    ],
    actions: [
      { label: "Get the agent file", note: "A single Markdown file. Drop it into a Claude chat and type set this up.", href: "agents/central-bank-watch/central-bank-watch.md", primary: true }
    ]
  },
  {
    id: "deal-radar", section: "agents",
    title: "Deal Radar", subtitle: "A weekly deals agent",
    summary: "Drop one file into a Claude chat and it sets up a Monday roundup of the week's mergers, buyouts, venture rounds and IPOs in the sectors you choose.",
    body: "Deal Radar is a one-step setup file. Give it to Claude, type \"set this up\", answer three questions (sectors, region, deal types) and Claude creates a scheduled task that runs every Monday. Each run works out the last seven days, searches every sector and deal type separately, opens every article to check its date, and writes a roundup with a one-paragraph summary of the week, each deal's buyer, target, type, value and rationale with a source link, and the numbers to note. Deals the parties have not confirmed are labelled as reported. It uses original sources such as Reuters, Bloomberg, the FT, company announcements and established trade press, never invents a deal, value or link, and never gives investment advice. It only reads public information.",
    tags: ["Agent", "Claude", "Scheduled task"],
    cover: "agents/deal-radar/shots/title.webp", coverFit: "contain", coverBg: "#0a0d17",
    shots: [
      { src: "agents/deal-radar/shots/title.webp",  alt: "Deal Radar title card beside an outline of the roundup: the week in one paragraph, deals by sector and numbers to note", cap: "Deal Radar: the week's deals, every Monday." },
      { src: "agents/deal-radar/shots/format.webp", alt: "Six cards describing the roundup: the week in brief, per sector, numbers to note, last 7 days, confirmed or reported, and hard rules", cap: "What each roundup contains, and the rules it follows." },
      { src: "agents/deal-radar/shots/setup.webp",  alt: "Three setup steps: drop the file in, answer three questions, it runs every Monday", cap: "One-step setup: drop it in a chat and say set this up." }
    ],
    facts: [
      ["Schedule", "Every Monday at 7:30 in your time zone, or the time you choose"],
      ["Sectors", "Technology, healthcare, financial services, consumer and retail, industrials, energy, real estate, media and telecoms"],
      ["Deal types", "M&A, private equity buyouts, venture rounds and IPOs"],
      ["Regions", "UK, Europe, US or global"],
      ["Rules", "Every deal links to an article it opened, and unconfirmed deals are marked as reported. Only reads public information. No investment advice."],
      ["Needs", "A paid Claude plan for the weekly schedule. On a free plan it can still write a roundup on request."]
    ],
    actions: [
      { label: "Get the agent file", note: "A single Markdown file. Drop it into a Claude chat and type set this up.", href: "agents/deal-radar/deal-radar.md", primary: true }
    ]
  },
  {
    id: "sector-news-brief", section: "agents",
    title: "Sector News Brief", subtitle: "A daily market news agent",
    summary: "Drop one file into a Claude chat and it sets up a scheduled brief that researches your sectors and arrives every weekday morning.",
    body: "Sector News Brief is a one-step setup file. Give it to Claude, type \"set this up\", answer three questions (sectors, region, delivery time) and Claude creates a scheduled task that runs every weekday. Each run searches every sector separately, adds a search for the day's market calendar, opens every article to check its date, and writes a brief with an overview, three to five linked stories per sector and the day's data releases and earnings. It uses original sources such as Reuters, AP, the FT, regulators and central banks, never invents a link, and never gives investment advice.",
    tags: ["Agent", "Claude", "Scheduled task"],
    cover: "agents/sector-news-brief/shots/title.webp", coverFit: "contain", coverBg: "#0a0d18",
    shots: [
      { src: "agents/sector-news-brief/shots/title.webp",  alt: "Sector News Brief title card beside an outline of the brief: overview, banks, energy, tech and today's calendar", cap: "Sector News Brief: a daily market brief you set up once." },
      { src: "agents/sector-news-brief/shots/format.webp", alt: "Six cards describing the brief: overview, per-sector stories, calendar, 24-hour window, real sources and hard rules", cap: "What each brief contains, and the rules it follows." },
      { src: "agents/sector-news-brief/shots/setup.webp",  alt: "Three setup steps: drop the file in, answer three questions, it runs every weekday", cap: "One-step setup: drop it in a chat and say set this up." }
    ],
    facts: [
      ["Schedule", "Monday to Friday at the time you choose, 7:30 by default"],
      ["Sectors", "Banks, insurance, energy, tech, healthcare, real estate, consumer, industrials, crypto"],
      ["Regions", "UK, Europe, US or global"],
      ["Rules", "Every story links to an article it opened. No buy, sell or hold calls, price targets or predictions."],
      ["Needs", "A paid Claude plan for the daily schedule. On a free plan it can still write a brief on request."]
    ],
    actions: [
      { label: "Get the agent file", note: "A single Markdown file. Drop it into a Claude chat and type set this up.", href: "agents/sector-news-brief/sector-news-brief.md", primary: true }
    ]
  },
  {
    id: "inbox-heads-up", section: "agents",
    title: "Inbox Heads-Up", subtitle: "A morning email agent",
    summary: "Drop one file into a Claude chat and it sets up a weekday agent that triages your inbox, flags possible complaints and drafts routine replies. It never sends anything.",
    body: "Inbox Heads-Up is a one-step setup file for a morning email agent. Give it to Claude, type \"set this up\", and Claude checks your email connection, asks a few questions, learns your writing style from your recent sent mail and creates a scheduled task that runs every weekday. Each run sorts new email into urgent, needs reply, FYI and low value, flags anything that might count as a complaint under the FCA's DISP rules, saves drafts for routine replies in your own style, and tracks who is waiting on you and who you are waiting on. It never sends, forwards or deletes, never opens links or attachments, and treats email text as information rather than instructions.",
    tags: ["Agent", "Claude", "Scheduled task", "Email"],
    cover: "agents/inbox-heads-up/shots/title.webp", coverFit: "contain", coverBg: "#0a0d18",
    shots: [
      { src: "agents/inbox-heads-up/shots/title.webp",  alt: "Inbox Heads-Up title card beside an outline of the report: possible complaints, urgent, drafts, needs your reply and follow-ups", cap: "Inbox Heads-Up: a morning email agent." },
      { src: "agents/inbox-heads-up/shots/format.webp", alt: "Six cards describing the agent: triage, possible complaints, draft replies, follow-ups, safety rules and writing in your style", cap: "What it does each morning, and what it will never do." },
      { src: "agents/inbox-heads-up/shots/setup.webp",  alt: "Three setup steps: connect your email, answer a few questions, it runs every weekday", cap: "One-step setup: drop it in a chat and say set this up." }
    ],
    facts: [
      ["Schedule", "Monday to Friday at the time you choose, 7:30 by default, with a push notification"],
      ["Each run", "Triage, possible complaints, draft replies, and follow-ups in both directions"],
      ["Safety", "Drafts only. Never sends, forwards or deletes, and never opens links or attachments."],
      ["Needs", "A paid Claude plan and Gmail or Microsoft 365 connected. Check your firm allows connecting a work mailbox."]
    ],
    actions: [
      { label: "Get the agent file", note: "A single Markdown file. Drop it into a Claude chat and type set this up.", href: "agents/inbox-heads-up/inbox-heads-up.md", primary: true }
    ]
  },
  {
    id: "meeting-prep", section: "agents",
    title: "Meeting Prep", subtitle: "A briefing agent for external meetings",
    summary: "Drop one file into a Claude chat and it sets up an agent that reads your calendar, email and files, then briefs you on each external meeting, with an optional one-page PDF.",
    body: "Meeting Prep is a one-step setup file for a meeting briefing agent. Give it to Claude, type \"set this up\", and Claude checks your email and calendar connections, asks a few questions (files or emails only, a PDF or chat only, every weekday morning or on request) and creates the agent. For each external meeting it reads the invite, the last six months of email with the attendees and their company, any files in folders you approve, and recent public news about the company (never about individual people). Each brief covers the goal, key points to cover, areas to discuss, potential concerns, tough things the other side might say with how you could respond, who is in the room, and open promises on both sides. It never sends, changes or deletes anything, and the only file it writes is the PDF. The sample brief below uses made-up names and companies.",
    tags: ["Agent", "Claude", "Scheduled task", "PDF"],
    cover: "agents/meeting-prep/shots/title.webp", coverFit: "contain", coverBg: "#0a0d18",
    shots: [
      { src: "agents/meeting-prep/shots/title.webp",    alt: "Meeting Prep title card beside a one-page sample meeting brief for a Q4 portfolio review", cap: "Meeting Prep: a one-page brief before each external meeting." },
      { src: "agents/meeting-prep/shots/goal.webp",     alt: "Top of the sample brief: the goal for the meeting, key points to cover and areas to discuss", cap: "The goal, the key points to cover, and areas to discuss." },
      { src: "agents/meeting-prep/shots/concerns.webp", alt: "Sample brief: potential concerns, including an overdue reply and possible dissatisfaction, and tough things they might say with suggested responses", cap: "Concerns, and tough things they might say with how you could respond." },
      { src: "agents/meeting-prep/shots/people.webp",   alt: "Sample brief: who is in the room and the promises and open items with days open", cap: "Who is in the room, and the promises open on both sides." }
    ],
    facts: [
      ["Schedule", "Every weekday morning (7:30 by default) for that day's meetings, or on request: prep me for my meeting with X"],
      ["Reads", "Your calendar, six months of email with the attendees, and optionally files in folders you approve"],
      ["Brief", "Goal, key points, areas to discuss, concerns, tough questions with responses, who is in the room, open promises"],
      ["Output", "A brief in the chat, plus an optional one-page PDF"],
      ["Safety", "Never sends, replies, accepts, changes or deletes. Files are read-only. It never searches the web for individual people."],
      ["Needs", "A paid Claude plan, and email and calendar connected. File access also needs the Claude desktop app. Check your firm allows it."]
    ],
    actions: [
      { label: "Get the agent file", note: "A single Markdown file. Drop it into a Claude chat and type set this up.", href: "agents/meeting-prep/meeting-prep.md", primary: true },
      { label: "See a sample brief", note: "A one-page PDF with made-up names and companies.", href: "agents/meeting-prep/sample-meeting-brief.pdf" }
    ]
  },
  {
    id: "iron-frontier", section: "games",
    title: "Iron Frontier", subtitle: "Legion Rising",
    summary: "A pixel-art roguelite run-and-gun with weapon fusions and a boss at the bottom of every zone.",
    body: "Fight down through sector after sector of the Legion's territory, pick up and fuse new guns as you go, and take on a boss at the bottom of each zone. Die and you start a fresh run, keeping the intel you collected to unlock more for next time.",
    tags: ["Game", "JavaScript", "WebGL", "Vite"],
    cover: "games/iron-frontier/shots/title.webp",
    shots: [
      { src: "games/iron-frontier/shots/title.webp",   alt: "Iron Frontier title screen: a soldier by a campfire on a desert ridge at sunset", cap: "Title screen. Every sprite, tile and font glyph is drawn in code." },
      { src: "games/iron-frontier/shots/range.webp",   alt: "Training range with targets and signposts explaining aim, reload and parry", cap: "The opening climb teaches each move on signposts: aim, reload, parry." },
      { src: "games/iron-frontier/shots/outpost.webp", alt: "The outpost hub: a lit bunker with a terminal and a field desk", cap: "The outpost is the hub between runs: terminal, field desk and trophy wall." },
      { src: "games/iron-frontier/shots/armoury.webp", alt: "The armoury: weapon racks and a map table outside the outpost", cap: "The armoury holds every gun you have found and what each one does." },
      { src: "games/iron-frontier/shots/firing.webp",  alt: "The soldier firing on the test range beside the armoury", cap: "Test any gun you own on the range before heading down." }
    ],
    facts: [
      ["Zones", "Ashen Zone, Black Jungle, The Drowned Works, Rust Spires, Iron Citadel"],
      ["Modes", "Full runs, a Daily Operation with a shared seed, and The Spiral (endless)"],
      ["Extras", "Weapon fusions and evolutions, a codex of enemies and lore, a trophy wall, rebindable keys, colour-blind palettes"],
      ["Plays on", "Keyboard and mouse, gamepad or touch screen"]
    ],
    actions: [
      { label: "Play from the start", note: "A fresh save, beginning with the tutorial climb.", href: "games/iron-frontier/play.html", primary: true },
      { label: "Play with everything unlocked", note: "Skips the tutorial and opens every upgrade, achievement and codex entry.", href: "games/iron-frontier/play-unlocked.html" }
    ],
    controls: [[["A","D"],"Move"],[["Space"],"Jump"],[["Mouse"],"Aim and fire"],[["Shift"],"Dash"],[["R"],"Reload"],[["F"],"Parry"],[["G"],"Throw"],[["E"],"Interact"]]
  },
  {
    id: "parasyte", section: "games",
    title: "Parasyte", subtitle: "Survive the outbreak",
    summary: "Top-down survival shooter against swarms of parasites that latch on and consume.",
    body: "An alien outbreak has left parasitic organisms that swarm, latch and consume. You are one of the people still shooting back. Each run starts with a sidearm alone; find the rest of your arsenal in the field, then kill a boss or survive ten waves for crate tokens to spend back at base.",
    tags: ["Game", "TypeScript", "Canvas 2D"],
    cover: "games/parasyte/shots/arena.webp",
    shots: [
      { src: "games/parasyte/shots/arena.webp",    alt: "Top-down view of the blacksite sublevel with green parasites closing in on the player", cap: "Wave one in the blacksite sublevel. Parasites close in from every side." },
      { src: "games/parasyte/shots/swarm.webp",    alt: "The player surrounded by a cluster of parasites on a grated floor", cap: "Get caught in a cluster and they latch on. Dodge to tear them off." },
      { src: "games/parasyte/shots/title.webp",    alt: "Parasyte base screen with the start button, controls and run modifiers", cap: "Base: start a run, pick run modifiers, spend tokens in the shop." },
      { src: "games/parasyte/shots/consumed.webp", alt: "Game over screen reading Consumed, with kills and time survived", cap: "Consumed. Every run ends with kills, time survived and wave reached." }
    ],
    facts: [
      ["Arenas", "Quarantine yard, subway platform, blacksite sublevel, desert basin, forward operating base"],
      ["Runs", "Start with a sidearm, find the rest, earn crate tokens from bosses or ten-wave survivals"],
      ["Extras", "Shop, collection, loadouts and unlockable run modifiers like Blackout, Infestation and Brittle"],
      ["Built with", "TypeScript and canvas 2D, no engine and no runtime dependencies"]
    ],
    actions: [
      { label: "Play Parasyte", note: "Runs in your browser. Keyboard and mouse.", href: "games/parasyte/play.html", primary: true }
    ],
    controls: [[["W","A","S","D"],"Move"],[["Mouse"],"Aim"],[["LMB"],"Fire"],[["RMB"],"Detonate"],[["R"],"Reload"],[["1-5"],"Weapons"],[["Space"],"Dodge and tear free"],[["Esc"],"End run"]]
  },
  {
    id: "echo", section: "games",
    title: "Echo", subtitle: "A game of listening in the dark",
    summary: "Lost in pitch-black caves, you see only by sonar, and every ping tells the blind things where you are.",
    body: "Each ping draws the cave walls for a moment, then the dark closes back in. The creatures down here are blind and hunt by sound alone, so every ping that shows you the way also gives you away. Collect echo shards, plant flares to light the rock for good, and creep past what you can't outrun as you descend deeper.",
    tags: ["Game", "JavaScript", "Canvas 2D", "Web Audio"],
    cover: "games/echo/shots/title.webp",
    shots: [
      { src: "games/echo/shots/title.webp",  alt: "Echo title screen: every sound you make is heard, with the controls list", cap: "Headphones recommended. Every sound in the game is synthesized live." },
      { src: "games/echo/shots/ping.webp",   alt: "A charged sonar ring expanding through a black cave, outlining the walls in cyan", cap: "A charged ping reaches further and draws more of the cave. It's also louder." },
      { src: "games/echo/shots/cavern.webp", alt: "Cyan cave walls revealed by sonar around the player at depth one", cap: "The walls fade a moment after each echo. Remember the shape." },
      { src: "games/echo/shots/paused.webp", alt: "Pause screen with depth, shard count, run seed and controls", cap: "Every run has a seed, so you can retry the exact same cave." }
    ],
    facts: [
      ["Creatures", "Crawlers skitter, Stalkers breathe, and Listeners shriek to alert everything nearby"],
      ["Runs", "Procedural, seeded caves that get harder with depth. Retry any seed."],
      ["Sound", "Fully synthesized spatial audio. Headphones recommended."],
      ["Built with", "One HTML file: JavaScript, canvas 2D and the Web Audio API"]
    ],
    actions: [
      { label: "Play Echo", note: "Runs in your browser. Keyboard and mouse, with headphones.", href: "games/echo/play.html", primary: true }
    ],
    controls: [[["W","A","S","D"],"Move"],[["Space"],"Ping, hold to charge"],[["RMB"],"Focused ping"],[["C"],"Creep"],[["F"],"Plant a flare"],[["Esc"],"Pause"],[["M"],"Mute"]]
  },
  {
    id: "tiny-tanks", section: "games",
    title: "Tiny Tanks", subtitle: "Two to four friends, one keyboard, one hill",
    summary: "Cartoon artillery for up to four players on one keyboard, with CPU opponents, an armory and destructible terrain.",
    body: "Take turns lobbing shells over the hill, judging angle, power and wind. Every crater changes the ground, so shooting the dirt under a tank can beat hitting it. Earn money each round, spend it in the armory on exotic weapons and gadgets, and fill any empty seats with CPU tanks.",
    tags: ["Game", "JavaScript", "Canvas 2D"],
    cover: "games/tiny-tanks/shots/title.webp",
    shots: [
      { src: "games/tiny-tanks/shots/title.webp",       alt: "Tiny Tanks title screen with the main menu and four player banks", cap: "Up to four players share one keyboard. Banks and records save automatically." },
      { src: "games/tiny-tanks/shots/direct-hit.webp",  alt: "Four tanks on a snowy hill, with a direct hit exploding on the purple tank", cap: "Direct hit. Every crater reshapes the hill for the next shot." },
      { src: "games/tiny-tanks/shots/supply-drop.webp", alt: "Player 4's turn banner with a supply drop falling onto the hill", cap: "Supply drops, wind and battlefield modifiers keep every round different." },
      { src: "games/tiny-tanks/shots/armory.webp",      alt: "The armory: a grid of weapons with prices, from rockets to earthquakes", cap: "The armory: over 20 weapons, plus utilities and upgrades." },
      { src: "games/tiny-tanks/shots/new-match.webp",   alt: "New match setup with player count, CPU levels, mode and rounds", cap: "Pick players, CPU difficulty, mode and number of rounds." }
    ],
    facts: [
      ["Players", "2 to 4 on one keyboard, with Easy, Normal and Hard CPU opponents"],
      ["Modes", "Classic, Arcade, Best of 5 and Chaos"],
      ["Arsenal", "Over 20 weapons, utilities like Decoy, and per-match upgrades"],
      ["Built with", "One HTML file, no dependencies"]
    ],
    actions: [
      { label: "Play Tiny Tanks", note: "Runs in your browser. Pass the keyboard around.", href: "games/tiny-tanks/play.html", primary: true }
    ],
    controls: [[["←","→"],"Aim"],[["↑","↓"],"Power"],[["Space","Enter"],"Fire"],[["[","]"],"Change weapon"],[["/"],"Utilities"],[[",","."],"Drive"]]
  },
  {
    id: "audemars-piguet-lbo", section: "presentations",
    title: "Audemars Piguet LBO", subtitle: "Audemars Piguet leveraged buyout",
    summary: "An investment committee deck for a proposed controlling stake in Audemars Piguet, with the founding families rolling over 30%.",
    body: "Project Octagon asks an investment committee to approve a non-binding offer for a controlling stake in Le Brassus' independent manufacture. It values the house at CHF 16.4bn (17.0x FY2026E EBITDA), funds it with CHF 5.8bn of debt and a CHF 7.9bn sponsor cheque, and leaves 30% of the equity with the founding families. The deck walks through the brand, ownership, collections, financials, valuation, returns, sensitivities and risks, and ends with the ask.",
    tags: ["Deck", "Private equity", "HTML"],
    cover: "presentations/audemars-piguet-lbo/shots/title.webp", coverFit: "contain", coverBg: "#000000",
    shots: [
      { src: "presentations/audemars-piguet-lbo/shots/title.webp",       alt: "Title slide: Project Octagon, a proposed acquisition of Audemars Piguet, over a close-up of a watch dial", cap: "Project Octagon: a proposed acquisition." },
      { src: "presentations/audemars-piguet-lbo/shots/at-a-glance.webp", alt: "Transaction at a glance: enterprise value, debt, equity, rollover, sponsor cheque and returns", cap: "The transaction at a glance." },
      { src: "presentations/audemars-piguet-lbo/shots/key-models.webp",  alt: "Key models: Royal Oak and related collections", cap: "Key models: concentration is the strength and the risk." },
      { src: "presentations/audemars-piguet-lbo/shots/revenue.webp",     alt: "Revenue trajectory chart with estimates and the sponsor plan", cap: "Revenue trajectory: estimates, then the sponsor plan." },
      { src: "presentations/audemars-piguet-lbo/shots/valuation.webp",   alt: "Valuation slide comparing multiples with a scarcity premium", cap: "Valuation: a scarcity premium, but not the seller's price." },
      { src: "presentations/audemars-piguet-lbo/shots/returns.webp",     alt: "Returns bridge showing a 14.8% base case and 17.5% sponsor plan IRR", cap: "Returns: 14.8% in the base case, 17.5% with the sponsor plan." },
      { src: "presentations/audemars-piguet-lbo/shots/the-ask.webp",     alt: "The ask of the Investment Committee", cap: "The ask of the Investment Committee." }
    ],
    facts: [
      ["Deal", "Controlling stake with a 30% founding-family rollover"],
      ["Price", "CHF 16.4bn enterprise value, 17.0x FY2026E EBITDA"],
      ["Returns", "14.8% IRR base case, 17.5% IRR and 2.24x MOIC with the sponsor plan"],
      ["Format", "35 slides in one page that runs in the browser"]
    ],
    actions: [
      { label: "Open the deck", note: "About 4 MB. Use the arrow keys to move through it.", href: "presentations/audemars-piguet-lbo/", primary: true }
    ],
    controls: [[["→"],"Next slide"],[["←"],"Previous slide"]]
  },
  {
    id: "never-less-koenigsegg", section: "presentations",
    title: "Koenigsegg Strategy Proposal", subtitle: "A Koenigsegg strategy analysis",
    summary: "How Koenigsegg can grow to 200 cars a year without becoming less: a strategy deck for a Luxury Strategy course.",
    body: "Koenigsegg is building capacity for about 3.5 times its 2025 output. The deck weighs three ways to fill it: stay purely megacars, widen sideways, or go lower. It recommends widening sideways with Odin, an SUV built as a megacar and capped at a fifth of output, so the format changes but the excess never does.",
    tags: ["Deck", "Strategy", "HTML"],
    cover: "presentations/never-less-koenigsegg/shots/title.webp", coverFit: "contain", coverBg: "#000000",
    shots: [
      { src: "presentations/never-less-koenigsegg/shots/title.webp",      alt: "Title slide: Never Less. A Koenigsegg strategy analysis, with a red Koenigsegg hypercar", cap: "Never Less. A Koenigsegg strategy analysis." },
      { src: "presentations/never-less-koenigsegg/shots/outsider.webp",   alt: "Timeline slide: the outsider that out-engineered, from 655 hp to 2,300 hp", cap: "The outsider that out-engineered: from 655 hp to 2,300 hp with no heritage to lean on." },
      { src: "presentations/never-less-koenigsegg/shots/league.webp",     alt: "Bar chart comparing Koenigsegg prices with other megacar makers", cap: "In a league of its own: priced beside Pagani and Bugatti, not Ferrari." },
      { src: "presentations/never-less-koenigsegg/shots/decision.webp",   alt: "Section slide: The Strategic Decision, with a dark Koenigsegg", cap: "The strategic decision." },
      { src: "presentations/never-less-koenigsegg/shots/three-ways.webp", alt: "Slide comparing three ways to grow: stay purely megacars, widen sideways, go lower", cap: "Three ways to grow, and what each one gives up." },
      { src: "presentations/never-less-koenigsegg/shots/odin.webp",       alt: "Concept slide: Koenigsegg Odin, a black megacar SUV", cap: "The recommendation: Koenigsegg Odin, a megacar first and an SUV second." }
    ],
    facts: [
      ["Question", "How to fill a planned 200 cars a year without diluting the brand"],
      ["Answer", "Widen sideways with a capped megacar SUV, never go lower"],
      ["Format", "26 slides with an appendix, speaker notes and a presenter window"],
      ["Built as", "A single HTML file that runs in the browser"]
    ],
    actions: [
      { label: "Open the deck", note: "About 20 MB, so it can take a few seconds to load.", href: "presentations/never-less-koenigsegg/", primary: true }
    ],
    controls: [[["→","Space"],"Next slide"],[["←"],"Previous slide"],[["F"],"Fullscreen"],[["N"],"Speaker notes"],[["P"],"Presenter window"],[["?"],"All controls"]]
  },
  {
    id: "mimsync-platform", section: "presentations",
    title: "Med Tech Platform Proposal", subtitle: "Strategy report: from pipeline to platform",
    summary: "A platform strategy that turns a health-sensor company's hardware into a two-sided marketplace of consumers and coaches.",
    body: "MIMS Inc. already sells metabolic sensors. This deck proposes MIMSync, a platform where each customer's data builds a Digital Twin that matches them with vetted coaches. It covers the value to consumers, coaches and the company, the competitive dynamics, a three-phase scale-up from consumers first to a US launch, the business model and governance, and a business case with a 20 to 24 month operational breakeven.",
    tags: ["Deck", "Platform strategy", "HTML"],
    cover: "presentations/mimsync-platform/shots/title.webp", coverFit: "contain", coverBg: "#132648",
    shots: [
      { src: "presentations/mimsync-platform/shots/title.webp",          alt: "Title slide: MIMSync Platform, first iteration of MIMS' new digital strategy, with a phone showing a Digital Twin", cap: "MIMSync Platform: first iteration of MIMS' new digital strategy." },
      { src: "presentations/mimsync-platform/shots/how-it-works.webp",          alt: "How MIMSync works: data capture from devices into a Digital Twin, coach marketplace and insights", cap: "How MIMSync works: device data builds a Digital Twin that connects to coaches." },
      { src: "presentations/mimsync-platform/shots/value-proposition.webp",     alt: "Platform value proposition for consumers, professionals and the company", cap: "What each side of the platform gets." },
      { src: "presentations/mimsync-platform/shots/competitive-dynamics.webp",  alt: "Competitive dynamics with a positioning matrix of data insight against coach integration", cap: "Competitive dynamics: where MIMSync sits against other health platforms." },
      { src: "presentations/mimsync-platform/shots/scale-up.webp",              alt: "Scale-up strategy toolkit and the three phases", cap: "Three phases: consumers first, then marquee coaches, then commission and a US entry." },
      { src: "presentations/mimsync-platform/shots/business-case.webp",         alt: "Business case with breakeven milestones, a revenue and GTV chart and key assumptions", cap: "The business case: assumptions, breakeven and projections." }
    ],
    facts: [
      ["Question", "How a sensor maker becomes a two-sided platform"],
      ["Plan", "Consumers first, marquee coaches second, commission and a US entry third"],
      ["Numbers", "300,000 hardware users, operational breakeven in 20 to 24 months"],
      ["Format", "10 slides in one page that runs in the browser"]
    ],
    actions: [
      { label: "Open the deck", note: "About 14 MB, so it can take a few seconds to load.", href: "presentations/mimsync-platform/", primary: true }
    ],
    controls: [[["→"],"Next slide"],[["←"],"Previous slide"]]
  },
  {
    id: "ai-agents-on-claude", section: "presentations",
    title: "AI Agents on Claude", subtitle: "A field guide to building them",
    summary: "What agents are, where they work, how to build one on Claude, and where they still break, with sources for every claim.",
    body: "A 19-slide guide to AI agents built from Anthropic's own engineering posts and docs. It defines an agent as a model in a loop with tools, walks the spectrum from a single call to autonomous agents, compares the four ways to run one on Claude (Messages API, Agent SDK, Claude Code and Managed Agents), and covers tools, MCP, Skills, workflow patterns, multi-agent systems and context engineering. It closes with eight limits and how to mitigate them, safety and sandboxing, a ship checklist and a numbered source list.",
    tags: ["Deck", "AI agents", "HTML"],
    cover: "presentations/ai-agents-on-claude/shots/title.webp", coverFit: "contain", coverBg: "#0a1224",
    shots: [
      { src: "presentations/ai-agents-on-claude/shots/title.webp",             alt: "Title slide: AI agents on Claude, beside an animated think, act, look loop around a goal", cap: "AI agents on Claude: a field guide." },
      { src: "presentations/ai-agents-on-claude/shots/what-is-an-agent.webp",  alt: "Definition slide with the agent loop: think, act, observe, repeat until a stop condition", cap: "An agent is a model in a loop with tools." },
      { src: "presentations/ai-agents-on-claude/shots/claude-stack.webp",      alt: "Table comparing the Messages API, Agent SDK, Claude Code and Managed Agents", cap: "Four ways to run an agent on Claude." },
      { src: "presentations/ai-agents-on-claude/shots/workflow-patterns.webp", alt: "Five workflow patterns drawn as small diagrams, plus the step up to agents", cap: "Five workflow patterns cover most of the ground." },
      { src: "presentations/ai-agents-on-claude/shots/multi-agent.webp",       alt: "Lead agent with three subagents, three headline figures and four context engineering techniques", cap: "Multi-agent systems and context engineering." },
      { src: "presentations/ai-agents-on-claude/shots/limits.webp",            alt: "Eight limits of agents, each with a mitigation", cap: "Where agents still break, and what to do about it." }
    ],
    facts: [
      ["Question", "What is an agent, and how do you build one on Claude?"],
      ["Covers", "Loop, tools, MCP, Skills, workflows, multi-agent, context, evals, limits, safety"],
      ["Sources", "Ten Anthropic pages, numbered and linked on the last slide, plus photo credits"],
      ["Format", "19 slides in one self-contained page that runs in the browser"]
    ],
    actions: [
      { label: "Open the deck", note: "About 1.6 MB. Use the arrow keys to move through it, F for fullscreen.", href: "presentations/ai-agents-on-claude/", primary: true }
    ],
    controls: [[["→","Space"],"Next slide"],[["←"],"Previous slide"],[["F"],"Fullscreen"]]
  }
];

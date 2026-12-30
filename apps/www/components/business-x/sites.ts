// The three x.com sites the rail's switcher moves between, each with its
// own rail. Business is business.x.com's, verbatim: three sections expand,
// the rest are plain links. Money and Help Center are flat.
export type NavEntry = {
  title: string
  href: string
  // Leaves the clone, in a new tab.
  external?: boolean
  // Other path prefixes the link is current under.
  match?: string[]
}

// Every document under money.x.com's legal index sits at /showcases/hairline/money/<slug>,
// beside the index, so the Legal link names them.
const legalPaths = [
  "acceptable-use-policy",
  "cardholder-agreement",
  "cashback-rewards-terms",
  "digital-wallet-terms",
  "direct-deposit-bonus",
  "ecbsv",
  "ecomm-consent",
  "fdic-conditions",
  "interest-faq",
  "licenses",
  "privacy-policy",
  "stored-value-account",
  "terms-and-conditions",
  "usa-patriot-act",
].map((slug) => `/showcases/hairline/money/${slug}`)

export type SiteKey = "business" | "money" | "help"

export const siteKeys: SiteKey[] = ["business", "money", "help"]

export const sites: Record<
  SiteKey,
  {
    name: string
    domain: string
    href: string
    nav: (NavEntry & { items?: NavEntry[] })[]
  }
> = {
  business: {
    name: "Business",
    domain: "business.linnet.example",
    href: "/showcases/hairline",
    nav: [
      { title: "Introduction", href: "/showcases/hairline" },
      {
        title: "Basics",
        href: "/showcases/hairline/basics",
        items: [
          { title: "Overview", href: "/showcases/hairline/basics" },
          {
            title: "Why Linnet",
            href: "/showcases/hairline/basics/intro-x-for-business",
          },
          {
            title: "Get your business started with Linnet",
            href: "/showcases/hairline/basics/get-your-business-started-with-x",
          },
        ],
      },
      {
        title: "Advertising",
        href: "/showcases/hairline/advertising",
        items: [
          { title: "Overview", href: "/showcases/hairline/advertising" },
          {
            title: "Get started",
            href: "/showcases/hairline/advertising/get-started-with-twitter-ads",
          },
          {
            title: "Best practices",
            href: "/showcases/hairline/advertising/creative-best-practices",
          },
          {
            title: "Measurement",
            href: "/showcases/hairline/advertising/measurement",
          },
          {
            title: "Success Stories",
            href: "/showcases/hairline/success-stories",
          },
        ],
      },
      {
        title: "Products",
        href: "/showcases/hairline/products",
        items: [
          { title: "Overview", href: "/showcases/hairline/products" },
          {
            title: "Vertical Video Ads",
            href: "/showcases/hairline/products/vertical-video-ads",
          },
          {
            title: "Linnet Spaces",
            href: "/showcases/hairline/products/x-spaces",
          },
          {
            title: "Amplify Sponsorships",
            href: "/showcases/hairline/products/amplify-sponsorships",
          },
          {
            title: "Linnet Shopping",
            href: "/showcases/hairline/products/shopping",
          },
          {
            title: "Timeline Takeovers",
            href: "/showcases/hairline/products/timeline-takeovers",
          },
          {
            title: "Spotlight Takeovers",
            href: "/showcases/hairline/products/spotlight-takeovers",
          },
        ],
      },
      { title: "Resources", href: "/showcases/hairline/resources" },
      { title: "Help Center", href: "/showcases/hairline/help" },
      { title: "Blog", href: "/showcases/hairline/blog" },
      {
        title: "Premium Business",
        href: "https://linnet.example/i/premium_business",
      },
    ],
  },
  money: {
    name: "Money",
    domain: "money.linnet.example",
    href: "/showcases/hairline/money",
    nav: [
      { title: "Overview", href: "/showcases/hairline/money" },
      { title: "Features", href: "/showcases/hairline/money#features" },
      {
        title: "Updates",
        href: "https://linnet.example/XMoney",
        external: true,
      },
      { title: "Help", href: "/showcases/hairline/money/faq" },
      {
        title: "Legal",
        href: "/showcases/hairline/money/legal",
        match: legalPaths,
      },
    ],
  },
  help: {
    name: "Help Center",
    domain: "help.linnet.example",
    href: "/showcases/hairline/help-center",
    nav: [
      { title: "Home", href: "/showcases/hairline/help-center" },
      { title: "Using >x<", href: "/showcases/hairline/help-center/using-x" },
      {
        title: "Managing your Account",
        href: "/showcases/hairline/help-center/managing-your-account",
      },
      {
        title: "Safety and Security",
        href: "/showcases/hairline/help-center/safety-and-security",
      },
      {
        title: "Rules and Policies",
        href: "/showcases/hairline/help-center/rules-and-policies",
      },
      {
        title: "Business and Advertising",
        href: "/showcases/hairline/help-center/business-and-advertising",
      },
    ],
  },
}

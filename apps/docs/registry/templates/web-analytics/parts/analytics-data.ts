export type AnalyticsNavId = "dashboard" | "visitors" | "funnels" | "settings"
export type SettingsTabId = "billing" | "general" | "integrations" | "team"
export type DateRangeId = "7d" | "30d" | "90d" | "12m"

export type BreakdownRow = {
  id: string
  name: string
  value: number
  brand?: "google" | "github" | "openai" | "chrome" | "edge" | "firefox" | "safari" | "apple" | "windows" | "linux"
  badge?: string
  country?: string
  source?: string
  browser?: string
}

export type VisitorEvent = {
  id: string
  time: string
  action: string
  path: string
}

export type VisitorRecord = {
  id: string
  name: string
  countryCode: string
  countryName: string
  referrer: string
  browser: string
  os: string
  firstSeen: string
  lastActivity: string
  activeNow: boolean
  activityDots: readonly boolean[]
  pageviews: number
  events: VisitorEvent[]
}

export type FunnelStepConfig = {
  id: string
  label: string
  value: number
}

export type AnalyticsFunnel = {
  id: string
  name: string
  steps: FunnelStepConfig[]
}

export type SeriesPoint = {
  label: string
  visitors: number
  pageViews: number
}

export type SiteKpis = {
  totalVisits: number
  totalVisitsDelta: number
  viewsPerVisit: number
  viewsPerVisitDelta: number
  visitDurationSeconds: number
  visitDurationDelta: number
  bounceRate: number
  bounceRateDelta: number
  uniqueVisitors: number
  uniqueVisitorsDelta: number
  pageViews: number
  pageViewsDelta: number
}

export type AnalyticsSite = {
  id: string
  name: string
  domain: string
  projectId: string
  token: string
  timezone: string
  timeDisplay: string
  currency: string
  monthlyEvents: number
  monthlyLimit: number
  onlineCount: number
  totalVisitorsCount: number
  kpis: SiteKpis
  series: SeriesPoint[]
  pages: {
    top: BreakdownRow[]
    entry: BreakdownRow[]
    exit: BreakdownRow[]
  }
  sources: {
    channels: BreakdownRow[]
    referrers: BreakdownRow[]
    keywords: BreakdownRow[]
  }
  events: BreakdownRow[]
  locations: {
    country: BreakdownRow[]
    region: BreakdownRow[]
    city: BreakdownRow[]
  }
  devices: {
    browser: BreakdownRow[]
    os: BreakdownRow[]
    size: BreakdownRow[]
  }
  utms: {
    source: BreakdownRow[]
    medium: BreakdownRow[]
    campaign: BreakdownRow[]
    term: BreakdownRow[]
    content: BreakdownRow[]
  }
  visitors: VisitorRecord[]
}

export const DATE_RANGES: readonly { id: DateRangeId; label: string; factor: number; previousLabel: string }[] = [
  { id: "7d", label: "Last 7 days", factor: 0.3, previousLabel: "vs previous 7 days" },
  { id: "30d", label: "Last 30 days", factor: 1, previousLabel: "vs previous 30 days" },
  { id: "90d", label: "Last 90 days", factor: 2.8, previousLabel: "vs previous 90 days" },
  { id: "12m", label: "Last 12 months", factor: 10.4, previousLabel: "vs previous year" },
]

export const PRO_TIERS: readonly { pageviews: string; monthlyPrice: number; yearlyMonthlyPrice: number }[] = [
  { pageviews: "10,000", monthlyPrice: 9, yearlyMonthlyPrice: 7.5 },
  { pageviews: "50,000", monthlyPrice: 19, yearlyMonthlyPrice: 15.8 },
  { pageviews: "100,000", monthlyPrice: 29, yearlyMonthlyPrice: 24.2 },
  { pageviews: "250,000", monthlyPrice: 49, yearlyMonthlyPrice: 40.8 },
  { pageviews: "500,000", monthlyPrice: 79, yearlyMonthlyPrice: 65.8 },
  { pageviews: "1,000,000", monthlyPrice: 129, yearlyMonthlyPrice: 107.5 },
]

export const PRO_FEATURES: readonly { label: string; icon: "history" | "users" | "api" | "globe" | "dollar" | "headphones" | "shield" | "bot" }[] = [
  { label: "Forever data retention", icon: "history" },
  { label: "Profiles & journeys", icon: "users" },
  { label: "Public API", icon: "api" },
  { label: "Unlimited websites", icon: "globe" },
  { label: "Revenue analytics", icon: "dollar" },
  { label: "Priority human support", icon: "headphones" },
  { label: "Ad-blocker bypass", icon: "shield" },
  { label: "Advanced bot detection", icon: "bot" },
]

export const PAST_USAGE_ROWS: readonly { period: string; events: string; limit: string }[] = [
  { period: "Nov 5 – Dec 5", events: "1,418", limit: "3,000" },
  { period: "Oct 5 – Nov 5", events: "2,104", limit: "3,000" },
  { period: "Sep 5 – Oct 5", events: "982", limit: "3,000" },
]

export const TIMEZONES: readonly { value: string; label: string; time: string }[] = [
  { value: "Asia/Shanghai", label: "Shanghai, China", time: "10:43 AM" },
  { value: "America/Los_Angeles", label: "San Francisco, US", time: "6:43 PM" },
  { value: "America/New_York", label: "New York, US", time: "9:43 PM" },
  { value: "Europe/London", label: "London, UK", time: "2:43 AM" },
  { value: "Asia/Tokyo", label: "Tokyo, Japan", time: "11:43 AM" },
]

export const CURRENCIES: readonly { value: string; symbol: string; label: string; code: string }[] = [
  { value: "USD", symbol: "$", label: "United States Dollar", code: "USD" },
  { value: "EUR", symbol: "€", label: "Euro", code: "EUR" },
  { value: "GBP", symbol: "£", label: "British Pound", code: "GBP" },
  { value: "JPY", symbol: "¥", label: "Japanese Yen", code: "JPY" },
  { value: "CNY", symbol: "¥", label: "Chinese Yuan", code: "CNY" },
]

export const BLOCKED_COUNTRY_OPTIONS: readonly string[] = [
  "China",
  "United States",
  "United Kingdom",
  "Germany",
  "France",
  "Japan",
  "Singapore",
  "Canada",
  "Australia",
  "Brazil",
]

export const FUNNEL_PRESETS: readonly { id: string; name: string; steps: FunnelStepConfig[] }[] = [
  {
    id: "signup",
    name: "Signup conversion",
    steps: [
      { id: "landing", label: "Landing view", value: 1480 },
      { id: "docs", label: "Docs visit", value: 890 },
      { id: "cli", label: "CLI copied", value: 412 },
      { id: "signup", label: "Account created", value: 164 },
    ],
  },
  {
    id: "docs-install",
    name: "Docs to component install",
    steps: [
      { id: "home", label: "Homepage", value: 1020 },
      { id: "gallery", label: "Components gallery", value: 640 },
      { id: "component", label: "Component detail", value: 380 },
      { id: "install", label: "Install command copied", value: 215 },
    ],
  },
  {
    id: "checkout",
    name: "Checkout upgrade flow",
    steps: [
      { id: "pricing", label: "Pricing view", value: 520 },
      { id: "tier", label: "Plan configured", value: 265 },
      { id: "billing", label: "Billing opened", value: 140 },
      { id: "paid", label: "Subscription active", value: 82 },
    ],
  },
]

const DAY_LABELS = [
  "10.", "11.", "12.", "13.", "14.", "15.", "16.", "17.", "18.", "19.",
  "20.", "21.", "22.", "23.", "24.", "25.", "26.", "27.", "28.", "29.",
  "30.", "01.", "02.", "03.", "04.", "05.", "06.", "07.", "08.", "09.",
]

const DOCS_VISITOR_COUNTS = [1, 1, 1, 1, 2, 2, 4, 2, 6, 4, 6, 1, 7, 3, 4, 1, 4, 5, 3, 7, 2, 4, 4, 3, 4, 6, 5, 4, 4, 4]
const STORE_VISITOR_COUNTS = [18, 22, 19, 25, 31, 28, 34, 30, 38, 42, 36, 45, 49, 44, 51, 47, 53, 62, 58, 66, 61, 64, 59, 71, 68, 75, 72, 79, 82, 86]
const BLOG_VISITOR_COUNTS = [6, 8, 7, 10, 9, 12, 14, 11, 15, 13, 18, 16, 21, 19, 17, 22, 24, 20, 26, 23, 25, 21, 27, 24, 29, 31, 28, 30, 26, 33]

function buildSeries(counts: number[], viewRatio: number): SeriesPoint[] {
  return DAY_LABELS.map((label, i) => {
    const v = counts[i] ?? 2
    return {
      label,
      visitors: v,
      pageViews: Math.max(v, Math.round(v * viewRatio)),
    }
  })
}

const DOCS_VISITORS: VisitorRecord[] = [
  { id: "v-1", name: "5b3cb9417a", countryCode: "CN", countryName: "China", referrer: "direct/unknown", browser: "Chrome", os: "macOS", firstSeen: "09 Dec 26", lastActivity: "1h ago", activeNow: false, activityDots: [false, false, false, false, false, false, true], pageviews: 4, events: [{ id: "e1", time: "10:12 AM", action: "page_view", path: "/" }, { id: "e2", time: "10:14 AM", action: "page_view", path: "/docs/components/button" }] },
  { id: "v-2", name: "595bdaaa04", countryCode: "CN", countryName: "China", referrer: "direct/unknown", browser: "Chrome", os: "Windows", firstSeen: "09 Dec 26", lastActivity: "3h ago", activeNow: false, activityDots: [false, false, false, false, false, false, true], pageviews: 2, events: [{ id: "e3", time: "08:05 AM", action: "page_view", path: "/docs/tokens/radius" }] },
  { id: "v-3", name: "e6a1d22567", countryCode: "CN", countryName: "China", referrer: "direct/unknown", browser: "Chrome", os: "macOS", firstSeen: "09 Dec 26", lastActivity: "5h ago", activeNow: false, activityDots: [false, false, false, false, false, true, true], pageviews: 3, events: [{ id: "e4", time: "06:21 AM", action: "page_view", path: "/components" }] },
  { id: "v-4", name: "de830e3a83", countryCode: "CN", countryName: "China", referrer: "direct/unknown", browser: "Edge", os: "Windows", firstSeen: "09 Dec 26", lastActivity: "7h ago", activeNow: false, activityDots: [false, false, false, false, false, false, true], pageviews: 2, events: [{ id: "e5", time: "04:10 AM", action: "page_view", path: "/docs/cli" }] },
  { id: "v-5", name: "bf6071c283", countryCode: "SG", countryName: "Singapore", referrer: "google.com", browser: "Chrome", os: "macOS", firstSeen: "09 Dec 26", lastActivity: "10h ago", activeNow: false, activityDots: [false, false, false, false, false, false, true], pageviews: 5, events: [{ id: "e6", time: "12:50 AM", action: "page_view", path: "/docs/components/app-shell" }] },
  { id: "v-6", name: "b40114320c", countryCode: "CN", countryName: "China", referrer: "direct/unknown", browser: "Chrome", os: "Linux", firstSeen: "08 Dec 26", lastActivity: "10h ago", activeNow: false, activityDots: [false, false, false, false, true, false, false], pageviews: 1, events: [{ id: "e7", time: "12:18 AM", action: "page_view", path: "/" }] },
  { id: "v-7", name: "316d89f51e", countryCode: "US", countryName: "United States", referrer: "chatgpt.com", browser: "Chrome", os: "macOS", firstSeen: "08 Dec 26", lastActivity: "13h ago", activeNow: false, activityDots: [false, false, false, false, true, false, false], pageviews: 6, events: [{ id: "e8", time: "09:42 PM", action: "page_view", path: "/docs/design-skill" }] },
  { id: "v-8", name: "50dbf96c0f", countryCode: "CN", countryName: "China", referrer: "direct/unknown", browser: "Chrome", os: "Windows", firstSeen: "08 Dec 26", lastActivity: "1d ago", activeNow: false, activityDots: [false, false, false, true, false, false, false], pageviews: 2, events: [{ id: "e9", time: "Yesterday", action: "page_view", path: "/search" }] },
  { id: "v-9", name: "1032142ae9", countryCode: "CN", countryName: "China", referrer: "direct/unknown", browser: "Firefox", os: "Linux", firstSeen: "08 Dec 26", lastActivity: "1d ago", activeNow: false, activityDots: [false, false, true, false, false, true, false], pageviews: 4, events: [{ id: "e10", time: "Yesterday", action: "page_view", path: "/blocks" }] },
  { id: "v-10", name: "7e8860eef0", countryCode: "CN", countryName: "China", referrer: "direct/unknown", browser: "Chrome", os: "macOS", firstSeen: "08 Dec 26", lastActivity: "1d ago", activeNow: false, activityDots: [false, false, false, true, true, false, false], pageviews: 3, events: [{ id: "e11", time: "Yesterday", action: "page_view", path: "/screens" }] },
  { id: "v-11", name: "9c4410ab82", countryCode: "JP", countryName: "Japan", referrer: "github.com", browser: "Safari", os: "macOS", firstSeen: "07 Dec 26", lastActivity: "2d ago", activeNow: false, activityDots: [false, true, false, false, false, true, false], pageviews: 5, events: [{ id: "e12", time: "2d ago", action: "page_view", path: "/docs/components/trend-chart" }] },
  { id: "v-12", name: "4a991c7d31", countryCode: "US", countryName: "United States", referrer: "google.com", browser: "Chrome", os: "Windows", firstSeen: "07 Dec 26", lastActivity: "2d ago", activeNow: false, activityDots: [false, true, true, false, false, false, false], pageviews: 3, events: [{ id: "e13", time: "2d ago", action: "page_view", path: "/docs/colors" }] },
  { id: "v-13", name: "c180f3e944", countryCode: "GB", countryName: "United Kingdom", referrer: "github.com", browser: "Firefox", os: "Linux", firstSeen: "06 Dec 26", lastActivity: "3d ago", activeNow: false, activityDots: [true, false, true, false, false, false, false], pageviews: 4, events: [{ id: "e14", time: "3d ago", action: "page_view", path: "/docs/components/simple-table" }] },
  { id: "v-14", name: "f02a71de09", countryCode: "HK", countryName: "Hong Kong", referrer: "google.com", browser: "Safari", os: "iOS", firstSeen: "06 Dec 26", lastActivity: "3d ago", activeNow: false, activityDots: [true, false, false, false, true, false, false], pageviews: 2, events: [{ id: "e15", time: "3d ago", action: "page_view", path: "/components" }] },
  { id: "v-15", name: "88e1320b4c", countryCode: "KR", countryName: "Korea", referrer: "direct/unknown", browser: "Chrome", os: "Android", firstSeen: "05 Dec 26", lastActivity: "4d ago", activeNow: false, activityDots: [true, true, false, false, false, false, false], pageviews: 2, events: [{ id: "e16", time: "4d ago", action: "page_view", path: "/docs/getting-started" }] },
  { id: "v-16", name: "2d57b91a65", countryCode: "FR", countryName: "France", referrer: "google.com", browser: "Chrome", os: "macOS", firstSeen: "05 Dec 26", lastActivity: "4d ago", activeNow: false, activityDots: [true, false, false, true, false, false, false], pageviews: 3, events: [{ id: "e17", time: "4d ago", action: "page_view", path: "/docs/components/stat-card" }] },
  { id: "v-17", name: "67af204e18", countryCode: "US", countryName: "United States", referrer: "chatgpt.com", browser: "Chrome", os: "macOS", firstSeen: "04 Dec 26", lastActivity: "5d ago", activeNow: false, activityDots: [true, false, false, false, false, false, false], pageviews: 4, events: [{ id: "e18", time: "5d ago", action: "page_view", path: "/docs/components/bar-list" }] },
  { id: "v-18", name: "a319c87f20", countryCode: "DE", countryName: "Germany", referrer: "github.com", browser: "Firefox", os: "Linux", firstSeen: "04 Dec 26", lastActivity: "5d ago", activeNow: false, activityDots: [true, false, true, false, false, false, false], pageviews: 2, events: [{ id: "e19", time: "5d ago", action: "page_view", path: "/docs/components/funnel-chart" }] },
  { id: "v-19", name: "11bd9e4402", countryCode: "SG", countryName: "Singapore", referrer: "google.com", browser: "Edge", os: "Windows", firstSeen: "03 Dec 26", lastActivity: "6d ago", activeNow: false, activityDots: [false, true, false, false, false, false, false], pageviews: 3, events: [{ id: "e20", time: "6d ago", action: "page_view", path: "/docs/changelog" }] },
  { id: "v-20", name: "90fc318a5d", countryCode: "JP", countryName: "Japan", referrer: "direct/unknown", browser: "Chrome", os: "macOS", firstSeen: "03 Dec 26", lastActivity: "6d ago", activeNow: false, activityDots: [true, false, false, false, false, false, false], pageviews: 1, events: [{ id: "e21", time: "6d ago", action: "page_view", path: "/" }] },
  { id: "v-21", name: "d472e19c3b", countryCode: "AR", countryName: "Argentina", referrer: "google.com", browser: "Chrome", os: "Windows", firstSeen: "02 Dec 26", lastActivity: "7d ago", activeNow: false, activityDots: [true, false, false, false, false, false, false], pageviews: 2, events: [{ id: "e22", time: "7d ago", action: "page_view", path: "/docs/getting-started" }] },
  { id: "v-22", name: "4e89a21f7c", countryCode: "ID", countryName: "Indonesia", referrer: "direct/unknown", browser: "Chrome", os: "Android", firstSeen: "02 Dec 26", lastActivity: "7d ago", activeNow: false, activityDots: [false, true, false, false, false, false, false], pageviews: 1, events: [{ id: "e23", time: "7d ago", action: "page_view", path: "/docs/cli" }] },
]

const STORE_VISITORS: VisitorRecord[] = DOCS_VISITORS.slice(0, 14).map((v, i) => ({
  ...v,
  id: `store-${v.id}`,
  activeNow: i < 3,
  lastActivity: i === 0 ? "Just now" : i === 1 ? "4m ago" : i === 2 ? "12m ago" : v.lastActivity,
  referrer: i % 3 === 0 ? "google.com" : i % 3 === 1 ? "chatgpt.com" : "direct/unknown",
  pageviews: v.pageviews + 3,
  events: [
    { id: `se-${i}-1`, time: "Just now", action: "checkout_started", path: "/checkout" },
    { id: `se-${i}-2`, time: "2m ago", action: "page_view", path: "/pricing" },
  ],
}))

const BLOG_VISITORS: VisitorRecord[] = DOCS_VISITORS.slice(0, 12).map((v, i) => ({
  ...v,
  id: `blog-${v.id}`,
  activeNow: i === 0,
  lastActivity: i === 0 ? "2m ago" : v.lastActivity,
  referrer: i % 2 === 0 ? "github.com" : "google.com",
  pageviews: v.pageviews + 1,
  events: [{ id: `be-${i}-1`, time: "4m ago", action: "newsletter_subscribed", path: "/posts/design-tokens" }],
}))

export const INITIAL_SITES: AnalyticsSite[] = [
  {
    id: "acme-docs",
    name: "Acme Docs",
    domain: "acme.dev",
    projectId: "project_01j4gmxnhae97afhvwh32jh91j",
    token: "bcn_live_7f4a92c01e84d6b53a190c8f",
    timezone: "Asia/Shanghai",
    timeDisplay: "10:42 AM",
    currency: "USD",
    monthlyEvents: 24,
    monthlyLimit: 3000,
    onlineCount: 0,
    totalVisitorsCount: 5753,
    kpis: {
      totalVisits: 104,
      totalVisitsDelta: -11,
      viewsPerVisit: 1.04,
      viewsPerVisitDelta: -7,
      visitDurationSeconds: 8,
      visitDurationDelta: 223,
      bounceRate: 97,
      bounceRateDelta: 1,
      uniqueVisitors: 102,
      uniqueVisitorsDelta: -8,
      pageViews: 108,
      pageViewsDelta: -17,
    },
    series: buildSeries(DOCS_VISITOR_COUNTS, 1.06),
    pages: {
      top: [
        { id: "p-1", name: "/", value: 19 },
        { id: "p-2", name: "/docs/getting-started", value: 12 },
        { id: "p-3", name: "/docs/components/button", value: 11 },
        { id: "p-4", name: "/docs/tokens/radius", value: 8 },
        { id: "p-5", name: "/search", value: 7 },
        { id: "p-6", name: "/docs/components/app-shell", value: 6 },
        { id: "p-7", name: "/docs/cli", value: 6 },
        { id: "p-8", name: "/components", value: 5 },
        { id: "p-9", name: "/docs/design-skill", value: 5 },
        { id: "p-10", name: "/blocks", value: 4 },
        { id: "p-11", name: "/screens", value: 4 },
        { id: "p-12", name: "/docs/colors", value: 3 },
        { id: "p-13", name: "/docs/components/stat-card", value: 3 },
        { id: "p-14", name: "/docs/components/trend-chart", value: 3 },
        { id: "p-15", name: "/docs/components/bar-list", value: 2 },
        { id: "p-16", name: "/docs/components/simple-table", value: 2 },
        { id: "p-17", name: "/docs/components/funnel-chart", value: 2 },
        { id: "p-18", name: "/docs/components/date-range-picker", value: 2 },
        { id: "p-19", name: "/docs/components/command-palette", value: 1 },
        { id: "p-20", name: "/docs/changelog", value: 1 },
        { id: "p-21", name: "/docs/shadows", value: 1 },
      ],
      entry: [
        { id: "pe-1", name: "/", value: 28 },
        { id: "pe-2", name: "/docs/getting-started", value: 18 },
        { id: "pe-3", name: "/components", value: 15 },
        { id: "pe-4", name: "/docs/components/app-shell", value: 11 },
        { id: "pe-5", name: "/docs/cli", value: 9 },
        { id: "pe-6", name: "/docs/design-skill", value: 7 },
        { id: "pe-7", name: "/blocks", value: 6 },
        { id: "pe-8", name: "/screens", value: 5 },
        { id: "pe-9", name: "/docs/tokens/radius", value: 3 },
        { id: "pe-10", name: "/docs/colors", value: 2 },
      ],
      exit: [
        { id: "px-1", name: "/", value: 24 },
        { id: "px-2", name: "/docs/cli", value: 19 },
        { id: "px-3", name: "/docs/components/button", value: 14 },
        { id: "px-4", name: "/docs/components/app-shell", value: 12 },
        { id: "px-5", name: "/search", value: 9 },
        { id: "px-6", name: "/docs/design-skill", value: 8 },
        { id: "px-7", name: "/components", value: 6 },
        { id: "px-8", name: "/blocks", value: 5 },
        { id: "px-9", name: "/screens", value: 4 },
        { id: "px-10", name: "/docs/changelog", value: 3 },
      ],
    },
    sources: {
      channels: [
        { id: "sc-1", name: "Direct", value: 94 },
        { id: "sc-2", name: "Organic Search", value: 11, brand: "google", source: "google.com" },
        { id: "sc-3", name: "AI Assistants", value: 2, brand: "openai", source: "chatgpt.com" },
        { id: "sc-4", name: "Referral", value: 1, brand: "github", source: "github.com" },
      ],
      referrers: [
        { id: "sr-1", name: "direct/unknown", value: 94, source: "direct/unknown" },
        { id: "sr-2", name: "google.com", value: 11, brand: "google", source: "google.com" },
        { id: "sr-3", name: "github.com", value: 1, brand: "github", source: "github.com" },
      ],
      keywords: [
        { id: "sk-1", name: "react component registry", value: 6, brand: "google", source: "google.com" },
        { id: "sk-2", name: "design system tokens", value: 3, brand: "google", source: "google.com" },
        { id: "sk-3", name: "desktop ui primitives", value: 2, brand: "google", source: "google.com" },
      ],
    },
    events: [],
    locations: {
      country: [
        { id: "lc-1", name: "China", value: 81, badge: "CN", country: "CN" },
        { id: "lc-2", name: "United States", value: 5, badge: "US", country: "US" },
        { id: "lc-3", name: "Hong Kong", value: 3, badge: "HK", country: "HK" },
        { id: "lc-4", name: "United Kingdom", value: 2, badge: "GB", country: "GB" },
        { id: "lc-5", name: "Japan", value: 2, badge: "JP", country: "JP" },
        { id: "lc-6", name: "Singapore", value: 2, badge: "SG", country: "SG" },
        { id: "lc-7", name: "Argentina", value: 1, badge: "AR", country: "AR" },
        { id: "lc-8", name: "France", value: 1, badge: "FR", country: "FR" },
        { id: "lc-9", name: "Indonesia", value: 1, badge: "ID", country: "ID" },
        { id: "lc-10", name: "Korea", value: 1, badge: "KR", country: "KR" },
        { id: "lc-11", name: "Germany", value: 1, badge: "DE", country: "DE" },
        { id: "lc-12", name: "Canada", value: 1, badge: "CA", country: "CA" },
        { id: "lc-13", name: "Australia", value: 1, badge: "AU", country: "AU" },
      ],
      region: [
        { id: "lr-1", name: "Guangdong", value: 34, badge: "CN", country: "CN" },
        { id: "lr-2", name: "Beijing", value: 26, badge: "CN", country: "CN" },
        { id: "lr-3", name: "Shanghai", value: 21, badge: "CN", country: "CN" },
        { id: "lr-4", name: "California", value: 5, badge: "US", country: "US" },
        { id: "lr-5", name: "Central", value: 3, badge: "HK", country: "HK" },
      ],
      city: [
        { id: "ly-1", name: "Shenzhen", value: 29, badge: "CN", country: "CN" },
        { id: "ly-2", name: "Beijing", value: 26, badge: "CN", country: "CN" },
        { id: "ly-3", name: "Shanghai", value: 21, badge: "CN", country: "CN" },
        { id: "ly-4", name: "San Francisco", value: 4, badge: "US", country: "US" },
        { id: "ly-5", name: "Tokyo", value: 2, badge: "JP", country: "JP" },
      ],
    },
    devices: {
      browser: [
        { id: "db-1", name: "Chrome", value: 95, brand: "chrome", browser: "Chrome" },
        { id: "db-2", name: "Edge", value: 3, brand: "edge", browser: "Edge" },
        { id: "db-3", name: "Safari", value: 2, brand: "safari", browser: "Safari" },
        { id: "db-4", name: "Chrome WebView", value: 1, brand: "chrome", browser: "Chrome" },
        { id: "db-5", name: "Firefox", value: 1, brand: "firefox", browser: "Firefox" },
      ],
      os: [
        { id: "do-1", name: "macOS", value: 48, brand: "apple" },
        { id: "do-2", name: "Windows", value: 36, brand: "windows" },
        { id: "do-3", name: "Linux", value: 12, brand: "linux" },
        { id: "do-4", name: "iOS", value: 4, brand: "apple" },
      ],
      size: [
        { id: "ds-1", name: "Desktop", value: 89 },
        { id: "ds-2", name: "Mobile", value: 11 },
        { id: "ds-3", name: "Tablet", value: 2 },
      ],
    },
    utms: {
      source: [{ id: "us-1", name: "chatgpt.com", value: 1, source: "chatgpt.com" }],
      medium: [{ id: "um-1", name: "referral", value: 1 }],
      campaign: [{ id: "uc-1", name: "launch-v3", value: 1 }],
      term: [{ id: "ut-1", name: "ui-library", value: 1 }],
      content: [{ id: "un-1", name: "hero-link", value: 1 }],
    },
    visitors: DOCS_VISITORS,
  },
  {
    id: "acme-store",
    name: "Acme Store",
    domain: "shop.acme.dev",
    projectId: "project_01j4gmxshop28xkqp179z2bc",
    token: "bcn_live_9e22c5b801f3a47d62e189ab",
    timezone: "America/Los_Angeles",
    timeDisplay: "6:42 PM",
    currency: "USD",
    monthlyEvents: 1840,
    monthlyLimit: 3000,
    onlineCount: 3,
    totalVisitorsCount: 18420,
    kpis: {
      totalVisits: 1624,
      totalVisitsDelta: 18,
      viewsPerVisit: 3.42,
      viewsPerVisitDelta: 9,
      visitDurationSeconds: 146,
      visitDurationDelta: 24,
      bounceRate: 34,
      bounceRateDelta: -6,
      uniqueVisitors: 1290,
      uniqueVisitorsDelta: 21,
      pageViews: 5554,
      pageViewsDelta: 29,
    },
    series: buildSeries(STORE_VISITOR_COUNTS, 4.1),
    pages: {
      top: [
        { id: "sp-1", name: "/", value: 1240 },
        { id: "sp-2", name: "/pricing", value: 890 },
        { id: "sp-3", name: "/templates", value: 642 },
        { id: "sp-4", name: "/checkout", value: 318 },
        { id: "sp-5", name: "/changelog", value: 204 },
      ],
      entry: [
        { id: "spe-1", name: "/", value: 780 },
        { id: "spe-2", name: "/pricing", value: 420 },
        { id: "spe-3", name: "/templates", value: 290 },
      ],
      exit: [
        { id: "spx-1", name: "/checkout", value: 312 },
        { id: "spx-2", name: "/pricing", value: 280 },
        { id: "spx-3", name: "/", value: 240 },
      ],
    },
    sources: {
      channels: [
        { id: "ssc-1", name: "Organic Search", value: 680, brand: "google", source: "google.com" },
        { id: "ssc-2", name: "Direct", value: 520, source: "direct/unknown" },
        { id: "ssc-3", name: "Referral", value: 210, brand: "github", source: "github.com" },
      ],
      referrers: [
        { id: "ssr-1", name: "google.com", value: 680, brand: "google", source: "google.com" },
        { id: "ssr-2", name: "direct/unknown", value: 520, source: "direct/unknown" },
        { id: "ssr-3", name: "github.com", value: 190, brand: "github", source: "github.com" },
        { id: "ssr-4", name: "chatgpt.com", value: 140, brand: "openai", source: "chatgpt.com" },
      ],
      keywords: [
        { id: "ssk-1", name: "acme store pro", value: 310, brand: "google", source: "google.com" },
        { id: "ssk-2", name: "react templates", value: 195, brand: "google", source: "google.com" },
      ],
    },
    events: [
      { id: "ev-1", name: "checkout_started", value: 318 },
      { id: "ev-2", name: "plan_upgraded", value: 94 },
      { id: "ev-3", name: "docs_search", value: 420 },
      { id: "ev-4", name: "signup_completed", value: 212 },
    ],
    locations: {
      country: [
        { id: "slc-1", name: "United States", value: 610, badge: "US", country: "US" },
        { id: "slc-2", name: "United Kingdom", value: 224, badge: "GB", country: "GB" },
        { id: "slc-3", name: "Germany", value: 185, badge: "DE", country: "DE" },
        { id: "slc-4", name: "Japan", value: 142, badge: "JP", country: "JP" },
        { id: "slc-5", name: "China", value: 129, badge: "CN", country: "CN" },
      ],
      region: [
        { id: "slr-1", name: "California", value: 290, badge: "US", country: "US" },
        { id: "slr-2", name: "New York", value: 170, badge: "US", country: "US" },
        { id: "slr-3", name: "London", value: 142, badge: "GB", country: "GB" },
      ],
      city: [
        { id: "sly-1", name: "San Francisco", value: 210, badge: "US", country: "US" },
        { id: "sly-2", name: "London", value: 142, badge: "GB", country: "GB" },
        { id: "sly-3", name: "Tokyo", value: 118, badge: "JP", country: "JP" },
      ],
    },
    devices: {
      browser: [
        { id: "sdb-1", name: "Chrome", value: 840, brand: "chrome", browser: "Chrome" },
        { id: "sdb-2", name: "Safari", value: 280, brand: "safari", browser: "Safari" },
        { id: "sdb-3", name: "Firefox", value: 98, brand: "firefox", browser: "Firefox" },
        { id: "sdb-4", name: "Edge", value: 72, brand: "edge", browser: "Edge" },
      ],
      os: [
        { id: "sdo-1", name: "macOS", value: 680, brand: "apple" },
        { id: "sdo-2", name: "Windows", value: 410, brand: "windows" },
        { id: "sdo-3", name: "iOS", value: 145, brand: "apple" },
      ],
      size: [
        { id: "sds-1", name: "Desktop", value: 1090 },
        { id: "sds-2", name: "Mobile", value: 185 },
        { id: "sds-3", name: "Tablet", value: 15 },
      ],
    },
    utms: {
      source: [
        { id: "sus-1", name: "chatgpt.com", value: 140, source: "chatgpt.com" },
        { id: "sus-2", name: "newsletter", value: 88 },
      ],
      medium: [{ id: "sum-1", name: "organic", value: 140 }],
      campaign: [{ id: "suc-1", name: "winter-release", value: 95 }],
      term: [{ id: "sut-1", name: "pro-plan", value: 42 }],
      content: [{ id: "sun-1", name: "cta-card", value: 42 }],
    },
    visitors: STORE_VISITORS,
  },
  {
    id: "acme-blog",
    name: "Acme Blog",
    domain: "blog.acme.dev",
    projectId: "project_01j4gmxblog19nmq44p8xy10",
    token: "bcn_live_3a80e4c19d77b62109fe342d",
    timezone: "America/New_York",
    timeDisplay: "9:42 PM",
    currency: "USD",
    monthlyEvents: 612,
    monthlyLimit: 3000,
    onlineCount: 1,
    totalVisitorsCount: 9120,
    kpis: {
      totalVisits: 620,
      totalVisitsDelta: 14,
      viewsPerVisit: 1.85,
      viewsPerVisitDelta: 5,
      visitDurationSeconds: 112,
      visitDurationDelta: 16,
      bounceRate: 58,
      bounceRateDelta: -4,
      uniqueVisitors: 540,
      uniqueVisitorsDelta: 12,
      pageViews: 1147,
      pageViewsDelta: 19,
    },
    series: buildSeries(BLOG_VISITOR_COUNTS, 2.05),
    pages: {
      top: [
        { id: "bp-1", name: "/", value: 320 },
        { id: "bp-2", name: "/posts/design-tokens", value: 245 },
        { id: "bp-3", name: "/posts/concentric-radii", value: 198 },
        { id: "bp-4", name: "/posts/desktop-density", value: 162 },
        { id: "bp-5", name: "/rss.xml", value: 74 },
      ],
      entry: [
        { id: "bpe-1", name: "/posts/design-tokens", value: 210 },
        { id: "bpe-2", name: "/", value: 185 },
        { id: "bpe-3", name: "/posts/concentric-radii", value: 145 },
      ],
      exit: [
        { id: "bpx-1", name: "/posts/design-tokens", value: 175 },
        { id: "bpx-2", name: "/", value: 140 },
        { id: "bpx-3", name: "/posts/desktop-density", value: 118 },
      ],
    },
    sources: {
      channels: [
        { id: "bsc-1", name: "Organic Search", value: 280, brand: "google", source: "google.com" },
        { id: "bsc-2", name: "Referral", value: 160, brand: "github", source: "github.com" },
        { id: "bsc-3", name: "Direct", value: 100, source: "direct/unknown" },
      ],
      referrers: [
        { id: "bsr-1", name: "google.com", value: 280, brand: "google", source: "google.com" },
        { id: "bsr-2", name: "github.com", value: 160, brand: "github", source: "github.com" },
        { id: "bsr-3", name: "direct/unknown", value: 100, source: "direct/unknown" },
      ],
      keywords: [
        { id: "bsk-1", name: "concentric border radius css", value: 118, brand: "google", source: "google.com" },
        { id: "bsk-2", name: "oklch design tokens", value: 84, brand: "google", source: "google.com" },
      ],
    },
    events: [
      { id: "bev-1", name: "newsletter_subscribed", value: 68 },
      { id: "bev-2", name: "article_shared", value: 44 },
    ],
    locations: {
      country: [
        { id: "blc-1", name: "United States", value: 220, badge: "US", country: "US" },
        { id: "blc-2", name: "China", value: 130, badge: "CN", country: "CN" },
        { id: "blc-3", name: "Japan", value: 78, badge: "JP", country: "JP" },
        { id: "blc-4", name: "United Kingdom", value: 64, badge: "GB", country: "GB" },
      ],
      region: [
        { id: "blr-1", name: "California", value: 120, badge: "US", country: "US" },
        { id: "blr-2", name: "Tokyo", value: 78, badge: "JP", country: "JP" },
      ],
      city: [
        { id: "bly-1", name: "San Francisco", value: 92, badge: "US", country: "US" },
        { id: "bly-2", name: "Tokyo", value: 78, badge: "JP", country: "JP" },
      ],
    },
    devices: {
      browser: [
        { id: "bdb-1", name: "Chrome", value: 360, brand: "chrome", browser: "Chrome" },
        { id: "bdb-2", name: "Safari", value: 112, brand: "safari", browser: "Safari" },
        { id: "bdb-3", name: "Firefox", value: 68, brand: "firefox", browser: "Firefox" },
      ],
      os: [
        { id: "bdo-1", name: "macOS", value: 310, brand: "apple" },
        { id: "bdo-2", name: "Linux", value: 120, brand: "linux" },
        { id: "bdo-3", name: "Windows", value: 110, brand: "windows" },
      ],
      size: [
        { id: "bds-1", name: "Desktop", value: 455 },
        { id: "bds-2", name: "Mobile", value: 85 },
      ],
    },
    utms: {
      source: [{ id: "bus-1", name: "github.com", value: 64, brand: "github", source: "github.com" }],
      medium: [{ id: "bum-1", name: "social", value: 64 }],
      campaign: [{ id: "buc-1", name: "engineering-notes", value: 64 }],
      term: [{ id: "but-1", name: "tokens", value: 31 }],
      content: [{ id: "bun-1", name: "post-footer", value: 31 }],
    },
    visitors: BLOG_VISITORS,
  },
]

export function scaleCount(value: number, factor: number): number {
  return Math.max(1, Math.round(value * factor))
}

export function formatDuration(seconds: number): string {
  if (seconds < 60) return `${seconds}s`
  const m = Math.floor(seconds / 60)
  const s = seconds % 60
  return s === 0 ? `${m}m` : `${m}m ${s}s`
}

export function answerAnalyticsQuery(site: AnalyticsSite, rangeId: DateRangeId, rawQuery: string): string {
  const range = DATE_RANGES.find((r) => r.id === rangeId) ?? DATE_RANGES[1]
  const q = rawQuery.toLowerCase()
  const factor = range.factor

  if (q.includes("page") || q.includes("top") || q.includes("url")) {
    const top = site.pages.top.slice(0, 3)
    return `Top pages on ${site.domain} (${range.label}): ${top.map((p) => `${p.name} (${scaleCount(p.value, factor)})`).join(", ")}.`
  }
  if (q.includes("source") || q.includes("referrer") || q.includes("traffic")) {
    const topRef = site.sources.referrers[0]
    return `${site.domain} logged ${scaleCount(site.kpis.uniqueVisitors, factor)} unique visitors (${site.kpis.uniqueVisitorsDelta}% ${range.previousLabel}). Top referrer is ${topRef?.name ?? "direct/unknown"} (${scaleCount(topRef?.value ?? 0, factor)}).`
  }
  if (q.includes("bounce") || q.includes("duration") || q.includes("visit")) {
    return `${site.domain} averages ${site.kpis.viewsPerVisit.toFixed(2)} views per visit, ${formatDuration(site.kpis.visitDurationSeconds)} visit duration, and ${site.kpis.bounceRate}% bounce rate.`
  }
  if (q.includes("country") || q.includes("location") || q.includes("where")) {
    const topLoc = site.locations.country[0]
    return `Top location for ${site.domain} is ${topLoc?.name ?? "Unknown"} (${scaleCount(topLoc?.value ?? 0, factor)} visits across ${site.locations.country.length} countries).`
  }
  if (q.includes("browser") || q.includes("device") || q.includes("os")) {
    const topBrowser = site.devices.browser[0]
    return `${topBrowser?.name ?? "Chrome"} leads browsers on ${site.domain} with ${scaleCount(topBrowser?.value ?? 0, factor)} visits.`
  }
  if (q.includes("event")) {
    return site.events.length === 0
      ? `${site.domain} has 0 custom events recorded in ${range.label}. Send events via beacon.track().`
      : `Top custom event on ${site.domain}: ${site.events[0].name} (${scaleCount(site.events[0].value, factor)}).`
  }
  return `${site.domain} summary (${range.label}): ${scaleCount(site.kpis.totalVisits, factor)} visits, ${scaleCount(site.kpis.pageViews, factor)} page views, top page "${site.pages.top[0]?.name ?? "/"}".`
}

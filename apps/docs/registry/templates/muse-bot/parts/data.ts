export type MuseView = "chat" | "activity" | "goals" | "feed" | "ideas" | "library"

export type ApprovalStatus = "pending" | "approved" | "declined"

export type ApprovalRequest = {
  id: string
  title: string
  category: "email" | "booking" | "form"
  irreversible: boolean
  summary: string
  details: { label: string; value: string }[]
  status: ApprovalStatus
  timestamp: string
}

export type ArtifactKind = "itinerary" | "tracker" | "analysis"

export type MuseArtifact = {
  id: string
  title: string
  kind: ArtifactKind
  updatedAt: string
  summary: string
  highlights: { label: string; value: string; note?: string }[]
  sections: { heading: string; items: string[] }[]
}

export type ChatBubble = {
  id: string
  sender: "user" | "muse"
  text: string
  time: string
  proactive?: boolean
  approvalId?: string
  artifactId?: string
}

export type ChatThread = {
  id: string
  title: string
  subtitle: string
  isMain?: boolean
  unread?: number
  statusDot?: "success" | "warning" | "info"
  messages: ChatBubble[]
}

export type ActivityItem = {
  id: string
  title: string
  detail: string
  status: "working" | "scheduled" | "completed"
  app: string
  time: string
}

export type GoalStep = {
  id: string
  label: string
  done: boolean
  byMuse?: boolean
}

export type MuseGoal = {
  id: string
  title: string
  cadence: string
  summary: string
  steps: GoalStep[]
}

export type FeedPost = {
  id: string
  topic: string
  title: string
  summary: string
  source: string
  time: string
  saved?: boolean
}

export type MuseIdea = {
  id: string
  area: string
  title: string
  reason: string
  prompt: string
}

export type ConnectedApp = {
  id: string
  name: string
  scope: string
  connected: boolean
}

export type GuardrailPolicy = {
  id: string
  label: string
  description: string
  enabled: boolean
}

export const MUSE_AGENT = {
  name: "Muse",
  role: "Personal AI Agent",
  vmName: "muse-vm-04",
  vmSpec: "Secure Linux VM · Browser ready",
  workingSummary: "Watching school emails & checking flights",
}

export const INITIAL_APPROVALS: ApprovalRequest[] = [
  {
    id: "apr-tryouts",
    title: "Submit Leo's Fall Soccer Tryout Form",
    category: "form",
    irreversible: true,
    summary: "Deadline closes in 12 hours. Filled from your family profile on Northside Youth Athletics.",
    details: [
      { label: "Portal", value: "northsideathletics.org" },
      { label: "Player", value: "Leo Chen (U10)" },
      { label: "Fee", value: "$0.00 (tryout)" },
      { label: "Window", value: "Closes tonight · 21:00" },
    ],
    status: "pending",
    timestamp: "09:42",
  },
  {
    id: "apr-dinner",
    title: "Reserve dinner at La Bicyclette",
    category: "booking",
    irreversible: true,
    summary: "Outdoor patio table for 4 on Saturday evening in Carmel-by-the-Sea.",
    details: [
      { label: "Venue", value: "La Bicyclette · Carmel" },
      { label: "Party", value: "4 guests (2 adults, 2 kids)" },
      { label: "Time", value: "Sat, Oct 18 · 18:30" },
      { label: "Hold", value: "No cancellation fee before Fri" },
    ],
    status: "pending",
    timestamp: "09:50",
  },
]

export const INITIAL_ARTIFACTS: MuseArtifact[] = [
  {
    id: "art-carmel",
    title: "Carmel Weekend Itinerary",
    kind: "itinerary",
    updatedAt: "Updated 14m ago",
    summary: "Two-day family plan with drive times, kid-friendly stops, and dinner reservations.",
    highlights: [
      { label: "Drive time", value: "2h 10m", note: "Leave Fri 15:30 to miss Hwy 17 traffic" },
      { label: "Estimated total", value: "$680", note: "Lodging + meals + aquarium" },
      { label: "Weather", value: "66°F", note: "Clear Saturday, coastal fog Sunday AM" },
    ],
    sections: [
      {
        heading: "Saturday · Coast & Aquarium",
        items: [
          "09:00 — Pastries at Carmel Bakery before crowds",
          "10:30 — Monterey Bay Aquarium (timed tickets queued)",
          "14:00 — Point Lobos Cypress Grove easy loop (0.8 mi)",
          "18:30 — Dinner at La Bicyclette (awaiting your approval)",
        ],
      },
      {
        heading: "Sunday · Beach & Drive Home",
        items: [
          "09:30 — Coffee & sandcastle hour at Carmel Beach",
          "12:00 — Lunch at Stationaery patio",
          "14:15 — Depart north via Hwy 1 with scenic turnout",
        ],
      },
    ],
  },
  {
    id: "art-spending",
    title: "October Spending Tracker",
    kind: "tracker",
    updatedAt: "Updated today · 08:00",
    summary: "Auto-categorized from weekly statements with $312 identified in unused renewals.",
    highlights: [
      { label: "Month to date", value: "$2,840", note: "11% under $3,200 target" },
      { label: "Recurring saved", value: "$148/mo", note: "3 subscriptions paused" },
      { label: "Next renewal", value: "Oct 21", note: "Cloud Storage Pro · $19.99" },
    ],
    sections: [
      {
        heading: "Largest shifts this month",
        items: [
          "Groceries: $642 (-$84 vs. September average)",
          "Kids & school: $218 (includes back-to-school supplies with -$18 coupon)",
          "Dining out: $390 (on track before Carmel weekend)",
        ],
      },
    ],
  },
  {
    id: "art-chess",
    title: "Morning Chess Review",
    kind: "analysis",
    updatedAt: "Today · 07:30",
    summary: "Analyzed your last 6 rapid games (10+0). Most losses happen right after move 18.",
    highlights: [
      { label: "Recent record", value: "2W · 4L", note: "Rating 1384 (-12)" },
      { label: "Accuracy", value: "78.4%", note: "Opening 91%, Middlegame 68%" },
      { label: "Top leak", value: "Back-rank", note: "Missed luft in 3 of 4 losses" },
    ],
    sections: [
      {
        heading: "Three quick drills for today",
        items: [
          "Create h3/h6 escape square before trading rooks on open files",
          "Recheck knight forks on c2/c7 when playing the Sicilian",
          "Spend 15 extra seconds before pushing f4 after castling kingside",
        ],
      },
    ],
  },
]

export const INITIAL_THREADS: ChatThread[] = [
  {
    id: "main",
    title: "Muse",
    subtitle: "Continuous chat · memory always on",
    isMain: true,
    statusDot: "success",
    messages: [
      {
        id: "m-1",
        sender: "muse",
        proactive: true,
        time: "09:42",
        text: "Quick catch before your afternoon meetings: buried in the district newsletter, Leo's fall soccer tryout registration closes tonight at 21:00. I pre-filled the form on the portal and held the calendar slot — approve below and I'll submit it right away.",
        approvalId: "apr-tryouts",
      },
      {
        id: "m-2",
        sender: "user",
        time: "09:45",
        text: "Good catch, thank you! I'll review it in a sec.",
      },
      {
        id: "m-3",
        sender: "user",
        time: "09:45",
        text: "Also can you pull together our Carmel weekend plan and check Saturday dinner spots?",
      },
      {
        id: "m-4",
        sender: "muse",
        time: "09:50",
        text: "Done. I built a two-day itinerary around nap and drive windows, checked Saturday patio availability at La Bicyclette, and queued a 18:30 hold for four.",
        artifactId: "art-carmel",
        approvalId: "apr-dinner",
      },
    ],
  },
  {
    id: "side-school",
    title: "Back-to-school prep",
    subtitle: "Side chat · 4 of 6 tasks complete",
    statusDot: "info",
    messages: [
      {
        id: "s-1",
        sender: "user",
        time: "Yesterday",
        text: "Track all school emails this week, put dates on our family calendar, and load the supply list into a cart.",
      },
      {
        id: "s-2",
        sender: "muse",
        time: "Yesterday",
        text: "Added 4 dates to Family Calendar (Picture Day, Back-to-School Night, Fall Break, and Soccer Tryouts). Cart is loaded with 7 items and an $18 coupon applied. Ready whenever you want to check out.",
      },
    ],
  },
  {
    id: "side-chess",
    title: "Chess loss analysis",
    subtitle: "Scheduled · runs daily at 07:30",
    statusDot: "success",
    messages: [
      {
        id: "c-1",
        sender: "muse",
        proactive: true,
        time: "07:30",
        text: "Morning digest is ready. Your openings are solid at 91% accuracy, but three losses came from back-rank tactics right after trading queens. Opened a short drill card below.",
        artifactId: "art-chess",
      },
    ],
  },
  {
    id: "side-budget",
    title: "Monthly spending audit",
    subtitle: "Side chat · $148/mo saved",
    messages: [
      {
        id: "b-1",
        sender: "muse",
        time: "Mon",
        text: "October tracker is updated. You're tracking 11% under budget after pausing three unused renewals.",
        artifactId: "art-spending",
      },
    ],
  },
]

export const INITIAL_ACTIVITY: ActivityItem[] = [
  {
    id: "act-1",
    title: "Watching school district inbox for deadlines",
    detail: "Checking every 30 min for sports, forms, and calendar changes",
    status: "working",
    app: "Gmail + Calendar",
    time: "Live",
  },
  {
    id: "act-2",
    title: "Monitoring Carmel hotel price drop",
    detail: "Secure VM browser checking 2 boutique inns for refundable lower rate",
    status: "working",
    app: "Secure VM Browser",
    time: "Live",
  },
  {
    id: "act-3",
    title: "Daily chess blunder digest",
    detail: "Pulls last 24h rapid games and summarizes top 3 recurring patterns",
    status: "scheduled",
    app: "Chess.com",
    time: "Daily · 07:30",
  },
  {
    id: "act-4",
    title: "Weekly subscription renewal check",
    detail: "Flags charges renewing within 7 days before they bill",
    status: "scheduled",
    app: "Statements",
    time: "Mondays · 08:00",
  },
  {
    id: "act-5",
    title: "Loaded back-to-school cart with 7 items",
    detail: "Matched teacher list and applied -$18 back-to-school promo code",
    status: "completed",
    app: "Secure VM Browser",
    time: "09:12",
  },
  {
    id: "act-6",
    title: "Added 4 school events to Family Calendar",
    detail: "Picture Day, Back-to-School Night, Fall Break, Soccer Tryouts",
    status: "completed",
    app: "Calendar",
    time: "Yesterday",
  },
]

export const INITIAL_GOALS: MuseGoal[] = [
  {
    id: "goal-school",
    title: "Back-to-school prep",
    cadence: "Active · 2 items left",
    summary: "Keep forms, dates, and supplies ahead of deadlines without inbox digging.",
    steps: [
      { id: "gs-1", label: "Extract key dates from district emails to Family Calendar", done: true, byMuse: true },
      { id: "gs-2", label: "Load classroom supply list and apply best coupon", done: true, byMuse: true },
      { id: "gs-3", label: "Find Maya's blue rain jacket on sale", done: true, byMuse: true },
      { id: "gs-4", label: "Confirm carpool swap with Sarah for Thursdays", done: true },
      { id: "gs-5", label: "Submit Leo's fall soccer tryout registration", done: false, byMuse: true },
      { id: "gs-6", label: "Book first-week family celebration dinner", done: false, byMuse: true },
    ],
  },
  {
    id: "goal-save",
    title: "Trim $400/mo in recurring spend",
    cadence: "Monthly · $148 saved so far",
    summary: "Audit renewals, negotiate internet plan, and flag duplicate tools.",
    steps: [
      { id: "sv-1", label: "Identify unused subscriptions from last 90 days", done: true, byMuse: true },
      { id: "sv-2", label: "Pause 3 dormant streaming & cloud plans", done: true, byMuse: true },
      { id: "sv-3", label: "Draft fiber internet retention chat script", done: false, byMuse: true },
      { id: "sv-4", label: "Review annual insurance renewal quotes", done: false },
    ],
  },
  {
    id: "goal-back",
    title: "Lower back recovery routine",
    cadence: "3× weekly · 12m morning sessions",
    summary: "Gentle hip-flexor and core mobility prompts synced to your morning schedule.",
    steps: [
      { id: "bk-1", label: "Block 07:15 mobility slot on Mon/Wed/Fri", done: true, byMuse: true },
      { id: "bk-2", label: "Log pain score after sitting > 2 hours", done: true },
      { id: "bk-3", label: "Adjust standing desk reminder cadence", done: false, byMuse: true },
    ],
  },
]

export const INITIAL_FEED_PROMPT = "Morning finance brief, non-fiction book picks, and coastal family ideas"

export const INITIAL_FEED: FeedPost[] = [
  {
    id: "fd-1",
    topic: "Morning brief",
    title: "Treasury yields steady ahead of Friday inflation print",
    summary: "10-year sits at 4.18% with mortgage rates edging down 6 bps this week — worth revisiting your refinance alert if 30-year dips under 6.1%.",
    source: "Curated for your Finance prompt",
    time: "07:45",
  },
  {
    id: "fd-2",
    topic: "Non-fiction",
    title: "The Making of the Atomic Bomb — why engineers still reread it",
    summary: "Matched to your interest in deep technical history: pairs human biographies with clear physics explanations across 1930s labs.",
    source: "Evening reading pick",
    time: "08:10",
    saved: true,
  },
  {
    id: "fd-3",
    topic: "Local weekend",
    title: "Low tide window at Carmel Point tidepools is Saturday 15:40",
    summary: "Fits cleanly between Point Lobos and your 18:30 dinner hold — great 35-minute stop for spotting anemones and sea stars with the kids.",
    source: "Matched to Carmel Itinerary",
    time: "09:15",
  },
]

export const INITIAL_IDEAS: MuseIdea[] = [
  {
    id: "idea-1",
    area: "Travel",
    title: "Track Thanksgiving airfare drops automatically",
    reason: "You mentioned visiting Chicago in November — prices typically dip 5–6 weeks out.",
    prompt: "Start tracking nonstop SFO → ORD fares for Nov 25–30 and alert me if round-trip drops under $340.",
  },
  {
    id: "idea-2",
    area: "Home",
    title: "Summarize monthly HOA minutes before meetings",
    reason: "You received 4 PDF attachments this quarter that went unread.",
    prompt: "Watch my inbox for HOA packets, extract any fee or maintenance votes, and send me a 3-bullet summary.",
  },
  {
    id: "idea-3",
    area: "Health",
    title: "Build a sleep & recovery tracker dashboard",
    reason: "Pairs with your lower back recovery goal to spot late-night screen patterns.",
    prompt: "Create a weekly sleep and mobility artifact so I can see how morning sessions affect my back.",
  },
  {
    id: "idea-4",
    area: "Family",
    title: "Find pediatric dentist openings next month",
    reason: "Last cleaning was 5 months ago on your calendar.",
    prompt: "Check after-school Tuesday/Thursday openings for Leo and Maya in November and propose 2 slots.",
  },
]

export const INITIAL_APPS: ConnectedApp[] = [
  { id: "app-gmail", name: "Gmail", scope: "Read & draft (approval required to send)", connected: true },
  { id: "app-cal", name: "Calendar", scope: "Read & create family events", connected: true },
  { id: "app-vm", name: "Secure VM Browser", scope: "Isolated Linux desktop + Playwright", connected: true },
  { id: "app-wa", name: "WhatsApp", scope: "Proactive check-ins & quick replies", connected: true },
  { id: "app-chess", name: "Chess.com", scope: "Read-only rapid game history", connected: true },
]

export const INITIAL_GUARDRAILS: GuardrailPolicy[] = [
  {
    id: "pol-browse",
    label: "Browse the web autonomously",
    description: "Search, compare prices, and read pages on your Secure VM without interrupting you.",
    enabled: true,
  },
  {
    id: "pol-email",
    label: "Ask before sending emails or forms",
    description: "Pause with a structured approval card before submitting external forms or emails.",
    enabled: true,
  },
  {
    id: "pol-buy",
    label: "Ask before purchases & reservations",
    description: "Load carts and hold tables automatically, but require your tap to finalize.",
    enabled: true,
  },
  {
    id: "pol-proactive",
    label: "Proactive high-signal check-ins",
    description: "Message you unprompted only when a deadline or meaningful change appears.",
    enabled: true,
  },
]

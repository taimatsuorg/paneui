"use client"

import * as React from "react"
import { Google, PolarDark, PolarLight, Stripe } from "@ridemountainpig/svgl-react"
import {
  ArrowRightIcon,
  ArrowUpRightIcon,
  BotIcon,
  CheckIcon,
  ChevronDownIcon,
  ClockIcon,
  Code2Icon,
  CopyIcon,
  DollarSignIcon,
  GlobeIcon,
  HeadphonesIcon,
  ShieldCheckIcon,
  UsersIcon,
} from "lucide-react"
import { FileUpload, type FileUploadItem } from "@paneui/ui/blocks/file-upload/file-upload"
import { ActionSwapBlurIcon } from "@paneui/ui/components/action-swap-blur"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@paneui/ui/components/alert-dialog"
import { Badge } from "@paneui/ui/components/badge"
import { BrandIcon } from "@paneui/ui/components/brand-icon"
import { Button } from "@paneui/ui/components/button"
import { Card, CardContent } from "@paneui/ui/components/card"
import { Collapsible, CollapsiblePanel, CollapsibleTrigger } from "@paneui/ui/components/collapsible"
import { Field, FieldDescription, FieldGroup, FieldLabel, FieldLabelRow } from "@paneui/ui/components/field"
import { Input } from "@paneui/ui/components/input"
import { InputGroup, InputGroupAddon, InputGroupButton, InputGroupInput } from "@paneui/ui/components/input-group"
import {
  MultiSelect,
  MultiSelectContent,
  MultiSelectEmpty,
  MultiSelectItem,
  MultiSelectList,
  MultiSelectTrigger,
} from "@paneui/ui/components/multi-select"
import { PageHeader, PageHeaderContent, PageHeaderTitle } from "@paneui/ui/components/page-header"
import { PasswordInput } from "@paneui/ui/components/password-input"
import { SegmentedControl, SegmentedControlItem } from "@paneui/ui/components/segmented-control"
import { Select, SelectContent, SelectGroup, SelectItem, SelectLabel, SelectTrigger, SelectValue } from "@paneui/ui/components/select"
import { Separator } from "@paneui/ui/components/separator"
import { SettingsSection, SettingsSectionHeader, SettingsSectionTitle } from "@paneui/ui/components/settings-section"
import { SimpleTable, SimpleTableBody, SimpleTableCell, SimpleTableHead, SimpleTableHeader, SimpleTableRow } from "@paneui/ui/components/simple-table"
import { Slider } from "@paneui/ui/components/slider"
import { Switch } from "@paneui/ui/components/switch"
import { Tabs, TabsList, TabsPanel, TabsTab } from "@paneui/ui/components/tabs"
import { Textarea } from "@paneui/ui/components/textarea"
import { useToast } from "@paneui/ui/components/toast"
import { UsageMeter } from "@paneui/ui/components/usage-meter"

import {
  BLOCKED_COUNTRY_OPTIONS,
  CURRENCIES,
  PAST_USAGE_ROWS,
  PRO_FEATURES,
  PRO_TIERS,
  TIMEZONES,
  type AnalyticsSite,
  type SettingsTabId,
} from "./analytics-data"

const FEATURE_ICONS = {
  history: ClockIcon,
  users: UsersIcon,
  api: Code2Icon,
  globe: GlobeIcon,
  dollar: DollarSignIcon,
  headphones: HeadphonesIcon,
  shield: ShieldCheckIcon,
  bot: BotIcon,
} as const

const TIMEZONE_ITEMS = TIMEZONES.map((tz) => ({ value: tz.value, label: `${tz.label} (${tz.time})` }))
const CURRENCY_ITEMS = CURRENCIES.map((c) => ({ value: c.value, label: `${c.symbol} ${c.label} (${c.code})` }))

export function SettingsView({
  site,
  onRenameSite,
  onResetSiteData,
}: {
  site: AnalyticsSite
  onRenameSite: (name: string) => void
  onResetSiteData: () => void
}) {
  const toast = useToast()
  const [tab, setTab] = React.useState<SettingsTabId>("billing")

  // Billing state
  const [cycle, setCycle] = React.useState<"monthly" | "yearly">("monthly")
  const [tierIndex, setTierIndex] = React.useState(0)
  const currentTier = PRO_TIERS[tierIndex] ?? PRO_TIERS[0]
  const displayPrice = cycle === "monthly" ? `$${currentTier.monthlyPrice}` : `$${currentTier.yearlyMonthlyPrice}`

  // General state
  const [copiedToken, setCopiedToken] = React.useState(false)
  const [siteName, setSiteName] = React.useState(site.name)
  const [timezone, setTimezone] = React.useState(site.timezone)
  const [iconFiles, setIconFiles] = React.useState<FileUploadItem[]>([])
  const [allowedHostnames, setAllowedHostnames] = React.useState("")
  const [blockedIps, setBlockedIps] = React.useState("")
  const [blockedCountries, setBlockedCountries] = React.useState<string[]>([])
  const [currency, setCurrency] = React.useState(site.currency)
  const [proxySubdomain, setProxySubdomain] = React.useState("")
  const [shareDashboard, setShareDashboard] = React.useState(false)
  const [sharePassword, setSharePassword] = React.useState("")
  const [userEmail, setUserEmail] = React.useState("alex@acme.dev")
  const [userPassword, setUserPassword] = React.useState("")

  // Integrations state
  const [stripeKey, setStripeKey] = React.useState("")
  const [stripeCurrency, setStripeCurrency] = React.useState("USD")
  const [stripeConnected, setStripeConnected] = React.useState(false)
  const [polarToken, setPolarToken] = React.useState("")
  const [polarOrgId, setPolarOrgId] = React.useState("")
  const [polarCurrency, setPolarCurrency] = React.useState("USD")
  const [polarConnected, setPolarConnected] = React.useState(false)
  const [gscConnected, setGscConnected] = React.useState(false)
  const [projectApiToken, setProjectApiToken] = React.useState<string | null>(null)
  const [accountApiToken, setAccountApiToken] = React.useState<string | null>(null)

  React.useEffect(() => {
    setSiteName(site.name)
    setTimezone(site.timezone)
    setCurrency(site.currency)
  }, [site.id, site.name, site.timezone, site.currency])

  function copyText(value: string, label: string) {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      void navigator.clipboard.writeText(value)
    }
    toast.add({ title: `${label} copied`, description: "Ready to paste.", type: "success" })
  }

  return (
    <div className="flex flex-col gap-5">
      <PageHeader>
        <PageHeaderContent>
          <PageHeaderTitle>Settings</PageHeaderTitle>
        </PageHeaderContent>
      </PageHeader>

      <Tabs value={tab} onValueChange={(v) => setTab(v as SettingsTabId)}>
        <TabsList variant="underline" className="w-full">
          <TabsTab value="billing">Billing &amp; usage</TabsTab>
          <TabsTab value="general">General</TabsTab>
          <TabsTab value="integrations">Integrations</TabsTab>
          <TabsTab value="team">Team</TabsTab>
        </TabsList>

        {/* Tab 1: Billing & usage */}
        <TabsPanel value="billing">
          <div className="grid grid-cols-1 items-start gap-6 pt-3 lg:grid-cols-2">
            <div className="flex flex-col gap-6">
              <SettingsSection>
                <SettingsSectionHeader>
                  <SettingsSectionTitle variant="eyebrow">Billing</SettingsSectionTitle>
                </SettingsSectionHeader>
                <Card>
                  <CardContent className="flex flex-col gap-3">
                    <div className="flex items-center gap-2">
                      <span className="font-medium text-foreground">Current plan</span>
                      <span aria-hidden className="text-muted-foreground">—</span>
                      <Badge variant="chip">Free</Badge>
                    </div>
                    <p className="text-ui text-pretty text-muted-foreground">
                      Upgrade to <span className="font-medium text-foreground">Pro</span> to get more events and seats. Learn more at our{" "}
                      <a
                        href="/docs/web-analytics/"
                        className="inline-flex items-center gap-1 font-medium text-primary-text hover:underline"
                      >
                        <span>Pricing page</span>
                        <ArrowUpRightIcon className="size-3.5 rtl:-scale-x-100" />
                      </a>
                      .
                    </p>
                  </CardContent>
                </Card>
              </SettingsSection>

              <SettingsSection>
                <SettingsSectionHeader>
                  <SettingsSectionTitle variant="eyebrow">Usage</SettingsSectionTitle>
                </SettingsSectionHeader>
                <Card>
                  <CardContent className="flex flex-col gap-4">
                    <UsageMeter
                      label="Monthly events"
                      value={site.monthlyEvents}
                      max={site.monthlyLimit}
                      description={`Tracked for ${site.domain}, its subdomains, and all linked projects.`}
                    />

                    <div className="flex flex-col gap-0.5">
                      <span className="text-ui font-medium text-foreground">Current period</span>
                      <span className="text-ui-sm text-muted-foreground">December 5 – January 5</span>
                    </div>

                    <Separator />

                    <Collapsible>
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-ui font-medium text-foreground">Past usage</span>
                        <CollapsibleTrigger
                          chevron={false}
                          render={
                            <Button variant="secondary" size="xs">
                              <ChevronDownIcon data-icon="inline-start" />
                              <span>Expand</span>
                            </Button>
                          }
                        />
                      </div>
                      <CollapsiblePanel className="pt-3">
                        <SimpleTable size="sm" variant="surface">
                          <SimpleTableHeader>
                            <SimpleTableRow>
                              <SimpleTableHead>Period</SimpleTableHead>
                              <SimpleTableHead align="end">Events</SimpleTableHead>
                              <SimpleTableHead align="end">Limit</SimpleTableHead>
                            </SimpleTableRow>
                          </SimpleTableHeader>
                          <SimpleTableBody>
                            {PAST_USAGE_ROWS.map((row) => (
                              <SimpleTableRow key={row.period}>
                                <SimpleTableCell>{row.period}</SimpleTableCell>
                                <SimpleTableCell align="end" variant="numeric">{row.events}</SimpleTableCell>
                                <SimpleTableCell align="end" variant="numeric">{row.limit}</SimpleTableCell>
                              </SimpleTableRow>
                            ))}
                          </SimpleTableBody>
                        </SimpleTable>
                      </CollapsiblePanel>
                    </Collapsible>
                  </CardContent>
                </Card>
              </SettingsSection>

              <SettingsSection>
                <SettingsSectionHeader>
                  <SettingsSectionTitle variant="eyebrow">Linking</SettingsSectionTitle>
                </SettingsSectionHeader>
                <Card>
                  <CardContent className="flex flex-col gap-3 text-ui leading-relaxed text-pretty text-muted-foreground">
                    <p>
                      Pricing is <span className="font-medium text-foreground">per project</span>. But you can link multiple projects to one Pro project so they share the same events limit.
                    </p>
                    <p>
                      This lets you use{" "}
                      <Badge size="sm" variant="chip">1</Badge>{" "}
                      <span className="font-medium text-foreground">single subscription</span> across your projects, or keep{" "}
                      <Badge size="sm" variant="chip">2</Badge>{" "}
                      <span className="font-medium text-foreground">separate subscriptions</span> per client project.
                    </p>
                  </CardContent>
                </Card>
              </SettingsSection>
            </div>

            {/* Right column: Plans */}
            <SettingsSection>
              <SettingsSectionHeader>
                <SettingsSectionTitle variant="eyebrow">Plans</SettingsSectionTitle>
              </SettingsSectionHeader>
              <div className="flex flex-col gap-3">
                <Card>
                  <CardContent className="flex flex-col gap-5">
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex max-w-xs flex-col gap-1">
                        <h3 className="font-heading text-ui-lg font-semibold text-balance text-foreground">Pro</h3>
                        <p className="text-ui text-pretty text-muted-foreground">
                          A single plan built for businesses of all sizes, with no locked features.
                        </p>
                      </div>
                      <div className="flex flex-col items-end gap-1">
                        <SegmentedControl size="sm" value={cycle} onValueChange={(v) => setCycle(v as "monthly" | "yearly")} aria-label="Billing cycle">
                          <SegmentedControlItem value="monthly">Monthly</SegmentedControlItem>
                          <SegmentedControlItem value="yearly">Yearly</SegmentedControlItem>
                        </SegmentedControl>
                        <span className="text-ui-xs text-muted-foreground">2 months free</span>
                      </div>
                    </div>

                    <div className="flex flex-col gap-2">
                      <div className="flex items-baseline justify-between gap-3">
                        <div className="flex flex-col">
                          <span className="text-ui-xs text-muted-foreground">pageviews per month</span>
                          <span className="text-2xl font-semibold tracking-tight tabular-nums">{currentTier.pageviews}</span>
                        </div>
                        <div className="flex items-baseline gap-1 text-ui-xs text-muted-foreground">
                          <span className="text-xl font-semibold tracking-tight text-foreground tabular-nums">{displayPrice}</span>
                          <span>per month</span>
                        </div>
                      </div>
                      <Slider
                        label="Plan tier"
                        min={0}
                        max={PRO_TIERS.length - 1}
                        step={1}
                        marks={PRO_TIERS.map((_, index) => index)}
                        value={tierIndex}
                        onValueChange={(v) => setTierIndex(v as number)}
                        format={(value) => `${PRO_TIERS[value]?.pageviews ?? value} views`}
                      />
                    </div>

                    <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                      {PRO_FEATURES.map((feat) => {
                        const Icon = FEATURE_ICONS[feat.icon]
                        return (
                          <div key={feat.label} className="flex items-center gap-2 text-ui text-muted-foreground">
                            <Icon className="size-3.5 shrink-0" />
                            <span className="truncate">{feat.label}</span>
                          </div>
                        )
                      })}
                    </div>

                    <Button
                      className="w-full"
                      onClick={() =>
                        toast.add({
                          title: "Upgrade queued",
                          description: `Selected Pro (${currentTier.pageviews} pageviews / ${displayPrice}/mo).`,
                          type: "success",
                        })
                      }
                    >
                      Upgrade to Pro
                    </Button>
                  </CardContent>
                </Card>

                <div className="flex items-center justify-center gap-1.5 text-ui-xs text-muted-foreground">
                  <span>Powered by</span>
                  <BrandIcon icon={Stripe} size={14} color="current" />
                </div>
              </div>
            </SettingsSection>
          </div>
        </TabsPanel>

        {/* Tab 2: General */}
        <TabsPanel value="general">
          <div className="grid grid-cols-1 items-start gap-6 pt-3 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)]">
            <SettingsSection>
              <SettingsSectionHeader>
                <SettingsSectionTitle variant="eyebrow">Project</SettingsSectionTitle>
              </SettingsSectionHeader>
              <Card>
                <CardContent className="flex flex-col gap-5">
                  <FieldGroup>
                    <Field>
                      <FieldLabel>Token</FieldLabel>
                      <FieldDescription>Send events from the server or track subdomains.</FieldDescription>
                      <InputGroup>
                        <InputGroupInput readOnly type="password" value={site.token} aria-label="Project token" />
                        <InputGroupAddon align="inline-end">
                          <InputGroupButton
                            size="icon-xs"
                            aria-label="Copy token"
                            onClick={() => {
                              copyText(site.token, "Project token")
                              setCopiedToken(true)
                              setTimeout(() => setCopiedToken(false), 1800)
                            }}
                          >
                            <ActionSwapBlurIcon value={copiedToken ? "copied" : "copy"}>
                              {copiedToken ? <CheckIcon /> : <CopyIcon />}
                            </ActionSwapBlurIcon>
                          </InputGroupButton>
                        </InputGroupAddon>
                      </InputGroup>
                    </Field>

                    <Field>
                      <FieldLabel>Name</FieldLabel>
                      <FieldDescription>Used for display purposes only.</FieldDescription>
                      <Input
                        value={siteName}
                        onChange={(e) => setSiteName(e.target.value)}
                        onBlur={() => {
                          if (siteName.trim() && siteName.trim() !== site.name) onRenameSite(siteName.trim())
                        }}
                      />
                    </Field>

                    <Field>
                      <FieldLabel>Timezone</FieldLabel>
                      <FieldDescription>
                        All dates and graphs match this timezone. It also sets when the daily hash salt resets.
                      </FieldDescription>
                      <Select items={TIMEZONE_ITEMS} value={timezone} onValueChange={(v) => v && setTimezone(String(v))}>
                        <SelectTrigger>
                          <GlobeIcon className="text-muted-foreground" />
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectGroup>
                            <SelectLabel>Timezones</SelectLabel>
                            {TIMEZONES.map((tz) => (
                              <SelectItem key={tz.value} value={tz.value}>
                                <span>{tz.label}</span>
                                <span className="ms-2 text-ui-xs text-muted-foreground tabular-nums">{tz.time}</span>
                              </SelectItem>
                            ))}
                          </SelectGroup>
                        </SelectContent>
                      </Select>
                    </Field>

                    <Field>
                      <FieldLabel>Icon</FieldLabel>
                      <FieldDescription>
                        Shown next to the project. Leave empty to use the site favicon.
                      </FieldDescription>
                      <FileUpload
                        size="sm"
                        accept="image/*"
                        multiple={false}
                        maxFiles={1}
                        value={iconFiles}
                        onValueChange={setIconFiles}
                        title="Click to add icon"
                        description="...or drop, or paste from clipboard"
                      />
                    </Field>

                    <Field>
                      <FieldLabel>Allowed hostnames</FieldLabel>
                      <FieldDescription>
                        Specify hostnames you want to accept traffic from. Others will be blocked. Use comma-separated values or wildcards.
                      </FieldDescription>
                      <Input
                        value={allowedHostnames}
                        onChange={(e) => setAllowedHostnames(e.target.value)}
                        placeholder="Allowing all hostnames by default"
                      />
                    </Field>

                    <Field>
                      <FieldLabel>Blocked IP addresses</FieldLabel>
                      <FieldDescription>Traffic from these IPs will be blocked. Use a comma-separated list.</FieldDescription>
                      <Textarea
                        value={blockedIps}
                        onChange={(e) => setBlockedIps(e.target.value)}
                        placeholder="Not blocking any IP addresses by default"
                      />
                    </Field>

                    <Field>
                      <FieldLabel>Blocked countries</FieldLabel>
                      <FieldDescription>Traffic from these countries will be blocked. Select up to 25 countries.</FieldDescription>
                      <MultiSelect items={[...BLOCKED_COUNTRY_OPTIONS]} value={blockedCountries} onValueChange={setBlockedCountries}>
                        <MultiSelectTrigger placeholder="Not blocking any countries by default" aria-label="Blocked countries" />
                        <MultiSelectContent>
                          <MultiSelectEmpty>No countries found.</MultiSelectEmpty>
                          <MultiSelectList>
                            {(country: string) => (
                              <MultiSelectItem key={country} value={country}>
                                {country}
                              </MultiSelectItem>
                            )}
                          </MultiSelectList>
                        </MultiSelectContent>
                      </MultiSelect>
                    </Field>

                    <Field>
                      <FieldLabel>Currency</FieldLabel>
                      <FieldDescription>A single currency you want all revenue converted to across your dashboard.</FieldDescription>
                      <Select items={CURRENCY_ITEMS} value={currency} onValueChange={(v) => v && setCurrency(String(v))}>
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectGroup>
                            <SelectLabel>Currency</SelectLabel>
                            {CURRENCIES.map((c) => (
                              <SelectItem key={c.value} value={c.value}>
                                <span>{c.symbol} {c.label}</span>
                                <Badge size="sm" variant="chip">{c.code}</Badge>
                              </SelectItem>
                            ))}
                          </SelectGroup>
                        </SelectContent>
                      </Select>
                    </Field>
                  </FieldGroup>

                  <Separator />

                  <Collapsible>
                    <CollapsibleTrigger className="w-full">
                      <span>Reset project data</span>
                    </CollapsibleTrigger>
                    <CollapsiblePanel className="pt-2">
                      <div className="flex flex-col gap-3 px-3 pb-1">
                        <p className="text-ui text-pretty text-muted-foreground">
                          Deletes all events, sessions, and visitors. This action is irreversible.
                        </p>
                        <AlertDialog>
                          <AlertDialogTrigger
                            render={
                              <Button variant="destructive" size="sm" className="self-start">
                                Reset project data
                              </Button>
                            }
                          />
                          <AlertDialogContent>
                            <AlertDialogHeader>
                              <AlertDialogTitle>Reset project data?</AlertDialogTitle>
                              <AlertDialogDescription>
                                All historical events and visitors for {site.domain} will be permanently cleared.
                              </AlertDialogDescription>
                            </AlertDialogHeader>
                            <AlertDialogFooter>
                              <AlertDialogCancel>Cancel</AlertDialogCancel>
                              <AlertDialogAction variant="destructive" onClick={onResetSiteData}>
                                Reset data
                              </AlertDialogAction>
                            </AlertDialogFooter>
                          </AlertDialogContent>
                        </AlertDialog>
                      </div>
                    </CollapsiblePanel>
                  </Collapsible>

                  <Collapsible>
                    <CollapsibleTrigger className="w-full">
                      <span>Delete project</span>
                    </CollapsibleTrigger>
                    <CollapsiblePanel className="pt-2">
                      <div className="flex flex-col gap-3 px-3 pb-1">
                        <p className="text-ui text-pretty text-muted-foreground">
                          Deletes {site.domain} and stops ingesting incoming events.
                        </p>
                        <AlertDialog>
                          <AlertDialogTrigger
                            render={
                              <Button variant="destructive" size="sm" className="self-start">
                                Delete project
                              </Button>
                            }
                          />
                          <AlertDialogContent>
                            <AlertDialogHeader>
                              <AlertDialogTitle>Delete {site.name}?</AlertDialogTitle>
                              <AlertDialogDescription>This action is irreversible.</AlertDialogDescription>
                            </AlertDialogHeader>
                            <AlertDialogFooter>
                              <AlertDialogCancel>Cancel</AlertDialogCancel>
                              <AlertDialogAction
                                variant="destructive"
                                onClick={() => toast.add({ title: "Project deletion blocked in demo", type: "warning" })}
                              >
                                Delete
                              </AlertDialogAction>
                            </AlertDialogFooter>
                          </AlertDialogContent>
                        </AlertDialog>
                      </div>
                    </CollapsiblePanel>
                  </Collapsible>
                </CardContent>
              </Card>
            </SettingsSection>

            {/* Right column */}
            <div className="flex flex-col gap-6">
              <SettingsSection>
                <SettingsSectionHeader>
                  <SettingsSectionTitle variant="eyebrow">Ad-blockers</SettingsSectionTitle>
                </SettingsSectionHeader>
                <Card>
                  <CardContent className="flex flex-col gap-3">
                    <div className="flex items-center gap-2">
                      <span className="text-ui font-medium text-foreground">Proxy subdomain</span>
                      <Badge size="sm" variant="chip">Pro plan required</Badge>
                    </div>
                    <p className="text-ui text-pretty text-muted-foreground">
                      Route your traffic and script through your own subdomain to bypass ad-blockers.
                    </p>
                    <div className="flex items-center gap-2">
                      <Input
                        disabled
                        value={proxySubdomain}
                        onChange={(e) => setProxySubdomain(e.target.value)}
                        placeholder={`s.${site.domain}`}
                      />
                      <Button disabled size="sm" variant="secondary">Save</Button>
                    </div>
                  </CardContent>
                </Card>
              </SettingsSection>

              <SettingsSection>
                <SettingsSectionHeader>
                  <SettingsSectionTitle variant="eyebrow">Share</SettingsSectionTitle>
                </SettingsSectionHeader>
                <Card>
                  <CardContent className="flex flex-col gap-4">
                    <div className="flex items-center justify-between gap-4">
                      <div className="flex flex-col gap-0.5">
                        <span className="text-ui font-medium text-foreground">Share your dashboard</span>
                        <span className="text-ui-sm text-muted-foreground">Makes it accessible at a public URL.</span>
                      </div>
                      <Switch checked={shareDashboard} onCheckedChange={setShareDashboard} aria-label="Share your dashboard" />
                    </div>

                    {shareDashboard && (
                      <div className="flex items-center gap-2">
                        <Input readOnly value={`https://beacon.app/share/${site.id}`} aria-label="Public dashboard URL" />
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => copyText(`https://beacon.app/share/${site.id}`, "Share URL")}
                        >
                          Copy
                        </Button>
                      </div>
                    )}

                    <Field>
                      <FieldLabelRow>
                        <FieldLabel>Password</FieldLabel>
                        <Badge size="sm" variant="chip">{sharePassword ? "set" : "not set"}</Badge>
                      </FieldLabelRow>
                      <FieldDescription>Optional. Protect your dashboard.</FieldDescription>
                      <PasswordInput
                        value={sharePassword}
                        onChange={(e) => setSharePassword(e.target.value)}
                        placeholder="Optional access password"
                      />
                    </Field>
                  </CardContent>
                </Card>
              </SettingsSection>

              <SettingsSection>
                <SettingsSectionHeader>
                  <SettingsSectionTitle variant="eyebrow">User</SettingsSectionTitle>
                </SettingsSectionHeader>
                <Card>
                  <CardContent className="flex flex-col gap-4">
                    <Field>
                      <FieldLabel>Email</FieldLabel>
                      <FieldDescription>Update your email address.</FieldDescription>
                      <div className="flex items-center gap-2">
                        <Input value={userEmail} onChange={(e) => setUserEmail(e.target.value)} type="email" />
                        <Button
                          size="sm"
                          onClick={() => toast.add({ title: "Email saved", description: userEmail, type: "success" })}
                        >
                          Update
                        </Button>
                      </div>
                    </Field>

                    <Field>
                      <FieldLabel>Password</FieldLabel>
                      <FieldDescription>Set a password to also sign in with email. No less than 8 characters.</FieldDescription>
                      <div className="flex items-center gap-2">
                        <PasswordInput
                          value={userPassword}
                          onChange={(e) => setUserPassword(e.target.value)}
                          placeholder="••••••••"
                        />
                        <Button
                          size="sm"
                          onClick={() =>
                            toast.add({
                              title: userPassword.length >= 8 ? "Password updated" : "Use at least 8 characters",
                              type: userPassword.length >= 8 ? "success" : "warning",
                            })
                          }
                        >
                          Set
                        </Button>
                      </div>
                    </Field>

                    <Separator />

                    <Collapsible>
                      <CollapsibleTrigger className="w-full">
                        <span>Delete account</span>
                      </CollapsibleTrigger>
                      <CollapsiblePanel className="pt-2">
                        <p className="px-3 text-ui text-pretty text-muted-foreground">
                          Also deletes all projects you have created. This action is irreversible.
                        </p>
                      </CollapsiblePanel>
                    </Collapsible>
                  </CardContent>
                </Card>
              </SettingsSection>
            </div>
          </div>
        </TabsPanel>

        {/* Tab 3: Integrations */}
        <TabsPanel value="integrations">
          <div className="grid grid-cols-1 items-start gap-6 pt-3 lg:grid-cols-2">
            <div className="flex flex-col gap-6">
              <SettingsSection>
                <SettingsSectionHeader>
                  <SettingsSectionTitle variant="eyebrow">Stripe</SettingsSectionTitle>
                </SettingsSectionHeader>
                <Card>
                  <CardContent className="flex flex-col gap-4">
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <span className="text-ui font-medium text-foreground">Status</span>
                        <span aria-hidden className="text-muted-foreground">—</span>
                        <Badge size="sm" variant={stripeConnected ? "success" : "chip"}>
                          {stripeConnected ? "active" : "inactive"}
                        </Badge>
                      </div>
                      <BrandIcon icon={Stripe} size={16} color="current" />
                    </div>
                    <p className="text-ui text-pretty text-muted-foreground">
                      Learn more about our Stripe integration and where to get your API key.
                    </p>
                    <Field>
                      <FieldLabel>API key</FieldLabel>
                      <FieldDescription>Read-only key used to pull your Stripe payments into Beacon.</FieldDescription>
                      <PasswordInput value={stripeKey} onChange={(e) => setStripeKey(e.target.value)} placeholder="rk_live_..." />
                    </Field>
                    <Field>
                      <FieldLabel>Currency</FieldLabel>
                      <FieldDescription>A single currency you want all your charges converted to.</FieldDescription>
                      <Select items={CURRENCY_ITEMS} value={stripeCurrency} onValueChange={(v) => v && setStripeCurrency(String(v))}>
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectGroup>
                            <SelectLabel>Currency</SelectLabel>
                            {CURRENCIES.map((c) => (
                              <SelectItem key={c.value} value={c.value}>
                                {c.symbol} {c.label} ({c.code})
                              </SelectItem>
                            ))}
                          </SelectGroup>
                        </SelectContent>
                      </Select>
                    </Field>
                    <Button
                      className="self-start"
                      onClick={() => {
                        setStripeConnected(true)
                        toast.add({ title: "Stripe sync active", description: "Pulling revenue events into your timeline.", type: "success" })
                      }}
                    >
                      Save &amp; start syncing
                    </Button>
                  </CardContent>
                </Card>
              </SettingsSection>

              <SettingsSection>
                <SettingsSectionHeader>
                  <SettingsSectionTitle variant="eyebrow">Polar</SettingsSectionTitle>
                </SettingsSectionHeader>
                <Card>
                  <CardContent className="flex flex-col gap-4">
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <span className="text-ui font-medium text-foreground">Status</span>
                        <span aria-hidden className="text-muted-foreground">—</span>
                        <Badge size="sm" variant={polarConnected ? "success" : "chip"}>
                          {polarConnected ? "active" : "inactive"}
                        </Badge>
                      </div>
                      <BrandIcon icon={{ light: PolarLight, dark: PolarDark }} size={16} color="current" />
                    </div>
                    <p className="text-ui text-pretty text-muted-foreground">
                      Connect your Polar account to sync orders into your analytics dashboard.
                    </p>
                    <Field>
                      <FieldLabel>Access Token</FieldLabel>
                      <FieldDescription>Organization access token from your Polar settings.</FieldDescription>
                      <PasswordInput value={polarToken} onChange={(e) => setPolarToken(e.target.value)} placeholder="polar_oat_..." />
                    </Field>
                    <Field>
                      <FieldLabel>Organization ID</FieldLabel>
                      <FieldDescription>Your Polar organization ID (UUID format).</FieldDescription>
                      <Input
                        value={polarOrgId}
                        onChange={(e) => setPolarOrgId(e.target.value)}
                        placeholder="xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx"
                      />
                    </Field>
                    <Field>
                      <FieldLabel>Currency</FieldLabel>
                      <Select items={CURRENCY_ITEMS} value={polarCurrency} onValueChange={(v) => v && setPolarCurrency(String(v))}>
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectGroup>
                            <SelectLabel>Currency</SelectLabel>
                            {CURRENCIES.map((c) => (
                              <SelectItem key={c.value} value={c.value}>
                                {c.symbol} {c.label} ({c.code})
                              </SelectItem>
                            ))}
                          </SelectGroup>
                        </SelectContent>
                      </Select>
                    </Field>
                    <Button
                      className="self-start"
                      onClick={() => {
                        setPolarConnected(true)
                        toast.add({ title: "Polar sync started", type: "success" })
                      }}
                    >
                      Save &amp; start syncing
                    </Button>
                  </CardContent>
                </Card>
              </SettingsSection>
            </div>

            <div className="flex flex-col gap-6">
              <SettingsSection>
                <SettingsSectionHeader>
                  <SettingsSectionTitle variant="eyebrow">Google Search Console</SettingsSectionTitle>
                </SettingsSectionHeader>
                <Card>
                  <CardContent className="flex flex-col gap-4">
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <span className="text-ui font-medium text-foreground">Status</span>
                        <span aria-hidden className="text-muted-foreground">—</span>
                        <Badge size="sm" variant={gscConnected ? "success" : "chip"}>
                          {gscConnected ? "active" : "inactive"}
                        </Badge>
                      </div>
                      <BrandIcon icon={Google} size={16} />
                    </div>
                    <p className="text-ui text-pretty text-muted-foreground">
                      Connect Google Search Console to inspect search keywords with clicks, impressions, and position for{" "}
                      <span className="font-medium text-foreground">{site.domain}</span>.
                    </p>
                    <Button
                      className="self-start"
                      onClick={() => {
                        setGscConnected(true)
                        toast.add({ title: "Search Console linked", description: site.domain, type: "success" })
                      }}
                    >
                      {gscConnected ? "Reconnect Search Console" : "Connect Search Console"}
                    </Button>
                  </CardContent>
                </Card>
              </SettingsSection>

              <SettingsSection>
                <SettingsSectionHeader>
                  <SettingsSectionTitle variant="eyebrow">Public API</SettingsSectionTitle>
                </SettingsSectionHeader>
                <Card>
                  <CardContent className="flex flex-col gap-5">
                    <div className="flex flex-col gap-2">
                      <h3 className="font-heading text-ui font-semibold text-balance text-foreground">Project token</h3>
                      <p className="text-ui text-pretty text-muted-foreground">
                        Generate a project API token to access this project&apos;s data programmatically.
                      </p>
                      {projectApiToken && (
                        <div className="flex items-center gap-2">
                          <Input readOnly value={projectApiToken} aria-label="Generated project API token" />
                          <Button variant="outline" size="sm" onClick={() => copyText(projectApiToken, "Project API token")}>
                            Copy
                          </Button>
                        </div>
                      )}
                      <Button
                        className="self-start"
                        onClick={() => setProjectApiToken(`bcn_proj_${Math.random().toString(36).slice(2, 14)}`)}
                      >
                        Generate API Token
                      </Button>
                    </div>

                    <Separator />

                    <div className="flex flex-col gap-2">
                      <h3 className="font-heading text-ui font-semibold text-balance text-foreground">Account token</h3>
                      <p className="text-ui text-pretty text-muted-foreground">
                        Generate an account-wide API token across all projects. Pass{" "}
                        <code className="font-mono text-ui-sm text-foreground">projectId</code> when querying analytics.
                      </p>
                      <div className="flex flex-wrap items-center gap-2 text-ui-xs text-muted-foreground">
                        <span>Current project ID:</span>
                        <Badge size="sm" variant="chip">
                          <span className="font-mono">{site.projectId}</span>
                        </Badge>
                      </div>
                      {accountApiToken && (
                        <div className="flex items-center gap-2">
                          <Input readOnly value={accountApiToken} aria-label="Generated account API token" />
                          <Button variant="outline" size="sm" onClick={() => copyText(accountApiToken, "Account API token")}>
                            Copy
                          </Button>
                        </div>
                      )}
                      <Button
                        className="self-start"
                        onClick={() => setAccountApiToken(`bcn_acct_${Math.random().toString(36).slice(2, 14)}`)}
                      >
                        Generate API Token
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </SettingsSection>
            </div>
          </div>
        </TabsPanel>

        {/* Tab 4: Team */}
        <TabsPanel value="team">
          <div className="max-w-lg pt-3">
            <SettingsSection>
              <SettingsSectionHeader>
                <SettingsSectionTitle variant="eyebrow">Team</SettingsSectionTitle>
              </SettingsSectionHeader>
              <Card>
                <CardContent className="flex flex-col gap-3">
                  <div className="flex items-center gap-2">
                    <h3 className="font-heading text-ui font-semibold text-balance text-foreground">Add team members</h3>
                    <Badge size="sm" variant="chip">Pro plan required</Badge>
                  </div>
                  <p className="text-ui text-pretty text-muted-foreground">
                    Only 1 seat is available on a Free plan. Upgrade to a Pro plan to invite collaborators to this project.
                  </p>
                  <Button className="self-start" onClick={() => setTab("billing")}>
                    <span>To Billing</span>
                    <ArrowRightIcon data-icon="inline-end" className="rtl:-scale-x-100" />
                  </Button>
                </CardContent>
              </Card>
            </SettingsSection>
          </div>
        </TabsPanel>
      </Tabs>
    </div>
  )
}

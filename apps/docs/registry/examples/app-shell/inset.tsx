"use client"

import * as React from "react"

import {
  CalendarIcon,
  ClockIcon,
  EditIcon,
  FileIcon,
  FolderIcon,
  InboxIcon,
  PlusIcon,
  SearchIcon,
  SendIcon,
  StarIcon,
  TagIcon,
  TrashIcon,
} from "@paneui/ui/icons"
import { cn } from "@paneui/ui/lib/utils"
import {
  AppShell,
  AppShellMain,
  AppShellMainHeader,
  AppShellSidebar,
  AppShellSidebarContent,
  AppShellSidebarGroup,
  AppShellSidebarGroupLabel,
  AppShellSidebarHeader,
  AppShellSidebarItem,
  AppShellSidebarMenu,
  AppShellSwitcher,
  AppShellTrigger,
} from "@paneui/ui/components/app-shell"
import { Button } from "@paneui/ui/components/button"
import { Kbd } from "@paneui/ui/components/kbd"
import { MenuItem } from "@paneui/ui/components/menu"

const MAILBOXES = [
  { id: "inbox", label: "Inbox", icon: <InboxIcon /> },
  { id: "starred", label: "Starred", icon: <StarIcon /> },
  { id: "snoozed", label: "Snoozed", icon: <ClockIcon /> },
  { id: "sent", label: "Sent", icon: <SendIcon className="rtl:-scale-x-100" /> },
  { id: "drafts", label: "Drafts", icon: <FileIcon /> },
  { id: "scheduled", label: "Scheduled", icon: <CalendarIcon /> },
  { id: "trash", label: "Trash", icon: <TrashIcon /> },
]

const THREADS = [
  { id: "1", sender: "Dana Whitfield", subject: "1:1 tomorrow at 10:00", snippet: "Want to walk through the Q3 milestones.", unread: true, starred: false },
  { id: "2", sender: "Maya Chen", subject: "Q3 launch timeline, final review", snippet: "Pulled the dates forward by two days.", unread: true, starred: true },
  { id: "3", sender: "Billing", subject: "Your November invoice is ready", snippet: "Invoice #4821 has been settled.", unread: true, starred: false },
  { id: "4", sender: "Jonas Weber", subject: "Re: Coffee on Thursday?", snippet: "Thursday works. See you at 9.", unread: false, starred: false },
  { id: "5", sender: "Priya Nair", subject: "Onboarding review notes", snippet: "Three things to polish before handoff.", unread: true, starred: true },
]

export default function AppShellInsetDemo() {
  const [mailbox, setMailbox] = React.useState("inbox")

  return (
    <div className="w-full max-w-3xl">
      <AppShell variant="window" layout="inset" shortcut={null} className="h-120 w-full">
        <AppShellSidebar collapsible="icon">
          <AppShellSidebarHeader>
            <AppShellSwitcher
              name="Mercury"
              avatar={
                <span className="grid size-6 place-items-center rounded-md bg-secondary text-ui-xs font-semibold">
                  M
                </span>
              }
            >
              <MenuItem>Mercury Mail</MenuItem>
              <MenuItem>Personal Account</MenuItem>
            </AppShellSwitcher>
            <div className="flex items-center gap-1.5 group-data-[state=collapsed]/sidebar:justify-center">
              <AppShellSidebarItem
                icon={<EditIcon />}
                label="Compose"
                shortcut="C"
                meta={<Kbd>C</Kbd>}
                variant="outline"
              />
            </div>
          </AppShellSidebarHeader>

          <AppShellSidebarContent>
            <AppShellSidebarGroup>
              <AppShellSidebarMenu>
                {MAILBOXES.map((m) => (
                  <AppShellSidebarItem
                    key={m.id}
                    icon={m.icon}
                    label={m.label}
                    active={mailbox === m.id}
                    onClick={() => setMailbox(m.id)}
                  />
                ))}
              </AppShellSidebarMenu>
            </AppShellSidebarGroup>

            <AppShellSidebarGroup>
              <AppShellSidebarGroupLabel>Labels</AppShellSidebarGroupLabel>
              <AppShellSidebarMenu>
                <AppShellSidebarItem icon={<TagIcon className="text-tag-blue-text" />} label="Work" active={mailbox === "work"} onClick={() => setMailbox("work")} />
                <AppShellSidebarItem icon={<TagIcon className="text-tag-purple-text" />} label="Personal" active={mailbox === "personal"} onClick={() => setMailbox("personal")} />
                <AppShellSidebarItem icon={<TagIcon className="text-tag-green-text" />} label="Travel" active={mailbox === "travel"} onClick={() => setMailbox("travel")} />
              </AppShellSidebarMenu>
            </AppShellSidebarGroup>

            <AppShellSidebarGroup>
              <AppShellSidebarGroupLabel
                action={
                  <button
                    type="button"
                    aria-label="New folder"
                    className="relative grid size-6 cursor-pointer place-items-center rounded-sm text-muted-foreground outline-none after:absolute after:-inset-1 hover:bg-fill-hover hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring pointer-coarse:after:-inset-2.5"
                  >
                    <PlusIcon className="size-3.5" />
                  </button>
                }
              >
                Folders
              </AppShellSidebarGroupLabel>
              <AppShellSidebarMenu>
                <AppShellSidebarItem icon={<FolderIcon />} label="Receipts" active={mailbox === "receipts"} onClick={() => setMailbox("receipts")} />
                <AppShellSidebarItem icon={<FolderIcon />} label="Projects" active={mailbox === "projects"} onClick={() => setMailbox("projects")} />
                <AppShellSidebarItem icon={<FolderIcon />} label="Clients" active={mailbox === "clients"} onClick={() => setMailbox("clients")} />
              </AppShellSidebarMenu>
            </AppShellSidebarGroup>
          </AppShellSidebarContent>
        </AppShellSidebar>

        <AppShellMain>
          <AppShellMainHeader className="justify-between">
            <div className="flex items-center gap-2">
              <AppShellTrigger />
              <span className="text-ui font-semibold capitalize">{mailbox}</span>
            </div>
            <Button variant="ghost" size="icon-sm" aria-label="Search mail" className="text-muted-foreground">
              <SearchIcon />
            </Button>
          </AppShellMainHeader>

          <div className="flex flex-col px-2 py-2">
            <p className="px-2 py-1 text-ui-xs font-medium text-muted-foreground">Today</p>
            {THREADS.map((item) => (
              <div
                key={item.id}
                className="flex items-center gap-3 rounded-lg px-2 py-2 text-ui transition-colors duration-150 hover:bg-fill-hover"
              >
                <span aria-hidden className={cn("size-2 shrink-0 rounded-full", item.unread ? "bg-info" : "bg-transparent")} />
                <StarIcon className={cn("size-3.5 shrink-0", item.starred ? "text-warning-text" : "text-muted-foreground/50")} />
                <span className={cn("w-32 shrink-0 truncate", item.unread ? "font-medium text-foreground" : "text-muted-foreground")}>
                  {item.sender}
                </span>
                <span className="min-w-0 flex-1 truncate">
                  <span className="font-medium text-foreground">{item.subject}</span>
                  <span className="ms-2 text-muted-foreground">{item.snippet}</span>
                </span>
              </div>
            ))}
          </div>
        </AppShellMain>
      </AppShell>
    </div>
  )
}

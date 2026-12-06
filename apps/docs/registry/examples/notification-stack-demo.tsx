"use client"

import * as React from "react"

import { CalendarIcon, CircleCheckIcon, CreditCardIcon, MailIcon, TriangleAlertIcon } from "kubai-icons-react/line"
import {
  NotificationStack,
  type NotificationStackItem,
} from "@paneui/ui/blocks/notification-stack/notification-stack"

const initial: NotificationStackItem[] = [
  {
    id: "deploy",
    icon: <CircleCheckIcon />,
    tone: "success",
    title: "Deploy finished",
    description: "web-app@a41f2c is live on production in 48s.",
    time: "now",
  },
  {
    id: "invoice",
    icon: <CreditCardIcon />,
    tone: "primary",
    title: "Invoice paid",
    description: "Northwind paid INV-2041 for $1,280.00.",
    time: "4m",
  },
  {
    id: "standup",
    icon: <CalendarIcon />,
    title: "Standup in 10 minutes",
    description: "Design sync · Room 4B and on Meet.",
    time: "9m",
  },
  {
    id: "quota",
    icon: <TriangleAlertIcon />,
    tone: "warning",
    title: "Storage at 82%",
    description: "Archive old builds or upgrade before Friday.",
    time: "1h",
  },
  {
    id: "mail",
    icon: <MailIcon />,
    title: "3 new messages",
    description: "From Mia, Jonas and the billing team.",
    time: "2h",
  },
]

export default function NotificationStackDemo() {
  const [items, setItems] = React.useState(initial)
  return (
    <div className="flex min-h-80 w-full max-w-sm flex-col">
      <NotificationStack
        items={items}
        onDismiss={(id) => setItems((list) => list.filter((item) => item.id !== id))}
        onViewAll={() => setItems(initial)}
      />
    </div>
  )
}

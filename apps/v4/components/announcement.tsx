import Link from "next/link"
import { ArrowRightIcon } from "lucide-react"

import { Badge } from "@/styles/base-nova/ui/badge"

export function Announcement() {
  return (
    <Badge
      render={<Link href="/docs/changelog" />}
      variant="secondary"
      className="bg-muted"
    >
      PaneUI — Base UI Components, AI Elements & Typeset <ArrowRightIcon />
    </Badge>
  )
}

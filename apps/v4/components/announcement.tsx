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
      Trace, Code Block and AI Elements <ArrowRightIcon />
    </Badge>
  )
}

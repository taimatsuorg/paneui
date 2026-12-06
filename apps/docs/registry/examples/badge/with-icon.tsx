import { CheckIcon, ClockIcon, TriangleAlertIcon } from "kubai-icons-react/line"
import { Badge } from "@paneui/ui/components/badge"

export default function BadgeWithIcon() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-2">
      <Badge variant="success">
        <CheckIcon />
        Delivered
      </Badge>
      <Badge variant="warning">
        <ClockIcon />
        Due Friday
      </Badge>
      <Badge variant="destructive" size="sm">
        <TriangleAlertIcon />
        Overdue
      </Badge>
    </div>
  )
}

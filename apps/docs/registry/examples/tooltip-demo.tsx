import { CopyIcon, SquarePenIcon, SettingsIcon, TrashIcon } from "kubai-icons-react/line"
import { Button } from "@paneui/ui/components/button"
import { Tooltip, TooltipContent, TooltipKbd, TooltipProvider, TooltipTrigger } from "@paneui/ui/components/tooltip"

const actions = [
  { label: "Edit", kbd: "E", icon: SquarePenIcon },
  { label: "Copy", kbd: "⌘C", icon: CopyIcon },
  { label: "Settings", icon: SettingsIcon },
  { label: "Delete", kbd: "⌫", icon: TrashIcon },
]

export default function TooltipDemo() {
  return (
    <TooltipProvider>
      <div className="flex gap-1 rounded-2xl bg-muted/60 p-1 shadow-well">
        {actions.map(({ label, kbd, icon: Icon }) => (
          <Tooltip key={label}>
            <TooltipTrigger render={<Button variant="secondary" size="icon" aria-label={label} />}>
              <Icon />
            </TooltipTrigger>
            <TooltipContent>
              {label}
              {kbd && <TooltipKbd>{kbd}</TooltipKbd>}
            </TooltipContent>
          </Tooltip>
        ))}
      </div>
    </TooltipProvider>
  )
}

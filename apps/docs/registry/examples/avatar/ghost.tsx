import { Avatar, AvatarFallback } from "@paneui/ui/components/avatar"
import { GeneratedAvatar } from "@paneui/ui/components/generated-avatar"
import { UserIcon } from "kubai-icons-react/line"

export default function AvatarGhost() {
  return (
    <div className="flex flex-wrap items-center gap-4">
      <GeneratedAvatar variant="ghost" seed="aiko" size="lg" title="Aiko" />
      <GeneratedAvatar variant="ghost" seed="ben" expression="happy" size="lg" title="Ben" />
      <Avatar variant="ghost" size="lg">
        <AvatarFallback>
          <UserIcon />
        </AvatarFallback>
      </Avatar>
    </div>
  )
}

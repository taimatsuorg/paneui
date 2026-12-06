import { MessageCircleIcon } from "kubai-icons-react/line"
import { ThreadList, ThreadListGroup, ThreadListItem } from "@paneui/ui/components/thread-list-item"

export default function ThreadListItemMinimal() {
  return (
    <div className="w-64 frame-3xl frame-p-2 bg-card shadow-raised">
      <ThreadList>
        <ThreadListGroup label="Chats">
          <ThreadListItem title="Plan the offsite agenda" icon={<MessageCircleIcon />} />
          <ThreadListItem title="Summarise last week's tickets" icon={<MessageCircleIcon />} active />
          <ThreadListItem title="Draft the launch email" icon={<MessageCircleIcon />} unread />
        </ThreadListGroup>
      </ThreadList>
    </div>
  )
}

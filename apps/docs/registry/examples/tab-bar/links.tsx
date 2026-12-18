"use client"

import { BellIcon, HomeIcon, InboxIcon, UserIcon } from "lucide-react"
import { TabBar, TabBarItem } from "@paneui/ui/components/tab-bar"

export default function TabBarLinks() {
  return (
    <div className="w-80 overflow-hidden rounded-shell shadow-raised">
      <TabBar>
        <TabBarItem icon={<HomeIcon />} activeIcon={<HomeIcon className="fill-current" />} label="Home" active render={<a href="#home" />} />
        <TabBarItem icon={<InboxIcon />} activeIcon={<InboxIcon className="fill-current" />} label="Inbox" badge render={<a href="#inbox" />} />
        <TabBarItem icon={<BellIcon />} activeIcon={<BellIcon className="fill-current" />} label="Alerts" badge={128} render={<a href="#alerts" />} />
        <TabBarItem icon={<UserIcon />} activeIcon={<UserIcon className="fill-current" />} label="Profile" render={<a href="#profile" />} />
      </TabBar>
    </div>
  )
}

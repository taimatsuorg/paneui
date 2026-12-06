"use client"

import { BellIcon, HomeIcon, InboxIcon, UserIcon } from "kubai-icons-react/line"
import { TabBar, TabBarItem } from "@paneui/ui/components/tab-bar"

export default function TabBarLinks() {
  return (
    <div className="w-80 overflow-hidden rounded-3xl shadow-raised">
      <TabBar>
        <TabBarItem icon={<HomeIcon />} activeIcon={<HomeIcon variant="fill" />} label="Home" active render={<a href="#home" />} />
        <TabBarItem icon={<InboxIcon />} activeIcon={<InboxIcon variant="fill" />} label="Inbox" badge render={<a href="#inbox" />} />
        <TabBarItem icon={<BellIcon />} activeIcon={<BellIcon variant="fill" />} label="Alerts" badge={128} render={<a href="#alerts" />} />
        <TabBarItem icon={<UserIcon />} activeIcon={<UserIcon variant="fill" />} label="Profile" render={<a href="#profile" />} />
      </TabBar>
    </div>
  )
}

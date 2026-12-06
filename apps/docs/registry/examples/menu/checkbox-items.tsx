"use client"

import * as React from "react"

import { FilterIcon } from "kubai-icons-react/line"
import { Button } from "@paneui/ui/components/button"
import { Menu, MenuCheckboxItem, MenuContent, MenuGroup, MenuLabel, MenuTrigger } from "@paneui/ui/components/menu"

const columns = ["Status", "Assignee", "Due date", "Priority", "Estimate"]

export default function MenuCheckboxItems() {
  const [visible, setVisible] = React.useState<string[]>(["Status", "Assignee", "Due date"])
  return (
    <Menu>
      <MenuTrigger render={<Button variant="secondary" />}>
        <FilterIcon data-icon="inline-start" />
        Columns ({visible.length})
      </MenuTrigger>
      <MenuContent>
        <MenuGroup>
          <MenuLabel>Show columns</MenuLabel>
          {columns.map((column) => (
            <MenuCheckboxItem
              key={column}
              checked={visible.includes(column)}
              onCheckedChange={(checked) =>
                setVisible((prev) => (checked ? [...prev, column] : prev.filter((c) => c !== column)))
              }
            >
              {column}
            </MenuCheckboxItem>
          ))}
        </MenuGroup>
      </MenuContent>
    </Menu>
  )
}

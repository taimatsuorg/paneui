"use client"

import * as React from "react"

import {
  ProjectSidebar,
  ProjectSidebarGroup,
  ProjectSidebarItem,
} from "@paneui/ui/blocks/project-sidebar/project-sidebar"

type DemoSession = {
  id: string
  title: string
  timestamp: string
  running?: boolean
  subSessions?: { id: string; title: string; timestamp: string; running?: boolean }[]
}

type DemoProject = {
  id: string
  name: string
  sessions: DemoSession[]
}

const PROJECTS: DemoProject[] = [
  {
    id: "paneui-web",
    name: "paneui-web",
    sessions: [
      { id: "pro-badge", title: "Pro badge restyle", timestamp: "2h" },
      { id: "install-docs", title: "Installation docs page", timestamp: "1d" },
    ],
  },
  {
    id: "tokens-studio",
    name: "tokens studio",
    sessions: [
      {
        id: "landing-design",
        title: "Landing page design",
        timestamp: "34m",
        subSessions: [
          { id: "landing-dark", title: "Verify dark contrast", timestamp: "12m" },
          { id: "landing-accent", title: "Sync accent roles", timestamp: "now", running: true },
        ],
      },
      { id: "image-gen", title: "Image generation", timestamp: "now", running: true },
      { id: "coding-scene", title: "Coding scenario", timestamp: "now" },
      { id: "mobile-nav", title: "Mobile navigation panel", timestamp: "5h" },
      { id: "code-refactor", title: "Code refactor dropdown", timestamp: "18h" },
    ],
  },
  {
    id: "docs-engine",
    name: "docs landing page work",
    sessions: [{ id: "hero-motion", title: "Hero section animation", timestamp: "3d" }],
  },
]

export default function ProjectSidebarDemo() {
  const [activeId, setActiveId] = React.useState("image-gen")
  const [subOpen, setSubOpen] = React.useState(true)

  return (
    <div className="w-72 rounded-2xl bg-shell p-2.5 shadow-raised">
      <ProjectSidebar>
        {PROJECTS.map((project) => (
          <ProjectSidebarGroup
            key={project.id}
            projectId={project.id}
            title={project.name}
            active={project.sessions.some(
              (s) => s.id === activeId || s.subSessions?.some((sub) => sub.id === activeId),
            )}
          >
            {project.sessions.map((session, idx) => (
              <ProjectSidebarItem
                key={session.id}
                itemId={session.id}
                title={session.title}
                timestamp={session.timestamp}
                active={activeId === session.id}
                running={session.running}
                isLast={idx === project.sessions.length - 1}
                subCount={session.subSessions?.length}
                subOpen={subOpen}
                onToggleSub={session.subSessions?.length ? () => setSubOpen((v) => !v) : undefined}
                onSelect={() => setActiveId(session.id)}
              >
                {session.subSessions?.map((sub, subIdx) => (
                  <ProjectSidebarItem
                    key={sub.id}
                    itemId={sub.id}
                    title={sub.title}
                    timestamp={sub.timestamp}
                    active={activeId === sub.id}
                    running={sub.running}
                    isSubItem
                    isLast={subIdx === session.subSessions!.length - 1}
                    onSelect={() => setActiveId(sub.id)}
                  />
                ))}
              </ProjectSidebarItem>
            ))}
          </ProjectSidebarGroup>
        ))}
      </ProjectSidebar>
    </div>
  )
}

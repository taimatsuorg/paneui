import type { ComponentDoc } from "@/lib/doc-types"

export default {
  summary: {
    en: "Collapsible project folders with tree-connected sessions, sub-sessions and time badges.",
    zh: "带折线目录树、子会话与时间徽章的可折叠项目侧边栏。",
  },
  usage: {
    imports: `import {
  ProjectSidebar,
  ProjectSidebarGroup,
  ProjectSidebarItem,
} from "@/components/project-sidebar"`,
    code: `<ProjectSidebar>
  <ProjectSidebarGroup title="paneui-web" defaultOpen>
    <ProjectSidebarItem title="Pro badge restyle" timestamp="2h" active isLast={false} />
    <ProjectSidebarItem title="Installation docs page" timestamp="1d" isLast />
  </ProjectSidebarGroup>
</ProjectSidebar>`,
  },
  composition: `ProjectSidebar
└── ProjectSidebarGroup
    └── ProjectSidebarItem
        └── ProjectSidebarItem (isSubItem)`,
  examples: [],
  notes: [
    {
      title: "Continuous tree trunks and active rail",
      body: {
        en: "Place sessions directly inside `ProjectSidebarGroup` and pass `isLast` on the final sibling so outer static trunks stay continuous across nested sub-sessions, while an overlaid active and hover rail glides smoothly to track the focused branch.",
        zh: "将 `ProjectSidebarItem` 直接放入 `ProjectSidebarGroup` 并为末项传入 `isLast`，静态主干会在存在嵌套子会话时保持连续，上方叠加的高亮与悬停轨道则会随当前焦点平滑追踪所在分支。",
      },
    },
  ],
  api: [
    {
      name: "ProjectSidebar",
      extends: "nav",
      props: [],
    },
    {
      name: "ProjectSidebarGroup",
      extends: "div",
      props: [
        { name: "title", type: "ReactNode", required: true, description: { en: "Folder name displayed next to the open/closed folder glyph.", zh: "显示在文件夹图标旁的项目名称。" } },
        { name: "open / defaultOpen / onOpenChange", type: "boolean / boolean / (open: boolean) => void", description: { en: "Controlled or uncontrolled folder expansion.", zh: "受控或非受控的目录展开状态。" } },
        { name: "active", type: "boolean", default: "false", description: { en: "Highlights the folder header pill.", zh: "高亮项目文件夹行。" } },
        { name: "actions", type: "ReactNode", description: { en: "Trailing folder actions slot.", zh: "文件夹行右侧操作区域。" } },
      ],
      dataAttributes: [{ name: "data-folder-state", description: { en: "`open` or `closed`.", zh: "`open` 或 `closed`。" } }],
    },
    {
      name: "ProjectSidebarItem",
      extends: "div",
      props: [
        { name: "title", type: "ReactNode", required: true, description: { en: "Session title.", zh: "会话标题。" } },
        { name: "timestamp", type: "string", description: { en: "Compact trailing relative time chip, e.g. `2h` or `now`.", zh: "右侧紧凑相对时间徽章，如 `2h`、`now`。" } },
        { name: "active", type: "boolean", default: "false", description: { en: "Applies the raised active card surface.", zh: "应用抬升激活卡片样式。" } },
        { name: "pinned / running / unread", type: "boolean", default: "false", description: { en: "Shows a pin icon, progress ring, or unread dot.", zh: "显示置顶图标、运行加载环或未读圆点。" } },
        { name: "actions", type: "ReactNode", description: { en: "Trailing hover/focus actions shown in place of metadata.", zh: "悬停或聚焦时替换元信息的尾部操作区域。" } },
        { name: "preview", type: "ReactNode", description: { en: "Hover card content shown after a short pause.", zh: "短暂停留时展示的悬停卡片内容。" } },
        { name: "isLast / isSubItem", type: "boolean", default: "false", description: { en: "Controls whether the vertical trunk terminates at this branch.", zh: "控制当前分支是否终止外侧竖线主干。" } },
        { name: "subCount / subOpen / onToggleSub", type: "number / boolean / () => void", description: { en: "Renders a collapsible toggle for nested sub-sessions.", zh: "控制嵌套子会话的折叠与数量提示。" } },
      ],
      dataAttributes: [{ name: "data-active", description: { en: "Present when `active` is true.", zh: "`active` 为 true 时出现。" } }],
    },
  ],
} satisfies ComponentDoc

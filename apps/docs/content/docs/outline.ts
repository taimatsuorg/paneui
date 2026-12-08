import type { ComponentDoc } from "@/lib/doc-types"

export default {
  summary: {"en": "Follows your reading position in the page outline.", "zh": "跟随阅读位置显示页面目录。"},
  usage: {
    imports: `import { Outline, OutlinePopover, type OutlineItem } from "@/components/ui/outline"`,
    code: `const items: OutlineItem[] = [
  { id: "installation", title: "Installation", depth: 2 },
  { id: "usage", title: "Usage", depth: 2 },
  { id: "props", title: "Props", depth: 3 },
]

<aside className="sticky top-20 w-48 max-xl:hidden">
  <Outline items={items} />
</aside>
<OutlinePopover items={items} className="xl:hidden" />`,
  },
  composition: `Outline              nav: title, scrolling list with the track, Back to top
OutlinePopover       nav: a button with the current section, the same list in a popover
useActiveHeading     the id of the section being read`,
  examples: [
    { id: "variants", title: { en: "Variants", zh: "变体" }, description: { en: "`section` marks the current dot, `range` the visible stretch, `progress` fills the node rail up to your reading position.", zh: "`section` 标记当前圆点，`range` 标记可见范围，`progress` 沿虚实节点轨道逐步填充至当前阅读位置。" } },
    { id: "popover", title: { en: "Popover", zh: "浮层" }, description: { en: "Use below the breakpoint where the rail no longer fits, or on full-width pages.", zh: "适用于放不下侧栏目录的窄屏或全宽页面。" } },
    { id: "router-links", title: { en: "Router Links", zh: "路由链接" },  },
    { id: "rtl", title: { en: "RTL", zh: "从右到左" },  },
  ],
  notes: [
    {
      title: "Headings",
      body: { en: "Items point at headings by `id`, so ids from rehype-slug or your own anchors both work. The list renders on the server; the track and the current section are measured after hydration.", zh: "项目通过 `id` 指向标题，因此来自 rehype-slug 或你自己的锚点的 id 都可以。列表在服务器上渲染；轨道和当前部分在水合后测量。" },
    },
    {
      title: "Current section",
      body: { en: "A heading is current once its top passes `activeLine` (px from the top of the viewport) by 8px, and stays current until it moves back 8px, so a heading resting on the line never flickers. Over the last screen of scroll the line slides to the bottom edge, so short sections at the end each light up in turn. A clicked entry holds while the page scrolls to it. Set `activeLine` below your sticky header.", zh: "当标题的顶部超过 `activeLine`（距视口顶部的 px）8px 时，该标题为当前，并保持当前直到它移回 8px，因此停留在该线上的标题永远不会闪烁。在滚动的最后一屏，该线滑到边缘底部，因此末尾的短部分依次亮起。点击的条目在页面滚动到它时保持。将 `activeLine` 设置在你的粘性标题下方。" },
    },
    {
      title: "Track",
      body: { en: "By default (`variant=\"progress\"`), circular nodes sit along a dashed rail that fills solidly down to the active section. `variant=\"range\"` lights the stretch visible on screen, and `variant=\"section\"` highlights only the current node.", zh: "默认情况下（`variant=\"progress\"`），圆形节点排布在虚线轨道上，实线随阅读位置向下逐步填充至当前章节。`variant=\"range\"` 点亮屏幕内可见区段，`variant=\"section\"` 仅高亮当前节点。" },
    },
    {
      title: "Motion",
      body: { en: "The active segment stretch settles with a bounce-free spring and collapses cleanly under reduced motion. When the list scrolls, it keeps the active heading in view without fighting the page scroll.", zh: "激活区段采用无回弹弹簧过渡，在减少动态效果模式下直接切换。列表滚动时会跟随当前标题位置且不与页面滚动冲突。" },
    },
  ],
  api: [
    {
      name: "Outline",
      extends: "nav",
      props: [
        { name: "items", type: "readonly OutlineItem[]", required: true, description: { en: "`{ id, title, depth }`, with `depth` 2 for an h2 and 3 for an h3.", zh: "`{ id, title, depth }`，其中 h2 的 `depth` 为 2，h3 的为 3。" } },
        { name: "title", type: "React.ReactNode", default: "`labels.onThisPage`", description: { en: "Heading above the list; `null` hides it. The default comes from the locale.", zh: "列表上方的标题；`null` 隐藏它。默认值来自区域设置。" } },
        { name: "activeLine", type: "number", default: "112", description: { en: "Px from the top of the viewport a heading must pass to become current.", zh: "标题必须超过距视口顶部的 px 才能成为当前。" } },
        { name: "backToTop", type: "boolean", default: "true", description: { en: "Shows the locale's `backToTop` link under the list after 320px of scrolling. The row and its divider fade in together; before that the row keeps its space but shows nothing.", zh: "在滚动 320px 后，在列表下方显示区域设置的 `backToTop` 链接。行及其分隔线一起淡入；在此之前，行保留其空间但不显示任何内容。" } },
        { name: "maxHeight", type: "string", default: `"calc(100svh - 6.5rem)"`, description: { en: "Cap for the outline; the list scrolls inside it.", zh: "大纲的上限；列表在其中滚动。" } },
        { name: "containerRef", type: "React.RefObject<HTMLElement | null>", description: { en: "Scrollable container element to track instead of `window`.", zh: "可选滚动容器引用，替代默认的 `window`。" } },
        { name: "variant", type: `"section" | "range" | "progress"`, default: `"progress"`, description: { en: "What the node rail lights: `progress` fills down to the reading position, `range` lights every visible entry, `section` lights only the active node.", zh: "轨道点亮模式：`progress` 向下填充至阅读位置，`range` 点亮屏幕上所有可见条目，`section` 仅点亮当前节点。" } },
        { name: "renderLink", type: "(props, item) => React.ReactElement", description: { en: "Swap each `<a>` for your own element; spread `props` onto it.", zh: "将每个 `<a>` 替换为你自己的元素；将 `props` 展开到它上面。" } },
      ],
    },
    {
      name: "OutlinePopover",
      extends: "nav",
      description: { en: "The trigger fills the nav, so size it with `className`.", zh: "触发器填充导航，因此使用 `className` 调整大小。" },
      props: [
        { name: "items", type: "readonly OutlineItem[]", required: true, description: { en: "Same as `Outline`.", zh: "与 `Outline` 相同。" } },
        { name: "title", type: "React.ReactNode", default: "`labels.onThisPage`", description: { en: "Button label before the current section. The default comes from the locale.", zh: "当前部分之前的按钮标签。默认值来自区域设置。" } },
        { name: "activeLine", type: "number", default: "112", description: { en: "Same as `Outline`.", zh: "与 `Outline` 相同。" } },
        { name: "containerRef", type: "React.RefObject<HTMLElement | null>", description: { en: "Same as `Outline`.", zh: "与 `Outline` 相同。" } },
        { name: "variant", type: `"section" | "range" | "progress"`, default: `"progress"`, description: { en: "Same as `Outline`.", zh: "与 `Outline` 相同。" } },
        { name: "backToTop", type: "boolean", default: "true", description: { en: "Back to top in the popover once the page has scrolled.", zh: "页面滚动后，在弹出层中返回顶部。" } },
        { name: "renderLink", type: "(props, item) => React.ReactElement", description: { en: "Same as `Outline`.", zh: "与 `Outline` 相同。" } },
      ],
    },
    {
      name: "useActiveHeading",
      description: { en: "`useActiveHeading(ids, { line })` returns the id of the section being read.", zh: "`useActiveHeading(ids, { line })` 返回正在阅读的部分的 id。" },
      props: [
        { name: "ids", type: "readonly string[]", required: true, description: { en: "Heading ids in page order.", zh: "按页面顺序的标题 id。" } },
        { name: "line", type: "number", default: "112", description: { en: "Px from the top of the viewport.", zh: "距视口顶部的 px。" } },
      ],
    },
  ],
} satisfies ComponentDoc

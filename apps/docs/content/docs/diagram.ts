import type { ComponentDoc } from "@/lib/doc-types"

export default {
  summary: { en: "Renders drawio XML in a frame, with full-screen pan and zoom.", zh: "在边框中渲染 drawio XML，可全屏缩放平移。" },
  usage: {
    imports: `import { Diagram } from "@/components/ui/diagram"`,
    code: `<Diagram source={drawioXml} caption="How a request is served" />`,
  },
  examples: [
    {
      id: "drawio",
      title: { en: "Drawio", zh: "Drawio 文件" },
      description: { en: "Pass uncompressed or deflate-compressed drawio XML; Diagram renders it in the browser.", zh: "传入未压缩或 deflate 压缩的 drawio XML；Diagram 会在浏览器中绘制。" },
    },
    {
      id: "error",
      title: { en: "Error", zh: "出错" },
      description: { en: "Invalid drawio XML falls back to the message and source.", zh: "无效的 drawio XML 会显示错误信息和源码。" },
    },
  ],
  notes: [
    {
      title: "Drawio",
      body: {
        en: "`source` accepts `<mxfile>` or `<mxGraphModel>` XML, including deflate-compressed `<diagram>` payloads, or a URL to a `.drawio` file (fetched in the browser and cached per URL, so the host must allow CORS). It handles common shapes (rectangles, rounded shapes, ellipses, rhombus, triangles, hexagons, cylinders, parallelograms, notes, swimlanes and groups), wrapped or HTML labels, dashed lines, waypoints, orthogonal routes and arrowheads. Colours omitted from cell styles follow the active theme tokens; explicit drawio colours stay as written. Use `renderDrawioDiagram(source, { colors, fontFamily })` directly when you need the SVG string yourself.",
        zh: "`source` 支持 `<mxfile>` 或 `<mxGraphModel>` XML（含 deflate 压缩的 `<diagram>` 内容），也支持指向 `.drawio` 文件的链接（在浏览器中请求并按 URL 缓存，因此文件所在站点需允许 CORS）。支持常见形状（矩形、圆角矩形、椭圆、菱形、三角形、六边形、圆柱、平行四边形、注释、泳道和分组）、自动换行或 HTML 标签、虚线、路径点、正交连线与箭头。单元格样式未指定颜色时跟随当前主题令牌，显式 drawio 颜色保持不变。需要直接获取 SVG 字符串时可调用 `renderDrawioDiagram(source, { colors, fontFamily })`。",
      },
    },
    {
      title: "States",
      body: {
        en: "A pulsing placeholder shows while the diagram renders (still under reduced motion). When the XML is invalid, the frame shows the message and the source instead of the diagram, and the full-screen view is off.",
        zh: "渲染时显示脉动的占位块（开启减少动态效果时静止）。XML 无效时，外框显示错误信息和源码，此时不能全屏查看。",
      },
    },
    {
      title: "Full screen",
      body: {
        en: "A click opens the diagram in a dialog that fills the window. The wheel and a pinch zoom around the pointer, a drag pans, a click toggles 2x, and with the surface focused `+`, `-`, `0` and the arrow keys do the same.",
        zh: "点击后在铺满窗口的对话框中打开示意图。滚轮和双指以指针为中心缩放，拖动平移，单击切换 2 倍；表面获得焦点时，`+`、`-`、`0` 和方向键可完成同样操作。",
      },
    },
    {
      title: "Mermaid",
      body: {
        en: "Use [Mermaid](/docs/mermaid) for Mermaid flowchart, sequence, state, class, ER or XY chart rendering.",
        zh: "需要 Mermaid 流程图、时序图、状态图、类图、ER 图或 XY 图表渲染时，请使用 [Mermaid](/docs/mermaid) 组件。",
      },
    },
  ],
  api: [
    {
      name: "Diagram",
      extends: "figure",
      props: [
        {
          name: "source",
          type: "string",
          required: true,
          description: {
            en: "Drawio XML (`mxfile` or `mxGraphModel`, uncompressed or deflate-compressed) or a URL to a `.drawio` file. Also shown on error.",
            zh: "drawio XML（`mxfile` 或 `mxGraphModel`，未压缩或 deflate 压缩），或指向 `.drawio` 文件的链接；出错时也会显示。",
          },
        },
        { name: "caption", type: "ReactNode", description: { en: "Shown under the diagram and in full screen.", zh: "显示在示意图下方及全屏视图中。" } },
        { name: "expandable", type: "boolean", default: "true", description: { en: "Opens full screen on click.", zh: "点击后全屏打开。" } },
        { name: "label", type: "string", default: `"Diagram"`, description: { en: "Accessible name of the figure and the full-screen view.", zh: "示意图与全屏视图的无障碍名称。" } },
        { name: "maxZoom", type: "number", default: "6", description: { en: "Largest zoom in full screen.", zh: "全屏时的最大缩放倍数。" } },
      ],
      dataAttributes: [{ name: "data-status", description: { en: "`loading`, `ready` or `error`.", zh: "`loading`、`ready` 或 `error`。" } }],
    },
    {
      name: "renderDrawioDiagram",
      description: { en: "Async helper returning SVG markup for drawio XML, without rendering the frame.", zh: "异步辅助函数，将 drawio XML 渲染为 SVG 标记，不包含外框。" },
      props: [
        { name: "source", type: "string", required: true, description: { en: "Drawio XML or a URL to a `.drawio` file.", zh: "drawio XML 或指向 `.drawio` 文件的链接。" } },
        { name: "options.colors", type: "Record<string, string>", description: { en: "Theme tokens used when a cell does not set its own colour.", zh: "单元格未指定颜色时使用的主题令牌。" } },
        { name: "options.fontFamily", type: "string", description: { en: "Default font family for labels.", zh: "标签的默认字体族。" } },
      ],
    },
  ],
} satisfies ComponentDoc

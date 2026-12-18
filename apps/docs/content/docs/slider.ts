import type { ComponentDoc } from "@/lib/doc-types"

export default {
  summary: {
    en: "Pick a value or a range on a track that follows your finger.",
    zh: "在跟手轨道上选择数值或范围。",
  },
  usage: {
    imports: `import { Slider } from "@/components/ui/slider"`,
    code: `<Slider label="Creativity" defaultValue={40} format={(value) => \`\${value}%\`} />`,
  },
  examples: [
    {
      id: "controlled",
      title: { en: "Controlled", zh: "受控" },
      description: { en: "Use when the value is shown or used elsewhere.", zh: "适用于数值与其他界面联动的场景。" },
    },
    {
      id: "marks",
      title: { en: "Marks", zh: "刻度" },
      description: { en: "Add ticks or labelled marks; clicking a label jumps to that value.", zh: "添加刻度或带标签的标记；点击标签可跳到对应值。" },
    },
    {
      id: "range",
      title: { en: "Range", zh: "范围" },
      description: { en: "Pass a pair for two thumbs, with labels and a formatted readout.", zh: "传入一对数值显示双滑块，并支持标签与格式化读数。" },
    },
    { id: "disabled", title: { en: "Disabled", zh: "禁用" } },
  ],
  notes: [
    {
      title: "Motion",
      body: {
        en: "The thumb follows the pointer 1:1, rubber-bands past its limits, and settles on the step grid with the release velocity. During a drag it stays on the current mark until the pointer passes 70% of the way to the next, so a small overshoot snaps back. A value bubble with rolling digits rides the thumb while dragging or focused. With reduced motion the thumb and digits move instantly.",
        zh: "滑块以 1:1 跟随指针，越过边界时弹性回弹，并按松手速度吸附到步进网格。拖动时需越过当前刻度指向下一刻度 70% 的距离才会切换，轻微越界会回到当前刻度。带滚动数字的值气泡会在拖动或聚焦时跟随滑块。开启减少动态效果时，滑块与数字即时变化。",
      },
    },
    {
      title: "Keyboard",
      body: {
        en: "Arrow keys move by `step`; Shift with an arrow, Page Up and Page Down move by `largeStep` (a tenth of the range by default); Home and End jump to the limits.",
        zh: "方向键按 `step` 移动；Shift + 方向键、Page Up 和 Page Down 按 `largeStep` 移动（默认为范围的十分之一）；Home 和 End 跳到两端。",
      },
    },
    {
      title: "Marks and range",
      body: {
        en: "Numeric `marks` draw ticks on single-value sliders; marks with labels also print under the track and jump when clicked. Ranges omit tick dots. Use `thumbLabels` and `minStepsBetweenThumbs` to name and space two thumbs.",
        zh: "数字 `marks` 在单值滑块上绘制刻度；带 `label` 的标记还会显示在轨道下方并支持点击跳转。范围滑块不绘制刻度点，可用 `thumbLabels` 命名两个滑块，并用 `minStepsBetweenThumbs` 保持最小间距。",
      },
    },
    {
      title: "Related",
      body: {
        en: "For model thought levels, see [Reasoning Effort](/docs/reasoning-effort).",
        zh: "模型思考强度请参见 [Reasoning Effort](/docs/reasoning-effort)。",
      },
    },
  ],
  api: [
    {
      name: "Slider",
      description: { en: "Single or range slider with an elastic thumb, rolling readout, marks and value bubble.", zh: "带弹性滑块、滚动读数、刻度与值气泡的单值或范围滑块。" },
      props: [
        { name: "label", type: "string", required: true, description: { en: "Visible label; also names the thumb unless `thumbLabels` says otherwise.", zh: "可见标签；未提供 `thumbLabels` 时也作为滑块的名称。" } },
        { name: "value / defaultValue", type: "number | [number, number]", description: { en: "A number for one thumb, a pair for a range; controlled or uncontrolled.", zh: "单个数值对应一个滑块，一对数值对应范围；可受控或非受控。" } },
        { name: "onValueChange", type: "(value: number | [number, number]) => void", description: { en: "Called on every change.", zh: "每次变化时调用。" } },
        { name: "onValueCommit", type: "(value: number | [number, number]) => void", description: { en: "Called once a drag releases or a key changes the value.", zh: "拖动结束或按键改变数值时调用一次。" } },
        { name: "min / max", type: "number", default: "0 / 100", description: { en: "Lowest and highest values.", zh: "最小值和最大值。" } },
        { name: "step", type: "number", default: "1", description: { en: "Value granularity.", zh: "值的步长。" } },
        { name: "largeStep", type: "number", description: { en: "How far Shift + arrow, Page Up and Page Down move. Defaults to a tenth of the range.", zh: "Shift + 方向键、Page Up 和 Page Down 的移动距离，默认为范围的十分之一。" } },
        { name: "marks", type: "(number | { value: number; label?: string })[]", description: { en: "Ticks on the track. A labelled mark prints under the track and jumps when clicked.", zh: "轨道上的刻度。带 `label` 的标记会显示在轨道下方并支持点击跳转。" } },
        { name: "minStepsBetweenThumbs", type: "number", default: "0", description: { en: "Closest two range thumbs may sit, in steps.", zh: "范围两个滑块之间允许的最小步数。" } },
        { name: "format", type: "(value: number) => string", description: { en: "Formats the readout, bubble and spoken value. Defaults to grouped digits.", zh: "格式化读数、气泡和播报值，默认使用千分位数字。" } },
        { name: "showValue", type: "boolean", default: "true", description: { en: "Show the readout beside the label; the bubble over the thumb still appears while dragging or focused.", zh: "在标签旁显示读数；拖动或聚焦时滑块上的气泡仍会显示。" } },
        { name: "thumbLabels", type: "[string, string]", description: { en: "Accessible names for the two range thumbs.", zh: "范围两个滑块的无障碍名称。" } },
        { name: "start / end", type: "ReactNode", description: { en: "Content beside the track, such as an icon or a mute button.", zh: "轨道两侧的内容，例如图标或静音按钮。" } },
        { name: "name", type: "string", description: { en: "Submits the value with a form, with one hidden input per thumb.", zh: "随表单提交数值，每个滑块一个隐藏输入框。" } },
        { name: "disabled", type: "boolean", default: "false", description: { en: "Disable the slider.", zh: "禁用滑块。" } },
        { name: "className", type: "string", description: { en: "Merged onto the root.", zh: "合并到根元素。" } },
      ],
      dataAttributes: [
        { name: "data-dragging", description: { en: "Present on the root while dragging.", zh: "拖动时存在于根节点上。" } },
        { name: "data-disabled", description: { en: "Present when disabled.", zh: "禁用时存在。" } },
        { name: "data-marks", description: { en: "Present on the root when any mark has a label.", zh: "存在带标签的刻度时出现在根节点上。" } },
        { name: "data-thumb / data-index", description: { en: "On each thumb, with its index.", zh: "在每个滑块上标记及其索引。" } },
        { name: "data-on / data-edge", description: { en: "On labelled marks: selected, and `start` / `end` at the limits.", zh: "位于带标签的刻度上：已选中，以及位于两端的 `start` / `end`。" } },
      ],
    },
  ],
} satisfies ComponentDoc

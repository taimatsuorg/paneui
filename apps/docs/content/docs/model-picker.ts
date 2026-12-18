import type { ComponentDoc } from "@/lib/doc-types"

export default {
  summary: {"en": "Searchable model picker with optional pinned reasoning effort.", "zh": "可搜索的模型选择器，可固定思考等级。"},
  usage: {
    imports: `import { EffortPicker, ModelPicker, ModePicker, ThinkingModelPicker } from "@/components/ui/model-picker"`,
    code: `<ModelPicker models={models} value={model} onValueChange={setModel} />
<ThinkingModelPicker
  models={models}
  value={model}
  onValueChange={setModel}
  effort={effort}
  onEffortChange={setEffort}
/>
<ModePicker modes={modes} value={mode} onValueChange={setMode} />`,
  },
  examples: [
    { id: "searchable", title: { en: "Searchable", zh: "可搜索" }, description: { en: "Opens with a focused search field, provider groups, model ids and capability tags; use for a model router's catalogue.", zh: "打开即聚焦搜索框，按提供商分组，显示模型 id 与能力标签；适用于模型路由目录。" } },
    { id: "thinking-model", title: { en: "Model and Effort", zh: "模型与思考等级" }, description: { en: "The model popup pins the reasoning effort slider in its footer and echoes the level on the trigger.", zh: "模型弹层底部固定一个思考等级滑杆，并在触发器上显示当前等级。" } },
    { id: "composer-picker", title: { en: "Composer Picker", zh: "输入栏选择器" },  },
  ],
  notes: [
    { title: "Search and groups", body: { en: "`ModelPicker` opens with the search field focused and groups models by `provider` in listed order. Typing filters on the model name, id and provider instantly; arrow keys walk the filtered list, Enter selects and Esc clears the query or closes. Each row shows the model mark, name, optional `tag` and `id`.", zh: "`ModelPicker` 打开时聚焦搜索框，并按列表顺序以 `provider` 分组显示模型。输入会即时按模型名称、id 和提供商过滤；方向键在过滤后的列表中移动，Enter 选择，Esc 清空搜索或关闭。每行显示模型图标、名称、可选的 `tag` 与 `id`。" } },
    { title: "Logos", body: { en: "Set a model's `icon`, or pass a `logos` map keyed by provider name; rows without a mark reserve its slot so names stay aligned. Use `<BrandIcon>` with light/dark pairs from `@ridemountainpig/svgl-react`.", zh: "可为模型设置 `icon`，或传入以提供商名称为键的 `logos` 映射；没有图标的行会保留占位，使名称保持对齐。可从 `@ridemountainpig/svgl-react` 按需导入图标并配合 `<BrandIcon>` 的明暗配对对象使用。" } },
    { title: "Effort footer", body: { en: "`ThinkingModelPicker` pins Neon-style ThinkingSelect inside the footer: an elastic track with label and short level inside it, one hash mark per gap between levels and pixel sparkles in the fill. The trigger echoes the short level; Tab and Shift+Tab cycle `levels` while open; a model with `reasoning: false` hides both footer and readout.", zh: "`ThinkingModelPicker` 在底部固定 Neon 风格的 ThinkingSelect：轨道内有标签与简短等级，等级间带竖向标记，填充内带像素微光并支持弹性拖动。触发器显示简短等级；弹层打开时 Tab 和 Shift+Tab 循环切换 `levels`；`reasoning: false` 的模型隐藏底部滑杆与读数。" } },
    { title: "Sizes", body: { en: "`size` scales the trigger and the footer slider together: `sm` is a compact toolbar trigger, `md` the default composer trigger, and `lg` a roomier composer bar. Legacy presets (`ModePicker`, `EffortPicker`, `ComposerPicker`) remain menu or combobox based.", zh: "`size` 会同步缩放触发器与底部滑杆：`sm` 适合紧凑工具栏，`md` 为默认输入栏尺寸，`lg` 适合更宽松的输入栏。传统预设（`ModePicker`、`EffortPicker`、`ComposerPicker`）仍基于菜单或组合框。" } },
    { title: "ACP", body: { en: "Feed `ModePicker` from an agent's `SessionModeState`, `ModelPicker` models from the available model list and `ThinkingModelPicker` effort from the provider's thought levels; a model with `reasoning: false` hides the effort slider.", zh: "`ModePicker` 由 agent 的 `SessionModeState` 提供，`ModelPicker` 模型来自可用模型列表，`ThinkingModelPicker` 思考等级来自提供商的思考级别；`reasoning: false` 的模型会隐藏滑杆。" } },
    { title: "Testing", body: { en: "Every option carries its value as `data-value`, so tests can pick one without matching its label.", zh: "每个选项都通过 `data-value` 携带其值，测试可直接选取而无需匹配标签。" } },
  ],
  api: [
    {
      name: "ModelPicker",
      description: { en: "Searchable model list with provider groups and a select trigger.", zh: "带提供商分组与选择触发器的可搜索模型列表。" },
      props: [
        { name: "models", type: "{ id, name, provider?, icon?, tag?, disabled?, reasoning? }[]", required: true, description: { en: "Models to offer, grouped by `provider`.", zh: "要提供的模型，按 `provider` 分组。" } },
        { name: "value / defaultValue", type: "string", description: { en: "Selected model id, controlled or uncontrolled.", zh: "选中的模型 id，受控或非受控。" } },
        { name: "onValueChange", type: "(value: string) => void", description: { en: "Called when a model is selected.", zh: "选择模型时调用。" } },
        { name: "label", type: "string", default: `"Model"`, description: { en: "Accessible name of the trigger.", zh: "触发器的无障碍名称。" } },
        { name: "placeholder", type: "ReactNode", description: { en: "Trigger content when nothing is selected.", zh: "未选择时触发器显示的内容。" } },
        { name: "size", type: `"sm" | "md" | "lg"`, default: `"md"`, description: { en: "Trigger and footer scale.", zh: "触发器与底部滑杆尺寸。" } },
        { name: "side", type: `"top" | "bottom"`, default: `"bottom"`, description: { en: "Popup side.", zh: "弹层方向。" } },
        { name: "align", type: `"start" | "center" | "end"`, default: `"start"`, description: { en: "Popup alignment.", zh: "弹层对齐方式。" } },
        { name: "logos", type: "Record<string, ReactNode>", description: { en: "Provider marks keyed by provider name, used when a model has no `icon`.", zh: "按提供商名称索引的图标，模型没有 `icon` 时使用。" } },
        { name: "excludeModels", type: "string[]", description: { en: "Model ids to hide.", zh: "隐藏的模型 id。" } },
        { name: "fallbackToFirst", type: "boolean", default: "false", description: { en: "Select the first available model when the value is not listed.", zh: "当前值不在列表中时选择第一个可用模型。" } },
        { name: "searchPlaceholder", type: "string", default: `"Search"`, description: { en: "Placeholder and accessible name of the search field.", zh: "搜索框的占位符与无障碍名称。" } },
        { name: "emptyLabel", type: "ReactNode", default: `"No results"`, description: { en: "Shown when nothing matches.", zh: "无匹配项时显示。" } },
        { name: "footer", type: "ReactNode", description: { en: "Pinned content below the scrolling list.", zh: "固定在滚动列表下方的内容。" } },
        { name: "triggerSuffix", type: "ReactNode", description: { en: "Extra content after the model name on the trigger.", zh: "触发器模型名称后的额外内容。" } },
        { name: "onPopupKeyDown", type: "(event: KeyboardEvent<HTMLDivElement>) => void", description: { en: "Runs before the popup's own key handling.", zh: "在弹层自身按键处理之前运行。" } },
        { name: "portalContainer", type: "Element | ShadowRoot | null", description: { en: "Where to mount the popup.", zh: "弹层的挂载容器。" } },
        { name: "disabled", type: "boolean", default: "false", description: { en: "Disable the trigger and popup.", zh: "禁用触发器与弹层。" } },
        { name: "className", type: "string", description: { en: "Merged onto the trigger.", zh: "合并到触发器上。" } },
      ],
      dataAttributes: [
        { name: "data-slot", description: { en: "`model-picker-trigger`, `model-picker-content`, `model-picker-scroller` and `model-picker-item` on the parts.", zh: "各部分的 `model-picker-trigger`、`model-picker-content`、`model-picker-scroller` 和 `model-picker-item`。" } },
      ],
    },
    {
      name: "ThinkingModelPicker",
      description: { en: "`ModelPicker` with a pinned ThinkingSelect footer and trigger readout, following Neon's ThinkingModelSelect.", zh: "固定 ThinkingSelect 底部滑杆与触发器读数的 `ModelPicker`，结构参照 Neon ThinkingModelSelect。" },
      extends: "ModelPicker",
      props: [
        { name: "effort", type: "string", required: true, description: { en: "Selected reasoning effort value.", zh: "选中的思考等级值。" } },
        { name: "onEffortChange", type: "(effort: string) => void", required: true, description: { en: "Called when the effort slider or Tab changes the level.", zh: "滑杆或 Tab 切换等级时调用。" } },
        { name: "levels", type: "{ value, label, description? }[]", default: "low / medium / high", description: { en: "Effort levels, lowest first.", zh: "思考等级，从低到高。" } },
        { name: "models", type: "{ id, name, provider?, icon?, tag?, disabled?, reasoning? }[]", required: true, description: { en: "Models to offer; `reasoning: false` hides the footer and readout.", zh: "要提供的模型；`reasoning: false` 隐藏底部滑杆与读数。" } },
      ],
    },
    {
      name: "ComposerPicker",
      props: [
        { name: "options", type: "PickerOption[]", required: true, description: { en: "`{ value, label, description?, icon?, group?, tone?, disabled? }`.", zh: "`{ value, label, description?, icon?, group?, tone?, disabled? }`。" } },
        { name: "value", type: "string", description: { en: "Selected value.", zh: "选中的值。" } },
        { name: "onValueChange", type: "(value: string) => void", description: { en: "Called on pick.", zh: "选择时调用。" } },
        { name: "label", type: "string", required: true, description: { en: "Accessible name of the trigger.", zh: "触发器的无障碍名称。" } },
        { name: "icon", type: "ReactNode", description: { en: "Trigger glyph when the option has none.", zh: "选项没有图标时触发器显示的图标。" } },
        { name: "heading", type: "string", description: { en: "Label above the options.", zh: "选项上方的标签。" } },
        { name: "side", type: `"top" | "bottom"`, default: `"top"`, description: { en: "Menu side (top suits a composer at the bottom).", zh: "菜单方向（顶部适合位于底部的 composer）。" } },
        { name: "align", type: `"start" | "center" | "end"`, default: `"start"`, description: { en: "Menu alignment.", zh: "菜单对齐方式。" } },
        { name: "footer", type: "ReactNode", description: { en: "Menu items under the options; with `searchable`, a plain button or link.", zh: "选项下方的菜单项；启用 `searchable` 时为普通按钮或链接。" } },
        { name: "searchable", type: "boolean", default: "false", description: { en: "Search field at the top of the list.", zh: "列表顶部的搜索框。" } },
        { name: "searchPlaceholder", type: "string", default: `"Search"`, description: { en: "Placeholder and accessible name of the search field.", zh: "搜索框的占位符和无障碍名称。" } },
        { name: "emptyLabel", type: "ReactNode", default: `"No results"`, description: { en: "Shown when nothing matches.", zh: "无匹配项时显示。" } },
        { name: "maxPerGroup", type: "number", description: { en: "With `searchable`, options shown per group before “Show all”.", zh: "启用 `searchable` 时，“Show all”之前每组显示的数量。" } },
        { name: "compact", type: "boolean", default: "false", description: { en: "Inside an `AgentComposer` toolbar narrower than 28rem (phones, tablets, split panes), show only the glyph and chevron; the label stays the accessible name. `ModePicker` and `EffortPicker` default to `true`.", zh: "在宽度小于 28rem 的 `AgentComposer` 工具栏中（手机、平板、分屏），只显示图标和 chevron；标签仍作为无障碍名称。`ModePicker` 和 `EffortPicker` 默认 `true`。" } },
        { name: "showDescriptions", type: "boolean", default: "true", description: { en: "Show each option's `description` under its name. `ModePicker` and `EffortPicker` default to `false`.", zh: "在名称下方显示每个选项的 `description`。`ModePicker` 和 `EffortPicker` 默认 `false`。" } },
      ],
    },
    { name: "EffortPicker", description: { en: "Preset with a bolt glyph.", zh: "带 bolt 图标的预设。" }, props: [{ name: "levels", type: "{ value, label, description? }[]", default: "low / medium / high", description: { en: "Effort levels.", zh: "Effort 级别。" } }] },
    { name: "ModePicker", description: { en: "Preset with a shield glyph.", zh: "带 shield 图标的预设。" }, props: [{ name: "modes", type: "{ id, name, description?, icon?, tone? }[]", required: true, description: { en: "Modes or access levels.", zh: "模式或访问级别。" } }] },
  ],
} satisfies ComponentDoc

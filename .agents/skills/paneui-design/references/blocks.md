# Composing blocks

Blocks combine PaneUI primitives into cohesive, reusable product modules (`packages/ui/src/blocks/<name>/` or `components/<name>/`).

## Composition principles

- **Use `variant` and `size`, not overrides**: choose the built-in variant/size on `Button`, `Badge`, `Card`, `Input`, `Tabs`, and `Menu`. Limit `className` on library components to layout placement (`w-full`, `flex-1`, `min-w-0`, grid spans, margins).
- **Wrap when custom framing is needed**: if a block needs a custom container or toolbar band, style a plain `<div>` using PaneUI tokens (`rounded-2xl bg-card shadow-border`, `frame-2xl frame-p-1 bg-surface-sunken shadow-border`) rather than restyling a child component.
- **Preserve visual density**: stick to the 4px spacing grid (`gap-1.5`–`gap-2` for icon + label or compact actions, `gap-3` for form/control groups, `p-4` for cards).
- **Keep copy concise**: labels and headings should state what the block does without filler adjectives or redundant descriptions when the UI already makes state obvious.

## Common block patterns

### Agent & chat workflows
- Stack `Message`, `MessageBubble`, `StreamingResponse`, `ToolResult`, `ToolApproval`, `FileDiff`, `WorkSummary`, and `AgentActivity` inside `MessageScroller`.
- Anchor input with `AgentComposer` or `PromptBar`, pairing `ModelPicker` and `ReasoningEffort` in the composer footer.
- Use `ReasoningText` or `AgentProgress` for live status rows with `tabular-nums` elapsed time.

### Search & toolbars
- Combine `SearchButton` with `CommandPalette` for ⌘K navigation.
- Group row actions with `Toolbar`, `ToggleGroup`, `SegmentedControl`, `OverflowActions`, or `ExpandableActionBar`.
- Keep secondary/destructive actions inside `Menu` or `ContextMenu`.

### Forms & uploads
- Wrap inputs with `Field` (`FieldLabel`, `FieldDescription`, `FieldError`) so labels and validation messages connect automatically.
- Pair `InputGroup`, `PasswordInput`, `Combobox`, `MultiSelect`, `DatePicker`, and `Switch` with `Button` (`ButtonStateful` or `ActionSwapBlurButton` for async submit feedback).
- Use `FileUpload` or `AttachmentUpload` for dropzones and upload queues.

### Workspace & lists
- Build sidebar file/thread browsers with `ProjectSidebar`, `FileTree`, `ThreadListItem`, and `WorkspaceSwitcher`.
- Keep people and workspaces represented by `Avatar` or `GeneratedAvatar` (round for people, `shape="rounded"` for workspaces/teams).

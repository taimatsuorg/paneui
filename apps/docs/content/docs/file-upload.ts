import type { ComponentDoc } from "@/lib/doc-types"

export default {
  summary: {
    en: "Upload queue for dropping files and tracking each one.",
    zh: "上传文件并查看进度。",
  },
  usage: {
    imports: 'import { FileUpload } from "@/components/file-upload/file-upload"',
    code: '<FileUpload size="sm" accept="image/*" title="Click to add icon" description="...or drop, or paste from clipboard" />',
  },
  examples: [],
  notes: [
    {
      title: "Compact dropzone",
      body: {
        en: "Pass `size=\"sm\"` inside narrow forms to enable click, drag-and-drop, and clipboard paste in a compact dashed box.",
        zh: "在紧凑表单中传入 `size=\"sm\"`，支持点击、拖放和剪贴板粘贴文件。",
      },
    },
  ],
  api: [
    {
      name: "FileUpload",
      extends: "div",
      props: [
        { name: "size", type: `"default" | "sm"`, default: `"default"`, description: { en: "Full dropzone card or compact dashed field dropzone.", zh: "完整拖拽卡片或紧凑表单虚线上传框。" } },
        { name: "accept", type: "string", description: { en: "Accepted MIME types or file extensions.", zh: "允许的文件类型。" } },
        { name: "multiple", type: "boolean", default: "true", description: { en: "Allow selecting multiple files.", zh: "是否允许多选。" } },
        { name: "title", type: "string", description: { en: "Primary dropzone heading.", zh: "上传框主文案。" } },
        { name: "description", type: "string", description: { en: "Secondary helper line under the title.", zh: "标题下方的辅助说明。" } },
      ],
    },
  ],
} satisfies ComponentDoc

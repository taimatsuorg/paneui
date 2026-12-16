"use client"

import { useT } from "@/lib/site-locale"
import { siteCopy } from "@/lib/site-copy"

import * as React from "react"

import { CheckIcon, ChevronDownIcon, CopyIcon, ExternalLinkIcon, FileIcon, LinkIcon } from "lucide-react"
import { ActionSwapBlurIcon } from "@paneui/ui/components/action-swap-blur"
import { Button } from "@paneui/ui/components/button"
import { ButtonGroup, ButtonGroupSeparator } from "@paneui/ui/components/button-group"
import { Menu, MenuContent, MenuGroup, MenuItem, MenuSeparator, MenuTrigger } from "@paneui/ui/components/menu"
import { useToast } from "@paneui/ui/components/toast"

function OpenAiMark() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 611 611" width={16} height={16} fill="currentColor" aria-hidden="true" className="shrink-0">
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M252.794 108.802c36.397-9.754 73.471 1.503 98.354 26.333 33.965-9.063 71.702-.273 98.344 26.37 26.644 26.644 35.433 64.383 26.37 98.345v.004c24.834 24.881 36.088 61.956 26.336 98.353-9.751 36.395-38.037 62.877-71.983 72.01-9.132 33.945-35.612 62.231-72.009 71.982-36.394 9.752-73.472-1.506-98.354-26.335-33.965 9.063-71.702.273-98.345-26.369-26.643-26.644-35.434-64.384-26.371-98.346-24.832-24.883-36.086-61.957-26.335-98.354 9.751-36.395 38.039-62.877 71.983-72.01 9.133-33.944 35.612-62.232 72.01-71.983m121.498 298.343c0 4.126-2.2 7.941-5.775 10.003l-84.794 48.954c18.764 14.483 43.832 20.357 68.494 13.75 34.78-9.32 57.851-40.54 58.338-74.846v-87.289a7.44 7.44 0 0 0-3.712-6.414l-32.551-18.794zm-122.424 8.752a11.56 11.56 0 0 1-11.551 0l-84.791-48.955c-3.16 23.494 4.285 48.138 22.34 66.194h-.003c25.462 25.458 64.033 29.826 93.987 13.096l75.599-43.646a7.43 7.43 0 0 0 3.699-6.423v-37.584zm116.734-195.269a7.44 7.44 0 0 0-7.411.009l-32.55 18.794 99.28 57.318a11.55 11.55 0 0 1 5.776 10.003v97.909c21.925-9.007 39.547-27.78 46.154-52.443 9.318-34.776-6.183-70.368-35.65-87.944zM177.303 206.34c-21.926 9.008-39.547 27.782-46.155 52.443-9.316 34.778 6.183 70.37 35.651 87.944l75.599 43.646a7.43 7.43 0 0 0 7.409-.007l32.55-18.794-99.279-57.319a11.55 11.55 0 0 1-5.775-10.002zm82.546 72.805v52.713l45.651 26.355 45.65-26.355v-52.713l-45.65-26.356zM327.276 144.9c-18.764-14.482-43.831-20.357-68.494-13.75-34.78 9.321-57.851 40.541-58.337 74.845v87.291a7.44 7.44 0 0 0 3.713 6.414l32.549 18.793V203.856c0-4.125 2.202-7.94 5.776-10.003zm105.861 32.967c-25.462-25.46-64.034-29.829-93.988-13.098l-75.599 43.646a7.44 7.44 0 0 0-3.698 6.423v37.585l99.28-57.318a11.55 11.55 0 0 1 11.55 0l84.791 48.955c3.162-23.493-4.284-48.138-22.338-66.193z"
      />
    </svg>
  )
}

function ClaudeMark() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 257" width={16} height={16} fill="currentColor" aria-hidden="true" className="shrink-0">
      <path d="m50.228 170.321 50.357-28.257.843-2.463-.843-1.361h-2.462l-8.426-.518-28.775-.778-24.952-1.037-24.175-1.296-6.092-1.297L0 125.796l.583-3.759 5.12-3.434 7.324.648 16.202 1.101 24.304 1.685 17.629 1.037 26.118 2.722h4.148l.583-1.685-1.426-1.037-1.101-1.037-25.147-17.045-27.22-18.017-14.258-10.37-7.713-5.25-3.888-4.925-1.685-10.758 7-7.713 9.397.649 2.398.648 9.527 7.323 20.35 15.75L94.817 91.9l3.889 3.24 1.555-1.102.195-.777-1.75-2.917-14.453-26.118-15.425-26.572-6.87-11.018-1.814-6.61c-.648-2.723-1.102-4.991-1.102-7.778l7.972-10.823L71.42 0l10.63 1.426 4.472 3.888 6.61 15.101 10.694 23.786 16.591 32.34 4.861 9.592 2.592 8.879.973 2.722h1.685v-1.556l1.36-18.211 2.528-22.36 2.463-28.776.843-8.1 4.018-9.722 7.971-5.25 6.222 2.981 5.12 7.324-.713 4.73-3.046 19.768-5.962 30.98-3.889 20.739h2.268l2.593-2.593 10.499-13.934 17.628-22.036 7.778-8.749 9.073-9.657 5.833-4.601h11.018l8.1 12.055-3.628 12.443-11.342 14.388-9.398 12.184-13.48 18.147-8.426 14.518.778 1.166 2.01-.194 30.46-6.481 16.462-2.982 19.637-3.37 8.88 4.148.971 4.213-3.5 8.62-20.998 5.184-24.628 4.926-36.682 8.685-.454.324.519.648 16.526 1.555 7.065.389h17.304l32.21 2.398 8.426 5.574 5.055 6.805-.843 5.184-12.962 6.611-17.498-4.148-40.83-9.721-14-3.5h-1.944v1.167l11.666 11.406 21.387 19.314 26.767 24.887 1.36 6.157-3.434 4.86-3.63-.518-23.526-17.693-9.073-7.972-20.545-17.304h-1.36v1.814l4.73 6.935 25.017 37.59 1.296 11.536-1.814 3.76-6.481 2.268-7.13-1.297-14.647-20.544-15.1-23.138-12.185-20.739-1.49.843-7.194 77.448-3.37 3.953-7.778 2.981-6.48-4.925-3.436-7.972 3.435-15.749 4.148-20.544 3.37-16.333 3.046-20.285 1.815-6.74-.13-.454-1.49.194-15.295 20.999-23.267 31.433-18.406 19.702-4.407 1.75-7.648-3.954.713-7.064 4.277-6.286 25.47-32.405 15.36-20.092 9.917-11.6-.065-1.686h-.583L44.07 198.125l-12.055 1.555-5.185-4.86.648-7.972 2.463-2.593 20.35-13.999z" />
    </svg>
  )
}

const BASE_PATH = import.meta.env.BASE_URL.replace(/\/+$/, "")

/** Absolute URL of a site path on the host the page is served from. */
const absolute = (p: string) => new URL(`${BASE_PATH}${p}`, window.location.origin).toString()

/**
 * "Copy page" and its menu, next to the page title (on component pages, on the preview panel). The Markdown is the static `/docs/<slug>.md`
 * written at build time, so the copy, the raw view and the chat links all read the same file.
 */
export function PageActions({
  markdownPath,
  pagePath,
  title,
  variant = "outline",
}: {
  markdownPath: string
  pagePath: string
  title: string
  /** `default` is the primary pill a component page puts on its preview panel. */
  variant?: "outline" | "default"
}) {
  const t = useT()
  const label = (text: string) => t(siteCopy(text))
  const toast = useToast()
  const [copied, setCopied] = React.useState(false)
  const cache = React.useRef<Promise<string> | null>(null)
  const timer = React.useRef<number | undefined>(undefined)
  React.useEffect(() => () => window.clearTimeout(timer.current), [])

  const markdown = () => {
    cache.current ??= fetch(absolute(markdownPath)).then((r) => {
      if (!r.ok) throw new Error(String(r.status))
      return r.text()
    })
    cache.current.catch(() => (cache.current = null))
    return cache.current
  }

  const flash = () => {
    setCopied(true)
    window.clearTimeout(timer.current)
    timer.current = window.setTimeout(() => setCopied(false), 1600)
  }

  const copyMarkdown = async () => {
    try {
      // Safari only allows a clipboard write inside the gesture, so hand it a promise of the text.
      if (typeof ClipboardItem !== "undefined" && navigator.clipboard?.write) {
        await navigator.clipboard.write([new ClipboardItem({ "text/plain": markdown().then((t) => new Blob([t], { type: "text/plain" })) })])
      } else {
        await navigator.clipboard.writeText(await markdown())
      }
      flash()
      toast.add({ title: label("Copied as Markdown"), type: "success" })
    } catch {
      toast.add({ title: label("Couldn't copy this page"), description: label("Open it as Markdown instead."), type: "error" })
    }
  }

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(absolute(pagePath))
      toast.add({ title: label("Link copied"), type: "success" })
    } catch {
      toast.add({ title: label("Couldn't copy the link"), type: "error" })
    }
  }

  const openChat = (base: string) => {
    const prompt = `Read ${absolute(markdownPath)} so I can ask questions about ${title} in PaneUI.`
    window.open(`${base}${encodeURIComponent(prompt)}`, "_blank", "noopener,noreferrer")
  }

  return (
    <ButtonGroup data-md-skip className="shrink-0">
      <Button variant={variant} size={variant === "default" ? "default" : "sm"} onClick={copyMarkdown}>
        <ActionSwapBlurIcon value={copied ? "copied" : "copy"} className="size-3.5">
          {copied ? <CheckIcon data-icon="inline-start" /> : <CopyIcon data-icon="inline-start" />}
        </ActionSwapBlurIcon>
        {label("Copy page")}
      </Button>
      <ButtonGroupSeparator />
      <Menu>
        <MenuTrigger render={<Button variant={variant} size={variant === "default" ? "icon" : "icon-sm"} aria-label={label("More page actions")} />}>
          <ChevronDownIcon />
        </MenuTrigger>
        <MenuContent align="end" className="min-w-52">
          <MenuGroup>
            <MenuItem onClick={copyMarkdown}>
              <CopyIcon />
              {label("Copy as Markdown")}
            </MenuItem>
            <MenuItem onClick={() => window.open(absolute(markdownPath), "_blank", "noopener,noreferrer")}>
              <FileIcon />
              {label("View as Markdown")}
            </MenuItem>
          </MenuGroup>
          <MenuSeparator />
          <MenuGroup>
            <MenuItem onClick={() => openChat("https://chatgpt.com/?hints=search&q=")}>
              <OpenAiMark />
              {label("Open in ChatGPT")}
              <ExternalLinkIcon className="ms-auto rtl:-scale-x-100" />
            </MenuItem>
            <MenuItem onClick={() => openChat("https://claude.ai/new?q=")}>
              <ClaudeMark />
              {label("Open in Claude")}
              <ExternalLinkIcon className="ms-auto rtl:-scale-x-100" />
            </MenuItem>
          </MenuGroup>
          <MenuSeparator />
          <MenuItem onClick={copyLink}>
            <LinkIcon />
            {label("Copy page link")}
          </MenuItem>
        </MenuContent>
      </Menu>
    </ButtonGroup>
  )
}

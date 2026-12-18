"use client"

import * as React from "react"
import { ClaudeAI, Gemini, OpenAIDark, OpenAILight } from "@ridemountainpig/svgl-react"

import { BrandIcon } from "@paneui/ui/components/brand-icon"
import { ThinkingModelPicker, type ModelOption } from "@paneui/ui/components/model-picker"

const MODELS: ModelOption[] = [
  { id: "gpt-6.1-sol", name: "GPT-6.1 Sol", provider: "OpenAI", icon: <BrandIcon icon={{ light: OpenAILight, dark: OpenAIDark }} color="brand" /> },
  { id: "gpt-6.1-mini", name: "GPT-6.1 Mini", provider: "OpenAI", tag: "fast", reasoning: false, icon: <BrandIcon icon={{ light: OpenAILight, dark: OpenAIDark }} color="brand" /> },
  { id: "sonnet-5.5", name: "Sonnet 5.5", provider: "Anthropic", icon: <BrandIcon icon={ClaudeAI} color="brand" /> },
  { id: "gemini-4-pro", name: "Gemini 4 Pro", provider: "Google", icon: <BrandIcon icon={Gemini} color="brand" /> },
]

const LEVELS = [
  { value: "off", label: "Off" },
  { value: "low", label: "Low" },
  { value: "medium", label: "Medium" },
  { value: "high", label: "High" },
  { value: "xhigh", label: "Extra high" },
  { value: "max", label: "Max" },
]

export default function ModelPickerDemo() {
  const [model, setModel] = React.useState("gpt-6.1-sol")
  const [effort, setEffort] = React.useState("medium")
  return (
    <div className="flex w-full max-w-sm flex-col items-start gap-3">
      <ThinkingModelPicker
        size="lg"
        models={MODELS}
        value={model}
        onValueChange={setModel}
        levels={LEVELS}
        effort={effort}
        onEffortChange={setEffort}
        side="bottom"
      />
      <ThinkingModelPicker
        size="md"
        models={MODELS}
        value={model}
        onValueChange={setModel}
        levels={LEVELS}
        effort={effort}
        onEffortChange={setEffort}
        side="bottom"
      />
      <ThinkingModelPicker
        size="sm"
        models={MODELS}
        value={model}
        onValueChange={setModel}
        levels={LEVELS}
        effort={effort}
        onEffortChange={setEffort}
        side="bottom"
      />
    </div>
  )
}

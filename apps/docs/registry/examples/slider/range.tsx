import { Slider } from "@paneui/ui/components/slider"

const usd = (value: number) =>
  new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 }).format(value)

export default function SliderRange() {
  return (
    <div className="flex w-full max-w-xs flex-col gap-3">
      <Slider
        label="Price range"
        defaultValue={[120, 480]}
        min={0}
        max={600}
        step={10}
        thumbLabels={["Minimum price", "Maximum price"]}
        format={usd}
      />
    </div>
  )
}

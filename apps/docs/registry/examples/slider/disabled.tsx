import { Slider } from "@paneui/ui/components/slider"

export default function SliderDisabled() {
  return (
    <div className="flex w-full max-w-xs flex-col gap-3">
      <Slider label="Storage limit (set by admin)" defaultValue={30} disabled format={(value) => `${value}%`} />
    </div>
  )
}

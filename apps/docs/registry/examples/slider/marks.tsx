import { Slider } from "@paneui/ui/components/slider"

const marks = Array.from({ length: 6 }, (_, index) => {
  const value = index * 20
  return { value, label: `${value}%` }
})

export default function SliderMarks() {
  return (
    <div className="flex w-full max-w-xs flex-col gap-3">
      <Slider label="Volume" defaultValue={60} min={0} max={100} step={20} marks={marks} format={(value) => `${value}%`} />
    </div>
  )
}

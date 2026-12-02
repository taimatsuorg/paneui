import { ImageZoom } from "@paneui/ui/components/image-zoom"

export default function ImageZoomCaption() {
  return (
    <ImageZoom
      src="/covers/palette-warm.jpg"
      alt="Warm grain gradient cover palette"
      width={1200}
      height={630}
      caption="Warm amber and sky palette gradient."
      className="w-80"
    />
  )
}

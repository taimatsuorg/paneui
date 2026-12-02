import { CoverArt } from "@paneui/ui/components/cover-art"

export default function CoverArtImage() {
  return (
    <div className="grid w-full max-w-2xl gap-4 sm:grid-cols-2">
      <div className="overflow-hidden rounded-xl shadow-raised">
        <CoverArt image="/covers/palette-cool.jpg" aria-label="Cover for Summer palette" className="aspect-video" />
      </div>
      <div className="overflow-hidden rounded-xl shadow-raised">
        <CoverArt image="/covers/palette-warm.jpg" aria-label="Cover for Sunset palette" className="aspect-video" />
      </div>
    </div>
  )
}

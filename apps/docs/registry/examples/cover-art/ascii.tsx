import { CoverArt } from "@paneui/ui/components/cover-art"

export default function CoverArtAscii() {
  return (
    <div className="grid w-full max-w-2xl gap-4 sm:grid-cols-2">
      <div className="overflow-hidden rounded-xl shadow-raised">
        <CoverArt renderer="ascii" seed="system-architecture" aria-label="Theme ASCII cover art" className="aspect-video" />
      </div>
      <div className="overflow-hidden rounded-xl shadow-raised">
        <CoverArt
          renderer="ascii"
          seed="terminal-signal"
          palette={["#38bdf8", "#818cf8", "#c084fc", "#f472b6"]}
          aria-label="Custom palette ASCII cover art"
          className="aspect-video"
        />
      </div>
    </div>
  )
}

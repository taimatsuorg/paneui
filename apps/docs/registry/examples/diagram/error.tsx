import { Diagram } from "@paneui/ui/components/diagram"

const source = `<mxfile host="app.diagrams.net">
  <diagram id="broken" name="Broken">
    <mxGraphModel>
      <root>
        <mxCell id="0" />`

export default function DiagramError() {
  return <Diagram source={source} className="w-full max-w-lg" />
}

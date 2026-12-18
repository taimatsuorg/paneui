import { Diagram } from "@paneui/ui/components/diagram"

const source = `<mxfile host="app.diagrams.net">
  <diagram id="publish-flow" name="Publish flow">
    <mxGraphModel dx="800" dy="420" grid="0" gridSize="10" guides="1" tooltips="1" connect="1" arrows="1" fold="1" page="1" pageScale="1" pageWidth="620" pageHeight="260" math="0" shadow="0">
      <root>
        <mxCell id="0" />
        <mxCell id="1" parent="0" />
        <mxCell id="start" value="Draft" style="ellipse;whiteSpace=wrap;html=1;fillColor=#dae8fc;strokeColor=#6c8ebf;" vertex="1" parent="1">
          <mxGeometry x="20" y="100" width="90" height="50" as="geometry" />
        </mxCell>
        <mxCell id="review" value="Review" style="rounded=1;whiteSpace=wrap;html=1;fillColor=#fff2cc;strokeColor=#d6b656;" vertex="1" parent="1">
          <mxGeometry x="170" y="100" width="110" height="50" as="geometry" />
        </mxCell>
        <mxCell id="publish" value="Publish" style="rounded=1;whiteSpace=wrap;html=1;fillColor=#d5e8d4;strokeColor=#82b366;" vertex="1" parent="1">
          <mxGeometry x="340" y="100" width="110" height="50" as="geometry" />
        </mxCell>
        <mxCell id="archive" value="Archive" style="rounded=1;whiteSpace=wrap;html=1;fillColor=#f5f5f5;strokeColor=#666666;" vertex="1" parent="1">
          <mxGeometry x="340" y="20" width="110" height="40" as="geometry" />
        </mxCell>
        <mxCell id="e1" style="edgeStyle=orthogonalEdgeStyle;rounded=1;html=1;strokeColor=#6b6b6b;endArrow=classic;" edge="1" parent="1" source="start" target="review">
          <mxGeometry relative="1" as="geometry" />
        </mxCell>
        <mxCell id="e2" style="edgeStyle=orthogonalEdgeStyle;rounded=1;html=1;strokeColor=#6b6b6b;endArrow=classic;" edge="1" parent="1" source="review" target="publish">
          <mxGeometry relative="1" as="geometry" />
        </mxCell>
        <mxCell id="e3" value="rollback" style="edgeStyle=orthogonalEdgeStyle;rounded=1;dashed=1;html=1;strokeColor=#b85450;fontColor=#b85450;endArrow=classic;" edge="1" parent="1" source="review" target="archive">
          <mxGeometry relative="1" as="geometry" />
        </mxCell>
      </root>
    </mxGraphModel>
  </diagram>
</mxfile>`

export default function DiagramDrawio() {
  return <Diagram source={source} caption="Drawio files render with shapes, labels, waypoints and themed defaults." className="w-full max-w-xl" />
}

"use client"

import { Alert, AlertContent, AlertDescription, AlertIcon, AlertTitle } from "@paneui/ui/components/alert"
import { CodeBlock } from "@paneui/ui/components/code-block"

import { policy } from "./code"

/**
 * Single-column article body styled with `typeset typeset-docs`.
 */
export function Article() {
  return (
    <div className="typeset typeset-docs max-w-none">
      <p>
        Tessel runs every coding session in a sandbox, while external actions such as pushing a branch, opening a pull
        request or calling a paid API cross that boundary. Approval policies decide which calls run on their own, which
        wait for confirmation and which are denied.
      </p>

      <h2 id="how-it-works">How approvals work</h2>
      <p>
        Before a tool call leaves the sandbox, rules in <code>tessel.toml</code> are evaluated top to bottom. The first
        rule that matches applies; otherwise the <code>default</code> falls back.
      </p>
      <ol>
        <li>The runtime validates the tool name and exact arguments.</li>
        <li>The policy engine selects <code>allow</code>, <code>ask</code> or <code>deny</code>.</li>
        <li>
          An <strong>ask</strong> decision pauses that step and surfaces an approval card in the workspace.
        </li>
      </ol>

      <div className="not-typeset">
        <Alert variant="info">
          <AlertIcon />
          <AlertContent>
            <AlertTitle>Sessions keep working while they wait</AlertTitle>
            <AlertDescription>
              A pending approval only pauses the step that requested it. Independent steps keep progressing.
            </AlertDescription>
          </AlertContent>
        </Alert>
      </div>

      <h3 id="risk-levels">Risk levels</h3>
      <table>
        <thead>
          <tr>
            <th>Level</th>
            <th>Examples</th>
            <th>Default action</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Low</td>
            <td>Read workspace files, run tests</td>
            <td>Allow</td>
          </tr>
          <tr>
            <td>Medium</td>
            <td>Push branch, open pull request</td>
            <td>Ask owner</td>
          </tr>
          <tr>
            <td>High</td>
            <td>Force-push, delete production config</td>
            <td>Deny</td>
          </tr>
        </tbody>
      </table>

      <h2 id="policy-file">Configuration</h2>
      <p>Commit your policy beside the repository root so rule changes follow normal pull-request review.</p>
      <div className="not-typeset">
        <CodeBlock title="tessel.toml" language="toml" html={policy} lineNumbers maxHeight={420} />
      </div>

      <div className="not-typeset">
        <Alert variant="warning">
          <AlertIcon />
          <AlertContent>
            <AlertTitle>Order matters</AlertTitle>
            <AlertDescription>
              Place explicit deny rules above broad allow globs so restricted commands never match early.
            </AlertDescription>
          </AlertContent>
        </Alert>
      </div>
    </div>
  )
}

import { useState, type FormEvent } from "react"
import { Notice, Panel, fieldClass, primaryButtonClass, useNotice } from "@/features/workspace/ui"

const topics = [
  ["Getting started", "Connect a demo account, build a draft, then backtest it."],
  ["Documentation", "A condition compares an indicator with a value. AND needs all; OR needs any."],
  ["Tutorial: your first bot", "Open Bot Studio and add one condition."],
]

export function HelpSupportPage() {
  const { notice, say } = useNotice()
  const [message, setMessage] = useState("")

  const send = (event: FormEvent) => {
    event.preventDefault()
    if (!message.trim()) {
      say("Write a message first")
      return
    }
    setMessage("")
    say("Message simulated, not sent")
  }

  return (
    <>
      <div className="grid gap-4 md:grid-cols-2">
        {topics.map(([title, body]) => <Panel key={title} title={title}>{body}</Panel>)}
        <Panel title="FAQ">
          <details>
            <summary>Can bots trade now?</summary>
            No. Execution is not built yet.
          </details>
          <details>
            <summary>Do you see my cTrader password?</summary>
            No. You sign in on the broker’s site.
          </details>
        </Panel>
      </div>
      <Panel title="Contact support">
        <form onSubmit={send}>
          <textarea
            className={`${fieldClass} mb-3 w-full`}
            id="support-message"
            aria-label="Message"
            rows={3}
            value={message}
            onChange={(event) => setMessage(event.target.value)}
          />
          <button className={primaryButtonClass} type="submit">Send message</button>
        </form>
      </Panel>
      <Notice message={notice} />
    </>
  )
}

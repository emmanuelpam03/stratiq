import { useState } from "react"
import { DetailTile, Panel, buttonClass } from "@/features/workspace/ui"

const prompts: Array<[string, string]> = [
  ["Explain my risk profile", "This is an illustrative response. A reliable risk profile requires a larger verified trade history."],
  ["Suggest a testable setup", "Draft idea: test an RSI pullback with a 200 EMA trend filter. Define stop and target rules, then backtest across multiple market conditions."],
  ["Explain drawdown", "Drawdown measures the decline from an equity peak to a later trough. It helps quantify downside volatility."],
]

export function AIIntelligencePage() {
  const [answer, setAnswer] = useState("Choose a prompt below to see a scripted example response.")

  return (
    <>
      <p className="m-0 text-[13px] text-[var(--stratiq-muted)]">
        AI is an analytical assistant. Insights below are illustrative and are not derived from a connected account.
      </p>
      <div className="grid gap-4 lg:grid-cols-3">
        <Panel title="Trading behaviour">Review consistency, risk per trade, holding time and recurring execution patterns.</Panel>
        <Panel title="Performance patterns">Compare results by instrument, session, direction and strategy setup.</Panel>
        <Panel title="Risk observations">Highlight concentration, drawdown and losses that exceed planned risk.</Panel>
      </div>
      <div className="grid gap-4 lg:grid-cols-2">
        <Panel title="Behaviour analysis">
          <div className="mb-3 grid gap-3 sm:grid-cols-3">
            <DetailTile label="Sample win rate" value="58%" />
            <DetailTile label="Average R multiple" value="1.4R" />
            <DetailTile label="Sample size" value="5 trades" />
          </div>
          <div className="rounded-lg border border-[var(--stratiq-amber)]/30 bg-[var(--stratiq-amber-soft)] p-3 text-[13px]">
            Small sample warning: five trades are not enough to establish a reliable trading edge.
          </div>
        </Panel>
        <Panel title="AI insight cards">
          {[
            ["Potential strength", "London-session EURUSD setups performed best in the sample."],
            ["Potential risk", "One XAUUSD loss exceeded the average winning trade."],
            ["What to test", "Compare the same setup with fixed 0.5% and 1% risk."],
          ].map(([label, detail]) => (
            <div className="flex flex-col gap-1 border-b border-[var(--stratiq-line)] py-2.5 text-[13px] last:border-0 sm:flex-row sm:items-center sm:justify-between" key={label}>
              <b>{label}</b>
              <span className="text-[var(--stratiq-muted)]">{detail}</span>
            </div>
          ))}
        </Panel>
      </div>
      <Panel title="Strategy assistant">
        <p className="mt-0 text-[13px] text-[var(--stratiq-muted)]">Ask for an explanation or request a draft strategy. Suggestions must be reviewed and backtested.</p>
        <div className="rounded-md border-l-[3px] border-[var(--stratiq-accent)] bg-[var(--stratiq-accent-soft)] px-3 py-3 text-[13px]">{answer}</div>
        <div className="mt-3 flex flex-wrap gap-2">
          {prompts.map(([label, response]) => (
            <button className={buttonClass} key={label} onClick={() => setAnswer(response)} type="button">{label}</button>
          ))}
        </div>
        <p className="mb-0 text-[11px] text-[var(--stratiq-muted)]">AI-generated ideas are drafts, not financial advice or live trading instructions.</p>
      </Panel>
    </>
  )
}

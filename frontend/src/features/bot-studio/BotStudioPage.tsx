import { useState } from "react"
import { Notice, Panel, SelectField, buttonClass, fieldClass, primaryButtonClass, useNotice } from "@/features/workspace/ui"
import { useWorkspaceStore } from "@/features/workspace/workspace-store"

const indicators = ["RSI(14)", "Price", "MACD(12,26)", "EMA(200)"]
const operators = ["is below", "is above", "crosses above", "crosses below"]
const blocks = [
  ["Indicators", "RSI · MACD · EMA · SMA · ATR"],
  ["Price action", "Price crosses · candle range · highs/lows"],
  ["Logic", "AND · OR · condition groups"],
  ["Actions", "Buy · Sell · Close position"],
]

export function BotStudioPage() {
  const addBot = useWorkspaceStore((state) => state.addBot)
  const { notice, say } = useNotice()
  const [name, setName] = useState("")
  const [join, setJoin] = useState("AND")
  const [rules, setRules] = useState([
    ["RSI(14)", "is below", "30"],
    ["Price", "is above", "EMA 200"],
  ])

  const updateRule = (index: number, part: number, value: string) => {
    setRules((current) => current.map((rule, ruleIndex) => ruleIndex === index ? rule.map((item, itemIndex) => itemIndex === part ? value : item) : rule))
  }
  const summary = rules.length
    ? `IF ${rules.map((rule) => rule.join(" ")).join(` ${join} `)} THEN open BUY. EXIT RSI above 70 OR stop loss OR take profit.`
    : "IF (add a condition) THEN open BUY. EXIT RSI above 70 OR stop loss OR take profit."

  const save = () => {
    if (!name.trim()) {
      say("Enter a bot name to save")
      return
    }
    if (!rules.length) {
      say("Add at least one condition")
      return
    }
    addBot({ name: name.replace(/</g, ""), instrument: "EURUSD", type: "Custom", timeframe: "M15", status: "Draft", profitLoss: 0 })
    say("Draft saved")
  }

  return (
    <>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <span className="text-[13px] text-[var(--stratiq-muted)]">Strategy workspace</span>
          <h2 className="m-0 text-[17px]">Build a strategy</h2>
        </div>
        <div className="flex flex-wrap gap-2">
          <button className={buttonClass} onClick={() => say(rules.length ? "Strategy structure looks complete in this prototype. Backtest before use." : "Add at least one condition.")} type="button">Validate strategy</button>
          <button className={primaryButtonClass} onClick={save} type="button">Save draft</button>
        </div>
      </div>
      <div className="grid items-start gap-3.5 xl:grid-cols-[minmax(180px,.72fr)_minmax(300px,1.35fr)_minmax(220px,.9fr)]">
        <Panel title="Building blocks">
          <p className="mt-0 text-[13px] text-[var(--stratiq-muted)]">Add a condition to define when your strategy should act.</p>
          {blocks.map(([title, detail]) => (
            <div className="my-2 flex items-center justify-between gap-2 rounded-md border border-[var(--stratiq-line)] p-2.5" key={title}>
              <div>
                <b>{title}</b>
                <div className="text-[13px] text-[var(--stratiq-muted)]">{detail}</div>
              </div>
              <span className="rounded-full border border-dashed border-[var(--stratiq-accent)] px-2 text-[11px]">ADD</span>
            </div>
          ))}
          <div className="flex flex-wrap gap-2">
            <button className={buttonClass} onClick={() => setRules((current) => [...current, ["MACD(12,26)", "crosses above", "0"]])} type="button">Add entry condition</button>
            <button className={buttonClass} onClick={() => say("Exit condition editor opened")} type="button">Add exit condition</button>
          </div>
        </Panel>
        <Panel title="Entry logic">
          <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
            <b>Open a position when</b>
            <SelectField label="Combine" value={join} options={["AND", "OR"]} onChange={setJoin} />
          </div>
          {rules.map((rule, index) => (
            <div className="my-2 rounded-[9px] border border-[var(--stratiq-line)] bg-[var(--stratiq-page)] p-3" key={`${rule.join("-")}-${index}`}>
              <div className="mb-2 flex items-center justify-between">
                <small className="text-[var(--stratiq-muted)]">CONDITION {index + 1}</small>
                <button className={buttonClass} onClick={() => setRules((current) => current.filter((_, ruleIndex) => ruleIndex !== index))} type="button">Remove</button>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <select className={fieldClass} aria-label="Indicator" value={indicators.includes(rule[0]) ? rule[0] : indicators[0]} onChange={(event) => updateRule(index, 0, event.target.value)}>
                  {indicators.map((option) => <option key={option}>{option}</option>)}
                </select>
                <select className={fieldClass} aria-label="Operator" value={operators.includes(rule[1]) ? rule[1] : operators[0]} onChange={(event) => updateRule(index, 1, event.target.value)}>
                  {operators.map((option) => <option key={option}>{option}</option>)}
                </select>
                <input className={`${fieldClass} w-[74px]`} aria-label="Condition value" value={rule[2]} onChange={(event) => updateRule(index, 2, event.target.value)} />
              </div>
            </div>
          ))}
          <div className="rounded-md border-l-[3px] border-[var(--stratiq-accent)] bg-[var(--stratiq-accent-soft)] px-3 py-3">
            <b>Strategy summary</b>
            <p className="mb-0 text-[13px] text-[var(--stratiq-muted)]">{summary}</p>
          </div>
          <div className="mt-3 flex flex-wrap gap-2">
            <button className={buttonClass} onClick={() => setRules((current) => [...current, ["MACD(12,26)", "crosses above", "0"]])} type="button">Add condition</button>
            <button className={buttonClass} onClick={() => setJoin((current) => current === "AND" ? "OR" : "AND")} type="button">Switch AND / OR</button>
          </div>
        </Panel>
        <Panel title="Trade configuration">
          <label className="grid gap-1 text-[13px]">
            Bot name
            <input id="bot-name" className={fieldClass} placeholder="e.g. London session pullback" value={name} onChange={(event) => setName(event.target.value)} />
          </label>
          <div className="my-3 flex flex-wrap gap-2">
            <SelectField label="Instrument" options={["EURUSD", "GBPUSD", "XAUUSD", "US500"]} />
            <SelectField label="Timeframe" options={["M5", "M15", "H1", "H4"]} />
          </div>
          <b>Position sizing</b>
          <div className="my-2 flex flex-wrap gap-2">
            <label className="text-[13px]">Risk per trade % <input className={`${fieldClass} w-20`} type="number" min="0.1" max="5" defaultValue="1" /></label>
            <label className="text-[13px]">Max positions <input className={`${fieldClass} w-20`} type="number" min="1" defaultValue="1" /></label>
          </div>
          <b>Protection rules</b>
          <div className="my-2 flex flex-wrap gap-2">
            <label className="text-[13px]">Stop loss (pips) <input className={`${fieldClass} w-20`} type="number" defaultValue="30" /></label>
            <label className="text-[13px]">Take profit (pips) <input className={`${fieldClass} w-20`} type="number" defaultValue="60" /></label>
            <label className="text-[13px]">Daily loss limit % <input className={`${fieldClass} w-20`} type="number" defaultValue="3" /></label>
          </div>
          <div className="rounded-lg border border-[var(--stratiq-amber)]/30 bg-[var(--stratiq-amber-soft)] p-3 text-[13px]">
            Draft only. Validate and backtest before considering deployment. Execution is not available in this prototype.
          </div>
        </Panel>
      </div>
      <Notice message={notice} />
    </>
  )
}

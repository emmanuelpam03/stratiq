import { useState } from "react"
import { DataTable, Dialog, Notice, Panel, SelectField, fieldClass, money, useNotice } from "@/features/workspace/ui"
import { sampleTrades, tradeHeaders } from "@/features/workspace/workspace-store"

interface JournalNote {
  tag: string
  text: string
}

export function TradingJournalPage() {
  const { notice, say } = useNotice()
  const [query, setQuery] = useState("")
  const [notes, setNotes] = useState<Record<number, JournalNote>>({})
  const [openIndex, setOpenIndex] = useState<number | null>(null)
  const [tag, setTag] = useState("")
  const [text, setText] = useState("")
  const [category, setCategory] = useState("Planned")
  const normalized = query.trim().toLowerCase()
  const visible = sampleTrades
    .map((trade, index) => ({ trade, index }))
    .filter(({ trade, index }) => {
      const tagText = notes[index]?.tag ? ` #${notes[index].tag}` : ""
      return `${trade.join(" ")}${tagText}`.toLowerCase().includes(normalized)
    })

  return (
    <>
      <Panel title="Sample trades (select a row)">
        <input
          className={`${fieldClass} mb-3 w-full max-w-sm`}
          placeholder="Filter instrument, source or tag"
          aria-label="Filter trades"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
        />
        <DataTable
          headers={[...tradeHeaders]}
          rows={visible.map(({ trade, index }) => [
            trade[0], trade[1], trade[2], trade[3], trade[4], trade[5], money(trade[6]), `${trade[7]}${notes[index]?.tag ? ` #${notes[index].tag}` : ""}`,
          ])}
          onRow={(rowIndex) => {
            const item = visible[rowIndex]
            setOpenIndex(item.index)
            setTag(notes[item.index]?.tag ?? "")
            setText(notes[item.index]?.text ?? "")
          }}
        />
      </Panel>
      <Dialog
        open={openIndex !== null}
        title={openIndex === null ? "Trade" : `${sampleTrades[openIndex][1]} ${sampleTrades[openIndex][2]}`}
        confirmLabel="Save note"
        onClose={() => setOpenIndex(null)}
        onConfirm={() => {
          if (openIndex === null) return
          setNotes((current) => ({ ...current, [openIndex]: { tag: tag.replace(/[<>"]/g, ""), text: text.replace(/</g, "") } }))
          setOpenIndex(null)
          say("Note saved for this session")
        }}
      >
        {openIndex !== null && (
          <div className="grid gap-2">
            <p className="m-0">{sampleTrades[openIndex][0]}, {sampleTrades[openIndex][3]} → {sampleTrades[openIndex][4]}, {money(sampleTrades[openIndex][6])}</p>
            <p className="m-0">Strategy: {sampleTrades[openIndex][7]}. Indicators: RSI, EMA 200. SL 30 pips, TP 60 pips.</p>
            <div className="rounded-md border border-[var(--stratiq-line)] p-3 text-[var(--stratiq-muted)]">Chart snapshot area</div>
            <input className={fieldClass} placeholder="Tag" aria-label="Tag" value={tag} onChange={(event) => setTag(event.target.value)} />
            <SelectField label="Category" value={category} options={["Planned", "Impulse"]} onChange={setCategory} />
            <textarea className={fieldClass} rows={3} placeholder="Notes and lessons" aria-label="Notes" value={text} onChange={(event) => setText(event.target.value)} />
          </div>
        )}
      </Dialog>
      <Notice message={notice} />
    </>
  )
}

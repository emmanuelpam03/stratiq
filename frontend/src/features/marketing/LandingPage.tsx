import { useState, type FormEvent, type KeyboardEvent } from "react"
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Menu,
  Moon,
  Pause,
  ShieldCheck,
  Sun,
  TrendingUp,
  X,
} from "lucide-react"
import { useThemeStore } from "@/stores/theme-store"
import "./LandingPage.css"

const strategies = [
  {
    name: "Trend following",
    movement: "+2.84%",
    rule: "Buys when momentum turns up, sells when it fades.",
    buys: [5, 21],
    sells: [13, 28],
  },
  {
    name: "Mean reversion",
    movement: "+1.26%",
    rule: "Buys well below the recent average, sells on the bounce.",
    buys: [4, 18],
    sells: [8, 25],
  },
  {
    name: "Breakout",
    movement: "+3.61%",
    rule: "Buys when price breaks above its recent range.",
    buys: [10, 23],
    sells: [16, 29],
  },
] as const

const candles = [
  [2324, 2334, 2316, 2328], [2328, 2331, 2312, 2318],
  [2318, 2326, 2308, 2312], [2312, 2322, 2304, 2319],
  [2319, 2330, 2315, 2327], [2327, 2338, 2322, 2335],
  [2335, 2342, 2325, 2330], [2330, 2338, 2324, 2336],
  [2336, 2340, 2328, 2331], [2331, 2345, 2329, 2342],
  [2342, 2354, 2338, 2350], [2350, 2358, 2341, 2345],
  [2345, 2352, 2337, 2340], [2340, 2349, 2334, 2347],
  [2347, 2359, 2344, 2356], [2356, 2363, 2348, 2351],
  [2351, 2357, 2342, 2347], [2347, 2354, 2338, 2342],
  [2342, 2350, 2335, 2348], [2348, 2360, 2345, 2357],
  [2357, 2367, 2352, 2364], [2364, 2374, 2359, 2370],
  [2370, 2378, 2362, 2367], [2367, 2375, 2358, 2362],
  [2362, 2371, 2356, 2369], [2369, 2382, 2365, 2378],
  [2378, 2388, 2372, 2384], [2384, 2392, 2376, 2380],
  [2380, 2390, 2374, 2387], [2387, 2400, 2382, 2396],
] as const

const chart = {
  width: 720,
  height: 304,
  left: 24,
  right: 690,
  top: 18,
  bottom: 266,
}
const minPrice = 2295
const maxPrice = 2410
const candleX = (index: number) =>
  chart.left + (index * (chart.right - chart.left)) / (candles.length - 1)
const candleY = (price: number) =>
  chart.bottom - ((price - minPrice) / (maxPrice - minPrice)) * (chart.bottom - chart.top)

function MovingAverage() {
  const points = candles.map((_, index) => {
    const recent = candles.slice(Math.max(0, index - 4), index + 1)
    const average = recent.reduce((total, candle) => total + candle[3], 0) / recent.length
    return `${candleX(index)},${candleY(average)}`
  })

  return (
    <polyline
      className="chart-average"
      points={points.join(" ")}
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      vectorEffect="non-scaling-stroke"
    />
  )
}

function StrategyChart({ strategyIndex }: { strategyIndex: number }) {
  const strategy = strategies[strategyIndex]

  return (
    <svg
      className="strategy-chart"
      viewBox={`0 0 ${chart.width} ${chart.height}`}
      role="img"
      aria-label={`Simulated XAUUSD candlestick chart for ${strategy.name}`}
    >
      <defs>
        <linearGradient id="chart-area" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0%" stopColor="currentColor" stopOpacity=".12" />
          <stop offset="100%" stopColor="currentColor" stopOpacity="0" />
        </linearGradient>
      </defs>
      {[0, 1, 2, 3].map((line) => {
        const y = chart.top + (line * (chart.bottom - chart.top)) / 3
        const price = Math.round(maxPrice - (line * (maxPrice - minPrice)) / 3)
        return (
          <g key={line}>
            <line className="chart-grid" x1="0" x2={chart.width} y1={y} y2={y} />
            <text className="chart-axis" x={chart.width - 2} y={y - 5} textAnchor="end">
              {price.toLocaleString()}
            </text>
          </g>
        )
      })}
      {[0, 1, 2, 3, 4].map((label) => {
        const x = chart.left + (label * (chart.right - chart.left)) / 4
        return (
          <text className="chart-axis" key={label} x={x} y={chart.height - 7} textAnchor="middle">
            {["09:00", "11:00", "13:00", "15:00", "17:00"][label]}
          </text>
        )
      })}
      <path
        d={`M ${candles.map((candle, index) => `${candleX(index)} ${candleY(candle[3])}`).join(" L ")} L ${chart.right} ${chart.bottom} L ${chart.left} ${chart.bottom} Z`}
        fill="url(#chart-area)"
        className="chart-area"
      />
      {candles.map(([open, high, low, close], index) => {
        const rising = close >= open
        const x = candleX(index)
        const bodyTop = Math.min(candleY(open), candleY(close))
        const bodyHeight = Math.max(2, Math.abs(candleY(open) - candleY(close)))
        return (
          <g className={rising ? "candle candle-up" : "candle candle-down"} key={index}>
            <line x1={x} x2={x} y1={candleY(high)} y2={candleY(low)} />
            <rect x={x - 5} y={bodyTop} width="10" height={bodyHeight} rx="1.5" />
          </g>
        )
      })}
      <MovingAverage />
      {strategy.buys.map((index) => (
        <g className="chart-marker chart-marker-buy" key={`buy-${index}`}>
          <circle cx={candleX(index)} cy={candleY(candles[index][2]) + 14} r="4" />
          <text x={candleX(index)} y={candleY(candles[index][2]) + 29} textAnchor="middle">BUY</text>
        </g>
      ))}
      {strategy.sells.map((index) => (
        <g className="chart-marker chart-marker-sell" key={`sell-${index}`}>
          <circle cx={candleX(index)} cy={candleY(candles[index][1]) - 9} r="4" />
          <text x={candleX(index)} y={candleY(candles[index][1]) - 17} textAnchor="middle">SELL</text>
        </g>
      ))}
    </svg>
  )
}

const buttonBase =
  "inline-flex min-h-[42px] items-center justify-center gap-2 rounded-[10px] border px-4 text-sm font-semibold tracking-[-0.01em] transition hover:-translate-y-px focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent)]"
const buttonPrimary =
  `${buttonBase} border-[var(--accent)] bg-[var(--accent)] hover:brightness-110`

export function LandingPage() {
  const { theme, toggleTheme } = useThemeStore()
  const [activeStrategy, setActiveStrategy] = useState(0)
  const [menuOpen, setMenuOpen] = useState(false)
  const [email, setEmail] = useState("")
  const [formMessage, setFormMessage] = useState("")
  const primaryButtonText = theme === "dark" ? "text-[#0d111a]" : "text-white"

  const selectStrategy = (index: number) => {
    setActiveStrategy((index + strategies.length) % strategies.length)
  }

  const handleTabKeyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
    if (event.key === "ArrowRight") {
      event.preventDefault()
      selectStrategy(activeStrategy + 1)
      document.getElementById(`strategy-tab-${(activeStrategy + 1) % strategies.length}`)?.focus()
    }
    if (event.key === "ArrowLeft") {
      event.preventDefault()
      selectStrategy(activeStrategy - 1)
      document.getElementById(`strategy-tab-${(activeStrategy - 1 + strategies.length) % strategies.length}`)?.focus()
    }
  }

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setFormMessage("Your email is valid, but the waitlist is not connected yet, so it has not been saved.")
  }

  return (
    <div
      className="landing-page min-h-screen bg-[var(--page)] text-sm leading-[1.6] text-[var(--text)] transition-colors duration-200"
      data-theme={theme}
    >
      <div className="mx-auto min-h-screen w-full max-w-[1600px]">
        <header className="relative z-20 flex min-h-[76px] items-center justify-between gap-7 border-b border-[var(--line)] px-[clamp(24px,5.2vw,64px)] max-[680px]:min-h-[66px] max-[680px]:gap-2 max-[680px]:px-5 max-[380px]:px-[14px]">
          <a
            className="inline-flex shrink-0 items-center gap-2.5 font-[family-name:var(--stratiq-font-heading)] text-base font-bold tracking-[0.16em] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent)]"
            href="#top"
            aria-label="Stratiq home"
          >
            <span className="grid size-[31px] place-items-center rounded-[9px] border border-[var(--stratiq-accent-border)] bg-[var(--accent-soft)] text-[var(--accent)]" aria-hidden="true">
              <TrendingUp size={20} strokeWidth={2.4} />
            </span>
            <span className="max-[380px]:text-sm">STRATIQ</span>
          </a>
          <nav className="ml-auto flex items-center gap-[clamp(22px,3.2vw,42px)] text-sm text-[var(--muted)] max-[680px]:hidden" aria-label="Main navigation">
            <a className="transition-colors hover:text-[var(--text)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent)]" href="#how">How it works</a>
            <a className="transition-colors hover:text-[var(--text)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent)]" href="#control">Risk controls</a>
          </nav>
          <div className="flex items-center gap-3 max-[680px]:ml-auto max-[380px]:gap-1">
            <button
              className="inline-flex min-h-[38px] items-center gap-2 rounded-lg px-2.5 text-xs text-[var(--muted)] transition hover:border hover:border-[var(--subtle)] hover:bg-[var(--surface)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent)] max-[380px]:px-2 [&_svg]:text-[var(--accent)]"
              type="button"
              onClick={toggleTheme}
              aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
              title="Toggle colour theme"
            >
              {theme === "dark" ? <Sun size={16} /> : <Moon size={16} />}
              <span className="max-[380px]:hidden">{theme === "dark" ? "Light" : "Dark"}</span>
            </button>
            <a className={`${buttonPrimary} ${primaryButtonText} max-[680px]:hidden`} href="#join">
              Join the waitlist <ArrowUpRight size={15} />
            </a>
            <button
              className="hidden size-9 place-items-center rounded-lg border border-[var(--line)] bg-transparent text-[var(--text)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent)] max-[680px]:inline-grid"
              type="button"
              aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={menuOpen}
              aria-controls="mobile-navigation"
              onClick={() => setMenuOpen(!menuOpen)}
            >
              {menuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </header>
        <nav
          id="mobile-navigation"
          className={`${menuOpen ? "absolute z-30 grid" : "hidden"} right-4 left-4 rounded-[10px] border border-[var(--line)] bg-[var(--surface)] p-2 shadow-xl min-[681px]:hidden`}
          aria-label="Mobile navigation"
        >
          <a className="flex min-h-11 items-center rounded-md px-3 text-[13px] text-[var(--muted)] transition-colors hover:text-[var(--text)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]" href="#how" onClick={() => setMenuOpen(false)}>How it works</a>
          <a className="flex min-h-11 items-center rounded-md px-3 text-[13px] text-[var(--muted)] transition-colors hover:text-[var(--text)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]" href="#control" onClick={() => setMenuOpen(false)}>Risk controls</a>
          <a className="flex min-h-11 items-center justify-between rounded-md px-3 text-[13px] text-[var(--accent)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]" href="#join" onClick={() => setMenuOpen(false)}>Join the waitlist <ArrowUpRight size={15} /></a>
        </nav>

        <main id="top">
          <section className="grid min-h-[590px] grid-cols-[minmax(0,.85fr)_minmax(0,1.15fr)] items-center gap-[clamp(38px,6vw,78px)] border-b border-[var(--line)] px-[clamp(24px,5.2vw,64px)] pt-[70px] pb-[76px] max-[900px]:min-h-0 max-[900px]:gap-7 max-[900px]:pt-[62px] max-[900px]:pb-16 max-[680px]:grid-cols-1 max-[680px]:gap-[35px] max-[680px]:px-5 max-[680px]:pt-[57px] max-[680px]:pb-12 max-[380px]:px-[14px]">
            <div className="pb-1">
              {/* <p className="m-0 flex items-center gap-2 text-[10px] leading-[1.5] font-bold tracking-[.15em] text-[var(--accent)]">
                <span className="size-1.5 rounded-full bg-[var(--accent)] shadow-[0_0_12px_var(--accent)]" />
                AUTOMATED TRADING, ON YOUR TERMS
              </p> */}
              <h1 className="mt-5 mb-[18px] max-w-[510px] text-[clamp(42px,5vw,61px)] leading-[1.09] font-semibold tracking-[-.055em] max-[900px]:text-[clamp(38px,5.4vw,50px)] max-[680px]:mt-[17px] max-[680px]:text-[clamp(40px,10vw,54px)]">
                Your strategy,<br className="max-[680px]:hidden" /> running around the clock.
              </h1>
              <p className="m-0 max-w-[430px] text-[15px] leading-[1.8] text-[var(--muted)] max-[680px]:max-w-[480px] max-[680px]:text-sm">
                Stratiq’s AI trading bots watch the market and place trades by your rules, within limits you set.
              </p>
              <div className="mt-7 flex flex-wrap gap-2.5">
                <a className={`${buttonPrimary} ${primaryButtonText}`} href="#join">Join the waitlist <ArrowRight size={16} /></a>
                <a className={`${buttonBase} border-[var(--line)] bg-transparent text-[var(--text)] hover:border-[var(--subtle)] hover:bg-[var(--surface)]`} href="#how">See how it works</a>
              </div>
              <p className="mt-[23px] flex items-center gap-[7px] text-[11px] text-[var(--subtle)] max-[680px]:mt-[18px]">
                <ShieldCheck size={15} className="text-[var(--accent)]" /> Your rules. Your limits. Always.
              </p>
            </div>

            <div className="min-w-0 overflow-hidden rounded-[13px] border border-[var(--line)] bg-[var(--surface)] px-5 shadow-[0_26px_65px_-48px_rgba(0,0,0,.9),0_0_36px_-30px_var(--accent)] max-[900px]:px-[15px] max-[680px]:px-[15px] max-[380px]:px-[11px]">
              <div className="flex items-center justify-between gap-3 border-b border-[var(--line)] pt-[18px] pb-[15px]">
                <div>
                  <p className="mb-2 text-[9px] font-bold tracking-[.14em] text-[var(--subtle)]">STRATEGY PREVIEW</p>
                  <div className="flex items-center gap-[9px]">
                    <span className="grid size-[25px] place-items-center rounded-[7px] bg-[var(--accent-soft)] text-[10px] font-bold text-[var(--accent)]">Au</span>
                    <strong className="text-sm tracking-[-.02em]">XAUUSD</strong>
                    <span className="text-[10px] text-[var(--subtle)] max-[900px]:hidden">Gold / US Dollar</span>
                  </div>
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--line)] px-2 py-[5px] text-[8px] font-bold tracking-[.08em] text-[var(--muted)]">
                  <span className="size-[5px] rounded-full bg-[var(--accent)]" /> SIMULATED
                </span>
              </div>
              <div className="flex gap-[3px] overflow-x-auto border-b border-[var(--line)] py-3 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden" role="tablist" aria-label="Choose a strategy">
                {strategies.map((strategy, index) => (
                  <button
                    id={`strategy-tab-${index}`}
                    aria-selected={activeStrategy === index}
                    aria-controls="strategy-chart-panel"
                    className={`shrink-0 rounded-md px-2.5 py-[7px] text-[10px] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)] max-[900px]:px-[7px] max-[900px]:text-[9px] max-[680px]:px-[9px] max-[680px]:text-[10px] ${activeStrategy === index ? "bg-[var(--accent-soft)] text-[var(--accent)]" : "bg-transparent text-[var(--muted)] hover:text-[var(--text)]"}`}
                    key={strategy.name}
                    onClick={() => selectStrategy(index)}
                    onKeyDown={handleTabKeyDown}
                    role="tab"
                    tabIndex={activeStrategy === index ? 0 : -1}
                    type="button"
                  >
                    {strategy.name}
                  </button>
                ))}
              </div>
              <div className="flex items-baseline justify-between pt-[14px] pb-0">
                <div><span className="num text-2xl font-medium tracking-[-.04em]">2,396.00</span><span className="text-xs text-[var(--subtle)]"> USD</span></div>
                <span className="text-[11px] font-semibold text-[var(--green)]">{strategies[activeStrategy].movement} <span className="text-[10px] font-normal text-[var(--subtle)]">today</span></span>
              </div>
              <div id="strategy-chart-panel" role="tabpanel" aria-labelledby={`strategy-tab-${activeStrategy}`} className="mx-[-4px] min-w-0">
                <StrategyChart strategyIndex={activeStrategy} />
              </div>
              <div className="flex items-center gap-4 pb-3 text-[9px] text-[var(--muted)] max-[380px]:gap-[9px]">
                <span className="inline-flex items-center gap-1.5"><i className="size-[10px] rounded-[1px] bg-[var(--green)]" /> Price</span>
                <span className="inline-flex items-center gap-1.5"><i className="h-0.5 w-3 rounded-sm bg-[var(--accent)]" /> Moving average</span>
                <span className="ml-auto inline-flex items-center gap-1.5 text-[var(--text)]">1H <span className="text-[var(--subtle)]">⌄</span></span>
              </div>
              <div className="flex min-h-[47px] items-center justify-between gap-3 border-t border-[var(--line)] text-[9px] text-[var(--muted)] max-[900px]:flex-col max-[900px]:items-start max-[900px]:justify-center max-[900px]:gap-1 max-[900px]:py-2 max-[680px]:min-h-[58px] max-[680px]:flex-row max-[680px]:items-center max-[680px]:justify-between max-[680px]:gap-2">
                <span className="inline-flex items-center gap-[7px] max-[680px]:max-w-[59%] max-[680px]:text-[8px]">
                  <span className="size-[5px] shrink-0 rounded-full bg-[var(--accent)]" />{strategies[activeStrategy].rule}
                </span>
                <span className="inline-flex shrink-0 items-center gap-[7px] text-[var(--subtle)] max-[680px]:text-[8px]">
                  <Check size={13} className="text-[var(--accent)]" /> Simulated data, for illustration
                </span>
              </div>
            </div>
          </section>

          <section className="border-b border-[var(--line)] px-[clamp(24px,5.2vw,64px)] py-20 max-[680px]:px-5 max-[680px]:py-14" id="how">
            <div>
              <p className="m-0 flex items-center gap-2 text-[10px] leading-[1.5] font-bold tracking-[.15em] text-[var(--accent)]">A CLEAR PATH FROM PLAN TO PRACTICE</p>
              <h2 className="mt-2.5 text-[clamp(30px,3.5vw,40px)] leading-[1.2] font-semibold tracking-[-.045em] max-[680px]:text-[32px]">From idea to running bot</h2>
            </div>
            <div className="mt-10 grid grid-cols-3 gap-7 max-[680px]:mt-7 max-[680px]:grid-cols-1 max-[680px]:gap-4">
              {[
                ["01", "Choose a strategy", "Start from a template, then adjust the markets, signals and position size."],
                ["02", "Test it first", "Run it on past data and in paper trading before any money is involved."],
                ["03", "Go live and watch", "Every trade is logged with the signal that triggered it."],
              ].map(([number, title, description]) => (
                <article className="min-w-0 border-t border-[var(--line)] pt-5 pr-[18px] pb-[3px] max-[680px]:px-0 max-[680px]:pt-4" key={number}>
                  <span className="flex items-center gap-3 text-[10px] font-bold tracking-[.08em] text-[var(--accent)]">{number}<span className="h-px w-7 bg-[var(--line)]" /></span>
                  <h3 className="mt-4 mb-2 text-base font-semibold tracking-[-0.03em] max-[680px]:mt-3">{title}</h3>
                  <p className="m-0 max-w-[310px] text-xs leading-[1.8] text-[var(--muted)] max-[680px]:max-w-[440px]">{description}</p>
                </article>
              ))}
            </div>
          </section>

          <section className="border-b border-[var(--line)] bg-[var(--surface)] px-[clamp(24px,5.2vw,64px)] py-20 max-[680px]:px-5 max-[680px]:py-14" id="control">
            <div className="flex items-end justify-between gap-6 max-[680px]:items-start max-[680px]:flex-col max-[680px]:gap-3">
              <div>
                <p className="m-0 flex items-center gap-2 text-[10px] leading-[1.5] font-bold tracking-[.15em] text-[var(--accent)]"><ShieldCheck size={14} /> BUILT AROUND YOUR BOUNDARIES</p>
                <h2 className="mt-2.5 text-[clamp(30px,3.5vw,40px)] leading-[1.2] font-semibold tracking-[-.045em] max-[680px]:text-[32px]">You stay in control</h2>
              </div>
              <p className="m-0 mb-1 max-[680px]:mb-0 text-xs leading-[1.8] text-[var(--muted)]">
                The bot does the watching.<br className="max-[680px]:hidden" /> You decide how far it can go.
              </p>
            </div>
            <div className="mt-9 grid grid-cols-3 gap-3 max-[680px]:mt-[25px] max-[680px]:grid-cols-1 max-[680px]:gap-2.5">
              {[
                { icon: ShieldCheck, title: "Loss limits", description: "Set a daily maximum. The bot stops opening trades when it’s reached." },
                { icon: TrendingUp, title: "Position caps", description: "Limit how much of your balance any single trade can use." },
                { icon: Pause, title: "One-click pause", description: "Stop a bot at any moment and review what it did." },
              ].map(({ icon: Icon, title, description }) => (
                <article className="min-h-[180px] rounded-[9px] border border-[var(--line)] bg-[var(--page)] p-5 max-[680px]:min-h-0 max-[680px]:p-[17px]" key={title}>
                  <span className="grid size-[34px] place-items-center rounded-lg border border-[rgba(123,156,255,.22)] bg-[var(--accent-soft)] text-[var(--accent)]"><Icon size={19} /></span>
                  <h3 className="mt-4 mb-2 text-base font-semibold tracking-[-0.03em] max-[680px]:mt-3">{title}</h3>
                  <p className="m-0 max-w-[310px] text-xs leading-[1.8] text-[var(--muted)]">{description}</p>
                </article>
              ))}
            </div>
          </section>

          <section className="flex items-center justify-between gap-8 border-b border-[var(--line)] px-[clamp(24px,5.2vw,64px)] py-[65px] max-[680px]:flex-col max-[680px]:items-stretch max-[680px]:gap-[22px] max-[680px]:px-5 max-[680px]:pt-[50px] max-[680px]:pb-[42px]" id="join">
            <div>
              <p className="m-0 flex items-center gap-2 text-[10px] leading-[1.5] font-bold tracking-[.15em] text-[var(--accent)]">BE FIRST IN LINE</p>
              <h2 className="mt-2 text-[clamp(30px,3.5vw,40px)] leading-[1.2] font-semibold tracking-[-.045em] max-[680px]:text-[32px]">Get early access</h2>
              <p className="mt-[9px] mb-0 max-w-[310px] text-xs leading-[1.8] text-[var(--muted)]">Leave your email to hear when Stratiq opens.</p>
            </div>
            <div className="w-full max-w-[420px]">
              <form className="flex gap-2 max-[680px]:flex-col" onSubmit={handleSubmit}>
                <label className="sr-only" htmlFor="waitlist-email">Email address</label>
                <input
                  className="min-h-[42px] w-full min-w-0 rounded-lg border border-[var(--line)] bg-[var(--surface)] px-[13px] text-xs text-[var(--text)] placeholder:text-[var(--subtle)] focus-visible:border-[var(--accent)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
                  id="waitlist-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  placeholder="you@example.com"
                  required
                  value={email}
                  onChange={(event) => {
                    setEmail(event.target.value)
                    setFormMessage("")
                  }}
                />
                <button className={`${buttonPrimary} ${primaryButtonText} max-[680px]:min-h-11`} type="submit">
                  Join the waitlist <ArrowRight size={15} />
                </button>
              </form>
              <p className="mt-[9px] mb-0 min-h-5 text-[10px] text-[var(--muted)] max-[680px]:min-h-0" role="status" aria-live="polite">{formMessage}</p>
            </div>
          </section>
        </main>

        <footer className="flex items-center justify-between gap-5 px-[clamp(24px,5.2vw,64px)] py-[22px] text-[10px] text-[var(--subtle)] max-[680px]:flex-col max-[680px]:items-start max-[680px]:gap-2 max-[680px]:px-5 max-[680px]:pt-[18px] max-[680px]:pb-6">
          <p className="m-0">Trading involves risk, and you can lose money. Past or simulated performance does not predict future results.</p>
          <span className="shrink-0">© 2026 Stratiq</span>
        </footer>
      </div>
    </div>
  )
}

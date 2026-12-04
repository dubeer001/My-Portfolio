// Decorative AI-style background. Pure SVG and CSS, so it stays light on the device.
const traces = [
  "M0 140H190L250 200H430V330", "M1440 110H1240L1180 170H1030V300H940", "M0 520H110L180 450H300",
  "M1440 560H1300L1230 630H1080V760", "M250 900V760L320 690H500", "M920 900V800L860 740H700",
]
const nodes = [[430, 330], [940, 300], [300, 450], [1080, 760], [500, 690], [700, 740]]
const chips = [["AI", "left-[1%] top-[14%]"], ["{ }", "right-[2%] top-[16%]"], ["n8n", "left-[1%] bottom-[12%]"], ["</>", "right-[2%] bottom-[18%]"]]

export default function AiBackdrop() {
  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden" aria-hidden>
      <div className="ai-blob -left-24 top-10 h-96 w-96 bg-indigo-300" />
      <div className="ai-blob -right-20 top-1/3 h-[26rem] w-[26rem] bg-pink-300" style={{ animationDelay: "-6s" }} />
      <div className="ai-blob -bottom-28 left-1/3 h-96 w-96 bg-teal-200" style={{ animationDelay: "-12s" }} />
      <svg className="absolute inset-0 h-full w-full text-primary" viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice" fill="none">
        {traces.map((d, i) => (
          <g key={d} stroke="currentColor">
            <path d={d} strokeOpacity=".16" strokeWidth="1.5" />
            <path d={d} className="ai-signal" strokeOpacity=".6" strokeWidth="2.5" strokeLinecap="round" style={{ animationDelay: `-${i * 1.5}s` }} />
          </g>
        ))}
        {nodes.map(([x, y]) => <circle key={`${x}-${y}`} cx={x} cy={y} r="5" fill="currentColor" fillOpacity=".3" />)}
      </svg>
      {chips.map(([text, pos], i) => (
        <span key={text} className={`ai-float absolute hidden rounded-2xl border border-primary/20 bg-card/40 px-4 py-3 font-mono text-sm text-primary/50 xl:block ${pos}`} style={{ animationDelay: `-${i * 3}s` }}>{text}</span>
      ))}
    </div>
  )
}

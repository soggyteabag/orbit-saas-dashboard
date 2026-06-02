import { monthLabel } from '../lib/format.js';

// Small teal "orbit" mark — a ring with an orbiting dot.
function Logo() {
  return (
    <span className="relative inline-flex h-7 w-7 items-center justify-center">
      <span className="h-5 w-5 rounded-full border-2 border-accent" />
      <span className="absolute right-0 top-1 h-2 w-2 rounded-full bg-accent" />
    </span>
  );
}

export default function Header({
  months,
  selectedMonth,
  onSelectMonth,
  rangeLabel,
  demo,
}) {
  return (
    <header className="border-b border-hairline bg-white/80 backdrop-blur">
      <div className="mx-auto flex max-w-6xl flex-col gap-3 px-4 py-3 sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <div className="flex items-center gap-2.5">
          <Logo />
          <div>
            <div className="text-base font-bold tracking-tight text-ink">Orbit</div>
            <div className="text-xs text-muted">SaaS metrics · {rangeLabel}</div>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {demo?.isPlaying && (
            <span className="hidden items-center gap-1.5 rounded-full bg-accent/10 px-2.5 py-1 text-xs font-medium text-accent sm:inline-flex">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-accent" />
              Demo
            </span>
          )}
          {demo && (
            <button
              type="button"
              onClick={demo.toggle}
              className="rounded-md border border-hairline bg-white px-2.5 py-1.5 text-xs font-medium text-muted transition hover:text-ink"
              aria-label={demo.isPlaying ? 'Pause auto-play' : 'Play auto-play'}
            >
              {demo.isPlaying ? '❚❚ Pause' : '▶ Play'}
            </button>
          )}

          <label className="flex items-center gap-2 text-xs text-muted">
            <span className="hidden sm:inline">Snapshot</span>
            <select
              value={selectedMonth}
              onChange={(e) => onSelectMonth(e.target.value)}
              className="rounded-md border border-hairline bg-white px-2.5 py-1.5 text-xs font-medium text-ink shadow-card focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent"
            >
              {months.map((m) => (
                <option key={m} value={m}>
                  {monthLabel(m)}
                </option>
              ))}
            </select>
          </label>
        </div>
      </div>
    </header>
  );
}

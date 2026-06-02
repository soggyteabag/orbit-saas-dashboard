export default function Footer() {
  return (
    <footer className="mt-10 border-t border-hairline py-6">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-1 px-4 text-center text-xs text-muted sm:px-6">
        <p>
          Built by <span className="font-medium text-ink">Thomas Miller Carr</span>
          {' · '}
          <a
            href="https://github.com/soggyteabag"
            target="_blank"
            rel="noreferrer"
            className="text-accent hover:underline"
          >
            Portfolio
          </a>
          {' · '}
          <a
            href="https://github.com/soggyteabag/orbit-saas-dashboard"
            target="_blank"
            rel="noreferrer"
            className="text-accent hover:underline"
          >
            GitHub
          </a>
        </p>
        <p className="text-[11px]">
          Orbit is a fictional company. All metrics are illustrative mock data.
        </p>
      </div>
    </footer>
  );
}

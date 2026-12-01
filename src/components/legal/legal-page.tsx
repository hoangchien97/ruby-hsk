export interface LegalSection {
  title: string;
  body: string;
  items?: string[];
}

interface LegalPageProps {
  title: string;
  description?: string;
  lastUpdatedLabel?: string;
  lastUpdatedDate?: string;
  tocLabel: string;
  sections: LegalSection[];
}

export function LegalPage({
  title,
  description,
  lastUpdatedLabel,
  lastUpdatedDate,
  tocLabel,
  sections,
}: LegalPageProps) {
  return (
    <div className="page-shell">
      <section className="app-section">
        <div className="app-container">
          <header className="max-w-3xl">
            <h1 className="section-title text-headline-lg-mobile md:text-display-lg text-[var(--color-on-background)]">
              {title}
            </h1>
            {description && (
              <p className="mt-3 text-body-md md:text-body-lg text-[var(--color-on-surface-variant)] leading-relaxed">
                {description}
              </p>
            )}
            {lastUpdatedLabel && lastUpdatedDate && (
              <p className="mt-4 inline-flex items-center rounded-[var(--radius-full)] border border-[var(--color-outline-variant)] bg-[var(--color-surface-container-low)] px-4 py-1.5 text-label-sm text-[var(--color-on-surface-variant)]">
                {lastUpdatedLabel}: {lastUpdatedDate}
              </p>
            )}
          </header>

          <div className="mt-8 md:mt-10 grid gap-6 md:gap-8 md:grid-cols-[260px_1fr]">
            <aside
              aria-label={tocLabel}
              className="rounded-[var(--radius-2xl)] border border-[var(--color-surface-variant)] bg-[var(--color-surface-container-lowest)] p-5 shadow-[var(--shadow-soft)] h-fit md:sticky md:top-28"
            >
              <h2 className="text-label-lg font-bold uppercase tracking-wider text-[var(--color-primary)]">
                {tocLabel}
              </h2>
              <nav className="mt-3 space-y-2">
                {sections.map((section, i) => (
                  <a
                    key={section.title}
                    href={`#s-${i}`}
                    className="block rounded-[var(--radius-md)] px-2.5 py-1.5 text-body-sm text-[var(--color-on-surface-variant)] transition-colors hover:bg-[var(--color-surface-container-low)] hover:text-[var(--color-primary)] focus-ring"
                  >
                    {section.title}
                  </a>
                ))}
              </nav>
            </aside>

            <div className="grid gap-5">
              {sections.map((section, i) => (
                <article
                  id={`s-${i}`}
                  key={section.title}
                  className="scroll-mt-28 rounded-[var(--radius-2xl)] border border-[var(--color-surface-variant)] bg-[var(--color-surface-container-lowest)] p-5 md:p-7 shadow-[var(--shadow-soft)]"
                >
                  <h2 className="text-title-md md:text-2xl font-bold text-[var(--color-on-surface)]">
                    {section.title}
                  </h2>
                  <p className="mt-3 text-body-md leading-relaxed text-[var(--color-on-surface-variant)]">
                    {section.body}
                  </p>
                  {section.items && section.items.length > 0 && (
                    <ul className="mt-4 space-y-2 pl-5 list-disc text-body-md text-[var(--color-on-surface-variant)] marker:text-[var(--color-primary)]">
                      {section.items.map((item) => (
                        <li key={item} className="leading-relaxed">
                          {item}
                        </li>
                      ))}
                    </ul>
                  )}
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

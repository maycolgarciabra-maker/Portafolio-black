// Timeline — career milestones band

function Timeline() {
  const items = [
    { year: "2022", title: "UX/UI Designer", note: "Inicio profesional" },
    { year: "2023", title: "Product Designer", note: "End-to-end ownership" },
    { year: "2024", title: "Automatización UX EPM", note: "+17,000 colaboradores impactados", highlight: true },
    { year: "2024", title: "Product Designer", note: "Claro Colombia" },
    { year: "2025", title: "UX AI Designer", note: "Sodimac" },
    { year: "2026", title: "AI UX Architect", note: "Automatización de procesos", current: true },
  ];

  return (
    <section className="relative border-y border-stroke bg-bg py-12 md:py-16 overflow-hidden">
      <div className="max-w-[1400px] mx-auto px-6 md:px-10 lg:px-16">
        <div className="flex items-center gap-3 mb-8">
          <span className="w-8 h-px bg-stroke" />
          <span className="text-[10px] md:text-xs text-muted uppercase tracking-[0.3em]">
            Trayectoria · 2022 — 2026
          </span>
        </div>

        <div className="relative">
          {/* Spine */}
          <div className="absolute top-3 left-0 right-0 h-px bg-stroke" />
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-y-10 gap-x-4">
            {items.map((it, i) => (
              <div key={i} className="relative pt-8">
                {/* Node */}
                <div className="absolute top-0 left-0">
                  <span className="block w-1.5 h-1.5 rounded-full bg-text-primary" />
                  {it.current && (
                    <span className="absolute -inset-1 rounded-full border border-[#89AACC]/60 animate-pulse-soft" />
                  )}
                </div>
                <div
                  className={`font-mono text-xs ${
                    it.highlight || it.current ? "accent-gradient-text" : "text-muted"
                  }`}
                >
                  {it.year}
                </div>
                <div className="mt-1 text-sm md:text-base text-text-primary font-medium">
                  {it.title}
                </div>
                <div className="mt-1 text-xs text-muted leading-snug max-w-[160px]">
                  {it.note}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

window.Timeline = Timeline;

// Stats — 3 large metric numbers

function Stats() {
  const stats = [
    { value: "4+", label: "Años de experiencia", note: "2022 — 2026", icon: "↗" },
    { value: "15+", label: "Proyectos de impacto", note: "End-to-end", icon: "✦" },
    { value: "20+", label: "Millones de usuarios finales impactados", note: "", icon: "○" },
  ];

  return (
    <section className="relative bg-bg py-16 md:py-28 border-t border-stroke">
      <div className="max-w-[1400px] mx-auto px-6 md:px-10 lg:px-16">
        <div className="flex items-center gap-3 mb-12">
          <span className="w-8 h-px bg-stroke" />
          <span className="text-[10px] md:text-xs text-muted uppercase tracking-[0.3em]">
            Resultados
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-stroke rounded-3xl overflow-hidden border border-stroke">
          {stats.map((s, i) => (
            <div key={i} className="bg-bg p-8 md:p-12 relative group">
              <div className="flex items-start justify-between">
                <span className="font-mono text-xs text-muted">{String(i + 1).padStart(2, "0")}</span>
                <span className="text-muted text-lg">{s.icon}</span>
              </div>
              <div className="mt-12 md:mt-16">
                <div className="text-7xl md:text-8xl lg:text-9xl font-display italic text-text-primary leading-none tracking-tight">
                  {s.value}
                </div>
                <div className="mt-5 text-base text-text-primary">{s.label}</div>
                <div className="text-xs text-muted mt-1 uppercase tracking-[0.2em]">{s.note}</div>
              </div>

              {/* Gradient line on hover */}
              <div className="absolute left-8 right-8 bottom-8 h-px bg-stroke">
                <div className="h-full accent-gradient scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-700" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

window.Stats = Stats;

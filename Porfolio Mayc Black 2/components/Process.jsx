// Proceso — 4-step methodology section. Used as destination for About's "Ver más" CTA.

function Process() {
  const steps = [
    {
      num: "01",
      title: "Auditoría",
      duration: "1–2 semanas · Sin costo",
      body:
        "Entiendo tu reto antes de proponer cualquier solución. Análisis de procesos actuales, puntos de fricción y oportunidades inmediatas.",
      deliverables: ["Mapa de fricción", "Quick wins", "Roadmap inicial"],
    },
    {
      num: "02",
      title: "Diagnóstico",
      duration: "2–3 semanas",
      body:
        "Research con usuarios reales y stakeholders. Cuantifico el impacto potencial de cada cambio para priorizar lo que más mueve la aguja.",
      deliverables: ["Research insights", "Priorización por ROI", "Definición de KPIs"],
    },
    {
      num: "03",
      title: "Diseño",
      duration: "4–8 semanas",
      body:
        "Rediseño los journeys priorizados. Cada iteración va a prueba con usuarios reales antes de avanzar al siguiente paso.",
      deliverables: ["Journeys rediseñados", "Prototipos validados", "Sistema de diseño"],
    },
    {
      num: "04",
      title: "Implementación",
      duration: "Continuo",
      body:
        "Acompañamiento durante el handoff, automatización con IA donde aplique, y medición de resultados contra los KPIs definidos.",
      deliverables: ["Handoff técnico", "Automatización IA", "Medición continua"],
    },
  ];

  return (
    <section id="proceso" className="relative bg-bg py-16 md:py-28 border-t border-stroke">
      <div className="max-w-[1400px] mx-auto px-6 md:px-10 lg:px-16">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-8 mb-12 md:mb-16">
          <div className="max-w-2xl">
            <div className="flex items-center gap-3 mb-6">
              <span className="w-8 h-px bg-stroke" />
              <span className="text-[10px] md:text-xs text-muted uppercase tracking-[0.3em]">
                Proceso
              </span>
            </div>
            <h2 className="text-4xl md:text-6xl lg:text-7xl font-display tracking-tight text-text-primary leading-[1.05]">
              Cómo <em className="italic accent-gradient-text">avanzamos</em> juntos
            </h2>
            <p className="mt-6 text-sm md:text-base text-muted max-w-md leading-relaxed">
              Cuatro pasos claros, sin sorpresas. Cada fase tiene entregables medibles y un punto de decisión antes de avanzar.
            </p>
          </div>

          <button
            onClick={() => window.scrollToSection("contacto")}
            className="relative group rounded-full self-start md:self-end inline-flex"
          >
            <span className="absolute -inset-[2px] rounded-full accent-gradient opacity-0 group-hover:opacity-100 transition-opacity" />
            <span className="relative inline-flex items-center gap-2 rounded-full border border-stroke bg-bg text-text-primary text-sm px-5 py-3 group-hover:border-transparent transition-colors">
              Empezar la auditoría
              <IconArrowRight size={14} />
            </span>
          </button>
        </div>

        {/* Steps */}
        <div className="relative">
          {/* Connecting line */}
          <div className="hidden md:block absolute top-12 left-0 right-0 h-px bg-stroke" />

          <div className="grid md:grid-cols-4 gap-5 md:gap-6 relative">
            {steps.map((s, i) => (
              <article
                key={s.num}
                className="group relative rounded-3xl border border-stroke bg-surface/40 hover:bg-surface transition-colors p-6 md:p-7"
              >
                {/* Node */}
                <div className="absolute -top-3 left-6 md:left-7 z-10">
                  <span className="block w-6 h-6 rounded-full bg-bg border border-stroke flex items-center justify-center">
                    <span className="block w-2 h-2 rounded-full accent-gradient" />
                  </span>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2 mb-6">
                  <span className="font-mono text-xs text-muted shrink-0">{s.num}</span>
                  <span className="text-[9px] uppercase tracking-[0.2em] text-muted leading-snug text-right max-w-[70%]">{s.duration}</span>
                </div>

                <h3 className="text-2xl md:text-3xl font-display italic text-text-primary leading-tight">
                  {s.title}
                </h3>

                <p className="mt-4 text-sm text-muted leading-relaxed">
                  {s.body}
                </p>

                <div className="mt-6 pt-4 border-t border-stroke">
                  <div className="text-[9px] uppercase tracking-[0.25em] text-muted mb-2">Entregables</div>
                  <ul className="space-y-1.5">
                    {s.deliverables.map((d) => (
                      <li key={d} className="text-xs text-text-primary/85 flex items-start gap-2">
                        <span className="text-muted mt-1">·</span>
                        {d}
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

window.Process = Process;

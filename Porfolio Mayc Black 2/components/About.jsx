// About — mission banner + client logos + 4 pillar pills

function About() {
  const pillars = [
    {
      num: "01",
      title: "UX Strategy & Journey Design",
      body: "Diseño experiencias que reducen fricción en cada touchpoint. No hago pantallas bonitas — diseño flujos que convierten.",
    },
    {
      num: "02",
      title: "Automatización Inteligente",
      body: "Identifico procesos manuales repetitivos y los automatizo con IA. El resultado: más escala con el mismo equipo.",
    },
    {
      num: "03",
      title: "Optimización de Conversión",
      body: "Cada proceso tiene puntos de fricción que destruyen conversión silenciosamente. Los identifico y los elimino.",
    },
    {
      num: "04",
      title: "IA Aplicada a Procesos",
      body: "Integro IA no como feature, sino como solución a problemas reales. La mejor IA es la que el usuario ni nota.",
    },
  ];

  const clients = ["Claro", "Global Hitss", "EPM", "Homecenter"];

  return (
    <section id="sobre" className="relative bg-bg py-16 md:py-28">
      <div className="max-w-[1400px] mx-auto px-6 md:px-10 lg:px-16">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-8 mb-12 md:mb-16">
          <div className="max-w-2xl">
            <div className="flex items-center gap-3 mb-6">
              <span className="w-8 h-px bg-stroke" />
              <span className="text-[10px] md:text-xs text-muted uppercase tracking-[0.3em]">
                Sobre mí
              </span>
            </div>
            <h2 className="text-4xl md:text-6xl lg:text-7xl font-display tracking-tight text-text-primary leading-[1.05]">
              Mi <em className="italic accent-gradient-text">enfoque</em>
            </h2>
            <p className="mt-6 text-sm md:text-base text-muted max-w-md leading-relaxed">
              Cuatro pilares que guían cada proyecto. Sin teoría — solo lo que mueve la aguja.
            </p>
          </div>
          <button
            onClick={() => window.scrollToSection("proceso")}
            className="relative group rounded-full self-start md:self-end inline-flex">
            <span className="absolute -inset-[2px] rounded-full accent-gradient opacity-0 group-hover:opacity-100 transition-opacity" />
            <span className="relative inline-flex items-center gap-2 rounded-full border border-stroke bg-bg text-text-primary text-sm px-5 py-3 group-hover:border-transparent transition-colors">
              Ver más
              <IconArrowRight size={14} />
            </span>
          </button>
        </div>

        {/* Mission banner */}
        <div className="relative rounded-3xl border border-stroke bg-surface overflow-hidden mb-10 md:mb-16">
          {/* Decorative gradient */}
          <div className="absolute -inset-px pointer-events-none opacity-40"
               style={{ background: "radial-gradient(60% 80% at 80% 30%, rgba(137,170,204,0.25), transparent 60%)" }} />
          <div className="absolute -inset-px pointer-events-none opacity-30"
               style={{ background: "radial-gradient(50% 70% at 10% 100%, rgba(78,133,191,0.25), transparent 60%)" }} />

          <div className="relative grid md:grid-cols-[1fr_auto] gap-8 md:gap-12 p-8 md:p-12 lg:p-16 items-center">
            <div>
              <span className="block text-[10px] uppercase tracking-[0.3em] text-muted mb-5">
                Misión
              </span>
              <p className="text-2xl md:text-3xl lg:text-4xl font-display leading-snug text-text-primary tracking-tight">
                Maximizo el impacto de cada proceso fusionando{" "}
                <em className="italic accent-gradient-text">UX, publicidad e inteligencia artificial</em>{" "}
                para simplificar el éxito y potenciar las ganancias.
              </p>
            </div>

            {/* Portrait */}
            <div className="relative w-32 h-32 md:w-44 md:h-44 lg:w-56 lg:h-56 shrink-0 mx-auto md:mx-0">
              <div className="absolute inset-0 rounded-full accent-gradient animate-gradient-shift" style={{ backgroundSize: "200% 200%" }} />
              <div className="absolute inset-[3px] rounded-full bg-surface overflow-hidden">
                <img
                  src="assets/yo-portafolio.jpg"
                  alt="Maycol Garcia"
                  className="w-full h-full object-cover"
                  style={{ objectPosition: "center 28%" }}
                />
                <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-black/60 to-transparent pointer-events-none" />
                <div className="absolute bottom-2 right-2 px-2 py-0.5 rounded-full bg-bg/70 backdrop-blur text-[9px] text-text-primary/80 uppercase tracking-[0.2em]">
                  MG
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Client logos row */}
        <div className="mb-12 md:mb-16">
          <div className="text-[10px] uppercase tracking-[0.3em] text-muted mb-5 flex items-center gap-3">
            <span className="w-6 h-px bg-stroke" />
            Confianza de
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-px bg-stroke rounded-2xl overflow-hidden border border-stroke">
            {clients.map((c) => (
              <div key={c} className="bg-bg px-6 py-8 flex items-center justify-center group">
                <span className="font-display italic text-2xl md:text-3xl text-muted group-hover:text-text-primary transition-colors">
                  {c}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Pillars */}
        <div className="flex flex-col gap-4 md:gap-5">
          {pillars.map((p) => (
            <article
              key={p.num}
              className="group relative rounded-[40px] sm:rounded-full flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-6 p-5 sm:p-4 bg-surface/40 hover:bg-surface border border-stroke transition-colors"
            >
              <div className="flex items-center gap-4 sm:pl-4">
                <span className="font-mono text-xs text-muted">{p.num}</span>
                <span className="w-8 h-px bg-stroke" />
              </div>
              <h3 className="text-xl md:text-2xl lg:text-3xl font-display italic text-text-primary tracking-tight min-w-0 sm:min-w-[300px]">
                {p.title}
              </h3>
              <p className="text-sm text-muted leading-relaxed sm:flex-1 sm:max-w-xl">
                {p.body}
              </p>
              <div className="hidden sm:flex items-center justify-center w-12 h-12 rounded-full border border-stroke text-muted group-hover:text-text-primary group-hover:border-text-primary/40 transition-colors shrink-0 mr-2">
                <IconArrowUpRight size={16} />
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

window.About = About;

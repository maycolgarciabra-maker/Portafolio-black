// Cases — bento grid

function CaseCard({ project, span = "md:col-span-6", aspect = "aspect-[4/5] md:aspect-[16/10]" }) {
  return (
    <article
      onClick={() => window.openCaseModal(project.modalId)}
      className={`group relative rounded-3xl border border-stroke bg-surface overflow-hidden cursor-pointer ${span} ${aspect}`}>
      
      {/* Gradient placeholder bg (image placeholder) */}
      <div
        className="absolute inset-0"
        style={{
          background: project.bg
        }} />
      
      {/* Halftone overlay */}
      <div className="absolute inset-0 halftone pointer-events-none" />

      {/* Decorative graphic - placeholder for image */}
      <div className="absolute inset-0 flex items-center justify-center transition-transform duration-700 ease-out group-hover:scale-105">
        {project.graphic}
      </div>

      {/* Bottom info */}
      <div className="absolute inset-x-0 bottom-0 p-6 md:p-8 z-10">
        <div className="flex flex-wrap items-center gap-2 mb-3">
          {project.tags.map((t) =>
          <span
            key={t}
            className="text-[10px] uppercase tracking-[0.2em] text-text-primary/80 bg-black/30 backdrop-blur-md border border-white/10 rounded-full px-2.5 py-1">
            
              {t}
            </span>
          )}
        </div>
        <h3 className="text-2xl md:text-3xl lg:text-4xl font-display italic text-text-primary leading-tight max-w-[28ch]">
          {project.title}
        </h3>
        <p className="mt-2 text-xs md:text-sm text-text-primary/70">{project.role}</p>
      </div>

      {/* Top-right index */}
      <div className="absolute top-5 right-6 z-10 flex items-center gap-2 text-[10px] text-text-primary/60 uppercase tracking-[0.2em]">
        <span className="font-mono">{project.idx}</span>
        <span className="w-6 h-px bg-text-primary/30" />
        <span>{project.client}</span>
      </div>

      {/* Top-left metric chip */}
      {project.metric &&
      <div className="absolute top-5 left-5 z-10">
          <div className="inline-flex items-center gap-2 bg-bg/60 backdrop-blur-md border border-white/10 rounded-full pl-3 pr-2 py-1.5">
            <span className="text-[10px] text-muted uppercase tracking-[0.2em]">{project.metric.label}</span>
            <span className="text-xs font-display italic text-text-primary px-1">{project.metric.value}</span>
          </div>
        </div>
      }

      {/* Hover overlay */}
      <div className="absolute inset-0 bg-bg/60 backdrop-blur-lg opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-20 flex items-center justify-center pointer-events-none">
        <div className="relative rounded-full">
          <span className="absolute -inset-[2px] rounded-full accent-gradient" />
          <span className="relative inline-flex items-center gap-2 bg-white text-bg rounded-full px-5 py-3 text-sm">
            Ver — <span className="font-display italic">{project.title.split(" · ")[0]}</span>
            <IconArrowUpRight size={14} />
          </span>
        </div>
      </div>
    </article>);

}

function Cases() {
  // Decorative SVG graphics for each card — abstract, brand-aligned, no stock imagery
  const whatsAppGraphic =
  <svg viewBox="0 0 600 400" className="w-[80%] h-[80%] max-w-[520px]">
      <defs>
        <linearGradient id="wg1" x1="0" x2="1">
          <stop offset="0" stopColor="#89AACC" stopOpacity="0.9" />
          <stop offset="1" stopColor="#4E85BF" stopOpacity="0.4" />
        </linearGradient>
      </defs>
      <g opacity="0.95">
        <rect x="180" y="60" width="260" height="280" rx="32" fill="#0f0f0f" stroke="#222" />
        <rect x="195" y="80" width="230" height="34" rx="8" fill="#161616" />
        <circle cx="215" cy="97" r="9" fill="#25D366" />
        <rect x="232" y="92" width="80" height="5" rx="2" fill="#888" />
        <rect x="232" y="102" width="50" height="3" rx="1.5" fill="#555" />
        {/* Messages */}
        <rect x="200" y="130" width="120" height="22" rx="10" fill="#1a1a1a" />
        <rect x="280" y="160" width="140" height="22" rx="10" fill="#1e3a4e" />
        <rect x="200" y="190" width="100" height="22" rx="10" fill="#1a1a1a" />
        {/* Product card */}
        <rect x="200" y="222" width="220" height="80" rx="14" fill="url(#wg1)" opacity="0.85" />
        <rect x="215" y="237" width="50" height="50" rx="6" fill="#0a0a0a" opacity="0.6" />
        <rect x="275" y="244" width="120" height="5" rx="2" fill="#fff" opacity="0.9" />
        <rect x="275" y="256" width="80" height="4" rx="2" fill="#fff" opacity="0.5" />
        <rect x="275" y="270" width="60" height="14" rx="6" fill="#fff" />
        {/* Pay button */}
        <rect x="200" y="312" width="220" height="28" rx="14" fill="#25D366" />
        <text x="310" y="330" textAnchor="middle" fill="#fff" fontFamily="Inter" fontSize="11" fontWeight="600">Pagar $30M</text>
      </g>
    </svg>;


  const petizoosGraphic =
  <svg viewBox="0 0 400 400" className="w-[75%] h-[75%]">
      <defs>
        <linearGradient id="pg1" x1="0" x2="1" y1="0" y2="1">
          <stop offset="0" stopColor="#89AACC" />
          <stop offset="1" stopColor="#3a5577" />
        </linearGradient>
      </defs>
      <circle cx="200" cy="200" r="130" fill="none" stroke="url(#pg1)" strokeWidth="1" opacity="0.6" />
      <circle cx="200" cy="200" r="95" fill="none" stroke="url(#pg1)" strokeWidth="1" opacity="0.4" />
      <circle cx="200" cy="200" r="60" fill="none" stroke="#fff" strokeOpacity="0.2" />
      {/* Journey nodes */}
      {[0, 60, 120, 180, 240, 300].map((a, i) => {
      const r = 130;
      const cx = 200 + r * Math.cos(a * Math.PI / 180);
      const cy = 200 + r * Math.sin(a * Math.PI / 180);
      return (
        <g key={i}>
            <circle cx={cx} cy={cy} r="6" fill="#89AACC" />
            <circle cx={cx} cy={cy} r="14" fill="none" stroke="#89AACC" strokeOpacity="0.3" />
          </g>);

    })}
      <g transform="translate(200 200)">
        <circle r="38" fill="#0f0f0f" stroke="#333" />
        <text textAnchor="middle" dy="5" fill="#fff" fontFamily="Instrument Serif" fontStyle="italic" fontSize="20">P</text>
      </g>
    </svg>;


  const claroGraphic =
  <svg viewBox="0 0 1100 400" className="w-[85%] h-[80%]">
      <defs>
        <linearGradient id="cg1" x1="0" x2="1">
          <stop offset="0" stopColor="#E60000" stopOpacity="0.0" />
          <stop offset="0.5" stopColor="#89AACC" stopOpacity="0.6" />
          <stop offset="1" stopColor="#4E85BF" stopOpacity="0" />
        </linearGradient>
      </defs>
      {/* Phone mockups in a row */}
      {[0, 1, 2, 3, 4].map((i) =>
    <g key={i} transform={`translate(${120 + i * 180} 60) rotate(${(i - 2) * 4})`}>
          <rect width="140" height="280" rx="20" fill="#0f0f0f" stroke="#2a2a2a" />
          <rect x="10" y="12" width="120" height="22" rx="6" fill="#1a1a1a" />
          <circle cx="22" cy="23" r="6" fill="#E60000" />
          <rect x="36" y="20" width="60" height="3" rx="1.5" fill="#666" />
          <rect x="10" y="44" width="120" height="60" rx="8" fill="#1f1f1f" />
          <rect x="14" y="50" width="50" height="4" rx="2" fill="#888" />
          <rect x="14" y="60" width="80" height="3" rx="1.5" fill="#444" />
          <rect x="14" y="68" width="100" height="3" rx="1.5" fill="#444" />
          <rect x="10" y="112" width="56" height="56" rx="8" fill="#1a1a1a" />
          <rect x="74" y="112" width="56" height="56" rx="8" fill="#1a1a1a" />
          <rect x="10" y="176" width="120" height="40" rx="8" fill="#1a1a1a" />
          <rect x="10" y="224" width="120" height="40" rx="8" fill="#E60000" opacity="0.7" />
        </g>
    )}
      <rect x="0" y="0" width="1100" height="400" fill="url(#cg1)" opacity="0.5" />
    </svg>;


  const projects = [
  {
    idx: "01",
    modalId: "whatsapp",
    client: "Sodimac Colombia (Homecenter)",
    title: "WhatsApp Checkout · 30 mil millones en proyección",
    role: "Product Designer end-to-end",
    tags: ["E-commerce", "WhatsApp", "Conversión"],
    metric: { label: "GMV proyectado", value: "30 mil M" },
    bg: "radial-gradient(120% 80% at 20% 20%, #1a2533 0%, #0a0d12 60%, #050608 100%)",
    graphic: whatsAppGraphic
  },
  {
    idx: "02",
    modalId: "petizoos",
    client: "Petizoos",
    title: "Nuevo Vertical · Petizoos",
    role: "UX Strategy + Journey Design + UI Design",
    tags: ["Omnichannel", "Automatización"],
    metric: { label: "Categoría", value: "Nueva" },
    bg: "radial-gradient(120% 80% at 80% 20%, #1c1a2b 0%, #0d0b14 60%, #060508 100%)",
    graphic: petizoosGraphic
  },
  {
    idx: "03",
    modalId: "claro",
    client: "Claro Colombia",
    title: "Rediseño Claro · Millones de usuarios",
    role: "UX Strategy + Journey Redesign + UI Design",
    tags: ["Telecom", "Mobile-first", "E-commerce"],
    metric: { label: "Usuarios", value: "+M" },
    bg: "radial-gradient(120% 80% at 50% 30%, #2a1414 0%, #100808 50%, #060304 100%)",
    graphic: claroGraphic
  }];


  return (
    <section id="casos" className="relative bg-bg py-16 md:py-28">
      <div className="max-w-[1400px] mx-auto px-6 md:px-10 lg:px-16">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-8 mb-12 md:mb-16">
          <div className="max-w-2xl">
            <div className="flex items-center gap-3 mb-6">
              <span className="w-8 h-px bg-stroke" />
              <span className="text-[10px] md:text-xs text-muted uppercase tracking-[0.3em]">
                Casos de estudio
              </span>
            </div>
            <h2 className="text-4xl md:text-6xl lg:text-7xl font-display tracking-tight text-text-primary leading-[1.05]">
              Proyectos de <em className="font-display italic accent-gradient-text">impacto</em>
            </h2>
            <p className="mt-6 text-sm md:text-base text-muted max-w-md leading-relaxed">
              Proyectos reales con métricas medibles en conversión, volumen transaccional y escala.
            </p>
          </div>

          <button onClick={() => window.openCaseModal("whatsapp")} className="relative group rounded-full self-start md:self-end hidden md:inline-flex">
            <span className="absolute -inset-[2px] rounded-full accent-gradient opacity-0 group-hover:opacity-100 transition-opacity" />
            <span className="relative inline-flex items-center gap-2 rounded-full border border-stroke bg-bg text-text-primary text-sm px-5 py-3 group-hover:border-transparent transition-colors">
              Ver todos los casos
              <IconArrowRight size={14} />
            </span>
          </button>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-5 md:gap-6 md:items-stretch">
          <CaseCard project={projects[0]} span="md:col-span-7" aspect="aspect-[4/5] md:aspect-auto md:min-h-[540px]" />
          <CaseCard project={projects[1]} span="md:col-span-5" aspect="aspect-[4/5] md:aspect-auto md:min-h-[540px]" />
          <CaseCard project={projects[2]} span="md:col-span-12" aspect="aspect-[4/5] md:aspect-[21/9]" />
        </div>
      </div>
    </section>);

}

window.Cases = Cases;
// Services — pinned center + parallax columns

function Services() {
  const containerRef = React.useRef(null);
  const contentRef = React.useRef(null);
  const leftColRef = React.useRef(null);
  const rightColRef = React.useRef(null);

  React.useEffect(() => {
    if (!window.gsap || !window.ScrollTrigger) return;
    window.gsap.registerPlugin(window.ScrollTrigger);

    const ctx = window.gsap.context(() => {
      // Pin center content
      window.ScrollTrigger.create({
        trigger: containerRef.current,
        start: "top top",
        end: "bottom bottom",
        pin: contentRef.current,
        pinSpacing: false
      });

      // Parallax columns
      window.gsap.fromTo(
        leftColRef.current,
        { y: 120 },
        {
          y: -180,
          ease: "none",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: true
          }
        }
      );
      window.gsap.fromTo(
        rightColRef.current,
        { y: -80 },
        {
          y: 240,
          ease: "none",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: true
          }
        }
      );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  const services = [
  {
    num: "01",
    title: "Auditoría Gratuita",
    tag: "Sin costo",
    tone: "from-emerald-300/80 to-emerald-500/40",
    body:
    "Entiendo tu reto específico antes de proponer cualquier solución. Análisis de procesos, puntos de fricción y recomendaciones iniciales.",
    duration: "1–2 semanas"
  },
  {
    num: "02",
    title: "Optimización de Procesos",
    tag: "Más solicitado",
    tone: "from-[#89AACC] to-[#4E85BF]",
    body:
    "Rediseño estratégico de tus flujos para reducir fricción y aumentar conversión. Research, rediseño de journeys y A/B testing.",
    duration: "4–12 semanas"
  },
  {
    num: "03",
    title: "Automatización Inteligente",
    tag: "Alto ROI",
    tone: "from-amber-300/80 to-amber-500/40",
    body:
    "Identifico qué procesos manuales están frenando tu escala y los automatizo con IA. Documentación y entrenamiento incluidos.",
    duration: "Variable según alcance"
  },
  {
    num: "04",
    title: "Consultoría Estratégica",
    tag: "Retainer",
    tone: "from-violet-300/80 to-violet-500/40",
    body:
    "Partnership de largo plazo para crecimiento sostenido y escalable. Sesiones mensuales, ejecución continua y acceso prioritario.",
    duration: "3–12 meses"
  }];


  const Card = ({ s }) =>
  <article onClick={() => window.scrollToSection("contacto")} className="relative w-full max-w-[340px] rounded-3xl border border-stroke bg-surface/70 backdrop-blur-sm overflow-hidden group cursor-pointer">
      <div className={`absolute inset-0 bg-gradient-to-br ${s.tone} opacity-10 group-hover:opacity-20 transition-opacity`} />
      <div className="absolute inset-0 halftone pointer-events-none" />
      <div className="relative flex flex-col p-5 sm:p-6 md:p-7 gap-3 sm:gap-4 md:gap-5 min-h-[300px] sm:min-h-[360px] md:min-h-[400px]">
        <div className="flex items-center justify-between gap-2">
          <span className="font-mono text-xs text-muted">{s.num}</span>
          <span className={`text-[9px] sm:text-[10px] uppercase tracking-[0.2em] text-text-primary bg-gradient-to-r ${s.tone} px-2 sm:px-2.5 py-1 rounded-full whitespace-nowrap`}>
            {s.tag}
          </span>
        </div>
        <h3 className="text-lg sm:text-2xl md:text-3xl font-display italic text-text-primary leading-tight">
          {s.title}
        </h3>
        <p className="text-[11px] sm:text-xs md:text-sm text-muted leading-relaxed flex-1">
          {s.body}
        </p>
        <div className="pt-3 sm:pt-4 mt-auto border-t border-stroke flex items-center justify-between gap-3">
          <div className="min-w-0">
            <div className="text-[9px] uppercase tracking-[0.25em] text-muted">Duración</div>
            <div className="text-[11px] sm:text-xs text-text-primary mt-0.5 truncate">{s.duration}</div>
          </div>
          <span className="w-9 h-9 rounded-full border border-stroke flex items-center justify-center text-muted group-hover:text-text-primary group-hover:border-text-primary/40 transition-colors shrink-0">
            <IconArrowUpRight size={14} />
          </span>
        </div>
      </div>
    </article>;


  return (
    <section id="servicios" ref={containerRef} className="relative bg-bg" style={{ minHeight: "300vh" }}>
      {/* Pinned center */}
      <div ref={contentRef} className="absolute inset-0 h-screen flex items-center justify-center z-10 pointer-events-none">
        <div className="text-center max-w-2xl px-6 pointer-events-auto">
          <div className="flex items-center justify-center gap-3 mb-6">
            <span className="w-8 h-px bg-stroke" />
            <span className="text-[10px] md:text-xs text-muted uppercase tracking-[0.3em]">
              Servicios
            </span>
            <span className="w-8 h-px bg-stroke" />
          </div>
          <h2 className="text-4xl md:text-6xl lg:text-7xl font-display tracking-tight text-text-primary leading-[1.05]">
            ¿Cómo trabajo <em className="italic accent-gradient-text">contigo?</em>
          </h2>
          <p className="mt-6 text-sm md:text-base text-muted max-w-md mx-auto leading-relaxed">
            Cada proyecto es único. Empezamos con una auditoría gratuita donde entiendo tu reto.
          </p>
          <div className="mt-8">
            <button onClick={() => window.scrollToSection("contacto")} className="relative group rounded-full">
              <span className="absolute -inset-[2px] rounded-full accent-gradient" />
              <span className="relative inline-flex items-center gap-2 rounded-full bg-bg text-text-primary text-sm px-6 py-3.5">
                Agendar auditoría gratuita
                <IconArrowUpRight size={14} />
              </span>
            </button>
          </div>
        </div>
      </div>

      {/* Parallax columns */}
      <div className="relative z-20 grid grid-cols-2 gap-4 sm:gap-8 md:gap-32 lg:gap-40 max-w-[1500px] mx-auto px-4 sm:px-6 md:px-12 py-24 sm:py-32">
        <div ref={leftColRef} className="flex flex-col gap-16 sm:gap-24 md:gap-40 items-start">
          <Card s={services[0]} />
          <Card s={services[2]} />
        </div>
        <div ref={rightColRef} className="flex flex-col gap-16 sm:gap-24 md:gap-40 items-end pt-16 sm:pt-24 md:pt-48">
          <Card s={services[1]} />
          <Card s={services[3]} />
        </div>
      </div>
    </section>);

}

window.Services = Services;
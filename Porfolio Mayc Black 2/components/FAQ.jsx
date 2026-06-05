// FAQ — accordion section before footer

function FAQ() {
  const [open, setOpen] = React.useState(0);

  const faqs = [
    {
      q: "¿Cómo es la auditoría gratuita?",
      a: "Una sesión de 60–90 minutos donde entiendo tu reto, reviso tus procesos actuales y te entrego un mapa inicial de oportunidades. Sin compromiso. Si avanzamos, ese diagnóstico se vuelve la base del proyecto.",
    },
    {
      q: "¿Cuánto demora un proyecto típico?",
      a: "Depende del alcance. Una optimización de un flujo crítico toma entre 4 y 12 semanas. Un rediseño de plataforma completa, 3–6 meses. La automatización con IA es variable según los procesos involucrados.",
    },
    {
      q: "¿Trabajas solo o con equipo?",
      a: "Lidero los proyectos end-to-end. Para implementaciones grandes coordino con equipos de desarrollo, data o automatización del cliente, o traigo aliados especialistas con los que ya he trabajado.",
    },
    {
      q: "¿Trabajas remoto o presencial?",
      a: "Estoy basado en Bogotá y trabajo principalmente remoto. Para proyectos grandes hago kick-offs y workshops presenciales en cliente cuando aplica.",
    },
    {
      q: "¿Cuál es la inversión típica?",
      a: "Varía según el alcance, pero podemos hablar de rangos en la primera llamada. Los retainers de consultoría estratégica empiezan más bajos que los proyectos puntuales por la economía de escala.",
    },
    {
      q: "¿Qué pasa después del proyecto?",
      a: "Acompañamiento post-launch incluido en todos los proyectos. Para clientes que quieren continuidad ofrezco retainer mensual con sesiones, ejecución y acceso prioritario.",
    },
  ];

  return (
    <section id="faq" className="relative bg-bg py-16 md:py-28 border-t border-stroke">
      <div className="max-w-[1400px] mx-auto px-6 md:px-10 lg:px-16">
        <div className="grid lg:grid-cols-[420px_1fr] gap-12 lg:gap-20">
          {/* Sidebar */}
          <div className="lg:sticky lg:top-28 self-start">
            <div className="flex items-center gap-3 mb-6">
              <span className="w-8 h-px bg-stroke" />
              <span className="text-[10px] md:text-xs text-muted uppercase tracking-[0.3em]">
                Preguntas frecuentes
              </span>
            </div>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-display tracking-tight text-text-primary leading-[1.05]">
              Lo que <em className="italic accent-gradient-text">siempre</em> me preguntan
            </h2>
            <p className="mt-6 text-sm md:text-base text-muted leading-relaxed max-w-sm">
              ¿No está aquí tu pregunta? Escríbeme directo por WhatsApp y la resolvemos.
            </p>

            <button
              onClick={() => window.scrollToSection("contacto")}
              className="mt-8 relative group rounded-full inline-flex"
            >
              <span className="absolute -inset-[2px] rounded-full accent-gradient opacity-0 group-hover:opacity-100 transition-opacity" />
              <span className="relative inline-flex items-center gap-2 rounded-full border border-stroke bg-bg text-text-primary text-sm px-5 py-3 group-hover:border-transparent transition-colors">
                Hacer otra pregunta
                <IconArrowRight size={14} />
              </span>
            </button>
          </div>

          {/* Items */}
          <div className="flex flex-col gap-3">
            {faqs.map((f, i) => {
              const isOpen = open === i;
              return (
                <div
                  key={i}
                  className={`group rounded-3xl border transition-colors ${
                    isOpen ? "border-text-primary/30 bg-surface" : "border-stroke bg-surface/30 hover:bg-surface/60"
                  }`}
                >
                  <button
                    onClick={() => setOpen(isOpen ? -1 : i)}
                    className="w-full flex items-center gap-4 p-5 md:p-6 text-left"
                  >
                    <span className="font-mono text-xs text-muted shrink-0">{String(i + 1).padStart(2, "0")}</span>
                    <span className="flex-1 text-base md:text-lg font-display italic text-text-primary leading-snug tracking-tight">
                      {f.q}
                    </span>
                    <span
                      className={`w-9 h-9 rounded-full border flex items-center justify-center text-muted shrink-0 transition-all ${
                        isOpen ? "rotate-45 border-text-primary/40 text-text-primary" : "border-stroke"
                      }`}
                    >
                      <IconPlus size={14} />
                    </span>
                  </button>
                  <div
                    className="grid transition-[grid-template-rows] duration-300 ease-out px-5 md:px-6"
                    style={{ gridTemplateRows: isOpen ? "1fr" : "0fr" }}
                  >
                    <div className="overflow-hidden">
                      <p className="pb-5 md:pb-6 pl-10 md:pl-12 pr-12 text-sm md:text-base text-muted leading-relaxed">
                        {f.a}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

window.FAQ = FAQ;

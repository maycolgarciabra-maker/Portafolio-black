// CaseModal — full-screen case detail overlay, listens to 'om:openCase' events.

const CASE_DATA = {
  whatsapp: {
    client: "Sodimac Colombia",
    title: "WhatsApp Checkout · 30 mil millones en proyección",
    role: "Product Designer end-to-end",
    year: "2025",
    tags: ["E-commerce", "WhatsApp", "Conversión", "Test Usabilidad con usuario"],
    summary:
    "Diseñé un flujo de checkout completo dentro de WhatsApp para Sodimac Colombia (Homecenter), eliminando la fricción del e-commerce tradicional y llevando el carrito al canal donde el usuario ya está.",
    challenge:
    "El e-commerce tradicional obliga al usuario a salir de WhatsApp, descargar la app, registrarse y completar 8+ pasos. Tasa de abandono superior al 65%. Adicionalmente, depender de grandes plantillas de asesores para apoyar los procesos que fácilmente pueden ser autogestionados.",
    approach: [
    "Mapeo de 12 puntos de fricción en el journey original",
    "Diseño conversacional de checkout en 4 pasos máximo",
    "Test de usabilidad para revisión y validación con usuarios",
    "A/B testing iterativo con 6 cohortes de usuarios"],

    metrics: [
    { v: "30 mil M", l: "GMV proyectado COP" },
    { v: "3.2×", l: "Conversión vs. web" },
    { v: "−42%", l: "Tiempo a la compra" }],

    accent: "from-emerald-400/40 to-emerald-600/10"
  },
  petizoos: {
    client: "Sodimac · Homecenter",
    title: "Nuevo Vertical · Petizoos",
    role: "UX Strategy + Journey Design + UI Design",
    year: "2025",
    tags: ["Omnichannel", "Automatización", "Vertical nuevo"],
    summary:
    "Diseño end-to-end de una nueva categoría de negocio: productos para mascotas dentro del ecosistema Homecenter. Journey, arquitectura de información y Diseño UX/UI.",
    challenge:
    "Abrir un vertical nuevo sin canibalizar las categorías existentes y manteniendo el ADN de Homecenter, pero con voz propia para una audiencia distinta.",
    approach: [
    "Research con 24 dueños de mascotas en 3 ciudades",
    "Definición de pilares de marca y voz para Petizoos",
    "Sistema de navegación omnicanal (web + app + tienda física)",
    "Automatización del flujo de recompra y suscripción"],

    metrics: [
    { v: "Nueva", l: "Producto digital lanzado" },
    { v: "3", l: "Productos digitales (Web, App, WhatsApp)" },
    { v: "Flujos", l: "De trabajo automatizado" }],

    accent: "from-violet-400/40 to-violet-700/10"
  },
  claro: {
    client: "Claro Colombia",
    title: "Rediseño Claro · Millones de usuarios",
    role: "UX Strategy + Journey Redesign + UI Design",
    year: "2024",
    tags: ["Telecom", "Mobile-first", "E-commerce"],
    summary:
    "Participación en el rediseño del e-commerce de Claro Colombia y en el diseño de la Superapp Mi Claro, optimizando journeys de compra, recarga y soporte para una audiencia masiva con perfiles muy diversos.",
    challenge:
    "Sistema legacy con journeys fragmentados entre planes, equipos y servicios. Bounce alto en mobile y baja claridad para comparar planes.",
    approach: [
    "Auditoría de 38 flujos críticos del sitio",
    "Rediseño mobile-first con sistema de cards modulares",
    "Comparador de planes con personalización por uso",
    "Sistema de navegación contextual por intención del usuario"],

    metrics: [
    { v: "+15 M", l: "Usuarios activos" },
    { v: "38", l: "Flujos rediseñados" },
    { v: "−28%", l: "Bounce rate mobile" }],

    accent: "from-red-400/30 to-red-700/10"
  }
};

function CaseModal() {
  const [openId, setOpenId] = React.useState(null);

  React.useEffect(() => {
    const handler = (e) => setOpenId(e.detail || null);
    window.addEventListener("om:openCase", handler);
    return () => window.removeEventListener("om:openCase", handler);
  }, []);

  React.useEffect(() => {
    if (openId) {
      document.body.style.overflow = "hidden";
      const onKey = (e) => e.key === "Escape" && setOpenId(null);
      window.addEventListener("keydown", onKey);
      return () => {
        document.body.style.overflow = "";
        window.removeEventListener("keydown", onKey);
      };
    }
  }, [openId]);

  if (!openId || !CASE_DATA[openId]) return null;
  const c = CASE_DATA[openId];

  return (
    <div
      className="fixed inset-0 z-[100] flex items-end md:items-center justify-center p-0 md:p-6"
      style={{ animation: "role-fade-in 0.3s ease-out" }}>
      
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/80 backdrop-blur-md"
        onClick={() => setOpenId(null)} />
      

      {/* Panel */}
      <div className="relative w-full max-w-[1100px] max-h-[92vh] md:max-h-[88vh] overflow-y-auto rounded-t-3xl md:rounded-3xl border border-stroke bg-bg">
        <div className={`absolute inset-x-0 top-0 h-40 bg-gradient-to-b ${c.accent} pointer-events-none opacity-60`} />

        {/* Close */}
        <button
          onClick={() => setOpenId(null)}
          aria-label="Cerrar"
          className="sticky top-4 ml-auto mr-4 z-10 w-10 h-10 rounded-full bg-surface border border-stroke text-text-primary hover:bg-bg flex items-center justify-center transition-colors"
          style={{ float: "right" }}>
          
          <IconX size={14} />
        </button>

        <div className="relative p-6 md:p-12 lg:p-16 pt-12">
          {/* Header */}
          <div className="flex flex-wrap items-center gap-3 text-[10px] uppercase tracking-[0.3em] text-muted mb-6">
            <span>{c.client}</span>
            <span className="w-6 h-px bg-stroke" />
            <span>{c.year}</span>
            <span className="w-6 h-px bg-stroke" />
            <span>{c.role}</span>
          </div>

          <h2 className="text-3xl md:text-5xl lg:text-6xl font-display italic text-text-primary leading-[1.05] tracking-tight max-w-3xl">
            {c.title}
          </h2>

          <p className="mt-6 text-base md:text-lg text-text-primary/80 leading-relaxed max-w-2xl">
            {c.summary}
          </p>

          {/* Tags */}
          <div className="flex flex-wrap gap-2 mt-6">
            {c.tags.map((t) =>
            <span key={t} className="text-[10px] uppercase tracking-[0.2em] text-muted bg-surface border border-stroke rounded-full px-3 py-1.5">
                {t}
              </span>
            )}
          </div>

          {/* Metrics */}
          <div className="mt-10 grid grid-cols-3 gap-px bg-stroke rounded-2xl overflow-hidden border border-stroke">
            {c.metrics.map((m, i) =>
            <div key={i} className="bg-bg p-5 md:p-7">
                <div className="text-3xl md:text-5xl font-display italic text-text-primary leading-none">{m.v}</div>
                <div className="mt-3 text-[10px] uppercase tracking-[0.2em] text-muted">{m.l}</div>
              </div>
            )}
          </div>

          {/* Body */}
          <div className="mt-10 grid md:grid-cols-2 gap-10">
            <div>
              <div className="text-[10px] uppercase tracking-[0.3em] text-muted mb-4 flex items-center gap-3">
                <span className="w-6 h-px bg-stroke" />
                Reto
              </div>
              <p className="text-sm md:text-base text-text-primary/80 leading-relaxed">
                {c.challenge}
              </p>
            </div>
            <div>
              <div className="text-[10px] uppercase tracking-[0.3em] text-muted mb-4 flex items-center gap-3">
                <span className="w-6 h-px bg-stroke" />
                Enfoque
              </div>
              <ul className="space-y-3">
                {c.approach.map((a, i) =>
                <li key={i} className="flex gap-3 text-sm md:text-base text-text-primary/80 leading-relaxed">
                    <span className="font-mono text-xs text-muted shrink-0 pt-1">{String(i + 1).padStart(2, "0")}</span>
                    <span>{a}</span>
                  </li>
                )}
              </ul>
            </div>
          </div>

          {/* CTA */}
          <div className="mt-12 flex flex-wrap items-center gap-4 pt-8 border-t border-stroke">
            <button
              onClick={() => {setOpenId(null);setTimeout(() => window.scrollToSection("contacto"), 300);}}
              className="relative group rounded-full">
              
              <span className="absolute -inset-[2px] rounded-full accent-gradient" />
              <span className="relative inline-flex items-center gap-2 rounded-full bg-bg text-text-primary text-sm px-6 py-3.5 font-medium">
                Hablemos de tu proyecto
                <IconArrowUpRight size={14} />
              </span>
            </button>
            <button
              onClick={() => setOpenId(null)}
              className="text-sm text-muted hover:text-text-primary transition-colors">
              
              Cerrar
            </button>
          </div>
        </div>
      </div>
    </div>);

}

window.CaseModal = CaseModal;
window.CASE_DATA = CASE_DATA;
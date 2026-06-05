// StudyArticle — full case article overlay for the Casos de estudio cards.
// Restyled to the house look & feel (dark, blue accent, Instrument Serif display).
// Listens for window 'om:openStudy' with a slug; renders that article's content.
//
// Two layouts:
//   • "gallery" (default) — fixed image composition (Trident X).
//   • "tabbed"  — objetivo + tab navigation, each tab a stack of blocks.

const STUDY_DATA = {
  "trident-x": {
    layout: "gallery",
    crumb: "Trident X",
    name: "Trident X",
    role: "UX/UI Designer",
    accent: "from-red-600/20",
    objetivo:
    "Crear piezas graficas para redes sociales con el objetivo de que el usuario final se sintiera atraido e ingresará una landing page, donde a partir de sencillos pasos obtuviesen una recompensa.",
    hero: "uploads/trident-hero.png",
    form: "uploads/trident-form.png",
    code: "uploads/trident-code.png",
    reward: "uploads/trident-reward.png"
  },

  "redf7": {
    layout: "tabbed",
    crumb: "RedF7",
    name: "RedF7",
    role: "UX/UI Designer",
    accent: "from-red-700/20",
    badge: "RF7",
    objetivo: {
      lead: "Dar una segunda vida a una pagina web obsoleta, muy plana y con mucho texto. Resaltando sus mejores caracteristicas a partir de elementos gráficos sencillos pero atractivos, aplicación de paleta de colores acorde a la idea de la marca, generando el contraste ideal.",
      close: "A continuación encontrarás el antes y el después en algunas capturas."
    },
    tabs: [
    {
      id: "antes",
      label: "Antes",
      blocks: [
        { type: "image", src: "uploads/Frame 236.png", alt: "RedF7 — versión anterior" }
      ]
    },
    {
      id: "despues",
      label: "Después",
      blocks: [
        { type: "image", src: "uploads/Home 1.png", alt: "RedF7 — rediseño" }
      ]
    }]
  },

  "bmi-salud": {
    layout: "tabbed",
    crumb: "BMI On Demand",
    name: "BMI On Demand",
    role: "UX/UI Designer",
    accent: "from-blue-600/20",
    badge: "BMI",
    objetivo: {
      lead: "Redise\u00f1ar una interfaz que con el pasar de los a\u00f1os se habia convertido en un producto obsoleto, y un poco aburrido, para atraer a potenciales usuarios y que encuentren una propuesta de valor clara, concisa. Generando un aspecto moderno, vanguardista y f\u00e1cilmente legible.",
      close: "A continuaci\u00f3n encontrar\u00e1s el antes y el despu\u00e9s en algunas capturas."
    },
    tabs: [
    {
      id: "antes",
      label: "Antes",
      blocks: [
        { type: "image", src: "uploads/BMI antes.png", alt: "BMI \u2014 versi\u00f3n anterior" }
      ]
    },
    {
      id: "despues",
      label: "Despu\u00e9s",
      blocks: [
        { type: "image", src: "uploads/image 7.png", alt: "BMI On Demand \u2014 redise\u00f1o" }
      ]
    }]
  },

  "del-campo": {
    layout: "simple",
    crumb: "Del campo",
    name: "Del Campo",
    role: "UX/UI Designer",
    accent: "from-purple-900/30",
    badge: "DC",
    objetivo: {
      desc: "Ecommerce para hacer llegar productos frescos del campo a los usuarios finales de las grandes urbes en Colombia.",
      text: "Crear una interfaz limpia para que el proceso de compra sea lo mas sencillo posible, adecuando la app y los flujos a el tipo de usuario"
    },
    blocks: [
    { type: "image", src: "uploads/Mocks Del campo.png", alt: "Mocks Del campo — pantallas principales" },
    { type: "reto", body: "El producto debía ser lo mas accesible, pensado en usuario mayores con algunas dificultades visuales, por lo que debíamos construir una interfaz limpia, ligera y facil de usar." },
    { type: "image", src: "uploads/Mocks 2 DC.png", alt: "Mocks 2 Del campo — home y canasta" }]
  },

  "alcolirykoz": {
    layout: "simple",
    crumb: "Alcolirykoz",
    name: "Alcolirykoz",
    role: "UX/UI Designer",
    accent: "from-yellow-500/15",
    badge: "AK",
    objetivo: "EL producto digital funciona como un ecommerce para promover el merchandising y boletería a eventos de la banda, con el objetivo de fidelizar a los seguidores de la banda.",
    blocks: [
    { type: "images-grid",
      images: [
        { src: "uploads/Home (6) 1.png", alt: "Home — Alcolirykoz" },
        { src: "uploads/Compra 1.png",   alt: "Detalle producto" },
        { src: "uploads/Compra (1) 1.png", alt: "Checkout" }
      ]
    }]
  },

  "plataformas-deportivas": {
    layout: "tabbed",
    crumb: "Plataformas deportivas",
    name: "Matchred",
    role: "UX/UI Designer",
    accent: "from-red-600/20",
    badge: "MR",
    objetivo: {
      lead:
      "Eliminar los procesos análogos a la hora de organizar torneos amaterus de fútbol en Europa (España). Diseño de tres productos digitales:",
      list: [
      "Creación de dashboard a modo de panel de control para las obtención y organización de los datos",
      "App para que los jugadores obtengan los datos de los torneos y equipos en que participan, clasificación, calendario, estadisticas, etc.",
      "App para delegados y árbitros ya que es un rol necesario, con necesidades específicas para el manejo del día a día en los partidos."],

      close: "Tres tabs para moverse entre el contenido de cada una mas facilmente."
    },
    tabs: [
    {
      id: "jugadores",
      label: "App Jugadores",
      blocks: [
      { type: "image", src: "uploads/App MR.png", alt: "App jugadores — Matchred" },
      { type: "reto", body: "Ofrecer la información de forma muy visual y atractiva." },
      { type: "result", body: "Una aplicación fiable, que presenta los datos de manera muy visual, e intuitiva." },
      { type: "image", src: "uploads/Mocks app MR.png", alt: "Mocks app jugadores — Matchred" }]

    },
    {
      id: "referees",
      label: "App referees",
      blocks: [
      { type: "image", src: "uploads/Mocks App Ref.png", alt: "Mocks app referees — Matchred" },
      { type: "reto", body: "Hacer la app lo mas sencilla y usuable puesto que los delegados y referees usan la aplicación en tiempo real, y casi siempre en exteriores." },
      { type: "result", body: "Aplicación con un core muy especifico, un solo flujo de trabajo funcional que permita hacer todo de manera sencilla." },
      { type: "image", src: "uploads/Partido.png", alt: "Partido — control en tiempo real" }]

    },
    {
      id: "dashboard",
      label: "Dashboard",
      blocks: [
      { type: "image", src: "uploads/Login MR.png", alt: "Login — Matchred dashboard" },
      { type: "reto", body: "Gran condesación de información, arquitectura extensa." },
      { type: "image", src: "uploads/journeys MR.png", alt: "Journeys — arquitectura de flujos" },
      { type: "result", body: "Un panel de control con inclusión y manejo de la información. Flujos interconectados logicamente para dar cierre efectivo a las tareas.\nInterfaz amigable, con todos los principios de diseño aplicados para mejorar la usabilidad" },
      { type: "image", src: "uploads/Dashboard MR.png", alt: "Dashboard — panel de control" }]

    }]

  }
};

/* ---------- shared pieces ---------- */

function ArticleFigure({ src, alt }) {
  return (
    <figure className="rounded-2xl border border-stroke overflow-hidden bg-surface m-0">
      <img src={src} alt={alt} className="block w-full h-auto" draggable="false" />
    </figure>);

}

function RetoResult({ kind, body }) {
  const isReto = kind === "reto";
  return (
    <div className="relative pl-5 md:pl-6 border-l-2 border-stroke">
      <div className="text-[10px] uppercase tracking-[0.3em] text-muted mb-3 flex items-center gap-3">
        <span className={`w-1.5 h-1.5 rounded-full ${isReto ? "bg-red-500" : "accent-gradient"}`} />
        {isReto ? "Mayor reto" : "Resultado"}
      </div>
      <p className="text-lg md:text-2xl font-display italic text-text-primary/90 leading-[1.35] tracking-tight max-w-3xl whitespace-pre-line text-pretty">
        {body}
      </p>
    </div>);

}

/* ---------- simple layout (Del Campo) ---------- */

function SimpleBody({ d }) {
  const o = d.objetivo;
  const isStr = typeof o === "string";
  return (
    <>
      <div className="max-w-3xl mb-12 md:mb-16">
        <div className="text-[10px] uppercase tracking-[0.3em] text-muted mb-5 flex items-center gap-3">
          <span className="w-8 h-px bg-stroke" />
          Objetivo
        </div>
        {isStr
          ? <p className="text-xl md:text-3xl font-display italic text-text-primary/90 leading-[1.3] tracking-tight text-pretty">{o}</p>
          : <>
              <p className="text-sm md:text-base text-muted leading-relaxed mb-5">{o.desc}</p>
              <p className="text-xl md:text-3xl font-display italic text-text-primary/90 leading-[1.3] tracking-tight text-pretty">{o.text}</p>
            </>
        }
      </div>
      <div className="space-y-5 md:space-y-7">
        {d.blocks.map((b, i) => {
          if (b.type === "image") return <ArticleFigure key={i} src={b.src} alt={b.alt} />;
          if (b.type === "images-grid") return (
            <div key={i} className="grid grid-cols-1 sm:grid-cols-3 gap-4 md:gap-5">
              {b.images.map((img, j) =>
                <figure key={j} className="rounded-2xl border border-stroke overflow-hidden bg-surface m-0">
                  <img src={img.src} alt={img.alt} className="block w-full h-auto" draggable="false" />
                </figure>
              )}
            </div>
          );
          return <RetoResult key={i} kind={b.type} body={b.body} />;
        })}
      </div>
    </>
  );
}

/* ---------- gallery layout (Trident X) ---------- */

function GalleryBody({ d }) {
  return (
    <>
      <div className="flex flex-col md:flex-row gap-4 md:gap-5 items-start">
        <figure className="w-full md:w-[58%] rounded-2xl border border-stroke overflow-hidden bg-surface m-0">
          <img src={d.hero} alt="Key visual — landing Trident X" className="block w-full h-auto" draggable="false" />
        </figure>
        <div className="w-full md:w-[42%] flex flex-col gap-4 md:gap-5">
          <figure className="rounded-2xl border border-stroke overflow-hidden bg-surface m-0">
            <img src={d.form} alt="Pantalla de registro" className="block w-full h-auto" draggable="false" />
          </figure>
          <figure className="rounded-2xl border border-stroke overflow-hidden bg-surface m-0">
            <img src={d.code} alt="Validación de código" className="block w-full h-auto" draggable="false" />
          </figure>
        </div>
      </div>
      <figure className="mt-4 md:mt-5 rounded-2xl border border-stroke overflow-hidden bg-surface m-0">
        <img src={d.reward} alt="Pantalla de recompensas" className="block w-full h-auto" draggable="false" />
      </figure>
    </>);

}

/* ---------- tabbed layout (Matchred) ---------- */

function TabbedBody({ d }) {
  const [tab, setTab] = React.useState(0);
  const o = d.objetivo;
  const active = d.tabs[tab];

  return (
    <>
      {/* Objetivo (structured) */}
      <div className="max-w-3xl mb-10 md:mb-14">
        <div className="text-[10px] uppercase tracking-[0.3em] text-muted mb-5 flex items-center gap-3">
          <span className="w-8 h-px bg-stroke" />
          Objetivo
        </div>
        <p className="text-xl md:text-3xl font-display italic text-text-primary/90 leading-[1.3] tracking-tight text-pretty">
          {o.lead}
        </p>
        {o.list && o.list.length > 0 &&
          <ul className="mt-6 space-y-3">
            {o.list.map((item, i) =>
            <li key={i} className="flex gap-4 text-sm md:text-base text-text-primary/75 leading-relaxed">
                <span className="font-mono text-xs text-muted shrink-0 pt-1">{String(i + 1).padStart(2, "0")}</span>
                <span>{item}</span>
              </li>
            )}
          </ul>
        }
        {o.close && <p className="mt-6 text-sm md:text-base text-muted leading-relaxed">{o.close}</p>}
      </div>

      {/* Tabs */}
      <div role="tablist" className="sticky top-[57px] z-10 -mx-6 md:-mx-12 lg:-mx-16 px-6 md:px-12 lg:px-16 py-3 bg-bg/90 backdrop-blur-md border-y border-stroke flex flex-wrap gap-2">
        {d.tabs.map((t, i) => {
          const on = i === tab;
          return (
            <button
              key={t.id}
              role="tab"
              aria-selected={on}
              onClick={() => setTab(i)}
              className={`relative rounded-full text-xs md:text-sm px-4 md:px-5 py-2.5 transition-all ${on ? "text-bg" : "text-muted hover:text-text-primary border border-stroke"}`}>
              {on && <span className="absolute inset-0 rounded-full accent-gradient" />}
              <span className="relative inline-flex items-center gap-2">
                <span className="font-mono text-[10px] opacity-70">{String(i + 1).padStart(2, "0")}</span>
                {t.label}
              </span>
            </button>);

        })}
      </div>

      {/* Tab panel */}
      <div
        key={active.id}
        role="tabpanel"
        className="mt-8 md:mt-10 space-y-5 md:space-y-7"
        style={{ animation: "role-fade-in 0.4s ease-out" }}>
        {active.blocks.map((b, i) =>
        b.type === "image" ?
        <ArticleFigure key={i} src={b.src} alt={b.alt} /> :
        <RetoResult key={i} kind={b.type} body={b.body} />
        )}
      </div>
    </>);

}

/* ---------- shell ---------- */

function StudyArticle() {
  const [slug, setSlug] = React.useState(null);

  React.useEffect(() => {
    const handler = (e) => setSlug(e.detail || null);
    window.addEventListener("om:openStudy", handler);
    return () => window.removeEventListener("om:openStudy", handler);
  }, []);

  React.useEffect(() => {
    if (slug) {
      document.body.style.overflow = "hidden";
      const onKey = (e) => e.key === "Escape" && setSlug(null);
      window.addEventListener("keydown", onKey);
      return () => {
        document.body.style.overflow = "";
        window.removeEventListener("keydown", onKey);
      };
    }
  }, [slug]);

  if (!slug || !STUDY_DATA[slug]) return null;
  const d = STUDY_DATA[slug];
  const close = () => setSlug(null);
  const tabbed = d.layout === "tabbed";
  const simple = d.layout === "simple";

  return (
    <div
      className="fixed inset-0 z-[100] flex items-stretch md:items-center justify-center p-0 md:p-6"
      style={{ animation: "role-fade-in 0.3s ease-out" }}>

      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/80 backdrop-blur-md" onClick={close} />

      {/* Panel */}
      <div className="relative w-full max-w-[1080px] max-h-[100vh] md:max-h-[90vh] overflow-y-auto md:rounded-3xl border border-stroke bg-bg">
        <div className={`absolute inset-x-0 top-0 h-44 bg-gradient-to-b ${d.accent || "from-red-600/20"} to-transparent pointer-events-none`} />

        {/* Top bar — breadcrumb + Regresar */}
        <div className="sticky top-0 z-20 flex items-center justify-between gap-4 px-6 md:px-12 py-4 bg-bg/85 backdrop-blur-md border-b border-stroke">
          <nav className="flex items-center gap-2 text-[10px] md:text-xs uppercase tracking-[0.25em] text-muted min-w-0">
            <button onClick={close} className="hover:text-text-primary transition-colors shrink-0">Inicio</button>
            <span className="text-stroke">/</span>
            <span className="text-text-primary truncate">{d.crumb}</span>
          </nav>
          <button
            onClick={close}
            className="group inline-flex items-center gap-2 rounded-full border border-stroke bg-surface px-4 py-2 text-xs text-text-primary hover:border-text-primary/40 transition-colors shrink-0">
            <span className="rotate-180 inline-flex"><IconArrowRight size={13} /></span>
            Regresar
          </button>
        </div>

        <div className="relative px-6 md:px-12 lg:px-16 pt-10 md:pt-12 pb-14">
          {/* Identity */}
          <div className="flex items-center gap-4 mb-12">
            <div className="w-14 h-14 md:w-16 md:h-16 rounded-full border border-stroke bg-surface flex items-center justify-center shrink-0">
              <span className="font-display italic text-xl md:text-2xl text-text-primary leading-none">{d.badge || "TX"}</span>
            </div>
            <div>
              <h2 className="text-2xl md:text-4xl font-display tracking-tight text-text-primary leading-none">
                {d.name}
              </h2>
              <p className="mt-1.5 text-[10px] md:text-xs uppercase tracking-[0.3em] text-muted">{d.role}</p>
            </div>
          </div>

          {/* Objetivo (gallery layout keeps it inline; tabbed/simple render their own) */}
          {!tabbed && !simple &&
          <div className="max-w-3xl mb-12 md:mb-16">
              <div className="text-[10px] uppercase tracking-[0.3em] text-muted mb-5 flex items-center gap-3">
                <span className="w-8 h-px bg-stroke" />
                Objetivo
              </div>
              <p className="text-xl md:text-3xl font-display italic text-text-primary/90 leading-[1.3] tracking-tight text-pretty">
                {d.objetivo}
              </p>
            </div>
          }

          {/* Body */}
          {tabbed ? <TabbedBody d={d} /> : simple ? <SimpleBody d={d} /> : <GalleryBody d={d} />}

          {/* Footer CTA */}
          <div className="mt-12 md:mt-16 flex flex-wrap items-center gap-4 pt-8 border-t border-stroke">
            <button
              onClick={() => {close();setTimeout(() => window.scrollToSection("contacto"), 300);}}
              className="relative group rounded-full">
              <span className="absolute -inset-[2px] rounded-full accent-gradient" />
              <span className="relative inline-flex items-center gap-2 rounded-full bg-bg text-text-primary text-sm px-6 py-3.5 font-medium">
                Hablemos de tu proyecto
                <IconArrowUpRight size={14} />
              </span>
            </button>
            <button onClick={close} className="text-sm text-muted hover:text-text-primary transition-colors">
              Regresar
            </button>
          </div>
        </div>
      </div>
    </div>);

}

window.StudyArticle = StudyArticle;
window.STUDY_DATA = STUDY_DATA;

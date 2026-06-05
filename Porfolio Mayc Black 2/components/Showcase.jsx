// Showcase — horizontal-scroll "Casos de estudio" gallery.
// Blog-entry style cards built from real project mockups.
// Animation: rico.supply "stack" flavor — image parallax inside each frame +
// center-weighted scale/opacity as cards travel through the rail, with a
// staggered reveal on first view. Plus a clear horizontal-scroll indicator
// (progress bar, arrow controls, drag-to-scroll, animated hint).

function ShowcaseCard({ project, cardRef }) {
  return (
    <article
      ref={cardRef}
      data-screen-label={`Caso ${project.idx}`}
      onClick={() => window.openStudyArticle(project.slug)}
      tabIndex={0}
      role="link"
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          window.openStudyArticle(project.slug);
        }
      }}
      className="study-card group relative shrink-0 snap-center w-[78vw] sm:w-[420px] lg:w-[440px] rounded-3xl border border-stroke bg-surface overflow-hidden cursor-pointer select-none outline-none">

      {/* Image header */}
      <div className="relative overflow-hidden aspect-[16/10]" style={{ background: project.frameBg }}>
        <div className="study-parallax absolute inset-0 will-change-transform">
          <img
            src={project.img}
            alt={project.title}
            draggable="false"
            className={`absolute inset-0 w-full h-full ${project.fit === "contain" ? "object-contain p-6" : "object-cover"} scale-[1.14] transition-transform duration-700 ease-out group-hover:scale-[1.2]`} />
        </div>

        {/* Halftone texture to match house style */}
        <div className="absolute inset-0 halftone pointer-events-none" />

        {/* Top index marker */}
        <div className="absolute top-4 left-4 z-10 flex items-center gap-2 text-[10px] uppercase tracking-[0.25em] text-white/85">
          <span className="font-mono bg-black/40 backdrop-blur-md border border-white/10 rounded-full px-2.5 py-1">{project.idx}</span>
        </div>

        {/* Category chip */}
        <div className="absolute top-4 right-4 z-10">
          <span className="text-[10px] uppercase tracking-[0.2em] text-white/90 bg-black/40 backdrop-blur-md border border-white/10 rounded-full px-2.5 py-1">
            {project.category}
          </span>
        </div>

        {/* Bottom fade for legibility against any mockup */}
        <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-surface/90 to-transparent pointer-events-none" />
      </div>

      {/* Body — blog entry */}
      <div className="relative p-6 md:p-7">
        <h3 className="text-2xl md:text-[28px] font-display italic text-text-primary leading-[1.12] tracking-tight max-w-[20ch]">
          {project.title}
        </h3>

        <div className="mt-5 pt-5 border-t border-stroke flex items-center justify-between">
          <span className="text-[10px] uppercase tracking-[0.25em] text-muted">{project.kind}</span>
          <span className="inline-flex items-center gap-2 text-xs text-muted group-hover:text-text-primary transition-colors">
            Leer caso
            <span className="w-8 h-8 rounded-full border border-stroke flex items-center justify-center group-hover:border-text-primary/40 group-hover:bg-text-primary group-hover:text-bg transition-all">
              <IconArrowUpRight size={13} />
            </span>
          </span>
        </div>
      </div>
    </article>);

}

function Showcase() {
  const railRef = React.useRef(null);
  const cardRefs = React.useRef([]);
  const startedRef = React.useRef(false);
  const [progress, setProgress] = React.useState(0);
  const [atStart, setAtStart] = React.useState(true);
  const [atEnd, setAtEnd] = React.useState(false);
  const [toast, setToast] = React.useState(null);

  // Open the deep article when content exists; otherwise confirm it's coming.
  React.useEffect(() => {
    window.openStudyArticle = function (slug) {
      if (window.STUDY_DATA && window.STUDY_DATA[slug]) {
        window.dispatchEvent(new CustomEvent("om:openStudy", { detail: slug }));
        return;
      }
      setToast(slug);
      clearTimeout(window.__studyToast);
      window.__studyToast = setTimeout(() => setToast(null), 2600);
    };
  }, []);

  const projects = [
  {
    idx: "01", slug: "trident-x",
    img: "uploads/Mockup_Landing_PC 1.png",
    title: "Landing campaña Trident X",
    category: "Landing", kind: "Diseño · Campaña",
    fit: "contain",
    frameBg: "radial-gradient(120% 120% at 50% 0%, #2a0d0d 0%, #120606 55%, #080404 100%)"
  },
  {
    idx: "02", slug: "plataformas-deportivas",
    img: "uploads/Rectangle 5.png",
    title: "Rediseño plataformas deportivas (España)",
    category: "UX/UI App", kind: "Producto · Mobile",
    fit: "cover", frameBg: "#0c0c0c"
  },
  {
    idx: "03", slug: "del-campo",
    img: "uploads/Rectangle 5-1.png",
    title: "Diseño producto (app) del campo",
    category: "UX/UI App", kind: "Producto · E-commerce",
    fit: "cover", frameBg: "#b6abd0"
  },
  {
    idx: "04", slug: "bmi-salud",
    img: "uploads/Rectangle 5-2.png",
    title: "Rediseño Web BMI (Sector salud)",
    category: "Web", kind: "Producto · Salud",
    fit: "cover", frameBg: "#1b1d34"
  },
  {
    idx: "05", slug: "alcolirykoz",
    img: "uploads/Rectangle 5-3.png",
    title: "Web/App Alcolirykoz",
    category: "Web · App", kind: "Marca · Música",
    fit: "cover", frameBg: "#cfcfcf"
  },
  {
    idx: "06", slug: "redf7",
    img: "uploads/Rectangle 5-5.png",
    title: "Rediseño web RedF7",
    category: "Web", kind: "Producto · Deporte",
    fit: "cover", frameBg: "#0a0a0a"
  }];


  // Parallax + center-weighted scale on horizontal scroll
  const update = React.useCallback(() => {
    const rail = railRef.current;
    if (!rail) return;
    const max = rail.scrollWidth - rail.clientWidth;
    setProgress(max > 0 ? rail.scrollLeft / max : 0);
    setAtStart(rail.scrollLeft <= 2);
    setAtEnd(rail.scrollLeft >= max - 2);

    const center = rail.scrollLeft + rail.clientWidth / 2;
    cardRefs.current.forEach((card) => {
      if (!card) return;
      const cardCenter = card.offsetLeft + card.offsetWidth / 2;
      const off = Math.max(-1, Math.min(1, (cardCenter - center) / rail.clientWidth));
      const par = card.querySelector(".study-parallax");
      if (par) par.style.transform = `translateX(${-off * 26}px)`;
      // Card scale/opacity is owned by CSS during the entrance reveal;
      // JS only takes over once the stagger has finished.
      if (startedRef.current) {
        const dist = Math.abs(off);
        card.style.transform = `scale(${1 - dist * 0.05})`;
        card.style.opacity = `${1 - dist * 0.28}`;
      }
    });
  }, []);

  React.useEffect(() => {
    const rail = railRef.current;
    if (!rail) return;
    let raf = null;
    const onScroll = () => {
      if (raf) return;
      raf = requestAnimationFrame(() => { update(); raf = null; });
    };
    rail.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", update);
    update();
    return () => {
      rail.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", update);
    };
  }, [update]);

  // Staggered reveal on first view
  React.useEffect(() => {
    const rail = railRef.current;
    if (!rail) return;
    const obs = new IntersectionObserver(
      (entries) => entries.forEach((e) => {
        if (e.isIntersecting) {
          rail.classList.add("revealed");
          obs.disconnect();
          // Hand parallax over to JS after the staggered entrance settles.
          setTimeout(() => {
            startedRef.current = true;
            cardRefs.current.forEach((c) => { if (c) c.style.transition = "none"; });
            update();
          }, 1350);
        }
      }),
      { threshold: 0.15 }
    );
    obs.observe(rail);
    return () => obs.disconnect();
  }, []);

  // Drag-to-scroll
  React.useEffect(() => {
    const rail = railRef.current;
    if (!rail) return;
    let down = false, startX = 0, startLeft = 0, moved = false;
    const onDown = (e) => {
      down = true; moved = false;
      startX = e.pageX; startLeft = rail.scrollLeft;
      rail.classList.add("dragging");
    };
    const onMove = (e) => {
      if (!down) return;
      const dx = e.pageX - startX;
      if (Math.abs(dx) > 4) moved = true;
      rail.scrollLeft = startLeft - dx;
    };
    const onUp = () => { down = false; rail.classList.remove("dragging"); };
    // Suppress click after a drag so cards don't fire mid-swipe
    const onClickCapture = (e) => { if (moved) { e.preventDefault(); e.stopPropagation(); moved = false; } };
    rail.addEventListener("pointerdown", onDown);
    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp);
    rail.addEventListener("click", onClickCapture, true);
    return () => {
      rail.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
      rail.removeEventListener("click", onClickCapture, true);
    };
  }, []);

  const nudge = (dir) => {
    const rail = railRef.current;
    if (!rail) return;
    const card = cardRefs.current[0];
    const step = card ? card.offsetWidth + 24 : rail.clientWidth * 0.8;
    rail.scrollBy({ left: dir * step, behavior: "smooth" });
  };

  return (
    <section id="casos-estudio" className="relative bg-bg py-16 md:py-28 overflow-hidden">
      <div className="max-w-[1400px] mx-auto px-6 md:px-10 lg:px-16">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-8 mb-10 md:mb-14">
          <div className="max-w-2xl">
            <div className="flex items-center gap-3 mb-6">
              <span className="w-8 h-px bg-stroke" />
              <span className="text-[10px] md:text-xs text-muted uppercase tracking-[0.3em]">
                Trabajo seleccionado
              </span>
            </div>
            <h2 className="text-4xl md:text-6xl lg:text-7xl font-display tracking-tight text-text-primary leading-[1.05]">
              Casos de <em className="font-display italic accent-gradient-text">estudio</em>
            </h2>
            <p className="mt-6 text-sm md:text-base text-muted max-w-md leading-relaxed">
              Una selección de proyectos de impacto. Desplázate en horizontal para explorar — cada caso abre un artículo a fondo.
            </p>
          </div>

          {/* Controls */}
          <div className="hidden md:flex items-center gap-3 self-start md:self-end">
            <button
              onClick={() => nudge(-1)}
              disabled={atStart}
              aria-label="Anterior"
              className="w-12 h-12 rounded-full border border-stroke bg-bg text-text-primary flex items-center justify-center transition-all hover:border-text-primary/40 disabled:opacity-30 disabled:cursor-not-allowed">
              <span className="rotate-180"><IconArrowRight size={16} /></span>
            </button>
            <button
              onClick={() => nudge(1)}
              disabled={atEnd}
              aria-label="Siguiente"
              className="w-12 h-12 rounded-full border border-stroke bg-bg text-text-primary flex items-center justify-center transition-all hover:border-text-primary/40 disabled:opacity-30 disabled:cursor-not-allowed">
              <IconArrowRight size={16} />
            </button>
          </div>
        </div>
      </div>

      {/* Rail — full bleed beyond container, with edge padding to align first card */}
      <div
        ref={railRef}
        className="study-rail no-scrollbar flex gap-5 md:gap-6 overflow-x-auto snap-x snap-mandatory px-6 md:px-10 lg:px-[max(2rem,calc((100vw-1400px)/2+4rem))] pb-4 cursor-grab">
        {projects.map((p, i) =>
        <ShowcaseCard key={p.slug} project={p} cardRef={(el) => cardRefs.current[i] = el} />
        )}
        {/* Trailing spacer so last card can reach center */}
        <div className="shrink-0 w-4 md:w-10" aria-hidden="true" />
      </div>

      {/* Scroll indicator */}
      <div className="max-w-[1400px] mx-auto px-6 md:px-10 lg:px-16 mt-6 md:mt-8">
        <div className="flex items-center gap-5">
          <div className="relative flex-1 h-px bg-stroke overflow-visible">
            <div
              className="absolute top-1/2 -translate-y-1/2 left-0 h-[3px] rounded-full accent-gradient transition-[width] duration-150 ease-out"
              style={{ width: `${Math.max(8, progress * 100)}%` }} />
          </div>
          <div className="flex items-center gap-3 shrink-0">
            <span className="text-[10px] uppercase tracking-[0.25em] text-muted tabular-nums">
              {String(Math.round(progress * (projects.length - 1)) + 1).padStart(2, "0")} / {String(projects.length).padStart(2, "0")}
            </span>
            <span className="study-hint inline-flex items-center gap-1.5 text-[10px] uppercase tracking-[0.25em] text-muted">
              Arrastra
              <span className="study-hint-arrow"><IconArrowRight size={13} /></span>
            </span>
          </div>
        </div>
      </div>

      {/* Toast — placeholder until article copy is delivered */}
      <div
        className={`fixed bottom-6 left-1/2 -translate-x-1/2 z-[90] transition-all duration-300 ${toast ? "opacity-100 translate-y-0" : "opacity-0 translate-y-3 pointer-events-none"}`}>
        <div className="flex items-center gap-3 rounded-full border border-stroke bg-surface/90 backdrop-blur-md px-5 py-3 text-sm text-text-primary shadow-2xl">
          <span className="w-2 h-2 rounded-full accent-gradient" />
          Artículo en preparación — disponible pronto
        </div>
      </div>
    </section>);

}

window.Showcase = Showcase;

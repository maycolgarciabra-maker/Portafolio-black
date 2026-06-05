// Hero — HLS video bg + centered content + GSAP entry

function Hero() {
  const videoRef = React.useRef(null);
  const nameRef = React.useRef(null);
  const blurRefs = React.useRef([]);
  const [roleIdx, setRoleIdx] = React.useState(0);
  const roles = ["Diseñador", "Estratega", "Arquitecto", "Creador"];

  React.useEffect(() => {
    const id = setInterval(() => setRoleIdx((i) => (i + 1) % roles.length), 2000);
    return () => clearInterval(id);
  }, []);

  // HLS
  React.useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    const src = "https://stream.mux.com/Aa02T7oM1wH5Mk5EEVDYhbZ1ChcdhRsS2m1NYyx4Ua1g.m3u8";
    if (window.Hls && window.Hls.isSupported()) {
      const hls = new window.Hls();
      hls.loadSource(src);
      hls.attachMedia(video);
      return () => hls.destroy();
    } else if (video.canPlayType("application/vnd.apple.mpegurl")) {
      video.src = src;
    }
  }, []);

  // GSAP entry
  React.useEffect(() => {
    if (!window.gsap) return;
    const tl = window.gsap.timeline({ defaults: { ease: "power3.out" } });
    tl.fromTo(
      nameRef.current,
      { opacity: 0, y: 50 },
      { opacity: 1, y: 0, duration: 1.2, delay: 0.1 }
    );
    tl.fromTo(
      blurRefs.current.filter(Boolean),
      { opacity: 0, filter: "blur(10px)", y: 20 },
      { opacity: 1, filter: "blur(0px)", y: 0, duration: 1, stagger: 0.1 },
      "-=0.8"
    );
  }, []);

  const setBlur = (i) => (el) => { blurRefs.current[i] = el; };

  return (
    <section id="inicio" className="relative min-h-screen w-full overflow-hidden">
      {/* Video bg */}
      <div className="absolute inset-0">
        <video
          ref={videoRef}
          autoPlay
          muted
          loop
          playsInline
          className="absolute left-1/2 top-1/2 min-w-full min-h-full w-auto h-auto object-cover -translate-x-1/2 -translate-y-1/2"
        />
        <div className="absolute inset-0 bg-black/40" />
        <div className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-bg to-transparent" />
        <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-bg/60 to-transparent" />
      </div>

      {/* Content */}
      <div className="relative z-10 min-h-screen flex flex-col items-center justify-center text-center px-6 pt-32 pb-32">
        <p ref={setBlur(0)} className="text-[10px] md:text-xs text-muted uppercase tracking-[0.3em] mb-8">
          <span className="inline-block w-6 h-px bg-muted/50 align-middle mr-3" />
          AI UX Architect · '26
          <span className="inline-block w-6 h-px bg-muted/50 align-middle ml-3" />
        </p>

        <h1
          ref={nameRef}
          className="text-6xl md:text-8xl lg:text-[10rem] font-display italic leading-[0.9] tracking-tight text-text-primary mb-6"
        >
          Maycol Garcia
        </h1>

        <p ref={setBlur(1)} className="text-base md:text-xl text-text-primary/80 mb-3">
          Un{" "}
          <span
            key={roleIdx}
            className="font-display italic text-text-primary animate-role-fade-in inline-block min-w-[7ch] text-left"
            style={{ background: "linear-gradient(90deg, #cfe0f0 0%, #89AACC 100%)", WebkitBackgroundClip: "text", backgroundClip: "text", color: "transparent" }}
          >
            {roles[roleIdx]}
          </span>{" "}
          viviendo en Bogotá.
        </p>

        <p ref={setBlur(2)} className="text-sm md:text-base text-muted max-w-md mb-12 leading-relaxed">
          Experto en UX y automatización con IA. Ayudo a empresas a reducir costos y aumentar ganancias sin complicaciones.
        </p>

        <div ref={setBlur(3)} className="inline-flex flex-wrap items-center justify-center gap-4">
          <button onClick={() => window.scrollToSection("casos")} className="relative group rounded-full transition-transform hover:scale-105">
            <span className="absolute -inset-[2px] rounded-full accent-gradient opacity-0 group-hover:opacity-100 transition-opacity" />
            <span className="relative inline-flex items-center gap-2 rounded-full bg-text-primary text-bg group-hover:bg-bg group-hover:text-text-primary text-sm px-7 py-3.5 transition-colors font-medium">
              Ver casos
              <IconArrowRight size={14} />
            </span>
          </button>

          <button onClick={() => window.scrollToSection("contacto")} className="relative group rounded-full transition-transform hover:scale-105">
            <span className="absolute -inset-[2px] rounded-full accent-gradient opacity-0 group-hover:opacity-100 transition-opacity" />
            <span className="relative inline-flex items-center gap-2 rounded-full border-2 border-stroke group-hover:border-transparent bg-bg text-text-primary text-sm px-7 py-3.5 transition-colors">
              Hablemos
              <IconArrowUpRight size={14} />
            </span>
          </button>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-3">
        <span className="text-[10px] text-muted uppercase tracking-[0.3em]">Scroll</span>
        <div className="w-px h-10 bg-stroke/70 relative overflow-hidden">
          <div className="absolute inset-x-0 top-0 h-1/3 accent-gradient animate-scroll-down" />
        </div>
      </div>

      {/* Side metadata */}
      <div className="hidden lg:flex absolute left-10 top-1/2 -translate-y-1/2 z-10 flex-col items-start gap-2 text-[10px] text-muted uppercase tracking-[0.3em]">
        <span>04+ años</span>
        <span className="w-px h-8 bg-stroke/70 ml-2" />
        <span>15+ proyectos</span>
      </div>
      <div className="hidden lg:flex absolute right-10 top-1/2 -translate-y-1/2 z-10 flex-col items-end gap-2 text-[10px] text-muted uppercase tracking-[0.3em]">
        <span>Homecenter</span>
        <span>Claro</span>
        <span>EPM</span>
      </div>
    </section>
  );
}

window.Hero = Hero;

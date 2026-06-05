// Footer — flipped HLS background, marquee, form, contact, social

function Marquee({ text, repeats = 10 }) {
  const ref = React.useRef(null);
  React.useEffect(() => {
    if (!window.gsap || !ref.current) return;
    const anim = window.gsap.to(ref.current, {
      xPercent: -50,
      duration: 40,
      ease: "none",
      repeat: -1
    });
    return () => anim.kill();
  }, []);
  const items = Array.from({ length: repeats }).map((_, i) =>
  <span key={i} className="inline-flex items-center gap-6 mr-6 whitespace-nowrap">
      {text}
      <span className="text-muted/40 text-2xl">✦</span>
    </span>
  );
  return (
    <div className="overflow-hidden">
      <div ref={ref} className="flex w-max">
        <div className="flex">{items}</div>
        <div className="flex">{items}</div>
      </div>
    </div>);

}

function ContactForm() {
  const [sent, setSent] = React.useState(false);
  const [form, setForm] = React.useState({ name: "", email: "", message: "" });

  const update = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const submit = (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) return;
    setSent(true);
    setTimeout(() => setSent(false), 5000);
    setForm({ name: "", email: "", message: "" });
  };

  return (
    <form onSubmit={submit} className="space-y-4 w-full max-w-full">
      <div className="grid sm:grid-cols-2 gap-3 sm:gap-4">
        <input
          value={form.name}
          onChange={update("name")}
          placeholder="Tu nombre"
          className="w-full min-w-0 bg-surface/60 border border-stroke rounded-2xl px-4 sm:px-5 py-3.5 sm:py-4 text-sm text-text-primary placeholder:text-muted focus:border-[#4E85BF] focus:outline-none transition-colors" />
        
        <input
          value={form.email}
          onChange={update("email")}
          type="email"
          placeholder="tu@empresa.com"
          className="w-full min-w-0 bg-surface/60 border border-stroke rounded-2xl px-4 sm:px-5 py-3.5 sm:py-4 text-sm text-text-primary placeholder:text-muted focus:border-[#4E85BF] focus:outline-none transition-colors" />
        
      </div>
      <textarea
        value={form.message}
        onChange={update("message")}
        placeholder="Cuéntame qué reto tienes..."
        rows={4}
        className="w-full min-w-0 bg-surface/60 border border-stroke rounded-2xl px-4 sm:px-5 py-3.5 sm:py-4 text-sm text-text-primary placeholder:text-muted focus:border-[#4E85BF] focus:outline-none transition-colors resize-none" />
      

      <div className="flex items-center gap-4 flex-wrap">
        <button
          type="submit"
          className="relative group rounded-full transition-transform hover:scale-105">
          
          <span className="absolute -inset-[2px] rounded-full accent-gradient" />
          <span className="relative inline-flex items-center gap-2 rounded-full bg-bg text-text-primary text-sm px-7 py-3.5 font-medium">
            Enviar mensaje
            <IconArrowRight size={14} />
          </span>
        </button>

        {sent &&
        <div className="inline-flex items-center gap-2 text-sm text-emerald-400" style={{ animation: "role-fade-in 0.4s ease-out" }}>
            <IconCheck size={16} />
            Mensaje enviado — Te respondo antes de 24 horas.
          </div>
        }
      </div>
    </form>);

}

function Footer() {
  const videoRef = React.useRef(null);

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

  return (
    <footer id="contacto" className="relative bg-bg pt-16 md:pt-24 pb-8 md:pb-12 overflow-hidden">
      {/* Flipped video bg */}
      <div className="absolute inset-0">
        <video
          ref={videoRef}
          autoPlay
          muted
          loop
          playsInline
          className="absolute left-1/2 top-1/2 min-w-full min-h-full w-auto h-auto object-cover -translate-x-1/2 -translate-y-1/2"
          style={{ transform: "translate(-50%, -50%) scaleY(-1)" }} />
        
        <div className="absolute inset-0 bg-black/70" />
        <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-bg to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-bg to-transparent" />
      </div>

      <div className="relative z-10 max-w-[1400px] mx-auto px-6 md:px-10 lg:px-16">
        {/* Marquee */}
        <div className="py-10 md:py-16 border-y border-stroke">
          <div className="text-6xl md:text-8xl lg:text-9xl font-display italic text-text-primary leading-none">
            <Marquee text="Construyamos algo que convierta" />
          </div>
        </div>

        {/* Main CTA */}
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 py-14 md:py-20">
          <div>
            <div className="flex items-center gap-3 mb-6">
              <span className="w-8 h-px bg-stroke" />
              <span className="text-[10px] md:text-xs text-muted uppercase tracking-[0.3em]">
                Contacto
              </span>
            </div>
            <h3 className="text-4xl md:text-5xl lg:text-6xl font-display tracking-tight text-text-primary leading-[1.05] mb-8">
              ¿Listo para <em className="italic accent-gradient-text">convertir más</em> con menos fricción?
            </h3>

            <div className="flex flex-wrap gap-3">
              <a
                href="mailto:maycolgarciabra@gmail.com"
                className="relative group rounded-full inline-flex transition-transform hover:scale-105">

                <span className="absolute -inset-[2px] rounded-full accent-gradient opacity-0 group-hover:opacity-100 transition-opacity" />
                <span className="relative inline-flex items-center gap-2 rounded-full border border-stroke bg-surface/60 backdrop-blur-md text-text-primary text-sm px-6 py-4 group-hover:border-transparent transition-colors">
                  <IconMail size={16} />
                  maycolgarciabra@gmail.com
                  <IconArrowUpRight size={14} className="ml-2" />
                </span>
              </a>

              <a
                href="https://wa.me/573123743337"
                target="_blank"
                rel="noopener noreferrer"
                className="relative group rounded-full inline-flex transition-transform hover:scale-105">

                <span className="absolute -inset-[2px] rounded-full accent-gradient opacity-0 group-hover:opacity-100 transition-opacity" />
                <span className="relative inline-flex items-center gap-2 rounded-full border border-stroke bg-surface/60 backdrop-blur-md text-text-primary text-sm px-6 py-4 group-hover:border-transparent transition-colors">
                  <IconWhatsApp size={16} />
                  +57 3123743337
                  <IconArrowUpRight size={14} className="ml-2" />
                </span>
              </a>

              <a
                href="https://www.linkedin.com/in/maycolgarcia"
                target="_blank"
                rel="noopener noreferrer"
                className="relative group rounded-full inline-flex transition-transform hover:scale-105">

                <span className="absolute -inset-[2px] rounded-full accent-gradient opacity-0 group-hover:opacity-100 transition-opacity" />
                <span className="relative inline-flex items-center gap-2 rounded-full border border-stroke bg-surface/60 backdrop-blur-md text-text-primary text-sm px-6 py-4 group-hover:border-transparent transition-colors">
                  <IconLinkedIn size={16} />
                  /in/maycolgarcia
                  <IconArrowUpRight size={14} className="ml-2" />
                </span>
              </a>
            </div>
          </div>

          {/* Form */}
          <div className="rounded-3xl border border-stroke bg-surface/60 backdrop-blur-md p-5 sm:p-6 md:p-8 lg:p-10 self-start">
            <h4 className="text-2xl md:text-3xl font-display italic text-text-primary mb-2">
              O déjame un mensaje
            </h4>
            <p className="text-sm text-muted mb-8 leading-relaxed">
              Prefiero WhatsApp, pero si prefieres email, también funciona.
            </p>
            <ContactForm />
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 border-t border-stroke flex flex-col md:flex-row gap-6 items-start md:items-center justify-between">
          {/* Logo + status */}
          <div className="flex items-center gap-5">
            <div className="relative w-9 h-9 rounded-full flex items-center justify-center">
              <span className="absolute inset-0 rounded-full accent-gradient" />
              <span className="absolute inset-[2px] rounded-full bg-bg flex items-center justify-center">
                <span className="font-display italic text-[13px] text-text-primary">MG</span>
              </span>
            </div>
            <div className="flex items-center gap-2 text-xs text-muted">
              <span className="relative flex h-1.5 w-1.5">
                <span className="absolute inset-0 rounded-full bg-emerald-400 animate-ping opacity-60" />
                <span className="relative rounded-full h-1.5 w-1.5 bg-emerald-400" />
              </span>
              Disponible para proyectos
            </div>
          </div>

          {/* Social */}
          <div className="flex items-center gap-2">
            {[
            { Icon: IconX, label: "X", href: "https://x.com/maycolgarcia" },
            { Icon: IconLinkedIn, label: "LinkedIn", href: "https://www.linkedin.com/in/maycolgarcia" },
            { Icon: IconWhatsApp, label: "WhatsApp", href: "https://wa.me/573123743337" },
            { Icon: IconMail, label: "Email", href: "mailto:maycolgarciabra@gmail.com" }].
            map(({ Icon, label, href }) =>
            <a
              key={label}
              href={href}
              target={href.startsWith("http") ? "_blank" : undefined}
              rel="noopener noreferrer"
              aria-label={label}
              className="w-10 h-10 rounded-full border border-stroke flex items-center justify-center text-muted hover:text-text-primary hover:border-text-primary/40 transition-colors">
              
                <Icon size={14} />
              </a>
            )}
          </div>

          {/* Copyright */}
          <div className="text-[11px] text-muted">
            © 2026 Maycol Garcia Bravo — Bogotá, Colombia
          </div>
        </div>
      </div>
    </footer>);

}

window.Footer = Footer;
// Navbar — fixed top, pill style with logo + nav + CTA

function Navbar({ active, onNav }) {
  const [scrolled, setScrolled] = React.useState(false);
  React.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 100);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const links = [
    { id: "inicio", label: "Inicio" },
    { id: "casos", label: "Casos" },
    { id: "servicios", label: "Servicios" },
    { id: "blog", label: "Blog" },
  ];

  return (
    <div className="fixed top-0 left-0 right-0 z-50 flex justify-center pt-4 md:pt-6 px-4 pointer-events-none">
      <nav
        className={`pointer-events-auto inline-flex items-center rounded-full backdrop-blur-xl border border-white/10 bg-surface/80 px-2 py-2 transition-shadow duration-300 ${
          scrolled ? "shadow-2xl shadow-black/40" : ""
        }`}
      >
        {/* Logo */}
        <button
          onClick={() => onNav?.("inicio")}
          className="relative w-9 h-9 rounded-full flex items-center justify-center group transition-transform hover:scale-110"
          aria-label="Maycol Garcia"
        >
          <span className="absolute inset-0 rounded-full accent-gradient" />
          <span className="absolute inset-[2px] rounded-full bg-bg flex items-center justify-center">
            <span className="font-display italic text-[13px] text-text-primary">MG</span>
          </span>
        </button>

        {/* Divider */}
        <span className="hidden sm:block w-px h-5 bg-stroke mx-2" />

        {/* Links */}
        <div className="flex items-center gap-0.5">
          {links.map((l) => {
            const isActive = active === l.id;
            return (
              <button
                key={l.id}
                onClick={() => onNav?.(l.id)}
                className={`text-xs sm:text-sm rounded-full px-3 sm:px-4 py-1.5 sm:py-2 transition-colors ${
                  isActive
                    ? "text-text-primary bg-stroke/70"
                    : "text-muted hover:text-text-primary hover:bg-stroke/50"
                }`}
              >
                {l.label}
              </button>
            );
          })}
        </div>

        {/* Divider */}
        <span className="hidden sm:block w-px h-5 bg-stroke mx-2" />

        {/* CTA */}
        <button
          onClick={() => onNav?.("contacto")}
          className="relative group rounded-full"
        >
          <span className="absolute -inset-[2px] rounded-full accent-gradient opacity-0 group-hover:opacity-100 transition-opacity" />
          <span className="relative inline-flex items-center gap-1.5 bg-surface rounded-full px-3 sm:px-4 py-1.5 sm:py-2 text-xs sm:text-sm text-text-primary backdrop-blur-md">
            Hablemos
            <span className="text-[11px]">↗</span>
          </span>
        </button>
      </nav>
    </div>
  );
}

window.Navbar = Navbar;

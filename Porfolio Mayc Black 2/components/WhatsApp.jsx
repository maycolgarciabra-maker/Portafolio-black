// Floating WhatsApp CTA button

function WhatsAppButton() {
  const [show, setShow] = React.useState(false);
  const [hovered, setHovered] = React.useState(false);

  React.useEffect(() => {
    const t = setTimeout(() => setShow(true), 1800);
    return () => clearTimeout(t);
  }, []);

  return (
    <div
      className={`fixed bottom-6 right-6 z-40 transition-all duration-500 ${
        show ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
      }`}
    >
      {/* Tooltip */}
      <div
        className={`absolute right-full mr-3 top-1/2 -translate-y-1/2 whitespace-nowrap rounded-full border border-stroke bg-surface/90 backdrop-blur-md text-xs text-text-primary px-4 py-2 transition-all ${
          hovered ? "opacity-100 translate-x-0" : "opacity-0 translate-x-2 pointer-events-none"
        }`}
      >
        Escríbeme directo — sin formularios
        <span className="absolute right-[-5px] top-1/2 -translate-y-1/2 w-2.5 h-2.5 bg-surface border-r border-t border-stroke rotate-45" />
      </div>

      <a
        href="https://wa.me/573123743337?text=Hola%20Maycol%2C%20me%20interesa%20hablar%20de%20un%20proyecto."
        target="_blank"
        rel="noopener noreferrer"
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        className="relative group inline-flex rounded-full"
      >
        <span className="absolute -inset-[2px] rounded-full accent-gradient opacity-0 group-hover:opacity-100 transition-opacity" />
        <span className="relative inline-flex items-center gap-2.5 bg-surface border border-stroke text-text-primary text-sm px-5 py-3.5 rounded-full backdrop-blur-md shadow-xl shadow-black/30 group-hover:border-transparent transition-colors">
          <span className="w-7 h-7 rounded-full bg-[#25D366] flex items-center justify-center text-white">
            <IconWhatsApp size={14} strokeWidth={2} />
          </span>
          Hablemos
        </span>
      </a>
    </div>
  );
}

window.WhatsAppButton = WhatsAppButton;

// LoadingScreen: counter 000→100 in 2700ms, rotating words, progress bar.

function LoadingScreen({ onComplete }) {
  const [count, setCount] = React.useState(0);
  const [wordIdx, setWordIdx] = React.useState(0);
  const words = ["Diseñar", "Crear", "Impactar"];
  const startRef = React.useRef(null);

  React.useEffect(() => {
    let raf;
    const duration = 2700;
    const tick = (t) => {
      if (startRef.current == null) startRef.current = t;
      const elapsed = t - startRef.current;
      const pct = Math.min(100, Math.floor((elapsed / duration) * 100));
      setCount(pct);
      if (elapsed < duration) raf = requestAnimationFrame(tick);
      else {
        setCount(100);
        setTimeout(() => onComplete?.(), 400);
      }
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [onComplete]);

  React.useEffect(() => {
    const id = setInterval(() => setWordIdx((i) => (i + 1) % words.length), 900);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="fixed inset-0 z-[9999] bg-bg overflow-hidden">
      {/* Top-left label */}
      <div
        className="absolute top-6 left-6 md:top-10 md:left-10 text-[10px] md:text-xs text-muted uppercase tracking-[0.3em]"
        style={{ animation: "role-fade-in 0.8s ease-out" }}
      >
        <span className="inline-block w-6 h-px bg-stroke align-middle mr-3" />
        Portfolio · '26
      </div>

      {/* Top-right meta */}
      <div className="absolute top-6 right-6 md:top-10 md:right-10 text-[10px] md:text-xs text-muted uppercase tracking-[0.3em] text-right"
           style={{ animation: "role-fade-in 0.8s ease-out 0.1s both" }}>
        Bogotá · Colombia
      </div>

      {/* Center rotating words */}
      <div className="absolute inset-0 flex items-center justify-center px-6">
        <div className="relative h-[1.2em] overflow-hidden text-4xl md:text-6xl lg:text-7xl font-display italic text-text-primary/85 leading-none">
          {words.map((w, i) => {
            const isActive = i === wordIdx;
            const isPrev = i === (wordIdx - 1 + words.length) % words.length;
            return (
              <span
                key={i}
                className="absolute inset-0 flex items-center justify-center transition-all duration-500 ease-out"
                style={{
                  opacity: isActive ? 1 : 0,
                  transform: isActive
                    ? "translateY(0)"
                    : isPrev
                    ? "translateY(-100%)"
                    : "translateY(100%)",
                }}
              >
                {w}.
              </span>
            );
          })}
        </div>
      </div>

      {/* Bottom-right counter */}
      <div
        className="absolute bottom-12 right-6 md:bottom-16 md:right-10 text-6xl md:text-8xl lg:text-9xl font-display text-text-primary tabular-nums leading-none"
        style={{ animation: "role-fade-in 0.8s ease-out 0.2s both" }}
      >
        {String(count).padStart(3, "0")}
      </div>

      {/* Bottom-left status */}
      <div
        className="absolute bottom-14 left-6 md:bottom-20 md:left-10 text-[10px] md:text-xs text-muted uppercase tracking-[0.3em] flex items-center gap-3"
        style={{ animation: "role-fade-in 0.8s ease-out 0.2s both" }}
      >
        <span className="relative flex h-1.5 w-1.5">
          <span className="absolute inset-0 rounded-full bg-emerald-400 animate-ping opacity-60" />
          <span className="relative rounded-full h-1.5 w-1.5 bg-emerald-400" />
        </span>
        Cargando experiencia
      </div>

      {/* Progress bar */}
      <div className="absolute bottom-0 left-0 right-0 h-[3px] bg-stroke/50">
        <div
          className="h-full accent-gradient origin-left"
          style={{
            transform: `scaleX(${count / 100})`,
            boxShadow: "0 0 8px rgba(137,170,204,0.35)",
            transition: "transform 0.1s linear",
          }}
        />
      </div>
    </div>
  );
}

window.LoadingScreen = LoadingScreen;

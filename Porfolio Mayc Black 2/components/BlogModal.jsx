// BlogModal — full article overlay, listens to 'om:openPost' events

const POST_DATA = {
  whatsapp: {
    title: "¿Cómo diseñé un checkout en WhatsApp para que venda 30 mil millones?",
    eyebrow: "Caso de estudio",
    read: "7 min",
    date: "10 abr 2026",
    tags: ["Caso de estudio", "E-commerce", "WhatsApp", "Conversión"],
    excerpt:
      "El e-commerce tradicional obliga a los usuarios a ir donde estás. Aquí cómo rompí ese paradigma.",
    accent: "from-emerald-400/40 to-emerald-700/10",
    body: [
      { type: "p", text: "Cuando Sodimac me planteó el reto de aumentar las ventas digitales sin invertir en pauta paga, la respuesta obvia era \"optimicemos el sitio\". Pero los datos contaban otra historia: el 67% de las consultas comerciales empezaban por WhatsApp y el 80% de ellas nunca llegaban al checkout web." },
      { type: "h", text: "El error de pensar lineal" },
      { type: "p", text: "Durante años el patrón mental fue: WhatsApp es para soporte, el e-commerce es para vender. Esa separación arbitraria fuerza al usuario a salir del canal donde ya está conversando con un asesor para abrir el navegador, buscar el producto, registrarse y diligenciar 8 campos. Cada paso es una invitación a abandonar." },
      { type: "q", text: "El canal donde el usuario ya está, vende más que el canal que lo intenta atraer." },
      { type: "h", text: "Mapeo de la fricción real" },
      { type: "p", text: "Mapeé los 12 puntos donde la conversación se rompía. El más grave no era técnico: era el momento en que el asesor pegaba un link y el cliente desaparecía. La interfaz del checkout web nunca se diseñó para alguien que llega desde una conversación; estaba pensada para una sesión nueva." },
      { type: "h", text: "Diseñar para el canal, no contra él" },
      { type: "p", text: "El rediseño no fue \"meter el sitio dentro de WhatsApp\". Fue diseñar un flujo nativo: selección rápida por mensaje, confirmación visual con cards, pago dentro de la conversación con pasarela embebida y comprobante automático. Cuatro pasos, máximo, todos dentro del mismo hilo." },
      { type: "ul", items: [
        "Cards visuales para seleccionar producto sin salir del chat",
        "Pago integrado con confirmación en menos de 30 segundos",
        "Estado del pedido como mensaje persistente, no como link externo",
        "Asesor humano disponible en cualquier punto del flujo",
      ]},
      { type: "h", text: "Los resultados que importan" },
      { type: "p", text: "El primer mes piloto: conversión 3.2× sobre el checkout web. El tiempo promedio desde primera consulta hasta compra bajó 42%. La proyección anualizada del canal se ubicó en 30 mil millones de pesos en GMV, con un costo de adquisición que prácticamente desaparece porque el usuario llega por inbound." },
      { type: "h", text: "Lo que me llevo" },
      { type: "p", text: "El diseño no es elegir el mejor canal, es eliminar la fricción entre el usuario y la intención. Si tu cliente está en WhatsApp, vende en WhatsApp. Si está en Instagram, vende en Instagram. Forzar la migración a tu canal preferido es un impuesto que pagas en conversión." },
    ],
  },
  automatizar: {
    title: "5 procesos que deberías automatizar ahora mismo",
    eyebrow: "Operaciones",
    read: "5 min",
    date: "22 mar 2026",
    tags: ["Automatización", "Productividad", "ROI"],
    excerpt:
      "Si tu equipo está en tareas repetitivas, están dejando dinero sobre la mesa. Los 5 procesos de mayor impacto.",
    accent: "from-amber-400/40 to-amber-700/10",
    body: [
      { type: "p", text: "La automatización no es reemplazar al equipo; es liberarlo de lo que no aporta. En los últimos 18 meses he visto cinco procesos que aparecen una y otra vez en empresas medianas. Todos tienen ROI claro en menos de 90 días." },
      { type: "h", text: "1. Calificación inicial de leads" },
      { type: "p", text: "Tu equipo comercial gasta entre 30 y 50% de su tiempo en leads que nunca van a cerrar. Un agente conversacional bien diseñado puede calificar por presupuesto, timing y dolor antes de que llegue a una persona. No es un chatbot, es un filtro inteligente." },
      { type: "h", text: "2. Categorización de tickets" },
      { type: "p", text: "El triaje manual de soporte es el clásico cuello de botella. Un modelo entrenado con tus tickets históricos puede asignar el 80% sin tocarlo, y dejar lo ambiguo para humanos. El SLA mejora sin contratar más gente." },
      { type: "h", text: "3. Generación de reportes recurrentes" },
      { type: "p", text: "Si alguien en tu equipo dedica 4 horas al mes a copiar números entre Excel, GA y un PowerPoint para el comité, ese proceso se automatiza en una tarde. Y nadie va a extrañar hacerlo." },
      { type: "h", text: "4. Onboarding de clientes" },
      { type: "p", text: "Envíos de bienvenida, recolección de documentos, agendamiento de primera reunión. Todo orquestado. El humano aparece cuando agrega valor: en la conversación, no en el formulario." },
      { type: "h", text: "5. Seguimiento post-venta" },
      { type: "p", text: "El error más costoso es no volver a hablar con el cliente después de vender. Una secuencia automática a 7, 30 y 90 días genera más renovaciones que cualquier campaña de marketing." },
      { type: "q", text: "Si tu equipo gasta más tiempo operando el sistema que sirviendo al cliente, el sistema está mal diseñado." },
      { type: "h", text: "Por dónde empezar" },
      { type: "p", text: "No automatices todo a la vez. Identifica el proceso con mayor volumen y mayor variabilidad humana baja. Mide tres semanas. Replica. La automatización sostenible se construye en bloques, no en revoluciones." },
    ],
  },
  friccion: {
    title: "Por qué reducir fricción es la estrategia más subestimada",
    eyebrow: "UX Strategy",
    read: "6 min",
    date: "5 mar 2026",
    tags: ["UX Strategy", "Conversión", "Product Design"],
    excerpt:
      "Todos hablan de agregar features. Quitar fricción tiene 3x más impacto en conversión.",
    accent: "from-[#89AACC]/40 to-[#4E85BF]/10",
    body: [
      { type: "p", text: "En las reuniones de producto la conversación siempre va al mismo lado: ¿qué feature lanzamos? ¿qué nos diferencia? ¿qué le falta a nuestro flujo? Y la respuesta más impactante es contraintuitiva: probablemente le sobra. Le sobran pasos, le sobran campos, le sobran decisiones." },
      { type: "h", text: "El sesgo de adición" },
      { type: "p", text: "Hay una investigación clásica de Leidy Klotz que demuestra que cuando enfrentamos un problema, el cerebro humano por defecto suma. Agregamos elementos en vez de quitarlos. Aplicado a producto: lanzamos features en vez de simplificar flujos." },
      { type: "q", text: "Cada paso que el usuario no tiene que dar es una conversión que no se pierde." },
      { type: "h", text: "La fricción que no se ve" },
      { type: "p", text: "La fricción más cara no es la evidente (el botón que no funciona, el campo que no acepta tildes). Es la cognitiva: cuando el usuario tiene que decidir algo que no debería tener que decidir. Tres niveles de menú, opciones idénticas con nombres distintos, requisitos opacos para avanzar." },
      { type: "h", text: "El experimento que más me ha enseñado" },
      { type: "p", text: "En un cliente eliminamos un campo opcional del checkout. Solo uno. La conversión subió 11%. Ese campo no estaba bloqueando a nadie técnicamente: estaba bloqueando la decisión de si vale la pena llenarlo o no. El cerebro paga ese costo aunque tú no lo cobres explícitamente." },
      { type: "ul", items: [
        "Cuenta cuántos campos tiene tu formulario crítico. Quita la mitad.",
        "Mide cuántos clicks separan al usuario de su intención. Reduce a la mitad.",
        "Lista las decisiones que el usuario tiene que tomar. Elimina las que tú puedes tomar por él.",
      ]},
      { type: "h", text: "El KPI que nadie mide" },
      { type: "p", text: "Casi nadie reporta tiempo-a-intención. Cuántos segundos pasan entre que el usuario llega y completa su objetivo. Es la métrica más honesta que existe. Si baja, todo lo demás baja con ella: bounce, soporte, abandono." },
      { type: "h", text: "El secreto mal guardado" },
      { type: "p", text: "Las marcas que hoy parecen \"mágicas\" en UX no son las que tienen el mejor diseño visual. Son las que han eliminado más fricción que su competencia. La belleza ayuda; la simplicidad gana." },
    ],
  },
};

function BlogModal() {
  const [openId, setOpenId] = React.useState(null);
  const scrollRef = React.useRef(null);

  React.useEffect(() => {
    const handler = (e) => setOpenId(e.detail || null);
    window.addEventListener("om:openPost", handler);
    return () => window.removeEventListener("om:openPost", handler);
  }, []);

  React.useEffect(() => {
    if (openId) {
      document.body.style.overflow = "hidden";
      if (scrollRef.current) scrollRef.current.scrollTop = 0;
      const onKey = (e) => e.key === "Escape" && setOpenId(null);
      window.addEventListener("keydown", onKey);
      return () => {
        document.body.style.overflow = "";
        window.removeEventListener("keydown", onKey);
      };
    }
  }, [openId]);

  if (!openId || !POST_DATA[openId]) return null;
  const p = POST_DATA[openId];

  const renderBlock = (b, i) => {
    if (b.type === "h")
      return (
        <h3 key={i} className="text-2xl md:text-3xl font-display italic text-text-primary mt-10 mb-4 tracking-tight leading-snug">
          {b.text}
        </h3>
      );
    if (b.type === "q")
      return (
        <blockquote key={i} className="relative my-8 pl-6 md:pl-8 border-l-2 border-[#4E85BF]">
          <p className="text-xl md:text-2xl font-display italic text-text-primary leading-snug">"{b.text}"</p>
        </blockquote>
      );
    if (b.type === "ul")
      return (
        <ul key={i} className="my-6 space-y-3">
          {b.items.map((it, j) => (
            <li key={j} className="flex gap-3 text-sm md:text-base text-text-primary/85 leading-relaxed">
              <span className="font-mono text-xs text-muted shrink-0 pt-1.5">{String(j + 1).padStart(2, "0")}</span>
              <span>{it}</span>
            </li>
          ))}
        </ul>
      );
    return (
      <p key={i} className="text-base md:text-lg text-text-primary/85 leading-[1.75] my-5">
        {b.text}
      </p>
    );
  };

  return (
    <div
      className="fixed inset-0 z-[100] flex items-end md:items-center justify-center p-0 md:p-6"
      style={{ animation: "role-fade-in 0.3s ease-out" }}
    >
      <div className="absolute inset-0 bg-black/85 backdrop-blur-md" onClick={() => setOpenId(null)} />

      <div
        ref={scrollRef}
        className="relative w-full max-w-[860px] max-h-[94vh] md:max-h-[88vh] overflow-y-auto rounded-t-3xl md:rounded-3xl border border-stroke bg-bg"
      >
        <div className={`absolute inset-x-0 top-0 h-48 bg-gradient-to-b ${p.accent} pointer-events-none opacity-50`} />

        {/* Sticky close */}
        <div className="sticky top-0 z-20 flex justify-end p-4 bg-gradient-to-b from-bg via-bg/90 to-transparent">
          <button
            onClick={() => setOpenId(null)}
            aria-label="Cerrar"
            className="w-10 h-10 rounded-full bg-surface border border-stroke text-text-primary hover:bg-bg flex items-center justify-center transition-colors"
          >
            <IconX size={14} />
          </button>
        </div>

        <article className="relative px-6 md:px-12 lg:px-16 pb-16 -mt-4">
          {/* Meta */}
          <div className="flex flex-wrap items-center gap-3 text-[10px] uppercase tracking-[0.3em] text-muted mb-6">
            <span>{p.eyebrow}</span>
            <span className="w-6 h-px bg-stroke" />
            <span>{p.read} de lectura</span>
            <span className="w-6 h-px bg-stroke" />
            <span>{p.date}</span>
          </div>

          {/* Title */}
          <h1 className="text-3xl md:text-5xl lg:text-[3.5rem] font-display italic text-text-primary leading-[1.05] tracking-tight">
            {p.title}
          </h1>

          {/* Excerpt */}
          <p className="mt-6 text-lg md:text-xl text-text-primary/70 leading-relaxed font-display">
            {p.excerpt}
          </p>

          {/* Tags */}
          <div className="flex flex-wrap gap-2 mt-8 pb-8 border-b border-stroke">
            {p.tags.map((t) => (
              <span key={t} className="text-[10px] uppercase tracking-[0.2em] text-muted bg-surface border border-stroke rounded-full px-3 py-1.5">
                {t}
              </span>
            ))}
          </div>

          {/* Author */}
          <div className="flex items-center gap-4 mt-8">
            <div className="relative w-12 h-12 rounded-full overflow-hidden border border-stroke shrink-0">
              <img
                src="assets/yo-portafolio.jpg"
                alt="Maycol Garcia"
                className="w-full h-full object-cover"
                style={{ objectPosition: "center 28%" }}
              />
            </div>
            <div>
              <div className="text-sm text-text-primary">Maycol Garcia</div>
              <div className="text-xs text-muted">AI UX Architect · Bogotá</div>
            </div>
          </div>

          {/* Body */}
          <div className="mt-10">{p.body.map(renderBlock)}</div>

          {/* CTA */}
          <div className="mt-14 pt-10 border-t border-stroke">
            <div className="text-[10px] uppercase tracking-[0.3em] text-muted mb-4 flex items-center gap-3">
              <span className="w-6 h-px bg-stroke" />
              ¿Te resonó?
            </div>
            <h4 className="text-2xl md:text-3xl font-display italic text-text-primary leading-snug max-w-xl">
              Si quieres aplicar esto a tu producto, empezamos con una <em className="accent-gradient-text">auditoría gratuita.</em>
            </h4>
            <div className="mt-6 flex flex-wrap items-center gap-4">
              <button
                onClick={() => { setOpenId(null); setTimeout(() => window.scrollToSection("contacto"), 300); }}
                className="relative group rounded-full"
              >
                <span className="absolute -inset-[2px] rounded-full accent-gradient" />
                <span className="relative inline-flex items-center gap-2 rounded-full bg-bg text-text-primary text-sm px-6 py-3.5 font-medium">
                  Hablemos
                  <IconArrowUpRight size={14} />
                </span>
              </button>
              <button onClick={() => setOpenId(null)} className="text-sm text-muted hover:text-text-primary transition-colors">
                Volver al blog
              </button>
            </div>
          </div>
        </article>
      </div>
    </div>
  );
}

window.BlogModal = BlogModal;
window.POST_DATA = POST_DATA;

// Blog — 3 pill-style posts

function Blog() {
  const posts = [
    {
      num: "01",
      postId: "whatsapp",
      title: "¿Cómo diseñé un checkout en WhatsApp para que venda 30 mil millones?",
      excerpt:
        "El e-commerce tradicional obliga a los usuarios a ir donde estás. Aquí cómo rompí ese paradigma.",
      tags: ["Caso de estudio", "E-commerce", "WhatsApp", "Conversión"],
      read: "7 min",
      date: "10 abr 2026",
    },
    {
      num: "02",
      postId: "automatizar",
      title: "5 procesos que deberías automatizar ahora mismo",
      excerpt:
        "Si tu equipo está en tareas repetitivas, están dejando dinero sobre la mesa. Los 5 procesos de mayor impacto.",
      tags: ["Automatización", "Productividad", "ROI"],
      read: "5 min",
      date: "22 mar 2026",
    },
    {
      num: "03",
      postId: "friccion",
      title: "Por qué reducir fricción es la estrategia más subestimada",
      excerpt:
        "Todos hablan de agregar features. Quitar fricción tiene 3x más impacto en conversión.",
      tags: ["UX Strategy", "Conversión", "Product Design"],
      read: "6 min",
      date: "5 mar 2026",
    },
  ];

  return (
    <section id="blog" className="relative bg-bg py-16 md:py-28">
      <div className="max-w-[1400px] mx-auto px-6 md:px-10 lg:px-16">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-8 mb-12 md:mb-16">
          <div className="max-w-2xl">
            <div className="flex items-center gap-3 mb-6">
              <span className="w-8 h-px bg-stroke" />
              <span className="text-[10px] md:text-xs text-muted uppercase tracking-[0.3em]">
                Blog
              </span>
            </div>
            <h2 className="text-4xl md:text-6xl lg:text-7xl font-display tracking-tight text-text-primary leading-[1.05]">
              Insights <em className="italic accent-gradient-text">recientes</em>
            </h2>
            <p className="mt-6 text-sm md:text-base text-muted max-w-md leading-relaxed">
              Aprendizajes de proyectos reales. Sin teoría — solo lo que funciona en producción.
            </p>
          </div>
          <button onClick={() => window.scrollToSection("faq")} className="relative group rounded-full self-start md:self-end inline-flex">
            <span className="absolute -inset-[2px] rounded-full accent-gradient opacity-0 group-hover:opacity-100 transition-opacity" />
            <span className="relative inline-flex items-center gap-2 rounded-full border border-stroke bg-bg text-text-primary text-sm px-5 py-3 group-hover:border-transparent transition-colors">
              Ver todos
              <IconArrowRight size={14} />
            </span>
          </button>
        </div>

        {/* Posts */}
        <div className="flex flex-col gap-4 md:gap-5">
          {posts.map((p) => (
            <article
              key={p.num}
              onClick={() => window.openPostModal(p.postId)}
              className="group relative rounded-[40px] sm:rounded-full flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-6 p-5 sm:p-4 sm:pr-6 bg-surface/40 hover:bg-surface border border-stroke transition-colors cursor-pointer"
            >
              <div className="flex items-center gap-4 sm:pl-4">
                <span className="font-mono text-xs text-muted shrink-0">{p.num}</span>
                <span className="hidden sm:block w-8 h-px bg-stroke shrink-0" />
              </div>

              <div className="min-w-0 sm:flex-1 grid sm:grid-cols-[1.6fr_1fr] gap-3 sm:gap-6 sm:items-center">
                <h3 className="text-base md:text-lg font-display italic text-text-primary tracking-tight leading-snug">
                  {p.title}
                </h3>
                <p className="text-xs text-muted leading-relaxed line-clamp-2">
                  {p.excerpt}
                </p>
              </div>

              <div className="flex items-center gap-3 shrink-0">
                <div className="hidden md:flex items-center gap-1.5">
                  {p.tags.slice(0, 2).map((t) => (
                    <span key={t} className="text-[9px] uppercase tracking-[0.2em] text-muted bg-bg border border-stroke rounded-full px-2 py-1 whitespace-nowrap">
                      {t}
                    </span>
                  ))}
                </div>
                <div className="text-right text-[10px] text-muted leading-tight uppercase tracking-[0.15em] whitespace-nowrap">
                  <div>{p.read}</div>
                  <div className="text-muted/70">{p.date}</div>
                </div>
                <span className="w-10 h-10 rounded-full border border-stroke flex items-center justify-center text-muted group-hover:text-text-primary group-hover:border-text-primary/40 transition-colors shrink-0">
                  <IconArrowUpRight size={14} />
                </span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

window.Blog = Blog;

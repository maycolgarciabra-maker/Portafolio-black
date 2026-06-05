// Main App — entry

function App() {
  const [isLoading, setIsLoading] = React.useState(true);
  const [active, setActive] = React.useState("inicio");

  // Track active section
  React.useEffect(() => {
    if (isLoading) return;
    const ids = ["inicio", "casos", "servicios", "blog"];
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        });
      },
      { rootMargin: "-40% 0px -55% 0px" }
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) obs.observe(el);
    });
    return () => obs.disconnect();
  }, [isLoading]);

  const handleNav = (id) => {
    const target = id === "contacto" ? "contacto" : id;
    const el = document.getElementById(target);
    if (el) {
      const top = el.getBoundingClientRect().top + window.scrollY - 20;
      window.scrollTo({ top, behavior: "smooth" });
    }
  };

  return (
    <>
      {isLoading && <LoadingScreen onComplete={() => setIsLoading(false)} />}
      <div className={isLoading ? "opacity-0" : "opacity-100 transition-opacity duration-700"}>
        <Navbar active={active} onNav={handleNav} />
        <main>
          <Hero />
          <Timeline />
          <Cases />
          <Showcase />
          <About />
          <Process />
          <Services />
          <Stats />
          <Blog />
          <FAQ />
          <Footer />
        </main>
        <WhatsAppButton />
        <CaseModal />
        <StudyArticle />
        <BlogModal />
      </div>
    </>
  );
}

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<App />);

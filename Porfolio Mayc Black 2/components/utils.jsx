// Shared utilities — scroll + modal event bus

window.scrollToSection = function (id) {
  const el = document.getElementById(id);
  if (!el) return;
  const top = el.getBoundingClientRect().top + window.scrollY - 20;
  window.scrollTo({ top, behavior: "smooth" });
};

window.openCaseModal = function (id) {
  window.dispatchEvent(new CustomEvent("om:openCase", { detail: id }));
};

window.openPostModal = function (id) {
  window.dispatchEvent(new CustomEvent("om:openPost", { detail: id }));
};

window.scrollToSection = window.scrollToSection;

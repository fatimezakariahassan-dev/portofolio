document.addEventListener("DOMContentLoaded", () => {
  // Animation d'apparition des projets
  const divs = document.querySelectorAll(".projets-grid div");
  divs.forEach((div, i) => {
    div.style.opacity = 0;
    div.style.transform = "translateY(30px)";
    setTimeout(() => {
      div.style.transition = "opacity 0.6s ease, transform 0.6s ease";
      div.style.opacity = 1;
      div.style.transform = "translateY(0)";
    }, i * 200);
  });

  // Mode sombre
  const toggleBtn = document.getElementById("darkModeToggle");
  toggleBtn.addEventListener("click", () => {
    document.body.classList.toggle("dark-mode");
    toggleBtn.textContent = document.body.classList.contains("dark-mode") ? "☀️ Mode clair" : "🌙 Nocturne";
  });

  // Bouton retour en haut
  const backToTop = document.getElementById("backToTop");
  window.addEventListener("scroll", () => {
    backToTop.style.display = window.scrollY > 300 ? "block" : "none";
  });
  backToTop.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
});

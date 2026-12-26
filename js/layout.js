(() => {
  const depth = window.location.pathname.includes("/sagas/") ? "../" : "./";

  const navItems = [
    { label: "inicio", href: `${depth}index.html` },
    { label: "catálogo", href: `${depth}catalogo.html` },
    { label: "sagas", href: `${depth}sagas/stephen-king.html` },
    { label: "listas", href: `${depth}lecturas-y-listas.html` },
    { label: "bitácora", href: `${depth}bitacora.html` },
  ];

  function renderHeader() {
    const host = document.querySelector("[data-layout='header']");
    if (!host) return;
    host.innerHTML = `
      <header class="site-header">
        <a class="brand" href="${depth}index.html">archivo literario</a>
        <nav aria-label="principal">
          ${navItems.map((i) => `<a href="${i.href}">${i.label}</a>`).join("")}
        </nav>
      </header>
    `;
  }

  function renderFooter() {
    const host = document.querySelector("[data-layout='footer']");
    if (!host) return;
    host.innerHTML = `
      <footer class="site-footer">
        <p>archivo estático · ordenado por apellido y año</p>
      </footer>
    `;
  }

  document.addEventListener("DOMContentLoaded", () => {
    renderHeader();
    renderFooter();
  });
})();

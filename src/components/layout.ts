import { profile } from "../data";

export const navItems = [
  { path: "/", label: "Home" },
  { path: "/about", label: "About" },
  { path: "/achievements", label: "Achievements" },
  { path: "/experience", label: "Experience" },
  { path: "/contact", label: "Contact" },
];

export function renderLayout(title: string, content: string, activePath: string): string {
  const year = new Date().getFullYear();
  return `
    <header class="site-header">
      <div class="container header-inner">
        <a class="brand" href="#/" aria-label="${profile.name} — home">
          ${profile.initials}<span>.</span>
        </a>
        <nav class="site-nav" id="site-nav" aria-label="Main navigation">
          ${navItems
            .map(
              (item) =>
                `<a href="#${item.path}"${item.path === activePath ? ' aria-current="page"' : ""}>${item.label}</a>`
            )
            .join("\n          ")}
        </nav>
        <button class="nav-toggle" id="nav-toggle" aria-label="Toggle menu" aria-expanded="false">
          <span></span><span></span><span></span>
        </button>
      </div>
    </header>
    <main class="container page">
      <h1 class="sr-only">${title} — ${profile.name}</h1>
      ${content}
    </main>
    <footer class="site-footer">
      <div class="container footer-inner">
        <p>© ${year} ${profile.name}. Built with Vite + TypeScript.</p>
        <a href="#/contact">Get in touch →</a>
      </div>
    </footer>
  `;
}
import "./style.css";
import { initAnimations } from "./animations";
import { renderLayout } from "./components/layout";
import { renderHome } from "./pages/home";
import { renderAbout } from "./pages/about";
import { renderAchievements } from "./pages/achievements";
import { renderExperience } from "./pages/experience";
import { renderContact } from "./pages/contact";
import { renderNotFound } from "./pages/notFound";

type Route = {
  title: string;
  render: () => string;
  after?: () => void;
};

const routes: Record<string, Route> = {
  "/": { title: "Home", render: renderHome },
  "/about": { title: "About", render: renderAbout },
  "/achievements": { title: "Achievements", render: renderAchievements },
  "/experience": { title: "Experience", render: renderExperience },
  "/contact": { title: "Contact", render: renderContact, after: initContactForm },
};

function currentPath(): string {
  const hash = window.location.hash.slice(1);
  return hash === "" ? "/" : hash;
}

function initContactForm(): void {
  const form = document.getElementById("contact-form") as HTMLFormElement | null;
  if (!form) return;
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const data = new FormData(form);
    const name = String(data.get("name") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const message = String(data.get("message") ?? "").trim();
    const subject = encodeURIComponent(`Portfolio contact from ${name || "visitor"}`);
    const body = encodeURIComponent(`From: ${name} (${email})\n\n${message}`);
    window.location.href = `mailto:vladyslav.kutuzov@example.com?subject=${subject}&body=${body}`;
  });
}

function render(): void {
  const path = currentPath();
  const route = routes[path] ?? { title: "Not found", render: renderNotFound };
  const app = document.getElementById("app");
  if (!app) return;

  app.innerHTML = renderLayout(route.title, route.render(), path);
  route.after?.();

  // Mobile nav toggle
  const toggle = document.getElementById("nav-toggle");
  const nav = document.getElementById("site-nav");
  toggle?.addEventListener("click", () => {
    const open = nav?.classList.toggle("open") ?? false;
    toggle.setAttribute("aria-expanded", String(open));
  });
  nav?.addEventListener("click", (event) => {
    if ((event.target as HTMLElement).tagName === "A") {
      nav.classList.remove("open");
      toggle?.setAttribute("aria-expanded", "false");
    }
  });

  window.scrollTo({ top: 0 });
  initAnimations();
}

window.addEventListener("hashchange", render);
render();
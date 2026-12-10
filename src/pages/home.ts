import { profile, stats } from "../data";

export function renderHome(): string {
  return `
    <section class="hero">
      <p class="eyebrow">Hello, I'm</p>
      <h2 class="hero-name">${profile.name}</h2>
      <p class="hero-title">${profile.title}</p>
      <p class="hero-tagline">${profile.tagline}</p>
      <div class="hero-actions">
        <a class="btn btn-primary" href="#/achievements">See my achievements</a>
        <a class="btn btn-ghost" href="#/contact">Contact me</a>
      </div>
    </section>

    <section class="stats" aria-label="Key numbers">
      ${stats
        .map(
          (s) => `
        <div class="stat">
          <span class="stat-value">${s.value}</span>
          <span class="stat-label">${s.label}</span>
        </div>`
        )
        .join("")}
    </section>

    <section class="home-preview">
      <div class="preview-card">
        <h3>What I do</h3>
        <p>
          I lead cross-functional teams from ambiguity to launch: defining roadmaps,
          sequencing work, and keeping delivery predictable without burning people out.
        </p>
        <a href="#/about" class="preview-link">More about me →</a>
      </div>
      <div class="preview-card">
        <h3>Where I've worked</h3>
        <p>
          From early-stage digital agencies to scale-ups and enterprise product teams —
          always close to the people building the product.
        </p>
        <a href="#/experience" class="preview-link">View experience →</a>
      </div>
      <div class="preview-card">
        <h3>Let's talk</h3>
        <p>
          Open to senior PM roles, advisory work, and speaking invitations.
          The fastest way to reach me is email.
        </p>
        <a href="#/contact" class="preview-link">Get in touch →</a>
      </div>
    </section>
  `;
}
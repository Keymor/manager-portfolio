import { profile, skillGroups } from "../data";

export function renderAbout(): string {
  return `
    <section class="page-head">
      <h2 class="page-title">About me</h2>
      <p class="page-subtitle">Manager, builder, and lifelong learner.</p>
    </section>

    <section class="about-grid">
      <aside class="about-card">
        <div class="avatar" aria-hidden="true">${profile.initials}</div>
        <h3>${profile.name}</h3>
        <p class="muted">${profile.title}</p>
        <ul class="fact-list">
          <li><span>📍</span> ${profile.location}</li>
          <li><span>✉️</span> <a href="mailto:${profile.email}">${profile.email}</a></li>
          <li><span>📞</span> ${profile.phone}</li>
          <li><span>💼</span> <a href="${profile.linkedin}" target="_blank" rel="noopener">LinkedIn</a></li>
          <li><span>💻</span> <a href="${profile.github}" target="_blank" rel="noopener">GitHub</a></li>
        </ul>
      </aside>

      <div class="about-bio">
        ${profile.about.map((p) => `<p>${p}</p>`).join("\n        ")}

        <h3 class="section-subtitle">Skills</h3>
        <div class="skill-groups">
          ${skillGroups
            .map(
              (group) => `
          <div class="skill-group">
            <h4>${group.name}</h4>
            <div class="tags">
              ${group.skills.map((s) => `<span class="tag">${s}</span>`).join("")}
            </div>
          </div>`
            )
            .join("")}
        </div>
      </div>
    </section>
  `;
}
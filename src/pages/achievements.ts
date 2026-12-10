import { achievements, awards, certifications } from "../data";

export function renderAchievements(): string {
  return `
    <section class="page-head">
      <h2 class="page-title">Achievements</h2>
      <p class="page-subtitle">Selected results I'm proud of — measured, not guessed.</p>
    </section>

    <section class="achievement-grid">
      ${achievements
        .map(
          (a) => `
        <article class="achievement-card">
          <div class="achievement-top">
            <span class="achievement-metric">${a.metric}</span>
            <span class="badge">${a.tag}</span>
          </div>
          <h3>${a.title}</h3>
          <p>${a.description}</p>
          <span class="achievement-year">${a.year}</span>
        </article>`
        )
        .join("")}
    </section>

    <section class="two-col">
      <div>
        <h3 class="section-subtitle">Awards</h3>
        <ul class="list-card">
          ${awards
            .map(
              (a) => `
          <li>
            <strong>${a.name}</strong>
            <span class="muted">${a.source} · ${a.year}</span>
          </li>`
            )
            .join("")}
        </ul>
      </div>
      <div>
        <h3 class="section-subtitle">Certifications</h3>
        <ul class="list-card">
          ${certifications.map((c) => `<li>${c}</li>`).join("\n          ")}
        </ul>
      </div>
    </section>
  `;
}
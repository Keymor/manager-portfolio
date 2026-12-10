import { experience } from "../data";

export function renderExperience(): string {
  return `
    <section class="page-head">
      <h2 class="page-title">Experience</h2>
      <p class="page-subtitle">A decade of shipping products with good people.</p>
    </section>

    <section class="timeline">
      ${experience
        .map(
          (job) => `
        <article class="timeline-item">
          <div class="timeline-dot" aria-hidden="true"></div>
          <div class="timeline-content">
            <span class="timeline-period">${job.period}</span>
            <h3>${job.role}</h3>
            <p class="timeline-company">${job.company}</p>
            <ul>
              ${job.points.map((p) => `<li>${p}</li>`).join("\n              ")}
            </ul>
          </div>
        </article>`
        )
        .join("")}
    </section>
  `;
}
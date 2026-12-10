import { profile } from "../data";

export function renderContact(): string {
  return `
    <section class="page-head">
      <h2 class="page-title">Contact</h2>
      <p class="page-subtitle">Have a role, a project, or a question? Let's talk.</p>
    </section>

    <section class="contact-grid">
      <div class="contact-info">
        <ul class="fact-list contact-facts">
          <li><span>✉️</span> <a href="mailto:${profile.email}">${profile.email}</a></li>
          <li><span>📞</span> ${profile.phone}</li>
          <li><span>📍</span> ${profile.location}</li>
          <li><span>💼</span> <a href="${profile.linkedin}" target="_blank" rel="noopener">linkedin.com/in/alex-carter-pm</a></li>
          <li><span>💻</span> <a href="${profile.github}" target="_blank" rel="noopener">github.com/alexcarter-pm</a></li>
        </ul>
        <p class="note">
          I usually reply within one business day. For project inquiries,
          a short description of goals and timeline helps me respond better.
        </p>
      </div>

      <form class="contact-form" id="contact-form">
        <h3>Send a message</h3>
        <label>
          Name
          <input type="text" name="name" placeholder="Your name" required />
        </label>
        <label>
          Email
          <input type="email" name="email" placeholder="you@example.com" required />
        </label>
        <label>
          Message
          <textarea name="message" rows="5" placeholder="How can I help?" required></textarea>
        </label>
        <button type="submit" class="btn btn-primary">Send message</button>
        <p class="note">This static site has no backend — sending opens your email client.</p>
      </form>
    </section>
  `;
}
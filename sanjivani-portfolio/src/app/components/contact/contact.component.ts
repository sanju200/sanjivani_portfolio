import { Component, EventEmitter, Output, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { PROFILE } from '../../data/portfolio.data';
import { ScrollRevealDirective } from '../../directives/scroll-reveal.directive';
import { MagneticDirective } from '../../directives/magnetic.directive';
import { Tilt3dDirective } from '../../directives/tilt-3d.directive';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [CommonModule, FormsModule, ScrollRevealDirective, MagneticDirective, Tilt3dDirective],
  template: `
    <section id="contact" class="section-pad">
      <div class="container-max">
        <div appScrollReveal>
          <span class="section-eyebrow">05 // Connect</span>
          <h2 class="section-title">Let's Build <span class="gradient-text">Something Great</span></h2>
          <p class="section-subtitle">
            Open to Full-Stack Developer roles, scalable Angular/React/Node.js architectures, and Agentic AI engineering.
          </p>
        </div>

        <div class="contact-grid">
          <div class="contact-info glass-card" appScrollReveal [revealDelay]="80" appTilt3d [tiltMax]="4">
            <h3 class="info-title">Direct Channels</h3>
            <p class="info-desc">Click to copy email or phone, or connect via GitHub and LinkedIn.</p>

            <div class="channel-list">
              <button type="button" class="channel-item" (click)="copy(profile.email, 'Email copied!')">
                <div>
                  <div class="ch-label font-mono">EMAIL</div>
                  <div class="ch-value">{{ profile.email }}</div>
                </div>
                <span class="ch-action font-mono">COPY</span>
              </button>

              <button type="button" class="channel-item" (click)="copy(profile.phone, 'Phone copied!')">
                <div>
                  <div class="ch-label font-mono">PHONE</div>
                  <div class="ch-value">{{ profile.phone }}</div>
                </div>
                <span class="ch-action font-mono">COPY</span>
              </button>

              <a [href]="profile.linkedin" target="_blank" rel="noopener" class="channel-item">
                <div>
                  <div class="ch-label font-mono">LINKEDIN</div>
                  <div class="ch-value">{{ profile.linkedinLabel }}</div>
                </div>
                <span class="ch-action font-mono">OPEN ↗</span>
              </a>

              <a [href]="profile.github" target="_blank" rel="noopener" class="channel-item">
                <div>
                  <div class="ch-label font-mono">GITHUB</div>
                  <div class="ch-value">{{ profile.githubLabel }}</div>
                </div>
                <span class="ch-action font-mono">OPEN ↗</span>
              </a>
            </div>
          </div>

          <form class="contact-form glass-card" (ngSubmit)="submitForm()" appScrollReveal [revealDelay]="150">
            <h3 class="info-title">Send a Quick Message</h3>
            <div class="field">
              <label class="font-mono" for="c-name">YOUR NAME</label>
              <input id="c-name" type="text" [(ngModel)]="name" name="name" placeholder="Recruiter / Founder / Engineer" required />
            </div>
            <div class="field">
              <label class="font-mono" for="c-email">YOUR EMAIL</label>
              <input id="c-email" type="email" [(ngModel)]="email" name="email" placeholder="you&#64;company.com" required />
            </div>
            <div class="field">
              <label class="font-mono" for="c-msg">MESSAGE</label>
              <textarea id="c-msg" rows="4" [(ngModel)]="message" name="message" placeholder="Let's discuss a role or project..." required></textarea>
            </div>
            <button type="submit" class="btn-primary submit-btn" appMagnetic>
              @if (sent()) {
                <span>✓ Message Prepared in Mail Client</span>
              } @else {
                <span>Send Message →</span>
              }
            </button>
          </form>
        </div>
      </div>
    </section>
  `,
  styles: [`
    .contact-grid {
      margin-top: 3rem;
      display: grid;
      grid-template-columns: 1fr 1.1fr;
      gap: 1.75rem;
    }
    .contact-info, .contact-form {
      padding: 2rem;
    }
    .info-title {
      font-family: var(--font-display);
      font-size: 1.4rem;
      margin: 0 0 0.5rem;
    }
    .info-desc {
      color: var(--text-secondary);
      font-size: 0.92rem;
      margin: 0 0 1.5rem;
    }
    .channel-list {
      display: flex;
      flex-direction: column;
      gap: 0.8rem;
    }
    .channel-item {
      width: 100%;
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 0.9rem 1.1rem;
      border-radius: 0.85rem;
      background: rgba(6, 7, 11, 0.6);
      border: 1px solid rgba(148, 163, 184, 0.14);
      color: var(--text-primary);
      text-decoration: none;
      text-align: left;
      cursor: pointer;
      transition: border-color 0.25s ease, transform 0.2s ease;
    }
    .channel-item:hover {
      border-color: var(--accent-cyan);
      transform: translateX(4px);
    }
    .ch-label {
      font-size: 0.68rem;
      color: var(--text-muted);
    }
    .ch-value {
      font-size: 0.95rem;
      font-weight: 500;
      margin-top: 0.15rem;
      word-break: break-all;
    }
    .ch-action {
      font-size: 0.72rem;
      color: var(--accent-cyan);
      flex-shrink: 0;
      margin-left: 0.75rem;
    }
    .contact-form {
      display: flex;
      flex-direction: column;
      gap: 1rem;
    }
    .field {
      display: flex;
      flex-direction: column;
      gap: 0.4rem;
    }
    label {
      font-size: 0.72rem;
      color: var(--text-muted);
      letter-spacing: 0.08em;
    }
    input, textarea {
      width: 100%;
      padding: 0.85rem 1rem;
      border-radius: 0.75rem;
      background: rgba(6, 7, 11, 0.7);
      border: 1px solid rgba(148, 163, 184, 0.18);
      color: var(--text-primary);
      font-family: var(--font-sans);
      font-size: 0.95rem;
      outline: none;
      transition: border-color 0.25s ease;
    }
    input:focus, textarea:focus {
      border-color: var(--accent-cyan);
    }
    .submit-btn {
      margin-top: 0.4rem;
      width: 100%;
    }
    @media (max-width: 860px) {
      .contact-grid { grid-template-columns: 1fr; }
    }
  `]
})
export class ContactComponent {
  @Output() notify = new EventEmitter<string>();

  readonly profile = PROFILE;
  readonly sent = signal(false);

  name = '';
  email = '';
  message = '';

  copy(text: string, msg: string): void {
    navigator.clipboard?.writeText(text);
    this.notify.emit(msg);
  }

  submitForm(): void {
    if (!this.name.trim() || !this.email.trim() || !this.message.trim()) return;
    const subject = encodeURIComponent(`Portfolio Inquiry from ${this.name}`);
    const body = encodeURIComponent(`${this.message}\n\nFrom: ${this.name} (${this.email})`);
    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
    this.sent.set(true);
    this.notify.emit('Opening your email client...');
    setTimeout(() => this.sent.set(false), 3500);
  }
}

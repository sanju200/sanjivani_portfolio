import { Component, EventEmitter, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PROFILE } from '../../data/portfolio.data';
import { ScrollRevealDirective } from '../../directives/scroll-reveal.directive';
import { Tilt3dDirective } from '../../directives/tilt-3d.directive';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [CommonModule, ScrollRevealDirective, Tilt3dDirective],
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

        <div class="contact-wrap">
          <div class="contact-info glass-card" appScrollReveal [revealDelay]="80" appTilt3d [tiltMax]="3">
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
        </div>
      </div>
    </section>
  `,
  styles: [`
    .contact-wrap {
      margin-top: 2.5rem;
    }
    .contact-info {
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
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 0.9rem;
    }
    .channel-item {
      width: 100%;
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 0.95rem 1.15rem;
      border-radius: 0.85rem;
      background: rgba(6, 16, 13, 0.62);
      border: 1px solid rgba(148, 163, 184, 0.14);
      color: var(--text-primary);
      text-decoration: none;
      text-align: left;
      cursor: pointer;
      transition: border-color 0.25s ease, transform 0.2s ease;
    }
    .channel-item:hover {
      border-color: var(--accent-cyan);
      transform: translateY(-2px);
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
    @media (max-width: 760px) {
      .channel-list {
        grid-template-columns: 1fr;
      }
    }
  `]
})
export class ContactComponent {
  @Output() notify = new EventEmitter<string>();

  readonly profile = PROFILE;

  copy(text: string, msg: string): void {
    navigator.clipboard?.writeText(text);
    this.notify.emit(msg);
  }
}

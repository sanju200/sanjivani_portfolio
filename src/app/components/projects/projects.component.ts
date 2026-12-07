import { Component, EventEmitter, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PROJECTS, ProjectItem } from '../../data/portfolio.data';
import { ScrollRevealDirective } from '../../directives/scroll-reveal.directive';
import { Tilt3dDirective } from '../../directives/tilt-3d.directive';
import { MagneticDirective } from '../../directives/magnetic.directive';

@Component({
  selector: 'app-projects',
  standalone: true,
  imports: [CommonModule, ScrollRevealDirective, Tilt3dDirective, MagneticDirective],
  template: `
    <section id="projects" class="section-pad">
      <div class="container-max">
        <div appScrollReveal>
          <span class="section-eyebrow">03 // Featured Systems</span>
          <h2 class="section-title">Production <span class="gradient-text">Projects</span></h2>
          <p class="section-subtitle">
            End-to-end architectures engineered with strict security (JWT, bcrypt, RBAC), real-time analytics, and automated testing.
          </p>
        </div>

        <div class="projects-grid">
          @for (project of projects; track project.id; let idx = $index) {
            <article
              class="project-card glass-card border-beam-card"
              [class]="'accent-' + project.accent"
              appScrollReveal
              [revealDelay]="idx * 130"
              appTilt3d
              [tiltMax]="5"
              [tiltScale]="1.01"
            >
              <div class="project-glow"></div>

              <div class="project-top">
                <span class="project-badge font-mono">{{ project.badge }}</span>
                <div class="project-links">
                  @if (project.liveLink) {
                    <a
                      [href]="project.liveLink"
                      target="_blank"
                      rel="noopener"
                      class="ext-link live-link font-mono"
                      [attr.aria-label]="'Open ' + project.title + ' live site'"
                    >
                      Live ↗
                    </a>
                  }
                  <a
                    [href]="project.link"
                    target="_blank"
                    rel="noopener"
                    class="ext-link font-mono"
                    [attr.aria-label]="'Open ' + project.title + ' on GitHub'"
                  >
                    GitHub ↗
                  </a>
                </div>
              </div>

              <h3 class="project-title">{{ project.title }}</h3>
              <div class="project-subtitle">{{ project.subtitle }}</div>
              <p class="project-desc">{{ project.description }}</p>

              <!-- Interactive Pipeline Mini-Flow -->
              <div class="pipeline-box">
                <div class="pipeline-label font-mono">SYSTEM PIPELINE</div>
                <div class="pipeline-steps">
                  @for (step of project.architectureSteps; track step.stage) {
                    <div class="pipe-step">
                      <span class="pipe-stage font-mono">{{ step.stage }}</span>
                    </div>
                  }
                </div>
              </div>

              <ul class="project-highlights">
                @for (h of project.highlights; track h) {
                  <li>{{ h }}</li>
                }
              </ul>

              <div class="tech-list">
                @for (t of project.tech; track t) {
                  <span class="tech-pill font-mono">{{ t }}</span>
                }
              </div>

              <div class="project-actions">
                <button
                  type="button"
                  class="btn-primary inspect-btn"
                  (click)="inspectProject.emit(project)"
                  appMagnetic
                >
                  <span>Inspect Architecture</span>
                  <span>⚡</span>
                </button>
                @if (project.liveLink) {
                  <a
                    [href]="project.liveLink"
                    target="_blank"
                    rel="noopener"
                    class="btn-secondary live-btn"
                    appMagnetic
                  >
                    <span>Live Demo</span>
                    <span>↗</span>
                  </a>
                }
              </div>
            </article>
          }
        </div>
      </div>
    </section>
  `,
  styles: [`
    .projects-grid {
      margin-top: 3rem;
      display: grid;
      grid-template-columns: repeat(2, 1fr);
      gap: 1.75rem;
    }
    .project-card {
      padding: 2rem;
      display: flex;
      flex-direction: column;
      overflow: hidden;
    }
    .project-glow {
      position: absolute;
      inset: 0;
      background: radial-gradient(420px circle at var(--mx, 50%) var(--my, 50%), rgba(34, 211, 238, 0.14), transparent 60%);
      opacity: 0;
      transition: opacity 0.35s ease;
      pointer-events: none;
    }
    .accent-indigo .project-glow {
      background: radial-gradient(420px circle at var(--mx, 50%) var(--my, 50%), rgba(129, 140, 248, 0.16), transparent 60%);
    }
    .project-card:hover .project-glow { opacity: 1; }
    .project-top {
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 0.75rem;
      margin-bottom: 1.15rem;
    }
    .project-links {
      display: flex;
      align-items: center;
      gap: 0.85rem;
      flex-shrink: 0;
    }
    .project-badge {
      font-size: 0.72rem;
      color: var(--accent-cyan);
      background: rgba(34, 211, 238, 0.1);
      border: 1px solid rgba(34, 211, 238, 0.25);
      padding: 0.3rem 0.7rem;
      border-radius: 999px;
    }
    .accent-indigo .project-badge {
      color: var(--accent-indigo);
      background: rgba(129, 140, 248, 0.1);
      border-color: rgba(129, 140, 248, 0.25);
    }
    .ext-link {
      color: var(--text-secondary);
      text-decoration: none;
      font-size: 0.8rem;
      transition: color 0.2s ease;
    }
    .ext-link:hover { color: var(--accent-cyan); }
    .live-link { color: var(--accent-cyan); }
    .accent-indigo .live-link { color: var(--accent-indigo); }
    .project-title {
      font-family: var(--font-display);
      font-size: 1.75rem;
      font-weight: 700;
      margin: 0;
    }
    .project-subtitle {
      color: var(--accent-cyan);
      font-size: 0.95rem;
      font-weight: 500;
      margin-top: 0.25rem;
    }
    .accent-indigo .project-subtitle { color: var(--accent-indigo); }
    .project-desc {
      color: var(--text-secondary);
      margin: 0.9rem 0 1.25rem;
      line-height: 1.65;
    }
    .pipeline-box {
      padding: 0.9rem 1rem;
      border-radius: 0.85rem;
      background: rgba(6, 7, 11, 0.65);
      border: 1px solid rgba(148, 163, 184, 0.12);
      margin-bottom: 1.25rem;
    }
    .pipeline-label {
      font-size: 0.68rem;
      color: var(--text-muted);
      letter-spacing: 0.1em;
      margin-bottom: 0.6rem;
    }
    .pipeline-steps {
      display: grid;
      grid-template-columns: repeat(2, 1fr);
      gap: 0.5rem;
    }
    .pipe-step {
      padding: 0.45rem 0.6rem;
      border-radius: 0.5rem;
      background: rgba(34, 211, 238, 0.06);
      border: 1px solid rgba(34, 211, 238, 0.16);
      font-size: 0.72rem;
      color: var(--text-primary);
    }
    .accent-indigo .pipe-step {
      background: rgba(129, 140, 248, 0.07);
      border-color: rgba(129, 140, 248, 0.2);
    }
    .project-highlights {
      margin: 0 0 1.35rem;
      padding-left: 1.15rem;
      color: var(--text-secondary);
      font-size: 0.9rem;
      display: flex;
      flex-direction: column;
      gap: 0.6rem;
    }
    .tech-list {
      display: flex;
      flex-wrap: wrap;
      gap: 0.45rem;
      margin-bottom: 1.5rem;
    }
    .tech-pill {
      font-size: 0.72rem;
      padding: 0.25rem 0.6rem;
      border-radius: 0.4rem;
      background: rgba(255, 255, 255, 0.04);
      border: 1px solid rgba(148, 163, 184, 0.15);
      color: var(--text-secondary);
    }
    .project-actions {
      margin-top: auto;
      display: flex;
      gap: 0.75rem;
      flex-wrap: wrap;
    }
    .inspect-btn {
      flex: 1;
    }
    .live-btn {
      flex-shrink: 0;
    }
    @media (max-width: 900px) {
      .projects-grid { grid-template-columns: 1fr; }
    }
    @media (max-width: 500px) {
      .pipeline-steps { grid-template-columns: 1fr; }
    }
  `]
})
export class ProjectsComponent {
  @Output() inspectProject = new EventEmitter<ProjectItem>();
  readonly projects = PROJECTS;
}

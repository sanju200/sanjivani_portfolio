import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ACHIEVEMENTS, EDUCATION } from '../../data/portfolio.data';
import { ScrollRevealDirective } from '../../directives/scroll-reveal.directive';
import { Tilt3dDirective } from '../../directives/tilt-3d.directive';

@Component({
  selector: 'app-achievements',
  standalone: true,
  imports: [CommonModule, ScrollRevealDirective, Tilt3dDirective],
  template: `
    <section id="achievements" class="section-pad">
      <div class="container-max">
        <div appScrollReveal>
          <span class="section-eyebrow">04 // Credentials &amp; Recognition</span>
          <h2 class="section-title">Achievements &amp; <span class="gradient-text">Education</span></h2>
          <p class="section-subtitle">
            Strong algorithmic problem-solving, academic excellence in Computer Engineering, and executive recognition.
          </p>
        </div>

        <div class="bento-grid">
          <!-- Achievements Column -->
          @for (ach of achievements; track ach.title; let idx = $index) {
            <div
              class="bento-card glass-card achievement-card"
              appScrollReveal
              [revealDelay]="idx * 100"
              appTilt3d
              [tiltMax]="5"
            >
              <div class="ach-icon font-mono">{{ idx === 0 ? '{ DSA }' : '★ CEO' }}</div>
              <div class="ach-platform font-mono">{{ ach.platform }}</div>
              <h3 class="ach-title">{{ ach.title }}</h3>
              <p class="ach-desc">{{ ach.description }}</p>
            </div>
          }

          <!-- Agentic AI & System Design Spotlight -->
          <div
            class="bento-card glass-card spotlight-card"
            appScrollReveal
            [revealDelay]="200"
            appTilt3d
            [tiltMax]="5"
          >
            <div class="ach-icon font-mono">AI // SYS</div>
            <div class="ach-platform font-mono">SPECIALIZATION</div>
            <h3 class="ach-title">Agentic AI &amp; System Design</h3>
            <p class="ach-desc">
              Designing autonomous multi-step AI workflows, resilient RESTful microservices, RBAC security boundaries, and Playwright CI/CD quality gates.
            </p>
          </div>

          <!-- Education Full-Width Bento -->
          <div
            class="bento-card glass-card education-card"
            appScrollReveal
            [revealDelay]="260"
          >
            <div class="edu-header">
              <span class="ach-platform font-mono">ACADEMIC FOUNDATION</span>
              <h3 class="ach-title">Education</h3>
            </div>
            <div class="edu-list">
              @for (edu of education; track edu.degree) {
                <div class="edu-row">
                  <div>
                    <div class="edu-degree">{{ edu.degree }}</div>
                    <div class="edu-inst">{{ edu.institution }}</div>
                  </div>
                  <div class="edu-right">
                    <span class="edu-score font-mono">{{ edu.score }}</span>
                    <span class="edu-period font-mono">{{ edu.period }}</span>
                  </div>
                </div>
              }
            </div>
          </div>
        </div>
      </div>
    </section>
  `,
  styles: [`
    .bento-grid {
      margin-top: 3rem;
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 1.35rem;
    }
    .bento-card {
      padding: 1.75rem;
    }
    .ach-icon {
      display: inline-block;
      padding: 0.4rem 0.75rem;
      border-radius: 0.6rem;
      background: rgba(124, 58, 237, 0.08);
      border: 1px solid rgba(124, 58, 237, 0.22);
      color: var(--accent-cyan);
      font-weight: 700;
      font-size: 0.85rem;
      margin-bottom: 1rem;
    }
    .spotlight-card .ach-icon {
      background: rgba(168, 85, 247, 0.1);
      border-color: rgba(168, 85, 247, 0.24);
      color: var(--accent-indigo);
    }
    .ach-platform {
      font-size: 0.72rem;
      color: var(--accent-emerald);
      letter-spacing: 0.06em;
      margin-bottom: 0.4rem;
    }
    .ach-title {
      font-family: var(--font-display);
      font-size: 1.3rem;
      font-weight: 700;
      margin: 0 0 0.6rem;
    }
    .ach-desc {
      color: var(--text-secondary);
      font-size: 0.92rem;
      margin: 0;
      line-height: 1.6;
    }
    .education-card {
      grid-column: 1 / -1;
    }
    .edu-header {
      margin-bottom: 1.25rem;
    }
    .edu-list {
      display: flex;
      flex-direction: column;
      gap: 0.9rem;
    }
    .edu-row {
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 1rem;
      padding: 1rem 1.25rem;
      border-radius: 0.85rem;
      background: var(--bg-surface-subtle);
      border: 1px solid rgba(148, 163, 184, 0.1);
      flex-wrap: wrap;
    }
    .edu-degree {
      font-family: var(--font-display);
      font-weight: 600;
      font-size: 1.05rem;
    }
    .edu-inst {
      color: var(--text-secondary);
      font-size: 0.88rem;
      margin-top: 0.2rem;
    }
    .edu-right {
      display: flex;
      align-items: center;
      gap: 0.75rem;
    }
    .edu-score {
      font-size: 0.8rem;
      color: var(--accent-cyan);
      background: rgba(124, 58, 237, 0.08);
      border: 1px solid rgba(124, 58, 237, 0.2);
      padding: 0.25rem 0.65rem;
      border-radius: 0.45rem;
    }
    .edu-period {
      font-size: 0.78rem;
      color: var(--text-muted);
    }
    @media (max-width: 900px) {
      .bento-grid { grid-template-columns: 1fr; }
    }
  `]
})
export class AchievementsComponent {
  readonly achievements = ACHIEVEMENTS;
  readonly education = EDUCATION;
}

import { Component, ElementRef, HostListener, ViewChild, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { EXPERIENCES } from '../../data/portfolio.data';
import { ScrollRevealDirective } from '../../directives/scroll-reveal.directive';
import { Tilt3dDirective } from '../../directives/tilt-3d.directive';

@Component({
  selector: 'app-experience',
  standalone: true,
  imports: [CommonModule, ScrollRevealDirective, Tilt3dDirective],
  template: `
    <section id="experience" class="section-pad">
      <div class="container-max">
        <div appScrollReveal>
          <span class="section-eyebrow">02 // Career Timeline</span>
          <h2 class="section-title">Work <span class="gradient-text">Experience</span></h2>
          <p class="section-subtitle">
            Delivering measurable performance, 2X scalability, and automated quality gates across production web platforms.
          </p>
        </div>

        <div class="timeline" #timelineEl>
          <div class="timeline-track" aria-hidden="true"></div>
          <div
            class="timeline-beam"
            [style.height.%]="beamProgress()"
            aria-hidden="true"
          >
            <span class="beam-spark"></span>
          </div>

          @for (exp of experiences; track exp.company; let idx = $index) {
            <article
              class="timeline-item"
              appScrollReveal
              [revealDelay]="idx * 140"
            >
              <div class="timeline-node" [class.active]="exp.current">
                <span class="node-core"></span>
              </div>

              <div class="exp-card glass-card border-beam-card" appTilt3d [tiltMax]="4" [tiltScale]="1.008">
                <div class="exp-header">
                  <div>
                    <div class="exp-role-row">
                      <h3 class="exp-role">{{ exp.role }}</h3>
                      @if (exp.current) {
                        <span class="live-badge font-mono">CURRENT</span>
                      }
                    </div>
                    <div class="exp-company">{{ exp.company }}</div>
                  </div>
                  <span class="exp-period font-mono">{{ exp.period }}</span>
                </div>

                <ul class="exp-list">
                  @for (item of exp.highlights; track item.text) {
                    <li class="exp-bullet">
                      <span class="bullet-arrow font-mono">▹</span>
                      <div class="bullet-content">
                        <span>{{ item.text }}</span>
                        @if (item.metric) {
                          <span class="metric-pill font-mono">{{ item.metric }}</span>
                        }
                      </div>
                    </li>
                  }
                </ul>

                <div class="exp-stack">
                  @for (tech of exp.stack; track tech) {
                    <span class="stack-chip font-mono">{{ tech }}</span>
                  }
                </div>
              </div>
            </article>
          }
        </div>
      </div>
    </section>
  `,
  styles: [`
    .timeline {
      position: relative;
      margin-top: 3rem;
      padding-left: 2.5rem;
      display: flex;
      flex-direction: column;
      gap: 2.25rem;
    }
    .timeline-track {
      position: absolute;
      left: 11px;
      top: 0.5rem;
      bottom: 0.5rem;
      width: 2px;
      background: rgba(148, 163, 184, 0.14);
    }
    .timeline-beam {
      position: absolute;
      left: 11px;
      top: 0.5rem;
      width: 2px;
      max-height: calc(100% - 1rem);
      background: linear-gradient(180deg, var(--accent-cyan), var(--accent-indigo), var(--accent-emerald));
      box-shadow: 0 0 14px rgba(34, 211, 238, 0.7);
      transition: height 0.12s ease-out;
    }
    .beam-spark {
      position: absolute;
      bottom: -4px;
      left: 50%;
      transform: translateX(-50%);
      width: 10px;
      height: 10px;
      border-radius: 50%;
      background: #ffffff;
      box-shadow: 0 0 14px var(--accent-cyan), 0 0 28px var(--accent-indigo);
    }
    .timeline-item {
      position: relative;
    }
    .timeline-node {
      position: absolute;
      left: -2.5rem;
      top: 1.75rem;
      width: 24px;
      height: 24px;
      border-radius: 50%;
      background: var(--bg-primary);
      border: 2px solid var(--accent-indigo);
      display: grid;
      place-items: center;
      z-index: 2;
    }
    .timeline-node.active {
      border-color: var(--accent-cyan);
      box-shadow: 0 0 18px rgba(34, 211, 238, 0.6);
    }
    .node-core {
      width: 8px;
      height: 8px;
      border-radius: 50%;
      background: var(--accent-cyan);
    }
    .exp-card {
      padding: 2rem;
    }
    .exp-header {
      display: flex;
      justify-content: space-between;
      align-items: flex-start;
      flex-wrap: wrap;
      gap: 1rem;
      margin-bottom: 1.35rem;
    }
    .exp-role-row {
      display: flex;
      align-items: center;
      gap: 0.75rem;
      flex-wrap: wrap;
    }
    .exp-role {
      font-family: var(--font-display);
      font-size: 1.4rem;
      font-weight: 700;
      margin: 0;
    }
    .live-badge {
      font-size: 0.68rem;
      padding: 0.2rem 0.55rem;
      border-radius: 999px;
      background: rgba(52, 211, 153, 0.14);
      color: var(--accent-emerald);
      border: 1px solid rgba(52, 211, 153, 0.35);
    }
    .exp-company {
      color: var(--accent-cyan);
      font-weight: 500;
      margin-top: 0.25rem;
    }
    .exp-period {
      font-size: 0.82rem;
      color: var(--text-secondary);
      padding: 0.35rem 0.8rem;
      border-radius: 0.5rem;
      background: rgba(255, 255, 255, 0.04);
      border: 1px solid rgba(148, 163, 184, 0.14);
    }
    .exp-list {
      list-style: none;
      padding: 0;
      margin: 0 0 1.5rem;
      display: flex;
      flex-direction: column;
      gap: 0.85rem;
    }
    .exp-bullet {
      display: flex;
      gap: 0.75rem;
      color: var(--text-secondary);
      line-height: 1.65;
    }
    .bullet-arrow {
      color: var(--accent-cyan);
      margin-top: 0.1rem;
    }
    .bullet-content {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 0.5rem;
    }
    .metric-pill {
      font-size: 0.72rem;
      color: var(--accent-emerald);
      background: rgba(52, 211, 153, 0.1);
      border: 1px solid rgba(52, 211, 153, 0.25);
      padding: 0.15rem 0.5rem;
      border-radius: 0.35rem;
    }
    .exp-stack {
      display: flex;
      flex-wrap: wrap;
      gap: 0.5rem;
    }
    .stack-chip {
      font-size: 0.74rem;
      color: var(--text-secondary);
      background: rgba(129, 140, 248, 0.08);
      border: 1px solid rgba(129, 140, 248, 0.22);
      padding: 0.28rem 0.65rem;
      border-radius: 0.45rem;
    }
    @media (max-width: 640px) {
      .timeline { padding-left: 1.75rem; }
      .timeline-node { left: -1.75rem; }
      .exp-card { padding: 1.35rem; }
    }
  `]
})
export class ExperienceComponent {
  @ViewChild('timelineEl') timelineEl?: ElementRef<HTMLDivElement>;
  readonly experiences = EXPERIENCES;
  readonly beamProgress = signal(15);

  @HostListener('window:scroll')
  onScroll(): void {
    const el = this.timelineEl?.nativeElement;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const triggerY = window.innerHeight * 0.65;
    const raw = ((triggerY - rect.top) / Math.max(rect.height, 1)) * 100;
    this.beamProgress.set(Math.max(8, Math.min(100, raw)));
  }
}

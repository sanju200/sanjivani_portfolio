import { Component, OnDestroy, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { METRICS, MARQUEE_TECH, PROFILE } from '../../data/portfolio.data';
import { DevTerminalComponent } from '../dev-terminal/dev-terminal.component';
import { TextScrambleDirective } from '../../directives/text-scramble.directive';
import { MagneticDirective } from '../../directives/magnetic.directive';
import { Tilt3dDirective } from '../../directives/tilt-3d.directive';
import { CountUpDirective } from '../../directives/count-up.directive';
import { ScrollRevealDirective } from '../../directives/scroll-reveal.directive';
import { SplitTextDirective } from '../../directives/split-text.directive';

@Component({
  selector: 'app-hero',
  standalone: true,
  imports: [
    CommonModule,
    DevTerminalComponent,
    TextScrambleDirective,
    MagneticDirective,
    Tilt3dDirective,
    CountUpDirective,
    ScrollRevealDirective,
    SplitTextDirective
  ],
  template: `
    <section id="hero" class="hero-section">
      <div class="container-max hero-grid">
        <div class="hero-left">
          <div class="status-pill" appScrollReveal>
            <span class="pulse-dot"></span>
            <span class="font-mono">3+ YRS FULL-STACK // ANGULAR · REACT · NODE · AGENTIC AI</span>
          </div>

          <h1 class="hero-title" appScrollReveal [revealDelay]="80">
            Hi, I'm <span class="gradient-text hero-name" [appSplitText]="profile.name" [splitBaseDelay]="140">{{ profile.name }}</span>
          </h1>

          <div class="role-row" appScrollReveal [revealDelay]="160">
            <span class="role-prefix font-mono">&gt;_</span>
            <span class="role-dynamic font-display" [appTextScramble]="currentRole()">
              {{ currentRole() }}
            </span>
            <span class="cursor-blink">|</span>
          </div>

          <p class="hero-summary" appScrollReveal [revealDelay]="220">
            {{ profile.summary }}
          </p>

          <div class="hero-ctas" appScrollReveal [revealDelay]="280">
            <a href="#projects" class="btn-primary" appMagnetic>
              <span>Explore Projects</span>
              <span aria-hidden="true">→</span>
            </a>
            <a [href]="profile.github" target="_blank" rel="noopener" class="btn-secondary" appMagnetic>
              <span>GitHub</span>
            </a>
            <a [href]="profile.linkedin" target="_blank" rel="noopener" class="btn-secondary" appMagnetic>
              <span>LinkedIn</span>
            </a>
          </div>
        </div>

        <div class="hero-right" appScrollReveal revealDirection="zoom" [revealDelay]="180">
          <div class="morph-aura" aria-hidden="true"></div>
          <div appTilt3d [tiltMax]="5" [tiltScale]="1.01" class="border-beam-card terminal-wrap">
            <app-dev-terminal />
          </div>
        </div>
      </div>

      <!-- Impact Metrics Strip -->
      <div class="container-max metrics-grid">
        @for (m of metrics; track m.label; let idx = $index) {
          <div
            class="metric-card glass-card"
            [class]="'accent-' + m.accent"
            appScrollReveal
            [revealDelay]="idx * 90"
            appTilt3d
            [tiltMax]="6"
          >
            <div
              class="metric-value font-display"
              [appCountUp]="m.value"
              [countSuffix]="m.suffix"
            >
              0{{ m.suffix }}
            </div>
            <div class="metric-label">{{ m.label }}</div>
            <div class="metric-sub font-mono">{{ m.sublabel }}</div>
          </div>
        }
      </div>

      <!-- Infinite Tech Marquee -->
      <div class="marquee-wrapper" aria-label="Core Technologies">
        <div class="marquee-track">
          @for (tech of marqueeItems; track $index) {
            <span class="marquee-pill font-mono">
              <span class="pill-dot"></span>
              {{ tech }}
            </span>
          }
        </div>
      </div>
    </section>
  `,
  styles: [`
    .hero-section {
      padding-top: 7.5rem;
      padding-bottom: 3rem;
      position: relative;
      z-index: 1;
    }
    .hero-grid {
      display: grid;
      grid-template-columns: 1.12fr 0.95fr;
      gap: 3rem;
      align-items: center;
    }
    .status-pill {
      display: inline-flex;
      align-items: center;
      gap: 0.65rem;
      padding: 0.45rem 0.95rem;
      border-radius: 999px;
      background: rgba(52, 211, 153, 0.08);
      border: 1px solid rgba(52, 211, 153, 0.28);
      color: var(--accent-emerald);
      font-size: 0.72rem;
      letter-spacing: 0.08em;
      margin-bottom: 1.5rem;
    }
    .pulse-dot {
      width: 8px;
      height: 8px;
      border-radius: 50%;
      background: var(--accent-emerald);
      position: relative;
    }
    .pulse-dot::after {
      content: '';
      position: absolute;
      inset: -4px;
      border-radius: 50%;
      border: 2px solid var(--accent-emerald);
      animation: pulseRing 2s cubic-bezier(0.24, 0, 0.38, 1) infinite;
    }
    .hero-title {
      font-family: var(--font-display);
      font-size: clamp(1.75rem, 4.2vw, 3.35rem);
      font-weight: 700;
      letter-spacing: -0.035em;
      line-height: 1.08;
      margin: 0 0 1rem;
    }
    .hero-name {
      display: inline-block;
      white-space: nowrap;
    }
    .role-row {
      display: flex;
      align-items: center;
      gap: 0.55rem;
      font-size: clamp(1.2rem, 2.2vw, 1.65rem);
      font-weight: 600;
      margin-bottom: 1.35rem;
      min-height: 2.3rem;
    }
    .role-prefix {
      color: var(--accent-cyan);
    }
    .role-dynamic {
      color: var(--text-primary);
    }
    .cursor-blink {
      color: var(--accent-cyan);
      animation: blinkCursor 1s infinite;
    }
    .hero-summary {
      color: var(--text-secondary);
      font-size: 1.05rem;
      max-width: 580px;
      margin: 0 0 2rem;
      line-height: 1.7;
    }
    .hero-ctas {
      display: flex;
      flex-wrap: wrap;
      gap: 0.9rem;
    }
    .hero-right {
      position: relative;
    }
    .morph-aura {
      position: absolute;
      inset: -24px;
      background: linear-gradient(135deg, rgba(52, 211, 153, 0.22), rgba(251, 191, 36, 0.2), rgba(110, 231, 183, 0.16));
      filter: blur(42px);
      z-index: -1;
      animation: morphBlob 12s ease-in-out infinite;
    }
    .terminal-wrap {
      border-radius: 1.25rem;
    }
    .metrics-grid {
      margin-top: 4rem;
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 1.25rem;
    }
    .metric-card {
      padding: 1.5rem;
      text-align: left;
      overflow: hidden;
    }
    .metric-card::before {
      content: '';
      position: absolute;
      inset: 0;
      background: radial-gradient(300px circle at var(--mx, 50%) var(--my, 50%), rgba(52, 211, 153, 0.13), transparent 60%);
      opacity: 0;
      transition: opacity 0.3s ease;
      pointer-events: none;
    }
    .metric-card:hover::before {
      opacity: 1;
    }
    .metric-value {
      font-size: 2.35rem;
      font-weight: 700;
      line-height: 1.1;
      margin-bottom: 0.35rem;
      color: var(--accent-cyan);
    }
    .accent-indigo .metric-value { color: var(--accent-indigo); }
    .accent-emerald .metric-value { color: var(--accent-emerald); }
    .accent-amber .metric-value { color: var(--accent-amber); }
    .metric-label {
      font-weight: 600;
      font-size: 0.95rem;
      color: var(--text-primary);
    }
    .metric-sub {
      font-size: 0.75rem;
      color: var(--text-muted);
      margin-top: 0.25rem;
    }
    .marquee-wrapper {
      margin-top: 3.5rem;
      overflow: hidden;
      padding: 1rem 0;
      border-top: 1px solid var(--border-subtle);
      border-bottom: 1px solid var(--border-subtle);
      background: rgba(10, 25, 20, 0.62);
      mask-image: linear-gradient(to right, transparent, black 10%, black 90%, transparent);
    }
    .marquee-pill {
      display: inline-flex;
      align-items: center;
      gap: 0.5rem;
      padding: 0.45rem 1rem;
      border-radius: 999px;
      background: rgba(255, 255, 255, 0.03);
      border: 1px solid rgba(148, 163, 184, 0.14);
      color: var(--text-secondary);
      font-size: 0.82rem;
      white-space: nowrap;
    }
    .pill-dot {
      width: 6px;
      height: 6px;
      border-radius: 50%;
      background: var(--accent-cyan);
    }
    @media (max-width: 980px) {
      .hero-grid { grid-template-columns: 1fr; gap: 2.5rem; }
      .metrics-grid { grid-template-columns: repeat(2, 1fr); }
    }
    @media (max-width: 540px) {
      .metrics-grid { grid-template-columns: 1fr; }
    }
  `]
})
export class HeroComponent implements OnInit, OnDestroy {
  readonly profile = PROFILE;
  readonly metrics = METRICS;
  readonly marqueeItems = [...MARQUEE_TECH, ...MARQUEE_TECH];
  readonly currentRole = signal(PROFILE.roles[0]);

  private roleIdx = 0;
  private timer?: ReturnType<typeof setInterval>;

  ngOnInit(): void {
    this.timer = setInterval(() => {
      this.roleIdx = (this.roleIdx + 1) % PROFILE.roles.length;
      this.currentRole.set(PROFILE.roles[this.roleIdx]);
    }, 3200);
  }

  ngOnDestroy(): void {
    if (this.timer) clearInterval(this.timer);
  }
}

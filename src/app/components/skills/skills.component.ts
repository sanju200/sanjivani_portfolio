import { Component, computed, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SKILLS, SkillItem } from '../../data/portfolio.data';
import { ScrollRevealDirective } from '../../directives/scroll-reveal.directive';
import { Tilt3dDirective } from '../../directives/tilt-3d.directive';
import { TechOrbitComponent } from '../tech-orbit/tech-orbit.component';

type CategoryFilter = 'All' | SkillItem['category'];

@Component({
  selector: 'app-skills',
  standalone: true,
  imports: [CommonModule, ScrollRevealDirective, Tilt3dDirective, TechOrbitComponent],
  template: `
    <section id="skills" class="section-pad">
      <div class="container-max">
        <div class="header-row" appScrollReveal>
          <div>
            <span class="section-eyebrow">01 // Tech Arsenal</span>
            <h2 class="section-title">Engineering <span class="gradient-text">Capabilities</span></h2>
            <p class="section-subtitle">
              Full-stack mastery across modern Angular &amp; React frontends, high-throughput Node.js/NestJS APIs, automated Playwright CI/CD pipelines, and Agentic AI.
            </p>
          </div>
        </div>

        <app-tech-orbit (selectCategory)="selectedCategory.set($event)" appScrollReveal [revealDelay]="60" />

        <div class="skills-toolbar" appScrollReveal [revealDelay]="100">
          <div class="filter-bar">
            @for (cat of categories; track cat) {
              <button
                type="button"
                class="filter-tab font-mono"
                [class.active]="selectedCategory() === cat"
                (click)="selectedCategory.set(cat)"
              >
                {{ cat }}
              </button>
            }
          </div>
          <span class="skills-count font-mono">{{ filteredSkills().length }} skills</span>
        </div>

        <div class="skills-grid">
          @for (skill of filteredSkills(); track skill.name; let i = $index) {
            <div
              class="skill-card glass-card"
              appTilt3d
              [tiltMax]="5"
              [style.animation-delay]="(i % 8) * 35 + 'ms'"
            >
              <div class="skill-top">
                <div class="skill-name">{{ skill.name }}</div>
                <span class="skill-pct font-mono">{{ skill.level }}%</span>
              </div>

              <div class="bar-track">
                <div class="bar-fill" [style.width.%]="skill.level"></div>
              </div>

              <div class="bar-meta font-mono">
                <span>{{ skill.category }}</span>
                <span class="skill-tag">{{ skill.tag }}</span>
              </div>
            </div>
          }
        </div>
      </div>
    </section>
  `,
  styles: [`
    .skills-toolbar {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: space-between;
      gap: 0.75rem;
      margin: 1.5rem 0 1.15rem;
    }
    .filter-bar {
      display: flex;
      flex-wrap: wrap;
      gap: 0.5rem;
    }
    .skills-count {
      font-size: 0.75rem;
      color: var(--text-muted);
    }
    .filter-tab {
      background: rgba(11, 27, 22, 0.65);
      border: 1px solid rgba(148, 163, 184, 0.16);
      color: var(--text-secondary);
      padding: 0.42rem 0.85rem;
      border-radius: 999px;
      font-size: 0.76rem;
      cursor: pointer;
      transition: all 0.25s ease;
    }
    .filter-tab:hover {
      border-color: var(--accent-cyan);
      color: var(--text-primary);
    }
    .filter-tab.active {
      background: linear-gradient(135deg, rgba(52, 211, 153, 0.22), rgba(251, 191, 36, 0.2));
      border-color: var(--accent-cyan);
      color: var(--accent-cyan);
      box-shadow: 0 0 20px -6px rgba(52, 211, 153, 0.45);
    }
    .skills-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(175px, 1fr));
      gap: 0.6rem;
    }
    .skill-card {
      padding: 0.65rem 0.85rem;
      border-radius: 0.85rem;
      overflow: hidden;
      animation: cardPop 0.35s var(--ease-out-expo) both;
    }
    .skill-card::before {
      content: '';
      position: absolute;
      inset: 0;
      background: radial-gradient(240px circle at var(--mx, 50%) var(--my, 50%), rgba(52, 211, 153, 0.13), transparent 65%);
      opacity: 0;
      transition: opacity 0.3s ease;
      pointer-events: none;
    }
    .skill-card:hover::before {
      opacity: 1;
    }
    .skill-top {
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 0.5rem;
      margin-bottom: 0.55rem;
    }
    .skill-name {
      font-family: var(--font-display);
      font-weight: 600;
      font-size: 0.95rem;
      color: var(--text-primary);
    }
    .skill-pct {
      font-size: 0.74rem;
      font-weight: 600;
      color: var(--accent-cyan);
    }
    .skill-tag {
      font-size: 0.65rem;
      color: var(--accent-indigo);
      white-space: nowrap;
    }
    .bar-track {
      height: 4px;
      border-radius: 999px;
      background: rgba(148, 163, 184, 0.12);
      overflow: hidden;
    }
    .bar-fill {
      height: 100%;
      border-radius: 999px;
      background: linear-gradient(90deg, var(--accent-cyan), var(--accent-indigo));
      transition: width 0.8s var(--ease-out-expo);
    }
    .bar-meta {
      display: flex;
      justify-content: space-between;
      align-items: center;
      font-size: 0.68rem;
      color: var(--text-muted);
      margin-top: 0.45rem;
    }
    @keyframes cardPop {
      from { opacity: 0; transform: translateY(14px) scale(0.97); }
      to { opacity: 1; transform: translateY(0) scale(1); }
    }
  `]
})
export class SkillsComponent {
  readonly categories: CategoryFilter[] = [
    'All',
    'Frontend',
    'Backend & DB',
    'Languages',
    'Cloud & DevOps',
    'Specializations'
  ];
  readonly selectedCategory = signal<CategoryFilter>('All');

  readonly filteredSkills = computed(() => {
    const cat = this.selectedCategory();
    return cat === 'All' ? SKILLS : SKILLS.filter((s) => s.category === cat);
  });
}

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

        <div class="filter-bar" appScrollReveal [revealDelay]="100">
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

        <div class="skills-grid">
          @for (skill of filteredSkills(); track skill.name; let i = $index) {
            <div
              class="skill-card glass-card"
              appTilt3d
              [tiltMax]="6"
              [style.animation-delay]="(i % 8) * 40 + 'ms'"
            >
              <div class="skill-top">
                <div>
                  <div class="skill-name">{{ skill.name }}</div>
                  <div class="skill-cat font-mono">{{ skill.category }}</div>
                </div>
                <span class="skill-tag font-mono">{{ skill.tag }}</span>
              </div>

              <div class="bar-track">
                <div class="bar-fill" [style.width.%]="skill.level"></div>
              </div>
              <div class="bar-meta font-mono">
                <span>Proficiency</span>
                <span>{{ skill.level }}%</span>
              </div>
            </div>
          }
        </div>
      </div>
    </section>
  `,
  styles: [`
    .filter-bar {
      display: flex;
      flex-wrap: wrap;
      gap: 0.6rem;
      margin: 2rem 0;
    }
    .filter-tab {
      background: rgba(15, 23, 42, 0.6);
      border: 1px solid rgba(148, 163, 184, 0.16);
      color: var(--text-secondary);
      padding: 0.5rem 1rem;
      border-radius: 999px;
      font-size: 0.8rem;
      cursor: pointer;
      transition: all 0.25s ease;
    }
    .filter-tab:hover {
      border-color: var(--accent-cyan);
      color: var(--text-primary);
    }
    .filter-tab.active {
      background: linear-gradient(135deg, rgba(34, 211, 238, 0.2), rgba(129, 140, 248, 0.2));
      border-color: var(--accent-cyan);
      color: var(--accent-cyan);
      box-shadow: 0 0 20px -6px rgba(34, 211, 238, 0.5);
    }
    .skills-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(255px, 1fr));
      gap: 1.15rem;
    }
    .skill-card {
      padding: 1.25rem;
      overflow: hidden;
      animation: cardPop 0.45s var(--ease-out-expo) both;
    }
    .skill-card::before {
      content: '';
      position: absolute;
      inset: 0;
      background: radial-gradient(240px circle at var(--mx, 50%) var(--my, 50%), rgba(34, 211, 238, 0.12), transparent 65%);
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
      align-items: flex-start;
      gap: 0.75rem;
      margin-bottom: 1rem;
    }
    .skill-name {
      font-family: var(--font-display);
      font-weight: 600;
      font-size: 1.05rem;
      color: var(--text-primary);
    }
    .skill-cat {
      font-size: 0.7rem;
      color: var(--text-muted);
      margin-top: 0.15rem;
    }
    .skill-tag {
      font-size: 0.68rem;
      color: var(--accent-cyan);
      background: rgba(34, 211, 238, 0.1);
      border: 1px solid rgba(34, 211, 238, 0.22);
      padding: 0.2rem 0.55rem;
      border-radius: 0.4rem;
      white-space: nowrap;
    }
    .bar-track {
      height: 6px;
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
      font-size: 0.72rem;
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

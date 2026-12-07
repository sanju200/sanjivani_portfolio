import { Component, HostListener, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NeuralCanvasComponent } from './components/neural-canvas/neural-canvas.component';
import { NavbarComponent } from './components/navbar/navbar.component';
import { HeroComponent } from './components/hero/hero.component';
import { SkillsComponent } from './components/skills/skills.component';
import { ExperienceComponent } from './components/experience/experience.component';
import { ProjectsComponent } from './components/projects/projects.component';
import { AchievementsComponent } from './components/achievements/achievements.component';
import { ContactComponent } from './components/contact/contact.component';
import { CommandPaletteComponent } from './components/command-palette/command-palette.component';
import { ProjectModalComponent } from './components/project-modal/project-modal.component';
import { PROFILE, ProjectItem } from './data/portfolio.data';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    CommonModule,
    NeuralCanvasComponent,
    NavbarComponent,
    HeroComponent,
    SkillsComponent,
    ExperienceComponent,
    ProjectsComponent,
    AchievementsComponent,
    ContactComponent,
    CommandPaletteComponent,
    ProjectModalComponent
  ],
  template: `
    <!-- Boot Preloader -->
    @if (booting()) {
      <div class="preloader" [class.fade-out]="bootFading()">
        <div class="preloader-inner font-mono">
          <div class="boot-tag">PORTFOLIO_OS v2.0</div>
          <div class="boot-name">SANJIVANI.DEV</div>
          <div class="boot-bar"><div class="boot-fill"></div></div>
        </div>
      </div>
    }

    <!-- Ambient Background Layers -->
    <div class="bg-grid-pattern fixed-bg" aria-hidden="true"></div>
    <div class="ambient-orb orb-1" aria-hidden="true"></div>
    <div class="ambient-orb orb-2" aria-hidden="true"></div>
    <div
      class="cursor-spotlight"
      [style.transform]="'translate3d(' + cursorX() + 'px, ' + cursorY() + 'px, 0)'"
      aria-hidden="true"
    ></div>
    <div
      class="cursor-ring"
      [class.hovering]="cursorHover()"
      [style.transform]="'translate3d(' + cursorX() + 'px, ' + cursorY() + 'px, 0)'"
      aria-hidden="true"
    ></div>
    <div
      class="cursor-dot"
      [style.transform]="'translate3d(' + cursorX() + 'px, ' + cursorY() + 'px, 0)'"
      aria-hidden="true"
    ></div>

    <app-neural-canvas />

    <app-navbar
      [activeSection]="activeSection()"
      (openCommandPalette)="paletteOpen.set(true)"
    />

    <main class="main-content">
      <app-hero />
      <app-skills />
      <app-experience />
      <app-projects (inspectProject)="selectedProject.set($event)" />
      <app-achievements />
      <app-contact (notify)="showToast($event)" />
    </main>

    <footer class="site-footer">
      <div class="container-max footer-inner">
        <span class="font-mono">© {{ currentYear }} {{ profile.name }}</span>
        <span class="font-mono footer-tech">Angular 19 · Custom Canvas &amp; Physics Engine</span>
      </div>
    </footer>

    <app-command-palette
      [isOpen]="paletteOpen()"
      (close)="paletteOpen.set(false)"
      (inspectProject)="selectedProject.set($event)"
      (copiedEmail)="showToast('Email copied to clipboard!')"
    />

    <app-project-modal
      [project]="selectedProject()"
      (close)="selectedProject.set(null)"
    />

    @if (toastMessage()) {
      <div class="toast font-mono">{{ toastMessage() }}</div>
    }
  `,
  styles: [`
    .fixed-bg {
      position: fixed;
      inset: 0;
      z-index: 0;
      pointer-events: none;
    }
    .orb-1 {
      width: 460px;
      height: 460px;
      top: -120px;
      left: -120px;
      background: radial-gradient(circle, rgba(34, 211, 238, 0.35), transparent 70%);
    }
    .orb-2 {
      width: 520px;
      height: 520px;
      bottom: -160px;
      right: -120px;
      background: radial-gradient(circle, rgba(129, 140, 248, 0.32), transparent 70%);
    }
    .cursor-spotlight {
      position: fixed;
      top: -220px;
      left: -220px;
      width: 440px;
      height: 440px;
      border-radius: 50%;
      background: radial-gradient(circle, rgba(34, 211, 238, 0.08), transparent 65%);
      pointer-events: none;
      z-index: 1;
      transition: transform 0.12s ease-out;
    }
    .cursor-ring {
      position: fixed;
      top: -18px;
      left: -18px;
      width: 36px;
      height: 36px;
      border-radius: 50%;
      border: 1.5px solid rgba(34, 211, 238, 0.55);
      pointer-events: none;
      z-index: 120;
      transition: transform 0.14s cubic-bezier(0.16, 1, 0.3, 1), width 0.2s ease, height 0.2s ease, top 0.2s ease, left 0.2s ease, border-color 0.2s ease;
    }
    .cursor-ring.hovering {
      width: 52px;
      height: 52px;
      top: -26px;
      left: -26px;
      border-color: var(--accent-indigo);
      background: rgba(129, 140, 248, 0.08);
    }
    .cursor-dot {
      position: fixed;
      top: -3px;
      left: -3px;
      width: 6px;
      height: 6px;
      border-radius: 50%;
      background: var(--accent-cyan);
      box-shadow: 0 0 10px var(--accent-cyan);
      pointer-events: none;
      z-index: 121;
    }
    .main-content {
      position: relative;
      z-index: 2;
    }
    .site-footer {
      position: relative;
      z-index: 2;
      border-top: 1px solid var(--border-subtle);
      padding: 2rem 0;
      background: rgba(6, 7, 11, 0.75);
    }
    .footer-inner {
      display: flex;
      justify-content: space-between;
      align-items: center;
      flex-wrap: wrap;
      gap: 1rem;
      font-size: 0.82rem;
      color: var(--text-muted);
    }
    .footer-tech {
      color: var(--accent-cyan);
    }
    .toast {
      position: fixed;
      bottom: 1.75rem;
      right: 1.75rem;
      z-index: 150;
      padding: 0.8rem 1.25rem;
      border-radius: 0.75rem;
      background: rgba(11, 15, 25, 0.95);
      border: 1px solid var(--accent-emerald);
      color: var(--accent-emerald);
      font-size: 0.82rem;
      box-shadow: 0 15px 40px -10px rgba(0, 0, 0, 0.8);
      animation: slideToast 0.3s var(--ease-out-expo);
    }
    .preloader {
      position: fixed;
      inset: 0;
      z-index: 200;
      background: #06070b;
      display: grid;
      place-items: center;
      transition: opacity 0.4s ease, visibility 0.4s ease;
    }
    .preloader.fade-out {
      opacity: 0;
      visibility: hidden;
    }
    .preloader-inner {
      text-align: center;
      width: 240px;
    }
    .boot-tag {
      font-size: 0.7rem;
      color: var(--accent-cyan);
      letter-spacing: 0.16em;
      margin-bottom: 0.45rem;
    }
    .boot-name {
      font-size: 1.25rem;
      font-weight: 700;
      letter-spacing: 0.08em;
      margin-bottom: 0.9rem;
    }
    .boot-bar {
      height: 3px;
      border-radius: 999px;
      background: rgba(148, 163, 184, 0.15);
      overflow: hidden;
    }
    .boot-fill {
      height: 100%;
      background: linear-gradient(90deg, var(--accent-cyan), var(--accent-indigo));
      animation: bootLoad 0.55s var(--ease-out-expo) forwards;
    }
    @keyframes bootLoad {
      from { width: 0%; }
      to { width: 100%; }
    }
    @keyframes slideToast {
      from { opacity: 0; transform: translateY(12px); }
      to { opacity: 1; transform: translateY(0); }
    }
    @media (max-width: 768px) {
      .cursor-spotlight, .cursor-ring, .cursor-dot { display: none; }
    }
  `]
})
export class AppComponent implements OnInit {
  readonly profile = PROFILE;
  readonly currentYear = new Date().getFullYear();

  readonly booting = signal(true);
  readonly bootFading = signal(false);
  readonly activeSection = signal('hero');
  readonly paletteOpen = signal(false);
  readonly selectedProject = signal<ProjectItem | null>(null);
  readonly toastMessage = signal<string | null>(null);
  readonly cursorX = signal(-999);
  readonly cursorY = signal(-999);
  readonly cursorHover = signal(false);

  private toastTimer?: ReturnType<typeof setTimeout>;
  private readonly sectionIds = ['hero', 'skills', 'experience', 'projects', 'achievements', 'contact'];

  ngOnInit(): void {
    setTimeout(() => this.bootFading.set(true), 520);
    setTimeout(() => this.booting.set(false), 920);
  }

  @HostListener('window:mousemove', ['$event'])
  onMouseMove(e: MouseEvent): void {
    this.cursorX.set(e.clientX);
    this.cursorY.set(e.clientY);
    const target = e.target as HTMLElement | null;
    this.cursorHover.set(Boolean(target?.closest('a, button, input, textarea')));
  }

  @HostListener('window:keydown', ['$event'])
  onKeyDown(e: KeyboardEvent): void {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      this.paletteOpen.set(!this.paletteOpen());
    }
  }

  @HostListener('window:scroll')
  onScroll(): void {
    const offset = window.scrollY + 180;
    for (let i = this.sectionIds.length - 1; i >= 0; i--) {
      const el = document.getElementById(this.sectionIds[i]);
      if (el && el.offsetTop <= offset) {
        this.activeSection.set(this.sectionIds[i]);
        break;
      }
    }
  }

  showToast(msg: string): void {
    this.toastMessage.set(msg);
    if (this.toastTimer) clearTimeout(this.toastTimer);
    this.toastTimer = setTimeout(() => this.toastMessage.set(null), 2600);
  }
}

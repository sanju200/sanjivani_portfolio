import { Component, EventEmitter, HostListener, Input, Output, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MagneticDirective } from '../../directives/magnetic.directive';
import { PROFILE } from '../../data/portfolio.data';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule, MagneticDirective],
  template: `
    <header class="nav-wrapper" [class.scrolled]="isScrolled()">
      <div class="scroll-progress" [style.transform]="'scaleX(' + scrollProgress() + ')'"></div>
      <div class="container-max nav-inner">
        <a href="#hero" class="brand" appMagnetic>
          <span class="brand-dot"></span>
          <span class="font-mono">{{ profile.shortName }}</span>
        </a>

        <nav class="nav-links" aria-label="Primary navigation">
          @for (item of navItems; track item.id) {
            <a
              [href]="'#' + item.id"
              class="nav-link"
              [class.active]="activeSection === item.id"
            >
              {{ item.label }}
            </a>
          }
        </nav>

        <div class="nav-actions">
          <button
            type="button"
            class="cmd-btn font-mono"
            (click)="openCommandPalette.emit()"
            title="Open Command Palette (Ctrl+K)"
            appMagnetic
          >
            <span>⌘K</span>
            <span class="cmd-label">Menu</span>
          </button>

          <a href="#contact" class="hire-btn" appMagnetic>
            Hire Me
          </a>

          <button
            type="button"
            class="mobile-toggle"
            (click)="mobileOpen.set(!mobileOpen())"
            aria-label="Toggle navigation menu"
          >
            <span></span>
            <span></span>
          </button>
        </div>
      </div>

      @if (mobileOpen()) {
        <div class="mobile-drawer">
          @for (item of navItems; track item.id) {
            <a
              [href]="'#' + item.id"
              class="mobile-link"
              (click)="mobileOpen.set(false)"
            >
              {{ item.label }}
            </a>
          }
        </div>
      }
    </header>
  `,
  styles: [`
    .nav-wrapper {
      position: fixed;
      top: 0;
      left: 0;
      right: 0;
      z-index: 50;
      transition: background 0.3s ease, border-color 0.3s ease, backdrop-filter 0.3s ease;
      border-bottom: 1px solid transparent;
    }
    .nav-wrapper.scrolled {
      background: rgba(6, 7, 11, 0.82);
      backdrop-filter: blur(18px);
      -webkit-backdrop-filter: blur(18px);
      border-bottom-color: rgba(148, 163, 184, 0.12);
    }
    .scroll-progress {
      position: absolute;
      top: 0;
      left: 0;
      right: 0;
      height: 2px;
      background: linear-gradient(90deg, var(--accent-cyan), var(--accent-indigo), var(--accent-emerald));
      transform-origin: left center;
      transform: scaleX(0);
    }
    .nav-inner {
      height: 4.5rem;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 1rem;
    }
    .brand {
      display: inline-flex;
      align-items: center;
      gap: 0.6rem;
      color: var(--text-primary);
      text-decoration: none;
      font-weight: 600;
      font-size: 1rem;
    }
    .brand-dot {
      width: 10px;
      height: 10px;
      border-radius: 50%;
      background: var(--accent-cyan);
      box-shadow: 0 0 12px var(--accent-cyan);
    }
    .nav-links {
      display: flex;
      align-items: center;
      gap: 0.25rem;
      padding: 0.3rem;
      border-radius: 999px;
      background: rgba(15, 23, 42, 0.55);
      border: 1px solid rgba(148, 163, 184, 0.12);
    }
    .nav-link {
      color: var(--text-secondary);
      text-decoration: none;
      font-size: 0.85rem;
      font-weight: 500;
      padding: 0.45rem 0.9rem;
      border-radius: 999px;
      transition: color 0.25s ease, background 0.25s ease;
    }
    .nav-link:hover,
    .nav-link.active {
      color: var(--text-primary);
      background: rgba(34, 211, 238, 0.12);
    }
    .nav-link.active {
      color: var(--accent-cyan);
    }
    .nav-actions {
      display: flex;
      align-items: center;
      gap: 0.65rem;
    }
    .cmd-btn {
      display: inline-flex;
      align-items: center;
      gap: 0.45rem;
      padding: 0.45rem 0.75rem;
      border-radius: 0.65rem;
      background: rgba(255, 255, 255, 0.04);
      border: 1px solid rgba(148, 163, 184, 0.18);
      color: var(--text-secondary);
      font-size: 0.78rem;
      cursor: pointer;
      transition: border-color 0.25s ease, color 0.25s ease;
    }
    .cmd-btn:hover {
      border-color: var(--accent-cyan);
      color: var(--accent-cyan);
    }
    .hire-btn {
      padding: 0.5rem 1.05rem;
      border-radius: 0.65rem;
      font-family: var(--font-display);
      font-size: 0.85rem;
      font-weight: 600;
      text-decoration: none;
      color: #050811;
      background: linear-gradient(135deg, var(--accent-cyan), #67e8f9);
      box-shadow: 0 4px 18px -4px rgba(34, 211, 238, 0.5);
    }
    .mobile-toggle {
      display: none;
      flex-direction: column;
      gap: 5px;
      background: transparent;
      border: 1px solid rgba(148, 163, 184, 0.2);
      border-radius: 0.5rem;
      padding: 0.55rem;
      cursor: pointer;
    }
    .mobile-toggle span {
      width: 18px;
      height: 2px;
      background: var(--text-primary);
      border-radius: 2px;
    }
    .mobile-drawer {
      display: flex;
      flex-direction: column;
      padding: 1rem 1.5rem 1.5rem;
      background: rgba(6, 7, 11, 0.96);
      border-bottom: 1px solid var(--border-subtle);
      gap: 0.5rem;
    }
    .mobile-link {
      color: var(--text-secondary);
      text-decoration: none;
      padding: 0.65rem 0.5rem;
      border-bottom: 1px solid rgba(148, 163, 184, 0.08);
    }
    @media (max-width: 900px) {
      .nav-links, .cmd-label { display: none; }
      .mobile-toggle { display: flex; }
    }
  `]
})
export class NavbarComponent {
  @Input() activeSection = 'hero';
  @Output() openCommandPalette = new EventEmitter<void>();

  readonly profile = PROFILE;
  readonly isScrolled = signal(false);
  readonly scrollProgress = signal(0);
  readonly mobileOpen = signal(false);

  readonly navItems = [
    { id: 'hero', label: 'Home' },
    { id: 'skills', label: 'Skills' },
    { id: 'experience', label: 'Experience' },
    { id: 'projects', label: 'Projects' },
    { id: 'achievements', label: 'Achievements' },
    { id: 'contact', label: 'Contact' }
  ];

  @HostListener('window:scroll')
  onScroll(): void {
    const scrollTop = window.scrollY;
    this.isScrolled.set(scrollTop > 24);
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    this.scrollProgress.set(docHeight > 0 ? Math.min(scrollTop / docHeight, 1) : 0);
  }
}

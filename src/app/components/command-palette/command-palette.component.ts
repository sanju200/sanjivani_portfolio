import { Component, EventEmitter, HostListener, Input, Output, computed, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { PROFILE, PROJECTS, ProjectItem } from '../../data/portfolio.data';

interface PaletteAction {
  id: string;
  label: string;
  category: string;
  shortcut?: string;
  run: () => void;
}

@Component({
  selector: 'app-command-palette',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    @if (isOpen) {
      <div class="palette-backdrop" (click)="close.emit()">
        <div class="palette-box glass-card" (click)="$event.stopPropagation()">
          <div class="palette-search">
            <span class="font-mono search-icon">&gt;_</span>
            <input
              type="text"
              [ngModel]="query()"
              (ngModelChange)="query.set($event)"
              placeholder="Jump to section, copy email, or inspect project..."
              autofocus
            />
            <button type="button" class="esc-badge font-mono" (click)="close.emit()">ESC</button>
          </div>

          <div class="palette-list">
            @for (item of filteredActions(); track item.id) {
              <button type="button" class="palette-item" (click)="execute(item)">
                <div>
                  <div class="item-label">{{ item.label }}</div>
                  <div class="item-cat font-mono">{{ item.category }}</div>
                </div>
                @if (item.shortcut) {
                  <span class="item-key font-mono">{{ item.shortcut }}</span>
                }
              </button>
            }
            @if (filteredActions().length === 0) {
              <div class="empty-msg font-mono">No matching commands found.</div>
            }
          </div>
        </div>
      </div>
    }
  `,
  styles: [`
    .palette-backdrop {
      position: fixed;
      inset: 0;
      z-index: 100;
      background: rgba(3, 5, 10, 0.78);
      backdrop-filter: blur(8px);
      display: grid;
      place-items: start center;
      padding-top: 14vh;
      padding-left: 1rem;
      padding-right: 1rem;
      animation: fadeIn 0.2s ease-out;
    }
    .palette-box {
      width: 100%;
      max-width: 560px;
      background: rgba(11, 15, 25, 0.96);
      background: var(--bg-modal);
      border: 1px solid var(--border-glow);
      overflow: hidden;
      box-shadow: 0 30px 80px -15px rgba(0, 0, 0, 0.85);
    }
    .palette-search {
      display: flex;
      align-items: center;
      gap: 0.75rem;
      padding: 1rem 1.2rem;
      border-bottom: 1px solid rgba(148, 163, 184, 0.14);
    }
    .search-icon {
      color: var(--accent-cyan);
      font-weight: 700;
    }
    input {
      flex: 1;
      background: transparent;
      border: none;
      outline: none;
      color: var(--text-primary);
      font-size: 0.98rem;
      font-family: var(--font-sans);
    }
    .esc-badge {
      font-size: 0.7rem;
      color: var(--text-muted);
      background: var(--bg-chip);
      border: 1px solid rgba(148, 163, 184, 0.2);
      border-radius: 0.35rem;
      padding: 0.2rem 0.45rem;
      cursor: pointer;
    }
    .palette-list {
      max-height: 340px;
      overflow-y: auto;
      padding: 0.5rem;
      display: flex;
      flex-direction: column;
      gap: 0.25rem;
    }
    .palette-item {
      width: 100%;
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 0.75rem 0.9rem;
      border-radius: 0.65rem;
      background: transparent;
      border: none;
      color: var(--text-primary);
      text-align: left;
      cursor: pointer;
      transition: background 0.15s ease;
    }
    .palette-item:hover {
      background: rgba(124, 58, 237, 0.1);
    }
    .item-label {
      font-weight: 500;
      font-size: 0.94rem;
    }
    .item-cat {
      font-size: 0.72rem;
      color: var(--text-muted);
    }
    .item-key {
      font-size: 0.72rem;
      color: var(--accent-cyan);
    }
    .empty-msg {
      padding: 1.5rem;
      text-align: center;
      color: var(--text-muted);
      font-size: 0.85rem;
    }
    @keyframes fadeIn {
      from { opacity: 0; }
      to { opacity: 1; }
    }
  `]
})
export class CommandPaletteComponent {
  @Input() isOpen = false;
  @Output() close = new EventEmitter<void>();
  @Output() inspectProject = new EventEmitter<ProjectItem>();
  @Output() copiedEmail = new EventEmitter<void>();

  readonly query = signal('');

  private readonly actions: PaletteAction[] = [
    { id: 'nav-hero', label: 'Go to Home & Terminal', category: 'Navigation', shortcut: '#hero', run: () => this.scrollTo('hero') },
    { id: 'nav-skills', label: 'Go to Tech Arsenal', category: 'Navigation', shortcut: '#skills', run: () => this.scrollTo('skills') },
    { id: 'nav-exp', label: 'Go to Work Experience', category: 'Navigation', shortcut: '#experience', run: () => this.scrollTo('experience') },
    { id: 'nav-proj', label: 'Go to Featured Projects', category: 'Navigation', shortcut: '#projects', run: () => this.scrollTo('projects') },
    { id: 'nav-ach', label: 'Go to Achievements & Education', category: 'Navigation', shortcut: '#achievements', run: () => this.scrollTo('achievements') },
    { id: 'nav-contact', label: 'Go to Contact', category: 'Navigation', shortcut: '#contact', run: () => this.scrollTo('contact') },
    { id: 'proj-1', label: 'Inspect FastTrackInvo Architecture', category: 'Projects', shortcut: 'Modal', run: () => this.inspectProject.emit(PROJECTS[0]) },
    { id: 'proj-2', label: 'Inspect QuickCart Architecture', category: 'Projects', shortcut: 'Modal', run: () => this.inspectProject.emit(PROJECTS[1]) },
    { id: 'copy-email', label: `Copy Email (${PROFILE.email})`, category: 'Actions', shortcut: 'Clipboard', run: () => this.copyEmail() },
    { id: 'open-gh', label: 'Open GitHub Profile', category: 'External', shortcut: '↗', run: () => window.open(PROFILE.github, '_blank', 'noopener') },
    { id: 'open-li', label: 'Open LinkedIn Profile', category: 'External', shortcut: '↗', run: () => window.open(PROFILE.linkedin, '_blank', 'noopener') }
  ];

  readonly filteredActions = computed(() => {
    const q = this.query().trim().toLowerCase();
    if (!q) return this.actions;
    return this.actions.filter(
      (a) => a.label.toLowerCase().includes(q) || a.category.toLowerCase().includes(q)
    );
  });

  @HostListener('document:keydown.escape')
  onEsc(): void {
    if (this.isOpen) this.close.emit();
  }

  execute(item: PaletteAction): void {
    this.close.emit();
    this.query.set('');
    item.run();
  }

  private scrollTo(id: string): void {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  }

  private copyEmail(): void {
    navigator.clipboard?.writeText(PROFILE.email);
    this.copiedEmail.emit();
  }
}

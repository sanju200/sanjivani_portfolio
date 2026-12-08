import { Component, EventEmitter, HostListener, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ProjectItem } from '../../data/portfolio.data';

@Component({
  selector: 'app-project-modal',
  standalone: true,
  imports: [CommonModule],
  template: `
    @if (project) {
      <div class="modal-backdrop" (click)="close.emit()">
        <div class="modal-card glass-card" (click)="$event.stopPropagation()">
          <div class="modal-header">
            <div>
              <span class="modal-badge font-mono">{{ project.badge }}</span>
              <h3 class="modal-title">{{ project.title }}</h3>
              <p class="modal-subtitle">{{ project.subtitle }}</p>
            </div>
            <button type="button" class="close-btn font-mono" (click)="close.emit()" aria-label="Close modal">
              ✕
            </button>
          </div>

          <p class="modal-desc">{{ project.description }}</p>

          <div class="arch-section">
            <div class="arch-label font-mono">ARCHITECTURE FLOW</div>
            <div class="arch-grid">
              @for (step of project.architectureSteps; track step.stage) {
                <div class="arch-node">
                  <div class="arch-stage font-mono">{{ step.stage }}</div>
                  <div class="arch-detail">{{ step.detail }}</div>
                </div>
              }
            </div>
          </div>

          <div class="modal-tech">
            @for (t of project.tech; track t) {
              <span class="tech-tag font-mono">{{ t }}</span>
            }
          </div>

          <div class="modal-footer">
            @if (project.liveLink) {
              <a [href]="project.liveLink" target="_blank" rel="noopener" class="btn-primary">
                Live Demo ↗
              </a>
            }
            <a
              [href]="project.link"
              target="_blank"
              rel="noopener"
              [class]="project.liveLink ? 'btn-secondary' : 'btn-primary'"
            >
              View on GitHub ↗
            </a>
            <button type="button" class="btn-secondary" (click)="close.emit()">
              Close
            </button>
          </div>
        </div>
      </div>
    }
  `,
  styles: [`
    .modal-backdrop {
      position: fixed;
      inset: 0;
      z-index: 110;
      background: rgba(3, 5, 10, 0.82);
      backdrop-filter: blur(10px);
      display: grid;
      place-items: center;
      padding: 1.25rem;
      animation: fadeIn 0.22s ease-out;
    }
    .modal-card {
      width: 100%;
      max-width: 680px;
      padding: 2rem;
      background: rgba(11, 15, 25, 0.96);
      background: var(--bg-modal);
      border: 1px solid var(--border-glow);
      animation: popUp 0.32s var(--ease-out-expo);
      max-height: 90vh;
      overflow-y: auto;
    }
    .modal-header {
      display: flex;
      justify-content: space-between;
      align-items: flex-start;
      gap: 1rem;
    }
    .modal-badge {
      font-size: 0.72rem;
      color: var(--accent-cyan);
      background: rgba(124, 58, 237, 0.08);
      border: 1px solid rgba(124, 58, 237, 0.2);
      padding: 0.25rem 0.65rem;
      border-radius: 999px;
    }
    .modal-title {
      font-family: var(--font-display);
      font-size: 1.85rem;
      margin: 0.75rem 0 0.2rem;
    }
    .modal-subtitle {
      color: var(--accent-indigo);
      margin: 0;
      font-weight: 500;
    }
    .close-btn {
      background: var(--bg-chip);
      border: 1px solid rgba(148, 163, 184, 0.2);
      color: var(--text-secondary);
      border-radius: 0.5rem;
      width: 36px;
      height: 36px;
      cursor: pointer;
    }
    .close-btn:hover { color: var(--accent-cyan); border-color: var(--accent-cyan); }
    .modal-desc {
      color: var(--text-secondary);
      margin: 1.25rem 0;
      line-height: 1.65;
    }
    .arch-label {
      font-size: 0.72rem;
      color: var(--text-muted);
      letter-spacing: 0.1em;
      margin-bottom: 0.75rem;
    }
    .arch-grid {
      display: grid;
      grid-template-columns: repeat(2, 1fr);
      gap: 0.85rem;
      margin-bottom: 1.5rem;
    }
    .arch-node {
      padding: 0.9rem 1rem;
      border-radius: 0.75rem;
      background: var(--bg-surface-subtle);
      border: 1px solid var(--border-subtle);
    }
    .arch-stage {
      font-size: 0.78rem;
      color: var(--accent-cyan);
      font-weight: 600;
      margin-bottom: 0.3rem;
    }
    .arch-detail {
      font-size: 0.85rem;
      color: var(--text-secondary);
    }
    .modal-tech {
      display: flex;
      flex-wrap: wrap;
      gap: 0.45rem;
      margin-bottom: 1.5rem;
    }
    .tech-tag {
      font-size: 0.72rem;
      padding: 0.25rem 0.6rem;
      border-radius: 0.4rem;
      background: var(--bg-chip);
      border: 1px solid rgba(148, 163, 184, 0.16);
      color: var(--text-secondary);
    }
    .modal-footer {
      display: flex;
      gap: 0.75rem;
      flex-wrap: wrap;
    }
    @media (max-width: 600px) {
      .arch-grid { grid-template-columns: 1fr; }
    }
    @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
    @keyframes popUp {
      from { opacity: 0; transform: scale(0.95) translateY(12px); }
      to { opacity: 1; transform: scale(1) translateY(0); }
    }
  `]
})
export class ProjectModalComponent {
  @Input() project: ProjectItem | null = null;
  @Output() close = new EventEmitter<void>();

  @HostListener('document:keydown.escape')
  onEsc(): void {
    if (this.project) this.close.emit();
  }
}

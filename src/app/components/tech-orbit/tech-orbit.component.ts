import {
  AfterViewInit,
  Component,
  ElementRef,
  EventEmitter,
  NgZone,
  OnDestroy,
  Output,
  ViewChild,
  inject,
  signal
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { SKILLS, SkillItem } from '../../data/portfolio.data';

interface OrbitNode {
  name: string;
  category: SkillItem['category'];
  x: number;
  y: number;
  z: number;
  px: number;
  py: number;
  scale: number;
  opacity: number;
  zIndex: number;
}

@Component({
  selector: 'app-tech-orbit',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div
      #stage
      class="orbit-stage glass-card border-beam-card"
      (mousemove)="onMouseMove($event)"
      (mouseleave)="onMouseLeave()"
    >
      <div class="orbit-label font-mono">3D INTERACTIVE STACK // MOVE CURSOR TO STEER</div>
      <div class="orbit-core" aria-hidden="true"></div>

      @for (node of nodes(); track node.name) {
        <button
          type="button"
          class="orbit-tag font-mono"
          [style.transform]="'translate3d(' + node.px + 'px, ' + node.py + 'px, 0) scale(' + node.scale + ')'"
          [style.opacity]="node.opacity"
          [style.zIndex]="node.zIndex"
          (click)="selectCategory.emit(node.category)"
          [title]="'Filter by ' + node.category"
        >
          {{ node.name }}
        </button>
      }
    </div>
  `,
  styles: [`
    .orbit-stage {
      position: relative;
      height: 360px;
      display: grid;
      place-items: center;
      overflow: hidden;
      background: radial-gradient(circle at center, rgba(52, 211, 153, 0.09), rgba(8, 20, 16, 0.88) 70%);
      margin: 2rem 0;
      user-select: none;
    }
    .orbit-label {
      position: absolute;
      top: 1rem;
      left: 1.25rem;
      font-size: 0.68rem;
      letter-spacing: 0.12em;
      color: var(--text-muted);
      z-index: 2;
    }
    .orbit-core {
      width: 110px;
      height: 110px;
      border-radius: 50%;
      background: radial-gradient(circle, rgba(52, 211, 153, 0.26), rgba(251, 191, 36, 0.14), transparent 72%);
      filter: blur(8px);
      animation: morphBlob 10s ease-in-out infinite;
    }
    .orbit-tag {
      position: absolute;
      padding: 0.4rem 0.85rem;
      border-radius: 999px;
      background: rgba(11, 27, 22, 0.88);
      border: 1px solid rgba(52, 211, 153, 0.32);
      color: var(--text-primary);
      font-size: 0.8rem;
      white-space: nowrap;
      cursor: pointer;
      box-shadow: 0 6px 20px -6px rgba(0, 0, 0, 0.7);
      transition: border-color 0.2s ease, color 0.2s ease, box-shadow 0.2s ease;
      will-change: transform, opacity;
    }
    .orbit-tag:hover {
      border-color: var(--accent-cyan);
      color: var(--accent-cyan);
      box-shadow: 0 0 22px rgba(52, 211, 153, 0.45);
    }
  `]
})
export class TechOrbitComponent implements AfterViewInit, OnDestroy {
  @ViewChild('stage', { static: true }) stageRef!: ElementRef<HTMLDivElement>;
  @Output() selectCategory = new EventEmitter<SkillItem['category']>();

  private readonly ngZone = inject(NgZone);
  readonly nodes = signal<OrbitNode[]>([]);

  private angleX = 0.004;
  private angleY = 0.006;
  private radius = 140;
  private rafId: number | null = null;
  private rawNodes: OrbitNode[] = [];

  ngAfterViewInit(): void {
    const subset = SKILLS.slice(0, 18);
    const total = subset.length;
    const goldenAngle = Math.PI * (3 - Math.sqrt(5));

    this.rawNodes = subset.map((s, i) => {
      const y = 1 - (i / (total - 1)) * 2;
      const r = Math.sqrt(1 - y * y);
      const theta = goldenAngle * i;
      return {
        name: s.name,
        category: s.category,
        x: Math.cos(theta) * r * this.radius,
        y: y * this.radius,
        z: Math.sin(theta) * r * this.radius,
        px: 0,
        py: 0,
        scale: 1,
        opacity: 1,
        zIndex: 1
      };
    });

    this.project();

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }

    this.ngZone.runOutsideAngular(() => {
      const tick = () => {
        this.rotate(this.angleX, this.angleY);
        this.project();
        this.rafId = requestAnimationFrame(tick);
      };
      this.rafId = requestAnimationFrame(tick);
    });
  }

  onMouseMove(e: MouseEvent): void {
    const rect = this.stageRef.nativeElement.getBoundingClientRect();
    const dx = (e.clientX - (rect.left + rect.width / 2)) / (rect.width / 2);
    const dy = (e.clientY - (rect.top + rect.height / 2)) / (rect.height / 2);
    this.angleY = dx * 0.022;
    this.angleX = -dy * 0.022;
  }

  onMouseLeave(): void {
    this.angleX = 0.004;
    this.angleY = 0.006;
  }

  private rotate(ax: number, ay: number): void {
    const cosX = Math.cos(ax);
    const sinX = Math.sin(ax);
    const cosY = Math.cos(ay);
    const sinY = Math.sin(ay);

    for (const n of this.rawNodes) {
      // Rotate around Y
      const x1 = n.x * cosY - n.z * sinY;
      const z1 = n.z * cosY + n.x * sinY;
      // Rotate around X
      const y2 = n.y * cosX - z1 * sinX;
      const z2 = z1 * cosX + n.y * sinX;

      n.x = x1;
      n.y = y2;
      n.z = z2;
    }
  }

  private project(): void {
    const focal = 340;
    const projected = this.rawNodes.map((n) => {
      const depth = focal / (focal - n.z);
      const scale = Math.max(0.65, Math.min(1.22, depth * 0.92));
      const opacity = Math.max(0.28, Math.min(1, (n.z + this.radius) / (2 * this.radius) + 0.25));
      return {
        ...n,
        px: Math.round(n.x * depth * 1.45 * 10) / 10,
        py: Math.round(n.y * depth * 0.92 * 10) / 10,
        scale: Number(scale.toFixed(3)),
        opacity: Number(opacity.toFixed(2)),
        zIndex: Math.round(n.z + this.radius)
      };
    });
    this.nodes.set(projected);
  }

  ngOnDestroy(): void {
    if (this.rafId !== null) {
      cancelAnimationFrame(this.rafId);
    }
  }
}

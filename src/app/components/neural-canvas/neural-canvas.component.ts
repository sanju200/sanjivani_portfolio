import {
  AfterViewInit,
  Component,
  ElementRef,
  NgZone,
  OnDestroy,
  ViewChild,
  inject
} from '@angular/core';

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  baseVx: number;
  baseVy: number;
  radius: number;
  color: string;
}

interface Shockwave {
  x: number;
  y: number;
  radius: number;
  maxRadius: number;
  alpha: number;
}

@Component({
  selector: 'app-neural-canvas',
  standalone: true,
  template: `<canvas #canvas class="neural-canvas" aria-hidden="true"></canvas>`,
  styles: [`
    :host {
      position: fixed;
      inset: 0;
      z-index: 0;
      pointer-events: none;
      display: block;
    }
    .neural-canvas {
      width: 100%;
      height: 100%;
      display: block;
    }
  `]
})
export class NeuralCanvasComponent implements AfterViewInit, OnDestroy {
  @ViewChild('canvas', { static: true }) canvasRef!: ElementRef<HTMLCanvasElement>;

  private readonly ngZone = inject(NgZone);
  private particles: Particle[] = [];
  private shockwaves: Shockwave[] = [];
  private rafId: number | null = null;
  private mouse = { x: -9999, y: -9999 };
  private width = 0;
  private height = 0;

  private readonly onResize = () => this.setupCanvas();
  private readonly onMouseMove = (e: MouseEvent) => {
    this.mouse.x = e.clientX;
    this.mouse.y = e.clientY;
  };
  private readonly onMouseLeave = () => {
    this.mouse.x = -9999;
    this.mouse.y = -9999;
  };
  private readonly onClick = (e: MouseEvent) => {
    this.shockwaves.push({
      x: e.clientX,
      y: e.clientY,
      radius: 8,
      maxRadius: 240,
      alpha: 0.75
    });

    // Apply radial impulse to nearby particles
    for (const p of this.particles) {
      const dx = p.x - e.clientX;
      const dy = p.y - e.clientY;
      const dist = Math.hypot(dx, dy);
      if (dist < 220 && dist > 1) {
        const impulse = ((220 - dist) / 220) * 5.2;
        p.vx += (dx / dist) * impulse;
        p.vy += (dy / dist) * impulse;
      }
    }
  };

  ngAfterViewInit(): void {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }

    this.ngZone.runOutsideAngular(() => {
      this.setupCanvas();
      window.addEventListener('resize', this.onResize, { passive: true });
      window.addEventListener('mousemove', this.onMouseMove, { passive: true });
      window.addEventListener('mouseleave', this.onMouseLeave, { passive: true });
      window.addEventListener('click', this.onClick, { passive: true });
      this.animate();
    });
  }

  private setupCanvas(): void {
    const canvas = this.canvasRef.nativeElement;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    this.width = window.innerWidth;
    this.height = window.innerHeight;
    canvas.width = this.width * dpr;
    canvas.height = this.height * dpr;

    const ctx = canvas.getContext('2d');
    if (ctx) {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    const count = Math.min(Math.floor((this.width * this.height) / 19000), 78);
    const palette = ['rgba(34, 211, 238, 0.8)', 'rgba(129, 140, 248, 0.75)', 'rgba(52, 211, 153, 0.65)'];
    this.particles = Array.from({ length: count }, () => {
      const vx = (Math.random() - 0.5) * 0.45;
      const vy = (Math.random() - 0.5) * 0.45;
      return {
        x: Math.random() * this.width,
        y: Math.random() * this.height,
        vx,
        vy,
        baseVx: vx,
        baseVy: vy,
        radius: Math.random() * 1.9 + 1,
        color: palette[Math.floor(Math.random() * palette.length)]
      };
    });
  }

  private animate(): void {
    const canvas = this.canvasRef.nativeElement;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.clearRect(0, 0, this.width, this.height);

    // Draw & update shockwave rings
    for (let s = this.shockwaves.length - 1; s >= 0; s--) {
      const wave = this.shockwaves[s];
      wave.radius += 7.5;
      wave.alpha *= 0.93;

      ctx.beginPath();
      ctx.arc(wave.x, wave.y, wave.radius, 0, Math.PI * 2);
      ctx.strokeStyle = `rgba(34, 211, 238, ${wave.alpha.toFixed(3)})`;
      ctx.lineWidth = 1.6;
      ctx.stroke();

      if (wave.radius >= wave.maxRadius || wave.alpha < 0.02) {
        this.shockwaves.splice(s, 1);
      }
    }

    const maxDist = 150;
    const mouseDist = 185;

    for (let i = 0; i < this.particles.length; i++) {
      const p = this.particles[i];

      // Smoothly damp velocity back to base drift after shockwaves
      p.vx += (p.baseVx - p.vx) * 0.04;
      p.vy += (p.baseVy - p.vy) * 0.04;

      p.x += p.vx;
      p.y += p.vy;

      if (p.x < 0 || p.x > this.width) {
        p.vx *= -1;
        p.baseVx *= -1;
      }
      if (p.y < 0 || p.y > this.height) {
        p.vy *= -1;
        p.baseVy *= -1;
      }

      const mdx = this.mouse.x - p.x;
      const mdy = this.mouse.y - p.y;
      const mDist = Math.hypot(mdx, mdy);
      if (mDist < mouseDist && mDist > 1) {
        const force = (mouseDist - mDist) / mouseDist;
        p.x -= (mdx / mDist) * force * 0.95;
        p.y -= (mdy / mDist) * force * 0.95;

        ctx.beginPath();
        ctx.strokeStyle = `rgba(34, 211, 238, ${(1 - mDist / mouseDist) * 0.34})`;
        ctx.lineWidth = 1.05;
        ctx.moveTo(p.x, p.y);
        ctx.lineTo(this.mouse.x, this.mouse.y);
        ctx.stroke();
      }

      ctx.beginPath();
      ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
      ctx.fillStyle = p.color;
      ctx.fill();

      for (let j = i + 1; j < this.particles.length; j++) {
        const q = this.particles[j];
        const dx = p.x - q.x;
        const dy = p.y - q.y;
        const dist = Math.hypot(dx, dy);
        if (dist < maxDist) {
          ctx.beginPath();
          ctx.strokeStyle = `rgba(148, 163, 184, ${(1 - dist / maxDist) * 0.16})`;
          ctx.lineWidth = 0.8;
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(q.x, q.y);
          ctx.stroke();
        }
      }
    }

    this.rafId = requestAnimationFrame(() => this.animate());
  }

  ngOnDestroy(): void {
    if (this.rafId !== null) {
      cancelAnimationFrame(this.rafId);
    }
    window.removeEventListener('resize', this.onResize);
    window.removeEventListener('mousemove', this.onMouseMove);
    window.removeEventListener('mouseleave', this.onMouseLeave);
    window.removeEventListener('click', this.onClick);
  }
}

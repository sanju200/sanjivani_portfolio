import {
  AfterViewInit,
  Component,
  ElementRef,
  NgZone,
  OnDestroy,
  ViewChild,
  inject
} from '@angular/core';

interface WaveRibbon {
  yRatio: number;
  amplitude: number;
  frequency: number;
  speed: number;
  phase: number;
  lineWidth: number;
  strokeStart: string;
  strokeMid: string;
  strokeEnd: string;
  fillAlpha: number;
}

interface Ripple {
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
  private ripples: Ripple[] = [];
  private rafId: number | null = null;
  private time = 0;
  private mouse = { x: -9999, y: -9999, smoothX: 0.5, smoothY: 0.5 };
  private width = 0;
  private height = 0;

  private readonly ribbons: WaveRibbon[] = [
    {
      yRatio: 0.28,
      amplitude: 46,
      frequency: 0.0028,
      speed: 0.008,
      phase: 0,
      lineWidth: 1.6,
      strokeStart: 'rgba(124, 58, 237, 0.04)',
      strokeMid: 'rgba(124, 58, 237, 0.22)',
      strokeEnd: 'rgba(192, 38, 211, 0.05)',
      fillAlpha: 0.045
    },
    {
      yRatio: 0.44,
      amplitude: 62,
      frequency: 0.0022,
      speed: -0.006,
      phase: 1.6,
      lineWidth: 1.4,
      strokeStart: 'rgba(167, 139, 250, 0.04)',
      strokeMid: 'rgba(139, 92, 246, 0.2)',
      strokeEnd: 'rgba(124, 58, 237, 0.06)',
      fillAlpha: 0.04
    },
    {
      yRatio: 0.62,
      amplitude: 54,
      frequency: 0.0031,
      speed: 0.007,
      phase: 3.1,
      lineWidth: 1.5,
      strokeStart: 'rgba(192, 38, 211, 0.03)',
      strokeMid: 'rgba(167, 139, 250, 0.22)',
      strokeEnd: 'rgba(124, 58, 237, 0.05)',
      fillAlpha: 0.035
    },
    {
      yRatio: 0.78,
      amplitude: 40,
      frequency: 0.0025,
      speed: -0.005,
      phase: 4.5,
      lineWidth: 1.2,
      strokeStart: 'rgba(192, 38, 211, 0.03)',
      strokeMid: 'rgba(139, 92, 246, 0.16)',
      strokeEnd: 'rgba(167, 139, 250, 0.04)',
      fillAlpha: 0.03
    }
  ];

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
    this.ripples.push({
      x: e.clientX,
      y: e.clientY,
      radius: 10,
      maxRadius: 260,
      alpha: 0.55
    });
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
  }

  private animate(): void {
    const canvas = this.canvasRef.nativeElement;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.clearRect(0, 0, this.width, this.height);
    this.time += 1;

    const targetX = this.mouse.x > 0 ? this.mouse.x / Math.max(this.width, 1) : 0.5;
    const targetY = this.mouse.y > 0 ? this.mouse.y / Math.max(this.height, 1) : 0.5;
    this.mouse.smoothX += (targetX - this.mouse.smoothX) * 0.04;
    this.mouse.smoothY += (targetY - this.mouse.smoothY) * 0.04;

    // Draw flowing topographic aurora silk ribbons
    for (const ribbon of this.ribbons) {
      const baseY = this.height * ribbon.yRatio + (this.mouse.smoothY - 0.5) * 32;
      const t = this.time * ribbon.speed + ribbon.phase;

      ctx.beginPath();
      const step = 24;
      for (let x = -step; x <= this.width + step; x += step) {
        const wave1 = Math.sin(x * ribbon.frequency + t) * ribbon.amplitude;
        const wave2 = Math.cos(x * ribbon.frequency * 0.55 - t * 1.3 + this.mouse.smoothX * 2.2) * (ribbon.amplitude * 0.45);
        let y = baseY + wave1 + wave2;

        if (this.mouse.x > 0) {
          const dx = x - this.mouse.x;
          const dy = y - this.mouse.y;
          const dist = Math.hypot(dx, dy);
          if (dist < 220) {
            const push = ((220 - dist) / 220) * 26;
            y += dy >= 0 ? push : -push;
          }
        }

        if (x === -step) {
          ctx.moveTo(x, y);
        } else {
          ctx.lineTo(x, y);
        }
      }

      const grad = ctx.createLinearGradient(0, baseY - ribbon.amplitude, this.width, baseY + ribbon.amplitude);
      grad.addColorStop(0, ribbon.strokeStart);
      grad.addColorStop(0.5, ribbon.strokeMid);
      grad.addColorStop(1, ribbon.strokeEnd);

      ctx.strokeStyle = grad;
      ctx.lineWidth = ribbon.lineWidth;
      ctx.stroke();

      // Subtle translucent silk wash below each ribbon
      ctx.lineTo(this.width + step, this.height);
      ctx.lineTo(-step, this.height);
      ctx.closePath();

      const fillGrad = ctx.createLinearGradient(0, baseY - ribbon.amplitude, 0, this.height);
      fillGrad.addColorStop(0, `rgba(167, 139, 250, ${ribbon.fillAlpha})`);
      fillGrad.addColorStop(0.45, `rgba(196, 181, 253, ${ribbon.fillAlpha * 0.7})`);
      fillGrad.addColorStop(1, 'rgba(246, 243, 255, 0)');
      ctx.fillStyle = fillGrad;
      ctx.fill();
    }

    // Draw & update click ripples
    for (let r = this.ripples.length - 1; r >= 0; r--) {
      const ripple = this.ripples[r];
      ripple.radius += 6.5;
      ripple.alpha *= 0.93;

      ctx.beginPath();
      ctx.arc(ripple.x, ripple.y, ripple.radius, 0, Math.PI * 2);
      ctx.strokeStyle = `rgba(124, 58, 237, ${ripple.alpha.toFixed(3)})`;
      ctx.lineWidth = 1.4;
      ctx.stroke();

      if (ripple.radius >= ripple.maxRadius || ripple.alpha < 0.02) {
        this.ripples.splice(r, 1);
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

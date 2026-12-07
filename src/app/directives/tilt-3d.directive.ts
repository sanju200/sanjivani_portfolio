import {
  Directive,
  ElementRef,
  HostListener,
  Input,
  OnInit,
  Renderer2,
  inject
} from '@angular/core';

@Directive({
  selector: '[appTilt3d]',
  standalone: true
})
export class Tilt3dDirective implements OnInit {
  @Input() tiltMax = 8;
  @Input() tiltScale = 1.015;

  private readonly el = inject(ElementRef<HTMLElement>);
  private readonly renderer = inject(Renderer2);
  private rafId: number | null = null;

  ngOnInit(): void {
    const node = this.el.nativeElement;
    this.renderer.setStyle(node, 'transform-style', 'preserve-3d');
    this.renderer.setStyle(node, 'will-change', 'transform');
    this.renderer.setStyle(node, 'transition', 'transform 0.4s cubic-bezier(0.16, 1, 0.3, 1)');
  }

  @HostListener('mousemove', ['$event'])
  onMouseMove(event: MouseEvent): void {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const node = this.el.nativeElement;
    const rect = node.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    const px = x / rect.width;
    const py = y / rect.height;

    const rotateY = (px - 0.5) * this.tiltMax * 2;
    const rotateX = (0.5 - py) * this.tiltMax * 2;

    if (this.rafId !== null) {
      cancelAnimationFrame(this.rafId);
    }

    this.rafId = requestAnimationFrame(() => {
      node.style.setProperty('--mx', `${(px * 100).toFixed(1)}%`);
      node.style.setProperty('--my', `${(py * 100).toFixed(1)}%`);
      node.style.transition = 'transform 0.08s ease-out';
      node.style.transform = `perspective(1000px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) scale3d(${this.tiltScale}, ${this.tiltScale}, ${this.tiltScale})`;
    });
  }

  @HostListener('mouseleave')
  onMouseLeave(): void {
    if (this.rafId !== null) {
      cancelAnimationFrame(this.rafId);
    }
    const node = this.el.nativeElement;
    node.style.transition = 'transform 0.55s cubic-bezier(0.16, 1, 0.3, 1)';
    node.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)';
  }
}

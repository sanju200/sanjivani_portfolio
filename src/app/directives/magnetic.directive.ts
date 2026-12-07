import {
  Directive,
  ElementRef,
  HostListener,
  Input,
  inject
} from '@angular/core';

@Directive({
  selector: '[appMagnetic]',
  standalone: true
})
export class MagneticDirective {
  @Input() magneticStrength = 0.28;

  private readonly el = inject(ElementRef<HTMLElement>);

  @HostListener('mousemove', ['$event'])
  onMouseMove(event: MouseEvent): void {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const node = this.el.nativeElement;
    const rect = node.getBoundingClientRect();
    const dx = (event.clientX - (rect.left + rect.width / 2)) * this.magneticStrength;
    const dy = (event.clientY - (rect.top + rect.height / 2)) * this.magneticStrength;
    node.style.transition = 'transform 0.15s ease-out';
    node.style.transform = `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0)`;
  }

  @HostListener('mouseleave')
  onMouseLeave(): void {
    const node = this.el.nativeElement;
    node.style.transition = 'transform 0.5s cubic-bezier(0.34, 1.56, 0.64, 1)';
    node.style.transform = 'translate3d(0, 0, 0)';
  }
}

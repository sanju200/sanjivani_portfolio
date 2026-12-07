import {
  Directive,
  ElementRef,
  Input,
  OnDestroy,
  OnInit,
  inject
} from '@angular/core';

@Directive({
  selector: '[appCountUp]',
  standalone: true
})
export class CountUpDirective implements OnInit, OnDestroy {
  @Input('appCountUp') target = 0;
  @Input() countSuffix = '';
  @Input() countDuration = 1400;

  private readonly el = inject(ElementRef<HTMLElement>);
  private observer?: IntersectionObserver;
  private rafId: number | null = null;
  private hasRun = false;

  ngOnInit(): void {
    this.el.nativeElement.textContent = `0${this.countSuffix}`;

    if (typeof IntersectionObserver === 'undefined') {
      this.el.nativeElement.textContent = `${this.target}${this.countSuffix}`;
      return;
    }

    this.observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting && !this.hasRun) {
            this.hasRun = true;
            this.animate();
            this.observer?.disconnect();
          }
        }
      },
      { threshold: 0.3 }
    );
    this.observer.observe(this.el.nativeElement);
  }

  private animate(): void {
    const start = performance.now();
    const step = (now: number) => {
      const progress = Math.min((now - start) / this.countDuration, 1);
      const eased = 1 - Math.pow(1 - progress, 4);
      const current = Math.round(eased * this.target);
      this.el.nativeElement.textContent = `${current}${this.countSuffix}`;
      if (progress < 1) {
        this.rafId = requestAnimationFrame(step);
      }
    };
    this.rafId = requestAnimationFrame(step);
  }

  ngOnDestroy(): void {
    this.observer?.disconnect();
    if (this.rafId !== null) {
      cancelAnimationFrame(this.rafId);
    }
  }
}

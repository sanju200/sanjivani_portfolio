import {
  Directive,
  ElementRef,
  Input,
  OnInit,
  Renderer2,
  inject
} from '@angular/core';

@Directive({
  selector: '[appSplitText]',
  standalone: true
})
export class SplitTextDirective implements OnInit {
  @Input('appSplitText') text = '';
  @Input() splitDelay = 28;
  @Input() splitBaseDelay = 120;

  private readonly el = inject(ElementRef<HTMLElement>);
  private readonly renderer = inject(Renderer2);

  ngOnInit(): void {
    const content = this.text || this.el.nativeElement.textContent || '';
    if (!content) return;

    if (typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      this.el.nativeElement.textContent = content;
      return;
    }

    this.el.nativeElement.textContent = '';
    const chars = Array.from(content);

    chars.forEach((char, idx) => {
      const span = this.renderer.createElement('span');
      this.renderer.addClass(span, 'split-char');
      this.renderer.setStyle(span, 'animation-delay', `${this.splitBaseDelay + idx * this.splitDelay}ms`);
      span.textContent = char === ' ' ? '\u00A0' : char;
      this.renderer.appendChild(this.el.nativeElement, span);
    });
  }
}

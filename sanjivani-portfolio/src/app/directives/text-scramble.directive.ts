import {
  Directive,
  ElementRef,
  Input,
  OnChanges,
  OnDestroy,
  SimpleChanges,
  inject
} from '@angular/core';

const CHARS = '!<>-_\\/[]{}—=+*^?#_01';

@Directive({
  selector: '[appTextScramble]',
  standalone: true
})
export class TextScrambleDirective implements OnChanges, OnDestroy {
  @Input('appTextScramble') targetText = '';

  private readonly el = inject(ElementRef<HTMLElement>);
  private rafId: number | null = null;

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['targetText'] && this.targetText) {
      this.scrambleTo(this.targetText);
    }
  }

  private scrambleTo(newText: string): void {
    if (this.rafId !== null) {
      cancelAnimationFrame(this.rafId);
    }

    if (typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      this.el.nativeElement.textContent = newText;
      return;
    }

    const oldText = this.el.nativeElement.textContent ?? '';
    const length = Math.max(oldText.length, newText.length);
    const queue: { from: string; to: string; start: number; end: number; char?: string }[] = [];

    for (let i = 0; i < length; i++) {
      const from = oldText[i] || '';
      const to = newText[i] || '';
      const start = Math.floor(Math.random() * 16);
      const end = start + Math.floor(Math.random() * 18) + 8;
      queue.push({ from, to, start, end });
    }

    let frame = 0;
    const update = () => {
      let output = '';
      let complete = 0;
      for (const item of queue) {
        if (frame >= item.end) {
          complete++;
          output += item.to;
        } else if (frame >= item.start) {
          if (!item.char || Math.random() < 0.28) {
            item.char = CHARS[Math.floor(Math.random() * CHARS.length)];
          }
          output += item.char;
        } else {
          output += item.from;
        }
      }

      this.el.nativeElement.textContent = output;
      if (complete < queue.length) {
        frame++;
        this.rafId = requestAnimationFrame(update);
      }
    };

    this.rafId = requestAnimationFrame(update);
  }

  ngOnDestroy(): void {
    if (this.rafId !== null) {
      cancelAnimationFrame(this.rafId);
    }
  }
}

import { Directive, ElementRef, Input, OnDestroy, OnInit, inject } from '@angular/core';

@Directive({
  selector: '[appCountUp]',
  standalone: true,
})
export class CountUpDirective implements OnInit, OnDestroy {
  @Input({ required: true }) appCountUp = 0;
  @Input() countSuffix = '';

  private readonly element = inject(ElementRef<HTMLElement>);
  private observer?: IntersectionObserver;
  private frameId = 0;

  ngOnInit(): void {
    this.element.nativeElement.textContent = `0${this.countSuffix}`;
    if (typeof IntersectionObserver === 'undefined') {
      this.renderFinalValue();
      return;
    }

    this.observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      this.observer?.disconnect();
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        this.renderFinalValue();
      } else {
        this.animate();
      }
    });
    this.observer.observe(this.element.nativeElement);
  }

  ngOnDestroy(): void {
    this.observer?.disconnect();
    cancelAnimationFrame(this.frameId);
  }

  private animate(): void {
    const start = performance.now();
    const duration = 1100;
    const tick = (now: number): void => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - (1 - progress) ** 3;
      const value = Number.isInteger(this.appCountUp)
        ? Math.round(this.appCountUp * eased)
        : Number((this.appCountUp * eased).toFixed(1));
      this.element.nativeElement.textContent = `${value.toLocaleString('en-IN')}${this.countSuffix}`;
      if (progress < 1) this.frameId = requestAnimationFrame(tick);
    };
    this.frameId = requestAnimationFrame(tick);
  }

  private renderFinalValue(): void {
    this.element.nativeElement.textContent =
      `${this.appCountUp.toLocaleString('en-IN')}${this.countSuffix}`;
  }
}

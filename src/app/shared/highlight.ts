import { Directive, ElementRef, HostListener, input, Renderer2 } from '@angular/core';

@Directive({
  selector: '[appHighlight]',
  host: {
    '[style.transition]': '"background-color 0.25s ease"',
  }
})
export class Highlight {
  highlightColor = input<string,string>('yellow', {
    alias: 'appHighlight',
    transform: (value: string) => value || 'yellow'
  });

  constructor(private el: ElementRef, private renderer: Renderer2) {
  }

  @HostListener('mouseenter')
  onMouseEnter(): void {
    this.renderer.setStyle(
      this.el.nativeElement,
      'background-color',
      this.highlightColor()
    );
  }

  @HostListener('mouseleave')
  onMouseLeave(): void {
    this.renderer.setStyle(
      this.el.nativeElement,
      'background-color',
      'transparent'
    );
  }
}



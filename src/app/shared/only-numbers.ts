import {Directive, ElementRef, HostListener, Renderer2,inject} from '@angular/core';

@Directive({
  selector: '[appOnlyNumbers]',
})
export class OnlyNumbers {

  private inputElem = inject(ElementRef<HTMLInputElement>);
  private renderer = inject(Renderer2);

  @HostListener('input')
  onInput(): void {
    const input = this.inputElem.nativeElement;

    const cleanValue = input.value.replace(/[^0-9]/g, '');

    this.renderer.setProperty(
      input,
      'value',
      cleanValue
    );
  }
}
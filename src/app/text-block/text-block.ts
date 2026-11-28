import { Component, signal } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-text-block',
  styleUrl: './text-block.css',
  templateUrl: './text-block.html',
})
export class TextBlock {
  protected readonly isVisible = signal(true);
  toggleVisibility(): void {
       this.isVisible.update(val => !val);

}
}

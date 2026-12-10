import { Component, signal } from '@angular/core';
import { TruncatePipe } from '../shared/pipes/truncate-pipe';

@Component({
  selector: 'app-pipe-demo',
  standalone: true,
  imports: [TruncatePipe],
  templateUrl: './pipe-demo.html',
  styleUrl: './pipe-demo.css'
})
export class PipeDemo {

  description = signal(
    'Angular — це сучасний фреймворк для розробки вебзастосунків. Він дозволяє створювати складні інтерактивні інтерфейси та односторінкові застосунки.'
  );

  // Множина номерів розгорнутих прикладів
  expandedExamples = signal<Set<number>>(new Set());

  handleClick(event: MouseEvent) {
    const target = event.target as HTMLElement;
    const button = target.closest('button[data-example]');
    if (!button) {
      return;
    }
    const exampleNumber = Number(button.getAttribute('data-example'));
    this.expandedExamples.update(current => {
      const updated = new Set(current);
      if (updated.has(exampleNumber)) {
        updated.delete(exampleNumber);
      } else {
        updated.add(exampleNumber);
      }
      return updated;
    });
  }
}
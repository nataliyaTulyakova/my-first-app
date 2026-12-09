import { Component, signal } from '@angular/core';
import {TruncatePipe} from '../shared/pipes/truncate-pipe'

@Component({
  imports: [TruncatePipe],
  selector: 'app-pipe-demo',
  styleUrl: './pipe-demo.css',
  templateUrl: './pipe-demo.html',
})
export class PipeDemo {

   protected description = signal('Angular - це сучасний фреймворк для розробки вебзастосунків. Він дозволяє створювати складні інтерактивні інтерфейси та односторінкові застосунки.');
}

import { Component, signal } from '@angular/core';
import{Highlight} from '../shared/highlight' 
@Component({
  imports: [Highlight],
  selector: 'app-high-light-demo',
  styleUrl: './high-light-demo.css',
  templateUrl: './high-light-demo.html',
})
export class HighLightDemo {
  protected readonly bgcolor = signal('red');
}

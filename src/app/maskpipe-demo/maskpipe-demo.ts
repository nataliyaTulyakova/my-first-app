
import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MaskinfPipe } from '../shared/pipes/maskinf-pipe';
@Component({
  imports: [FormsModule, MaskinfPipe],
  selector: 'app-maskpipe-demo',
  styleUrl: './maskpipe-demo.css',
  templateUrl: './maskpipe-demo.html',
})
export class MaskpipeDemo {
  protected readonly cardNumber = signal('');
  protected readonly phoneNumber = signal('');

}

import { Component, signal } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-developer-card',
  styleUrl: './developer-card.css',
  templateUrl: './developer-card.html',
})
export class DeveloperCard {
  protected username = signal('Олексій');
  protected role = signal('Frontend Developer');
  protected avatarUrl = 'oleksii.png';
  protected isLoggedIn = signal(true);

  protected logout() {
    this.isLoggedIn.set(false);
  }

  protected login() {
    this.isLoggedIn.set(true);
  }
}



import { Component, signal } from '@angular/core';
import { UserProfile } from './user-profile/user-profile';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { DeveloperCard } from './developer-card/developer-card';

@Component({  imports: [RouterOutlet,  RouterLink, RouterLinkActive, DeveloperCard],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('my-first-app');
}


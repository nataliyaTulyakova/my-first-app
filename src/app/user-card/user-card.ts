import { Component, computed, signal} from '@angular/core';

@Component({
  imports: [],
  selector: 'app-user-card',
  styleUrl: './user-card.css',
  templateUrl: './user-card.html',
  host: {
    '[class.active]': 'isOnline()',
    '[class.inactive]': '!isOnline()'
  }
})
export class UserCard {

  protected username = signal('Олексій');
  protected  role = signal('Frontend Developer');
  protected avatarUrl = signal('https://angular.dev');  
  protected isOnline = signal(true);
  protected skillsCount = signal(5);
  protected doubling = computed(() => this.skillsCount()*2);
  protected switchToOffline (){
     this.isOnline.set(false);
  }
  protected toggleActive(){
      this.isOnline.update(currentState => !currentState);
  }
}

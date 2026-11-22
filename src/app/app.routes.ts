import { Routes } from '@angular/router';

import { UserProfile } from './user-profile/user-profile';
import { UserCard } from './user-card/user-card';


export const routes: Routes = [
    {path: 'user-profile', component: UserProfile},
    {path: 'user-card', component: UserCard}
];


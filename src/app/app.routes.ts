import { Routes } from '@angular/router';

import { UserProfile } from './user-profile/user-profile';
import { UserCard } from './user-card/user-card';
import { TextBlock } from './text-block/text-block';
import { OrderTracking } from './order-tracking/order-tracking';


export const routes: Routes = [
    {path: 'user-profile', component: UserProfile},
    {path: 'user-card', component: UserCard},
    {path: 'text-block', component: TextBlock},
    {path: 'order-tracking', component: OrderTracking},

];


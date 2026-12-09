import { Routes } from '@angular/router';

import { UserProfile } from './user-profile/user-profile';
import { UserCard } from './user-card/user-card';
import { TextBlock } from './text-block/text-block';
import { OrderTracking } from './order-tracking/order-tracking';
import { Counter } from './counter/counter';
import { HighLightDemo } from './high-light-demo/high-light-demo';
import { NumberInput } from './number-input/number-input'
import { PipeDemo } from './pipe-demo/pipe-demo';
import { MaskpipeDemo } from './maskpipe-demo/maskpipe-demo';

export const routes: Routes = [
    { path: 'user-profile', component: UserProfile },
    { path: 'user-card', component: UserCard },
    { path: 'text-block', component: TextBlock },
    { path: 'order-tracking', component: OrderTracking },
    { path: 'counter', component: Counter },
    { path: 'highlightdirect', component: HighLightDemo },
    { path: 'numberinput', component: NumberInput },
    { path: 'truncatedemo', component: PipeDemo },
    { path: 'maskinfodemo', component: MaskpipeDemo},

];


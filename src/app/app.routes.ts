import { Routes } from '@angular/router';
import { Home } from './products/home/home';

export const routes: Routes = [
    {path:"products/home",component: Home},
    {path:"products",redirectTo: "products/home",pathMatch:"full"},
    {path:"",redirectTo: "products/home",pathMatch:"full"},

];

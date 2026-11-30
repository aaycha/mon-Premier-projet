import { Routes } from '@angular/router';
import { ListConf } from './list-conf/list-conf';
import { Home } from './pages/home/home';
import { NotFound } from './pages/not-found/not-found';

// 1-first step prepare the routes table
export const routes: Routes = [
    { path: 'home',      component: Home },
    { path: 'list-conf', component: ListConf },
    { path: '',          redirectTo: 'home', pathMatch: 'full' },
    { path: '**',        component: NotFound },   // wildcard → page 404
];

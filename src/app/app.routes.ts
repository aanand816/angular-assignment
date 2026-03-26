import { Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home';
import { ApiDataComponent } from './pages/api-data/api-data';
import { FormPageComponent } from './pages/form-page/form-page';

export const routes: Routes = [
    { path: '', component: HomeComponent },
    { path: 'api-data', component: ApiDataComponent },
    { path: 'form', component: FormPageComponent },
    { path: '**', redirectTo: '' },
];
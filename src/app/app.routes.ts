import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { About } from './pages/about/about';
import { Contact } from './pages/contact/contact';
import { User } from './pages/user/user';
import { Admin } from './pages/admin/admin';
import { Product } from './pages/product/product';

export const routes: Routes = [

    {path:'', component:Home},
    {path:'about', component:About },
    {path:'contact', component:Contact},
    {path:'user', component:User},
    {path:'admin', component:Admin},
    {path:'product',component:Product}
   
];

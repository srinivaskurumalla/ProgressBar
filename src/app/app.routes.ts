import { Routes } from '@angular/router';
import { ProgressBarComponent } from '../components/progress-bar/progress-bar.component';
import { SearchAutoCompleteComponent } from '../components/search-auto-complete/search-auto-complete.component';
import { PaginationComponent } from '../components/pagination/pagination.component';

export const routes: Routes = [
    {path:'',component:PaginationComponent},
    {path:'search',component:SearchAutoCompleteComponent},
    {path:'progressbar',component:ProgressBarComponent}
];

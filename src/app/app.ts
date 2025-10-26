import { Component } from '@angular/core';
import { SeriesListComponent } from './modules/series/components/series-list/series-list';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [SeriesListComponent], 
  templateUrl: './app.html'
})
export class App {
  title = 'TV Series Management';
}
import { Component, OnInit } from '@angular/core';
import { CommonModule, DecimalPipe } from '@angular/common';
import { HttpClientModule } from '@angular/common/http';
import { Serie } from '../../models/serie';
import { SeriesService } from '../../services/series';

@Component({
  selector: 'app-series-list',
  standalone: true,
  imports: [
    CommonModule, 
    HttpClientModule,
    DecimalPipe 
  ],
  templateUrl: './series-list.html',
  styleUrls: ['./series-list.css']
})
export class SeriesListComponent implements OnInit {
  series: Serie[] = [];
  averageSeasons: number = 0;

  constructor(private seriesService: SeriesService) { }

  ngOnInit(): void {
    this.loadSeries();
  }

  loadSeries(): void {
    this.seriesService.getSeries().subscribe(
      (data: Serie[]) => {
        this.series = data;
        this.calculateAverageSeasons();
      },
      error => {
        console.error('Error loading series:', error);
      }
    );
  }

  calculateAverageSeasons(): void {
    if (this.series.length > 0) {
      const totalSeasons = this.series.reduce((sum, serie) => sum + serie.seasons, 0);
      this.averageSeasons = totalSeasons / this.series.length;
    }
  }
}
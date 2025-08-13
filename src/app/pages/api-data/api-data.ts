import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CountriesService } from '../../services/countriesService';

@Component({
  selector: 'app-api-data',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './api-data.html',
  styleUrls: ['./api-data.css']
})
export class ApiData implements OnInit {
  countries: any[] = [];
  loading = true;

  constructor(private countriesService: CountriesService) {}

  ngOnInit() {
    this.countriesService.getCountries().subscribe({
      next: (data) => {
        this.countries = data;
        this.loading = false;
      },
      error: (err) => {
        console.error('Error fetching data', err);
        this.loading = false;
      }
    });
  }
}

import { HttpClient } from '@angular/common/http';
import { Component, OnInit, computed, signal } from '@angular/core';

export interface WeatherForecast {
  date: string;
  temperatureC: number;
  temperatureF: number;
  summary: string;
}

@Component({
  selector: 'app-weather',
  standalone: false,
  templateUrl: './weather.html',
  styleUrl: './weather.css',
})
export class Weather implements OnInit {
  public readonly forecasts = signal<WeatherForecast[]>([]);
  public readonly loading = signal(false);
  public readonly error = signal<string | null>(null);
  public readonly unit = signal<'C' | 'F'>('C');
  public readonly lastUpdated = signal<Date | null>(null);

  public readonly avgTemp = computed(() => {
    const list = this.forecasts();
    if (list.length === 0) return 0;
    const sum = list.reduce((acc, f) => acc + (this.unit() === 'C' ? f.temperatureC : f.temperatureF), 0);
    return Math.round(sum / list.length);
  });

  public readonly highTemp = computed(() => {
    const list = this.forecasts();
    if (list.length === 0) return 0;
    return Math.max(...list.map((f) => (this.unit() === 'C' ? f.temperatureC : f.temperatureF)));
  });

  public readonly lowTemp = computed(() => {
    const list = this.forecasts();
    if (list.length === 0) return 0;
    return Math.min(...list.map((f) => (this.unit() === 'C' ? f.temperatureC : f.temperatureF)));
  });

  constructor(private http: HttpClient) {}

  ngOnInit(): void {
    this.getForecasts();
  }

  getForecasts(): void {
    this.loading.set(true);
    this.error.set(null);

    this.http.get<WeatherForecast[]>('/weatherforecast').subscribe({
      next: (result) => {
        this.forecasts.set(result);
        this.lastUpdated.set(new Date());
        this.loading.set(false);
      },
      error: (err) => {
        console.error(err);
        this.error.set('Could not load weather forecast. Make sure the ASP.NET backend is running.');
        this.loading.set(false);
      },
    });
  }

  toggleUnit(nextUnit: 'C' | 'F'): void {
    this.unit.set(nextUnit);
  }

  getDisplayTemp(forecast: WeatherForecast): number {
    return this.unit() === 'C' ? forecast.temperatureC : forecast.temperatureF;
  }

  getSummaryIcon(summary: string): string {
    const s = summary.toLowerCase();
    if (s.includes('freez') || s.includes('bracing')) return '❄️';
    if (s.includes('chilly') || s.includes('cool')) return '🌬️';
    if (s.includes('mild')) return '⛅';
    if (s.includes('warm') || s.includes('balmy')) return '🌤️';
    if (s.includes('hot') || s.includes('swelter') || s.includes('scorch')) return '☀️';
    return '🌡️';
  }

  getTempClass(tempC: number): string {
    if (tempC <= 0) return 'temp-cold';
    if (tempC <= 15) return 'temp-cool';
    if (tempC <= 28) return 'temp-warm';
    return 'temp-hot';
  }
}

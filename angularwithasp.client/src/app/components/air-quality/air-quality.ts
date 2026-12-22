import { HttpClient, HttpParams } from '@angular/common/http';
import { Component, OnInit, computed, signal } from '@angular/core';

export interface AirQualityMetrics {
  city: string;
  aqi: number;
  status: string;
  pm25: number;
  pm10: number;
  humidity: number;
  windSpeedKmh: number;
  uvIndex: number;
  visibilityKm: number;
  pressureHpa: number;
  advisory: string;
  updatedAt: string;
}

@Component({
  selector: 'app-air-quality',
  standalone: false,
  templateUrl: './air-quality.html',
  styleUrl: './air-quality.css',
})
export class AirQuality implements OnInit {
  public readonly metrics = signal<AirQualityMetrics[]>([]);
  public readonly loading = signal(false);
  public readonly error = signal<string | null>(null);
  public readonly selectedCity = signal<string>('all');
  public readonly cities = ['Bengaluru', 'Mumbai', 'New Delhi', 'London', 'New York', 'Tokyo'];

  public readonly averageAqi = computed(() => {
    const list = this.metrics();
    if (list.length === 0) return 0;
    return Math.round(list.reduce((sum, item) => sum + item.aqi, 0) / list.length);
  });

  public readonly cleanestCity = computed(() => {
    const list = this.metrics();
    if (list.length === 0) return null;
    return list.reduce((best, curr) => (curr.aqi < best.aqi ? curr : best), list[0]);
  });

  constructor(private http: HttpClient) {}

  ngOnInit(): void {
    this.loadMetrics();
  }

  onCityChange(city: string): void {
    this.selectedCity.set(city);
    this.loadMetrics();
  }

  loadMetrics(): void {
    this.loading.set(true);
    this.error.set(null);

    const city = this.selectedCity();
    const params = city !== 'all' ? new HttpParams().set('city', city) : undefined;

    this.http.get<AirQualityMetrics[]>('/api/airquality', { params }).subscribe({
      next: (data) => {
        this.metrics.set(data);
        this.loading.set(false);
      },
      error: (err) => {
        console.error(err);
        this.error.set('Could not load air quality metrics. Ensure the ASP.NET backend is running.');
        this.loading.set(false);
      },
    });
  }

  getStatusClass(status: string): string {
    switch (status.toLowerCase()) {
      case 'good':
        return 'aqi-good';
      case 'moderate':
        return 'aqi-moderate';
      case 'sensitive':
        return 'aqi-sensitive';
      default:
        return 'aqi-poor';
    }
  }

  getAqiPercent(aqi: number): number {
    return Math.min(100, Math.round((aqi / 250) * 100));
  }
}

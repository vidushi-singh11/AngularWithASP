import { Component, OnDestroy, OnInit, computed, signal } from '@angular/core';

interface CityClockOption {
  id: string;
  city: string;
  region: string;
  timeZone: string;
}

const ALL_CITIES: CityClockOption[] = [
  { id: 'bengaluru', city: 'Bengaluru', region: 'India', timeZone: 'Asia/Kolkata' },
  { id: 'london', city: 'London', region: 'United Kingdom', timeZone: 'Europe/London' },
  { id: 'new-york', city: 'New York', region: 'United States', timeZone: 'America/New_York' },
  { id: 'tokyo', city: 'Tokyo', region: 'Japan', timeZone: 'Asia/Tokyo' },
  { id: 'dubai', city: 'Dubai', region: 'UAE', timeZone: 'Asia/Dubai' },
  { id: 'sydney', city: 'Sydney', region: 'Australia', timeZone: 'Australia/Sydney' },
  { id: 'san-francisco', city: 'San Francisco', region: 'United States', timeZone: 'America/Los_Angeles' },
  { id: 'singapore', city: 'Singapore', region: 'Singapore', timeZone: 'Asia/Singapore' },
  { id: 'berlin', city: 'Berlin', region: 'Germany', timeZone: 'Europe/Berlin' },
];

@Component({
  selector: 'app-world-clock',
  standalone: false,
  templateUrl: './world-clock.html',
  styleUrl: './world-clock.css',
})
export class WorldClock implements OnInit, OnDestroy {
  private timerId: ReturnType<typeof setInterval> | null = null;

  public readonly now = signal<Date>(new Date());
  public readonly use24Hour = signal(false);
  public readonly selectedIds = signal<string[]>(['bengaluru', 'london', 'new-york', 'tokyo']);
  public readonly cityToAdd = signal<string>('');

  public readonly activeCities = computed(() =>
    this.selectedIds()
      .map((id) => ALL_CITIES.find((c) => c.id === id))
      .filter((c): c is CityClockOption => !!c)
  );

  public readonly availableCities = computed(() => {
    const chosen = new Set(this.selectedIds());
    return ALL_CITIES.filter((c) => !chosen.has(c.id));
  });

  ngOnInit(): void {
    this.timerId = setInterval(() => {
      this.now.set(new Date());
    }, 1000);
  }

  ngOnDestroy(): void {
    if (this.timerId !== null) {
      clearInterval(this.timerId);
    }
  }

  setFormat(is24Hour: boolean): void {
    this.use24Hour.set(is24Hour);
  }

  addCity(): void {
    const id = this.cityToAdd();
    if (!id || this.selectedIds().includes(id)) return;
    this.selectedIds.update((list) => [...list, id]);
    this.cityToAdd.set('');
  }

  removeCity(id: string): void {
    this.selectedIds.update((list) => list.filter((item) => item !== id));
  }

  formatTime(timeZone: string): string {
    return new Intl.DateTimeFormat('en-US', {
      timeZone,
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: !this.use24Hour(),
    }).format(this.now());
  }

  formatDate(timeZone: string): string {
    return new Intl.DateTimeFormat('en-US', {
      timeZone,
      weekday: 'short',
      month: 'short',
      day: 'numeric',
    }).format(this.now());
  }

  getTimeZoneOffset(timeZone: string): string {
    const parts = new Intl.DateTimeFormat('en-US', {
      timeZone,
      timeZoneName: 'shortOffset',
    }).formatToParts(this.now());
    return parts.find((p) => p.type === 'timeZoneName')?.value ?? timeZone;
  }

  isDaytime(timeZone: string): boolean {
    const hourStr = new Intl.DateTimeFormat('en-US', {
      timeZone,
      hour: 'numeric',
      hour12: false,
    }).format(this.now());
    const hour = Number(hourStr);
    return hour >= 6 && hour < 18;
  }
}

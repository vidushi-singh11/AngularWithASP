import { Component, signal } from '@angular/core';

interface NavTab {
  path: string;
  label: string;
  icon: string;
}

@Component({
  selector: 'app-root',
  standalone: false,
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('Weather & Daily Hub');

  protected readonly navTabs: NavTab[] = [
    { path: '/weather', label: 'Weather', icon: '⛅' },
    { path: '/air-quality', label: 'Air Quality', icon: '🍃' },
    { path: '/world-clock', label: 'World Clock', icon: '🕒' },
    { path: '/tasks', label: 'Planner', icon: '✅' },
  ];
}

import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { Weather } from './components/weather/weather';
import { AirQuality } from './components/air-quality/air-quality';
import { WorldClock } from './components/world-clock/world-clock';
import { Tasks } from './components/tasks/tasks';

const routes: Routes = [
  { path: '', redirectTo: 'weather', pathMatch: 'full' },
  { path: 'weather', component: Weather },
  { path: 'air-quality', component: AirQuality },
  { path: 'world-clock', component: WorldClock },
  { path: 'tasks', component: Tasks },
  { path: '**', redirectTo: 'weather' },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }

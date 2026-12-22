import { HttpClientModule } from '@angular/common/http';
import { NgModule, provideBrowserGlobalErrorListeners } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { BrowserModule } from '@angular/platform-browser';
import { AppRoutingModule } from './app-routing-module';
import { App } from './app';
import { Weather } from './components/weather/weather';
import { AirQuality } from './components/air-quality/air-quality';
import { WorldClock } from './components/world-clock/world-clock';
import { Tasks } from './components/tasks/tasks';

@NgModule({
  declarations: [
    App,
    Weather,
    AirQuality,
    WorldClock,
    Tasks
  ],
  imports: [
    BrowserModule,
    HttpClientModule,
    FormsModule,
    AppRoutingModule
  ],
  providers: [
    provideBrowserGlobalErrorListeners(),
  ],
  bootstrap: [App]
})
export class AppModule { }

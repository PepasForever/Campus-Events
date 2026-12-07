import { Component, effect, inject, signal } from '@angular/core';
import { DatePipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { CampusEvent } from '../campus-event';
import { EventApi, EventStats } from '../event-api';
import { EventCard } from '../event-card/event-card';

@Component({
  imports: [EventCard, RouterLink, DatePipe],
  selector: 'app-event-list',
  styleUrl: './event-list.css',
  templateUrl: './event-list.html',
})
export class EventList {
  private api = inject(EventApi);

  events = signal<CampusEvent[]>([]);
  stats = signal<EventStats | null>(null);
  loading = signal(true);
  error = signal<string | null>(null);
  search = signal('');
  sort = signal<'date' | 'title'>('date');

  constructor() {
    this.api.getStats().subscribe({
      next: (stats) => this.stats.set(stats),
      error: () => this.stats.set(null),
    });

    effect((onCleanup) => {
      const q = this.search();
      const s = this.sort();

      const timer = setTimeout(() => {
        this.loading.set(true);
        this.error.set(null);

        this.api.getAll(q, s).subscribe({
          next: (events) => {
            this.events.set(events);
            this.loading.set(false);
          },
          error: () => {
            this.error.set('Could not load events. Is the server running?');
            this.loading.set(false);
          },
        });
      }, 250);

      onCleanup(() => clearTimeout(timer));
    });
  }
}
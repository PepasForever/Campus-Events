import { Component, computed, signal } from '@angular/core';
import { CampusEvent } from '../campus-event';
import { EventCard } from '../event-card/event-card';

@Component({
  imports: [EventCard],
  selector: 'app-event-list',
  styleUrl: './event-list.css',
  templateUrl: './event-list.html',
})
export class EventList {
  events = signal<CampusEvent[]>([
    {
      id: 1,
      title: 'Welcome party for Erasmus students',
      description: 'Meet the other exchange students, eat pizza and get your welcome pack.',
      date: '2026-10-15T18:00',
      location: 'Main hall, building A',
      capacity: 120,
    },
    {
      id: 2,
      title: 'Hackathon: apps for the city',
      description: 'Build an app that makes life in Kraków easier.',
      date: '2026-11-07T09:00',
      location: 'Lab 204',
      capacity: 40,
    },
    {
      id: 3,
      title: 'Board game night',
      description: '',
      date: '2026-10-22T19:00',
      location: 'Student club',
      capacity: 30,
    },
    {
      id: 4,
      title: 'Christmas Market',
      description: 'Enjoy the best Christmas in the world!',
      date: '2026-12-24T20:00',
      location: 'Market Square',
      capacity: 200,
    },
  ]);

  search = signal('');
  sortBy = signal<'date' | 'title'>('date');

  visibleEvents = computed(() => {
    const q = this.search().toLowerCase();
    const filtered = this.events().filter((e) => e.title.toLowerCase().includes(q));

    return [...filtered].sort((a, b) =>
      this.sortBy() === 'title'
        ? a.title.localeCompare(b.title)
        : a.date.localeCompare(b.date)
    );
  });

  upcomingEvents = computed(() =>
    this.visibleEvents().filter((e) => new Date(e.date) > new Date())
  );

  pastEvents = computed(() =>
    this.visibleEvents().filter((e) => new Date(e.date) <= new Date())
  );

favourites = signal<number[]>([]);

toggleFavourite(event: CampusEvent) {
  const id = event.id;
  if (this.favourites().includes(id)) {
    this.favourites.set(this.favourites().filter((x) => x !== id));
  } else {
    this.favourites.set([...this.favourites(), id]);
  }
}
}
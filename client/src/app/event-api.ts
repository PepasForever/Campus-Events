import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { CampusEvent, NewCampusEvent } from './campus-event';

const API_URL = 'http://localhost:3000/api';

export interface EventStats {
  count: number;
  totalCapacity: number;
  nextEvent: CampusEvent | null;
}

@Injectable({
  providedIn: 'root',
})
export class EventApi {
  private http = inject(HttpClient);

  getAll(q = '', sort = 'date'): Observable<CampusEvent[]> {
    let params = new HttpParams();
    if (q.trim()) {
      params = params.set('q', q.trim());
    }
    if (sort) {
      params = params.set('sort', sort);
    }
    return this.http.get<CampusEvent[]>(`${API_URL}/events`, { params });
  }

  getOne(id: number): Observable<CampusEvent> {
    return this.http.get<CampusEvent>(`${API_URL}/events/${id}`);
  }

  getStats(): Observable<EventStats> {
    return this.http.get<EventStats>(`${API_URL}/stats`);
  }

  create(event: NewCampusEvent): Observable<CampusEvent> {
    return this.http.post<CampusEvent>(`${API_URL}/events`, event);
  }

  update(id: number, event: NewCampusEvent): Observable<CampusEvent> {
    return this.http.put<CampusEvent>(`${API_URL}/events/${id}`, event);
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${API_URL}/events/${id}`);
  }
}
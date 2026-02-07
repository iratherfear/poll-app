import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Vote } from '../models/vote.model';
import { Poll } from '../models/poll.model';

@Injectable({
  providedIn: 'root',
})
export class PollService {
  private baseUrl = 'http://localhost:8080/poll';

  constructor(private http: HttpClient) {}

  createPoll(poll: Poll) : Observable<Poll> {
    return this.http.post<Poll>(this.baseUrl, poll);
  }

  getPolls() : Observable<Poll[]> {
    return this.http.get<Poll[]>(this.baseUrl);
  }

  vote(vote: Vote): Observable<void> {
    return this.http.post<void>(`${this.baseUrl}/vote`, vote);
  }
}

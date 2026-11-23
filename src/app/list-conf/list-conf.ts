import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Conference } from '../models/conference';

@Component({
  selector: 'app-list-conf',
  imports: [CommonModule],
  templateUrl: './list-conf.html',
  styleUrl: './list-conf.css',
})
export class ListConf {
  conferences: Conference[] = [
    {
      id: 1,
      title: 'Angular 21 Conference',
      date: '2027-11-15',
      place: 'Tunis',
      maxParticipants: 30,
      nbParticipants: 5,
      picture: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800&auto=format&fit=crop&q=80',
    },
    {
      id: 2,
      title: 'Signals Workshop',
      date: '2027-11-30',
      place: 'Ariana',
      maxParticipants: 20,
      nbParticipants: 14,
      picture: 'https://images.unsplash.com/photo-1505373877841-8d25f7d46678?w=800&auto=format&fit=crop&q=80',
    },
    {
      id: 3,
      title: 'Web Conference',
      date: '2027-11-20',
      place: 'Sousse',
      maxParticipants: 15,
      nbParticipants: 15,
      picture: 'https://images.unsplash.com/photo-1511578314322-379afb476865?w=800&auto=format&fit=crop&q=80',
    },
  ];
}

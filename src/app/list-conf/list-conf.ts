import { Component, OnInit } from '@angular/core';
import { CommonModule, DatePipe, UpperCasePipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Conference } from '../models/conference';

@Component({
  selector: 'app-list-conf',
  imports: [CommonModule, DatePipe, UpperCasePipe, FormsModule],
  templateUrl: './list-conf.html',
  styleUrl: './list-conf.css',
})
export class ListConf implements OnInit {
  list: Conference[] = [];
  titlesearch: string = '';

  ngOnInit(): void {
    this.list = [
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
      {
        id: 4,
        title: 'AI & Data Science Summit',
        date: '2027-12-05',
        place: 'Sfax',
        maxParticipants: 40,
        nbParticipants: 15,
        picture: 'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=800&auto=format&fit=crop&q=80',
      },
      {
        id: 5,
        title: 'Cybersecurity Forum',
        date: '2027-12-18',
        place: 'Monastir',
        maxParticipants: 25,
        nbParticipants: 21,
        picture: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=800&auto=format&fit=crop&q=80',
      },
      {
        id: 6,
        title: 'DevOps & Cloud Days',
        date: '2028-01-12',
        place: 'Nabeul',
        maxParticipants: 18,
        nbParticipants: 18,
        picture: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800&auto=format&fit=crop&q=80',
      },
    ];
  }

  getAvailablePlaces(conf: Conference): number {
    const max = conf.maxParticipants ?? 0;
    const current = conf.nbParticipants ?? 0;
    return Math.max(0, max - current);
  }

  participate(conf: Conference): void {
    if (this.getAvailablePlaces(conf) > 0 && conf.nbParticipants !== undefined) {
      conf.nbParticipants++;
    }
  }

  getButtonClass(conf: Conference): string {
    const places = this.getAvailablePlaces(conf);
    if (places === 0) return 'btn-inscrire-red';
    if (places < 10) return 'btn-inscrire-orange';
    return 'btn-inscrire-green';
  }

  matchesSearch(conf: Conference): boolean {
    if (!this.titlesearch.trim()) return true;
    return conf.title.toLowerCase().includes(this.titlesearch.trim().toLowerCase());
  }

  get filteredCount(): number {
    return this.list.filter(c => this.matchesSearch(c)).length;
  }
}

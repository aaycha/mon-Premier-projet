import { Component, OnInit } from '@angular/core';
import { CommonModule, DatePipe, UpperCasePipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { Conference } from '../models/conference';
import { ConferenceService } from '../services/conference-service';

@Component({
  selector: 'app-list-conf',
  imports: [CommonModule, DatePipe, UpperCasePipe, FormsModule],
  templateUrl: './list-conf.html',
  styleUrl: './list-conf.css',
})
export class ListConf implements OnInit {
  list: Conference[] = [];
  titlesearch: string = '';

  constructor(
    private conferenceService: ConferenceService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.list = this.conferenceService.getConferences();
  }

  // Navigation vers la page de détails
  goToDetail(id?: number): void {
    if (id !== undefined) {
      this.router.navigate(['/conference', id]);
    }
  }

  getAvailablePlaces(conf: Conference): number {
    const max = conf.maxParticipants ?? conf.nbrMax ?? 0;
    const current = conf.nbParticipants ?? conf.nbrReservation ?? 0;
    return Math.max(0, max - current);
  }

  participate(conf: Conference): void {
    if (this.getAvailablePlaces(conf) > 0) {
      if (conf.nbParticipants !== undefined) {
        conf.nbParticipants++;
      }
      if (conf.nbrReservation !== undefined) {
        conf.nbrReservation++;
      }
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
    return this.list.filter((c) => this.matchesSearch(c)).length;
  }
}

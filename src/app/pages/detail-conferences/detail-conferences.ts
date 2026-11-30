import { Component, OnInit } from '@angular/core';
import { CommonModule, DatePipe, UpperCasePipe } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Conference } from '../../models/conference';
import { ConferenceService } from '../../services/conference-service';

@Component({
  selector: 'app-detail-conferences',
  imports: [CommonModule, DatePipe, UpperCasePipe, RouterLink],
  templateUrl: './detail-conferences.html',
  styleUrl: './detail-conferences.css',
})
export class DetailConferences implements OnInit {
  conference: Conference | undefined;
  idParam: string | null = null;

  constructor(
    private conferenceService: ConferenceService,
    private currentRoute: ActivatedRoute
  ) {}

  ngOnInit(): void {
    // 1. Récupération de l'identifiant depuis l'URL
    this.idParam = this.currentRoute.snapshot.params['id'];
    console.log('ID reçu dans la route:', this.idParam);

    // 2. Conversion en nombre (Number) car conf.id est un number alors que params['id'] est un string
    const id = Number(this.idParam);

    // 3. Recherche dans la liste du service
    this.conference = this.conferenceService.list.find((conf) => conf.id === id);
    console.log('Conférence trouvée:', this.conference);
  }

  // Calcul du nombre de places restantes
  getAvailablePlaces(): number {
    if (!this.conference) return 0;
    const max = this.conference.maxParticipants ?? this.conference.nbrMax ?? 0;
    const current = this.conference.nbParticipants ?? this.conference.nbrReservation ?? 0;
    return Math.max(0, max - current);
  }

  // Taux de remplissage en pourcentage pour la barre de progression
  getOccupancyRate(): number {
    if (!this.conference) return 0;
    const max = this.conference.maxParticipants ?? this.conference.nbrMax ?? 0;
    const current = this.conference.nbParticipants ?? this.conference.nbrReservation ?? 0;
    if (max === 0) return 0;
    return Math.min(100, Math.round((current / max) * 100));
  }

  // Inscription interactive
  participate(): void {
    if (this.conference && this.getAvailablePlaces() > 0) {
      if (this.conference.nbParticipants !== undefined) {
        this.conference.nbParticipants++;
      }
      if (this.conference.nbrReservation !== undefined) {
        this.conference.nbrReservation++;
      }
    }
  }

  // Couleur du bouton selon les règles du Prosit
  getButtonClass(): string {
    const places = this.getAvailablePlaces();
    if (places === 0) return 'btn-inscrire-red';
    if (places < 10) return 'btn-inscrire-orange';
    return 'btn-inscrire-green';
  }
}

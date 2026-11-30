import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule, DatePipe, UpperCasePipe } from '@angular/common';
import { Router } from '@angular/router';
import { Conference } from '../../models/conference';
import { ConferenceService } from '../../services/conference-service';

@Component({
  selector: 'app-home',
  imports: [FormsModule, CommonModule, DatePipe, UpperCasePipe],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home implements OnInit {
  // Profil utilisateur
  user = {
    nom: 'Ahmed',
    email: 'ahmed@email.com',
  };

  // Liste des amis
  amis: string[] = ['Sami', 'Sarra', 'Amine'];

  // Zone de notifications
  nbNotifications: number = 2;
  showNotifications: boolean = false;
  notificationsList: string[] = [
    'Votre inscription à la conférence Angular 21 a été confirmée.',
    'La conférence Signals Workshop commence dans 5 jours.',
  ];

  // Liste des conférences
  list: Conference[] = [];
  titlesearch: string = '';

  constructor(
    private conferenceService: ConferenceService,
    private router: Router
  ) { }

  ngOnInit(): void {
    // Récupération de la liste des conférences depuis le service
    this.list = this.conferenceService.getConferences();
  }

  // Navigation vers la page de détails
  goToDetail(id?: number): void {
    if (id !== undefined) {
      this.router.navigate(['/conference', id]);
    }
  }

  // Basculer l'affichage des notifications
  toggleNotifications(): void {
    this.showNotifications = !this.showNotifications;
  }

  // Calcul du nombre de places restantes
  getAvailablePlaces(conference: Conference): number {
    const max = conference.maxParticipants ?? conference.nbrMax ?? 0;
    const current = conference.nbParticipants ?? conference.nbrReservation ?? 0;
    return Math.max(0, max - current);
  }

  // Inscription : augmente le nombre de participants de 1 pour chaque clic
  participate(conference: Conference): void {
    if (this.getAvailablePlaces(conference) > 0) {
      if (conference.nbParticipants !== undefined) {
        conference.nbParticipants++;
      }
      if (conference.nbrReservation !== undefined) {
        conference.nbrReservation++;
      }
    }
  }

  // Couleur du bouton selon les règles du Prosit
  getButtonClass(conference: Conference): string {
    const places = this.getAvailablePlaces(conference);
    if (places === 0) {
      return 'btn-inscrire-red';
    } else if (places < 10) {
      return 'btn-inscrire-orange';
    } else {
      return 'btn-inscrire-green';
    }
  }

  // Vérifie si la conférence correspond à la recherche
  matchesSearch(conference: Conference): boolean {
    if (!this.titlesearch || this.titlesearch.trim() === '') {
      return true;
    }
    return conference.title.toLowerCase().includes(this.titlesearch.trim().toLowerCase());
  }

  get filteredCount(): number {
    return this.list.filter((conf) => this.matchesSearch(conf)).length;
  }
}

import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule, DatePipe, UpperCasePipe } from '@angular/common';
import { Conference } from '../../models/conference';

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

  constructor() {}

  ngOnInit(): void {
    // Liste statique des conférences selon le Prosit 1
    this.list = [
      {
        id: 1,
        title: 'Angular 21 Conference',
        description: 'Découverte approfondie des fonctionnalités avancées d’Angular 21',
        date: '2027-11-15',
        place: 'Tunis',
        maxParticipants: 30,
        nbParticipants: 5,
        nbrMax: 30,
        nbrReservation: 5,
        address: 'Tunis',
        picture: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800&auto=format&fit=crop&q=80',
      },
      {
        id: 2,
        title: 'Signals Workshop',
        description: 'Atelier pratique sur la réactivité moderne avec les Signals',
        date: '2027-11-30',
        place: 'Ariana',
        maxParticipants: 20,
        nbParticipants: 14,
        nbrMax: 20,
        nbrReservation: 14,
        address: 'Ariana',
        picture: 'https://images.unsplash.com/photo-1505373877841-8d25f7d46678?w=800&auto=format&fit=crop&q=80',
      },
      {
        id: 3,
        title: 'Web Conference',
        description: 'Panorama des standards et architectures web modernes',
        date: '2027-11-20',
        place: 'Sousse',
        maxParticipants: 15,
        nbParticipants: 15,
        nbrMax: 15,
        nbrReservation: 15,
        address: 'Sousse',
        picture: 'https://images.unsplash.com/photo-1511578314322-379afb476865?w=800&auto=format&fit=crop&q=80',
      },
      {
        id: 4,
        title: 'AI & Data Science Summit',
        description: 'Applications concrètes de l’intelligence artificielle générative et du Machine Learning',
        date: '2027-12-05',
        place: 'Sfax',
        maxParticipants: 40,
        nbParticipants: 15,
        nbrMax: 40,
        nbrReservation: 15,
        address: 'Sfax',
        picture: 'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=800&auto=format&fit=crop&q=80',
      },
      {
        id: 5,
        title: 'Cybersecurity Forum',
        description: 'Enjeux de sécurité offensive, cloud security et protection des données',
        date: '2027-12-18',
        place: 'Monastir',
        maxParticipants: 25,
        nbParticipants: 21,
        nbrMax: 25,
        nbrReservation: 21,
        address: 'Monastir',
        picture: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=800&auto=format&fit=crop&q=80',
      },
      {
        id: 6,
        title: 'DevOps & Cloud Days',
        description: 'Automatisation CI/CD, Kubernetes et architectures micro-services',
        date: '2028-01-12',
        place: 'Nabeul',
        maxParticipants: 18,
        nbParticipants: 18,
        nbrMax: 18,
        nbrReservation: 18,
        address: 'Nabeul',
        picture: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800&auto=format&fit=crop&q=80',
      },
    ];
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

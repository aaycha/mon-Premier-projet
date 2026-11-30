import { Injectable } from '@angular/core';
import { Conference } from '../models/conference';

@Injectable({
  providedIn: 'root',
})
export class ConferenceService {
  // Liste des conférences accessible via list ou conferences
  list: Conference[] = [
    {
      id: 1,
      title: 'Angular 21 Conference',
      description: 'Découverte approfondie des fonctionnalités avancées d’Angular 21 : Signals réactifs, contrôle de flux natif (@if, @for), composants standalone et nouvelles optimisations de build.',
      date: '2027-11-15',
      place: 'Tunis',
      address: 'Palais des Congrès, Tunis',
      maxParticipants: 30,
      nbParticipants: 5,
      nbrMax: 30,
      nbrReservation: 5,
      picture: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800&auto=format&fit=crop&q=80',
    },
    {
      id: 2,
      title: 'Signals Workshop',
      description: 'Atelier pratique sur la réactivité moderne avec les Signals, les computed signals et les effects dans une application Angular d’entreprise.',
      date: '2027-11-30',
      place: 'Ariana',
      address: 'Technopôle El Ghazala, Ariana',
      maxParticipants: 20,
      nbParticipants: 14,
      nbrMax: 20,
      nbrReservation: 14,
      picture: 'https://images.unsplash.com/photo-1505373877841-8d25f7d46678?w=800&auto=format&fit=crop&q=80',
    },
    {
      id: 3,
      title: 'Web Conference',
      description: 'Panorama complet des standards du web moderne : Web Components, Micro-frontends, performances et architectures évolutives pour 2027.',
      date: '2027-11-20',
      place: 'Sousse',
      address: 'Hôtel Sousse Palace, Sousse',
      maxParticipants: 15,
      nbParticipants: 15,
      nbrMax: 15,
      nbrReservation: 15,
      picture: 'https://images.unsplash.com/photo-1511578314322-379afb476865?w=800&auto=format&fit=crop&q=80',
    },
    {
      id: 4,
      title: 'AI & Data Science Summit',
      description: 'Applications concrètes de l’intelligence artificielle générative, grands modèles de langage (LLM) et pipelines de données dans l’industrie tech.',
      date: '2027-12-05',
      place: 'Sfax',
      address: 'Hôtel Les Oliviers Palace, Sfax',
      maxParticipants: 40,
      nbParticipants: 15,
      nbrMax: 40,
      nbrReservation: 15,
      picture: 'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=800&auto=format&fit=crop&q=80',
    },
    {
      id: 5,
      title: 'Cybersecurity Forum',
      description: 'Enjeux majeurs de sécurité applicative : protection contre les cyberattaques, sécurité Cloud, audits de code et conformité des données.',
      date: '2027-12-18',
      place: 'Monastir',
      address: 'Hôtel Regency, Monastir',
      maxParticipants: 25,
      nbParticipants: 21,
      nbrMax: 25,
      nbrReservation: 21,
      picture: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=800&auto=format&fit=crop&q=80',
    },
    {
      id: 6,
      title: 'DevOps & Cloud Days',
      description: 'Automatisation des pipelines CI/CD, conteneurisation Docker, orchestration Kubernetes et bonnes pratiques GitOps.',
      date: '2028-01-12',
      place: 'Nabeul',
      address: 'Hôtel Khayam Garden, Nabeul',
      maxParticipants: 18,
      nbParticipants: 18,
      nbrMax: 18,
      nbrReservation: 18,
      picture: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800&auto=format&fit=crop&q=80',
    },
  ];

  // Alias
  get conferences(): Conference[] {
    return this.list;
  }

  // Méthode pour obtenir la liste
  getConferences(): Conference[] {
    return this.list;
  }

  // Méthode pour trouver une conférence par ID (supporte string ou number)
  getConferenceById(id: number | string): Conference | undefined {
    const numId = Number(id);
    return this.list.find((c) => c.id === numId);
  }
}

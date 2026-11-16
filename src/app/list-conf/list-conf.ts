import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

export interface Conference {
  picture: string;
  title: string;
  date: string;
  address: string;
  available_places: number;
}

@Component({
  selector: 'app-list-conf',
  imports: [CommonModule],
  templateUrl: './list-conf.html',
  styleUrl: './list-conf.css',
})
export class ListConf {
  conferences: Conference[] = [
    {
      picture: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800&auto=format&fit=crop&q=80',
      title: 'Angular & Modern Web Summit',
      date: '15/12/2026',
      address: 'Palais des Congrès, Tunis',
      available_places: 45
    },
    {
      picture: 'https://images.unsplash.com/photo-1505373877841-8d25f7d46678?w=800&auto=format&fit=crop&q=80',
      title: 'Intelligence Artificielle & Data Science',
      date: '22/12/2026',
      address: 'Technopôle El Ghazala, Ariana',
      available_places: 12
    },
    {
      picture: 'https://images.unsplash.com/photo-1511578314322-379afb476865?w=800&auto=format&fit=crop&q=80',
      title: 'Cybersecurity & Cloud Forum',
      date: '10/01/2027',
      address: 'Hôtel Africa, Tunis',
      available_places: 0
    },
    {
      picture: 'https://images.unsplash.com/photo-1475721027785-f74eccf877e2?w=800&auto=format&fit=crop&q=80',
      title: 'Mobile & IoT DevCon',
      date: '25/01/2027',
      address: 'Sousse Palace, Sousse',
      available_places: 28
    },
    {
      picture: 'https://images.unsplash.com/photo-1528605248644-14dd04022da1?w=800&auto=format&fit=crop&q=80',
      title: 'DevOps & Kubernetes Days',
      date: '05/02/2027',
      address: 'Centre Urbain Nord, Tunis',
      available_places: 8
    },
    {
      picture: 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=800&auto=format&fit=crop&q=80',
      title: 'UX/UI & Product Design Meetup',
      date: '18/02/2027',
      address: 'Les Berges du Lac, Tunis',
      available_places: 50
    }
  ];
}

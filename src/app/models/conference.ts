export interface Conference {
  id?: number;
  title: string;
  description?: string;
  date: string;
  place?: string;
  address?: string;
  maxParticipants?: number;
  nbParticipants?: number;
  nbrMax?: number;
  nbrReservation?: number;
  picture?: string;
}

export class Conference {
  id?: number;
  title!: string;
  description?: string;
  date!: string;
  place?: string;
  address?: string;
  maxParticipants?: number;
  nbParticipants?: number;
  nbrMax?: number;
  nbrReservation?: number;
  picture?: string;
}

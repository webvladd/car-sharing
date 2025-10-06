export type Role = 'passenger' | 'driver';

export type Coords = { lat: number; lng: number };

export type Ride = {
  id: string;
  role: Role;
  from: string;
  to: string;
  when: string;
  coords: Coords;
};

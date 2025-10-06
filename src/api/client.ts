import type { FlagsResponse, Ride, Role } from '@/types';

export async function fetchHealth() {
  const response = await fetch('/api/health');

  if (!response.ok) {
    throw new Error('health failed');
  }

  return response.json() as Promise<{ status: 'ok' }>;
}

export async function fetchFlags() {
  const response = await fetch('/api/flags');

  if (!response.ok) {
    throw new Error('flags failed');
  }

  return response.json() as Promise<FlagsResponse>;
}

export async function fetchRides(role?: Role) {
  const url = role
    ? `/api/rides?role=${encodeURIComponent(role)}`
    : '/api/rides';

  const response = await fetch(url);

  if (!response.ok) {
    throw new Error('rides failed');
  }

  return response.json() as Promise<{ rides: Ride[] }>;
}

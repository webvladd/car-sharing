import type { Ride } from './models';

export type FlagsResponse = {
  passengerRouteMap: boolean;
  driverRouteMapPreview: boolean;
};

export type RidesResponse = { rides: Ride[] };

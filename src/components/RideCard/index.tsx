import { Card } from 'antd-mobile';

import rideDateFormatter from '@/utils/rideDateFormatter';

import MapPlaceholder from '@/components/MapPlaceholder';

import s from './RideCard.module.css';

import type { Ride } from '@/types';

type Props = {
  ride: Ride;
  showMap: boolean;
};

function RideCard({ ride, showMap }: Props) {
  return (
    <Card title={`${ride.from} → ${ride.to}`} className={s.ride_card}>
      <div className={s.trip_date}>{rideDateFormatter(ride.when)}</div>

      {showMap ? (
        <MapPlaceholder coords={ride.coords} />
      ) : (
        <div className={s.disabled_flag}>Map disabled</div>
      )}
    </Card>
  );
}

export default RideCard;

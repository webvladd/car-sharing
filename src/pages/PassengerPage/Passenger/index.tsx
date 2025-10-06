import { useEffect, useState } from 'react';

import { Result } from 'antd-mobile';

import { fetchRides } from '@/api/client';

import { useFeatureFlags } from '@/flags/featureFlagStore';

import RideCard from '@/components/RideCard';
import SpinnerLoading from '@/components/SpinnerLoading';

import type { Ride } from '@/types';

function Passenger() {
  const [rides, setRides] = useState<Ride[] | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  const showMap = useFeatureFlags((state) => state.flags.passengerRouteMap);

  useEffect(() => {
    fetchRides('passenger')
      .then((data) => {
        setRides(data.rides);
      })
      .catch((err) => {
        setError(err instanceof Error ? err : new Error(String(err)));
      })
      .finally(() => {
        setIsLoading(false);
      });
  }, []);

  if (isLoading === true) {
    return <SpinnerLoading color='primary' />;
  }

  if (error !== null) {
    return (
      <Result
        status='error'
        title='Failed to load rides'
        description={error.message ?? String(error)}
      />
    );
  }

  if (!rides || rides.length === 0) {
    return (
      <Result
        status='info'
        title='No data available'
        description='No rides yet'
      />
    );
  }

  return (
    <>
      {rides?.map((ride) => (
        <RideCard key={ride.id} ride={ride} showMap={showMap} />
      ))}
    </>
  );
}

export default Passenger;

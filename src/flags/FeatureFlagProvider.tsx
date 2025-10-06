import { useEffect, type PropsWithChildren } from 'react';

import { fetchFlags } from '@/api/client';

import { useFeatureFlags } from '@/flags/featureFlagStore';

export function FeatureFlagProvider({ children }: PropsWithChildren) {
  const setFlags = useFeatureFlags((state) => state.setFlags);

  useEffect(() => {
    let isCancelled = false;

    fetchFlags()
      .then((flagsFromServer) => {
        if (!isCancelled) {
          setFlags(flagsFromServer);
        }
      })
      .catch(() => {
        if (!isCancelled) {
          setFlags({ passengerRouteMap: false, driverRouteMapPreview: false });
        }
      });
    return () => {
      isCancelled = true;
    };
  }, [setFlags]);

  return <>{children}</>;
}

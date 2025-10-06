import { create } from 'zustand';

import type { FlagsResponse, FeatureFlagState } from '@/types';

const defaultFlags: FlagsResponse = {
  passengerRouteMap: false,
  driverRouteMapPreview: false
};

export const useFeatureFlags = create<FeatureFlagState>(
  (setState, getState) => ({
    flags: defaultFlags,
    loaded: false,
    isEnabled: (key) => !!getState().flags[key],
    enable: (key) => {
      setState((prev) => ({ flags: { ...prev.flags, [key]: true } }));
    },
    disable: (key) => {
      setState((prev) => ({ flags: { ...prev.flags, [key]: false } }));
    },
    setFlags: (flags) => {
      setState(() => ({ flags, loaded: true }));
    }
  })
);

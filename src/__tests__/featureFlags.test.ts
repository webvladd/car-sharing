import { describe, it, expect } from 'vitest';

import { useFeatureFlags } from '@/flags/featureFlagStore';

describe('feature flags store', () => {
  it('enables and disables flags deterministically', () => {
    const get = useFeatureFlags.getState();

    get.setFlags({ passengerRouteMap: false, driverRouteMapPreview: false });
    expect(get.isEnabled('passengerRouteMap')).toBe(false);

    get.enable('passengerRouteMap');
    expect(get.isEnabled('passengerRouteMap')).toBe(true);

    get.disable('passengerRouteMap');
    expect(get.isEnabled('passengerRouteMap')).toBe(false);
  });
});

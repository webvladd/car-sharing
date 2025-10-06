import type { FlagsResponse } from './api';

export type FeatureFlagKey = keyof FlagsResponse;

export type FlagItem = { key: FeatureFlagKey; label: string };

export type FeatureFlagState = {
  flags: FlagsResponse;
  loaded: boolean;
  isEnabled: (key: FeatureFlagKey) => boolean;
  enable: (key: FeatureFlagKey) => void;
  disable: (key: FeatureFlagKey) => void;
  setFlags: (flags: FlagsResponse) => void;
};

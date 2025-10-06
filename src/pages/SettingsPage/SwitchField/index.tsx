import { Switch } from 'antd-mobile';

import type { FlagsResponse, FeatureFlagKey, FlagItem } from '@/types';

type Props = {
  item: FlagItem;
  flags: FlagsResponse;
  enableFlag: (key: FeatureFlagKey) => void;
  disableFlag: (key: FeatureFlagKey) => void;
};

function SwitchField({ item, flags, enableFlag, disableFlag }: Props) {
  return (
    <Switch
      checked={flags[item.key]}
      onChange={(nextChecked) => {
        nextChecked ? enableFlag(item.key) : disableFlag(item.key);
      }}
    />
  );
}

export default SwitchField;

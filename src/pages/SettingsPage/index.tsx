import { List, Card } from 'antd-mobile';

import { useFeatureFlags } from '@/flags/featureFlagStore';

import SwitchField from './SwitchField';

import type { FlagItem } from '@/types';

const flagItems = [
  { key: 'passengerRouteMap', label: 'Passenger route map' },
  { key: 'driverRouteMapPreview', label: 'Driver route map preview' }
] satisfies readonly FlagItem[];

function SettingsPage() {
  const flags = useFeatureFlags((state) => state.flags);
  const enableFlag = useFeatureFlags((state) => state.enable);
  const disableFlag = useFeatureFlags((state) => state.disable);

  return (
    <div className='page'>
      <h3>Feature Flags</h3>

      <Card>
        <List style={{ border: 'none' }}>
          {flagItems.map((item) => (
            <List.Item
              key={item.key}
              style={{ paddingLeft: '0' }}
              extra={
                <SwitchField
                  item={item}
                  flags={flags}
                  enableFlag={enableFlag}
                  disableFlag={disableFlag}
                />
              }
            >
              {item.label}
            </List.Item>
          ))}
        </List>
      </Card>
    </div>
  );
}

export default SettingsPage;

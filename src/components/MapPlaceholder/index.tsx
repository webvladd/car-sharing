import s from './MapPlaceholder.module.css';

import type { Coords } from '@/types';

type Props = { coords: Coords };

function MapPlaceholder({ coords }: Props) {
  return (
    <div className={s.map_placeholder}>
      <div>📍 Map Preview</div>
      <div style={{ fontSize: 12, opacity: 0.9, marginTop: 4 }}>
        {coords.lat.toFixed(4)}, {coords.lng.toFixed(4)}
      </div>
    </div>
  );
}

export default MapPlaceholder;

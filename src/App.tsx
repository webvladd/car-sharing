import {
  Navigate,
  Route,
  Routes,
  useLocation,
  useNavigate
} from 'react-router-dom';

import { TabBar } from 'antd-mobile';

import DriverPage from '@/pages/DriverPage';
import SettingsPage from '@/pages/SettingsPage';
import PassengerPage from '@/pages/PassengerPage';

const TABS = [
  { key: '/passenger', title: 'Passenger', icon: <span>🧍</span> },
  { key: '/driver', title: 'Driver', icon: <span>🚗</span> },
  { key: '/settings', title: 'Settings', icon: <span>⚙️</span> }
];

export function App() {
  const navigate = useNavigate();
  const { pathname } = useLocation();

  return (
    <div className='app-shell'>
      <Routes>
        <Route path='/' element={<Navigate to='/passenger' replace />} />
        <Route path='/passenger' element={<PassengerPage />} />
        <Route path='/driver' element={<DriverPage />} />
        <Route path='/settings' element={<SettingsPage />} />
      </Routes>

      <TabBar
        className='tab-bar'
        activeKey={pathname}
        onChange={(key) => navigate(key)}
      >
        {TABS.map((tab) => (
          <TabBar.Item key={tab.key} title={tab.title} icon={tab.icon} />
        ))}
      </TabBar>
    </div>
  );
}

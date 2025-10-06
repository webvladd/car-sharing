import express from 'express';
import cors from 'cors';

const app = express();
app.use(cors());
app.use(express.json());

const PORT = 8000;

const rides = [
  {
    id: 'r1',
    role: 'passenger',
    from: 'Kyiv',
    to: 'Fastiv',
    when: '2025-09-27T08:30:00+03:00',
    coords: { lat: 50.4501, lng: 30.5234 }
  },
  {
    id: 'r2',
    role: 'driver',
    from: 'Kyiv',
    to: 'Lviv',
    when: '2025-09-27T12:15:00+03:00',
    coords: { lat: 49.8397, lng: 24.0297 }
  }
];

app.get('/api/health', (_req, res) => res.json({ status: 'ok' }));

app.get('/api/flags', (_req, res) => {
  res.json({ passengerRouteMap: true, driverRouteMapPreview: false });
});

app.get('/api/rides', (req, res) => {
  const role = (req.query.role as string | undefined) ?? 'all';
  const filtered =
    role === 'all' ? rides : rides.filter((r) => r.role === role);

  res.json({ rides: filtered });
});

app.listen(PORT, () =>
  console.log(`Mock API listening on http://localhost:${PORT}`)
);

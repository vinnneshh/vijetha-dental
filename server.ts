import express from 'express';
import { createServer as createViteServer } from 'vite';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // In-memory storage for appointments
  const appointments: any[] = [];

  // API Routes
  app.post('/api/appointments', (req, res) => {
    const { name, phone, service, date, time, message } = req.body;
    if (!name || !phone || !service || !date || !time) {
      return res.status(400).json({ error: 'Missing required fields' });
    }
    const newAppointment = {
      id: Date.now(),
      name,
      phone,
      service,
      date,
      time,
      message,
      createdAt: new Date().toISOString()
    };
    appointments.push(newAppointment);
    res.status(201).json({ message: 'Appointment booked successfully', appointment: newAppointment });
  });

  app.post('/api/admin/login', (req, res) => {
    const { username, password } = req.body;
    if (username === 'admin' && password === 'owner@vijetha') {
      res.json({ success: true, token: 'mock-jwt-token-vijetha' });
    } else {
      res.status(401).json({ success: false, message: 'Invalid credentials' });
    }
  });

  app.get('/api/admin/appointments', (req, res) => {
    const token = req.headers.authorization;
    if (token === 'mock-jwt-token-vijetha') {
      res.json(appointments);
    } else {
      res.status(403).json({ error: 'Unauthorized' });
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();

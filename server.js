const express = require('express');
const app = express();
app.use(express.json({ limit: '15mb' }));

const devices = {};
const commands = {};
const cameraFrames = {};
const MAX_DEVICE = 12;

app.post('/register', (req, res) => {
  const { id, model } = req.body;
  if (Object.keys(devices).length >= MAX_DEVICE && !devices[id]) {
    return res.status(403).json({ error: 'Batas 12 device tercapai' });
  }
  devices[id] = { id, model, status: 'Online' };
  res.json({ ok: true });
});

app.get('/devices', (req, res) => res.json(Object.values(devices)));

app.post('/command', (req, res) => {
  const { deviceId, action, payload } = req.body;
  commands[deviceId] = { action, payload, ts: Date.now() };
  res.json({ ok: true });
});

app.get('/command/:id', (req, res) => res.json(commands[req.params.id] || {}));

app.post('/camera/:id', (req, res) => {
  cameraFrames[req.params.id] = { frame: req.body.frame, ts: Date.now() };
  res.json({ ok: true });
});

app.get('/camera/:id', (req, res) => res.json(cameraFrames[req.params.id] || {}));

app.listen(process.env.PORT || 3000, () => console.log('Server running'));

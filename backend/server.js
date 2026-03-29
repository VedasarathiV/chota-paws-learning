import express from 'express';
import cors from 'cors';
import bodyParser from 'body-parser';
import fs from 'fs';
import path from 'path';

const app = express();
const PORT = 3001;
const DATA_FILE = path.resolve('./backend/users.json');

app.use(cors());
app.use(bodyParser.json());

// Helper: Read users from file
function readUsers() {
  if (!fs.existsSync(DATA_FILE)) return [];
  const data = fs.readFileSync(DATA_FILE, 'utf-8');
  return data ? JSON.parse(data) : [];
}

// Helper: Write users to file
function writeUsers(users) {
  fs.writeFileSync(DATA_FILE, JSON.stringify(users, null, 2));
}

// Save user info
app.post('/api/users', (req, res) => {
  const { name, profilePicture, profileType, photoData } = req.body;
  if (!name) return res.status(400).json({ error: 'Name is required' });
  const users = readUsers();
  const user = { name, profilePicture, profileType, photoData, createdAt: new Date().toISOString() };
  users.push(user);
  writeUsers(users);
  res.json({ success: true, user });
});

// Get all users
app.get('/api/users', (req, res) => {
  const users = readUsers();
  res.json(users);
});

app.listen(PORT, () => {
  console.log(`Backend server running on http://localhost:${PORT}`);
});

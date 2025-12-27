const express = require('express');
const dotenv = require('dotenv');
const cors = require('cors');
const connectDB = require('./db');
const pollRoutes = require('./routes/polls');

const Poll = require('./models/Poll');

dotenv.config();

connectDB().then(async () => {
  try {
    await Poll.deleteMany({});
    console.log('Database cleared: All old polls removed.');
  } catch (err) {
    console.error('Error clearing database:', err);
  }
});

const app = express();

app.use(cors());
app.use(express.json());

app.use('/api/polls', pollRoutes);

const PORT = process.env.PORT || 0;

const server = app.listen(PORT, () => {
  const assignedPort = server.address().port;
  console.log(`Server running on port ${assignedPort}`);
  console.log(`Make sure to update your frontend API_URL to: http://localhost:${assignedPort}/api/polls`);
});
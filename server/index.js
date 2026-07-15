import express from 'express';
import { createServer } from 'http';
import { Server } from 'socket.io';
import Redis from 'ioredis';
import cors from 'cors';

const app = express();
app.use(cors());
const httpServer = createServer(app);

const io = new Server(httpServer, {
  cors: {
    origin: '*', // For dev
    methods: ['GET', 'POST']
  }
});

// Try to connect to Redis, but provide an in-memory fallback if it fails
// This ensures the app still runs if the user hasn't installed/started Docker Redis
let useRedis = true;
const redis = new Redis({
  host: '127.0.0.1',
  port: 6379,
  maxRetriesPerRequest: 1,
  retryStrategy(times) {
    if (times > 1) {
      console.log('⚠️ Redis not found. Falling back to In-Memory Sorted Sets for Live Updates.');
      useRedis = false;
      return null; // Stop retrying
    }
    return 100;
  }
});

// In-Memory Fallback structure
const memorySet = new Map();

async function zincrby(key, increment, member) {
  if (useRedis) {
    try {
      return await redis.zincrby(key, increment, member);
    } catch (e) {
      useRedis = false;
    }
  }
  // Fallback
  const current = memorySet.get(member) || 0;
  memorySet.set(member, current + increment);
  return memorySet.get(member);
}

async function zrevrange(key, start, stop) {
  if (useRedis) {
    try {
      return await redis.zrevrange(key, start, stop, 'WITHSCORES');
    } catch (e) {
      useRedis = false;
    }
  }
  // Fallback
  const sorted = Array.from(memorySet.entries())
    .sort((a, b) => b[1] - a[1]) // Sort descending by score
    .slice(start, stop + 1);
  
  // Format to match Redis WITHSCORES: [member1, score1, member2, score2]
  const result = [];
  for (const [member, score] of sorted) {
    result.push(member, String(score));
  }
  return result;
}

const LEADERBOARD_KEY = 'trending_universities';

// Seed some initial random data so the leaderboard isn't empty
const initialSeed = [
  'u-usa-16', // Cornell
  'u-usa-1',  // MIT
  'u-uae-3',  // AUS
  'u-uk-3',   // Imperial
  'u-canada-1', // Toronto
];
initialSeed.forEach((id, index) => {
  zincrby(LEADERBOARD_KEY, Math.floor(Math.random() * 100) + 10, id);
});


// Helper to fetch and parse the leaderboard
async function getTop10() {
  const raw = await zrevrange(LEADERBOARD_KEY, 0, 9);
  const leaderboard = [];
  for (let i = 0; i < raw.length; i += 2) {
    leaderboard.push({
      id: raw[i],
      score: parseInt(raw[i + 1], 10)
    });
  }
  return leaderboard;
}

io.on('connection', async (socket) => {
  console.log(`🔌 Client connected: ${socket.id}`);

  // Send current leaderboard on connection
  socket.emit('leaderboard_update', await getTop10());

  // Listen for votes/interactions
  socket.on('vote', async (universityId) => {
    // Increment the score in Redis (O(log N))
    await zincrby(LEADERBOARD_KEY, 1, universityId);
    
    // Fetch the new top 10
    const newLeaderboard = await getTop10();
    
    // Broadcast the updated leaderboard to everyone instantly
    io.emit('leaderboard_update', newLeaderboard);
  });

  socket.on('disconnect', () => {
    console.log(`❌ Client disconnected: ${socket.id}`);
  });
});

const PORT = process.env.PORT || 3001;
httpServer.listen(PORT, () => {
  console.log(`🚀 Real-Time Server running on http://localhost:${PORT}`);
});

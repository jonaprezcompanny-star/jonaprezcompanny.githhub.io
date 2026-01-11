// ============================================
// BLOCKVERSE 3D - MULTIPLAYER SERVER
// WebSocket Server for 3D Voxel Game
// ============================================

const WebSocket = require('ws');
const http = require('http');
const fs = require('fs');
const path = require('path');

// Configuration
const PORT = process.env.PORT || 3000;
const MAX_PLAYERS = 20;
const SYNC_RATE = 50; // ms between position updates

// Server State
const players = new Map();
const worldChanges = new Map(); // Store block changes
const chatHistory = [];

// Create HTTP server for static files
const server = http.createServer((req, res) => {
  let filePath = '.' + req.url;
  if (filePath === './') {
    filePath = './index.html';
  }

  const extname = path.extname(filePath);
  const mimeTypes = {
    '.html': 'text/html',
    '.js': 'text/javascript',
    '.css': 'text/css',
    '.json': 'application/json',
    '.png': 'image/png',
    '.jpg': 'image/jpg',
    '.svg': 'image/svg+xml'
  };

  const contentType = mimeTypes[extname] || 'application/octet-stream';

  fs.readFile(filePath, (error, content) => {
    if (error) {
      if (error.code === 'ENOENT') {
        res.writeHead(404);
        res.end('File not found');
      } else {
        res.writeHead(500);
        res.end('Server error');
      }
    } else {
      res.writeHead(200, { 
        'Content-Type': contentType,
        'Access-Control-Allow-Origin': '*'
      });
      res.end(content, 'utf-8');
    }
  });
});

// Create WebSocket server
const wss = new WebSocket.Server({ server });

// Generate unique player ID
function generateId() {
  return 'player_' + Math.random().toString(36).substr(2, 9);
}

// Broadcast to all except sender
function broadcast(data, excludeId = null) {
  const message = JSON.stringify(data);
  wss.clients.forEach(client => {
    if (client.readyState === WebSocket.OPEN && client.playerId !== excludeId) {
      client.send(message);
    }
  });
}

// Broadcast to all
function broadcastAll(data) {
  const message = JSON.stringify(data);
  wss.clients.forEach(client => {
    if (client.readyState === WebSocket.OPEN) {
      client.send(message);
    }
  });
}

// Handle new connections
wss.on('connection', (ws, req) => {
  // Check player limit
  if (players.size >= MAX_PLAYERS) {
    ws.send(JSON.stringify({ type: 'error', message: 'Server full' }));
    ws.close();
    return;
  }

  // Assign player ID
  const playerId = generateId();
  ws.playerId = playerId;
  
  const ip = req.headers['x-forwarded-for'] || req.socket.remoteAddress;
  console.log(`🎮 Player connected: ${playerId} from ${ip}`);
  
  // Send welcome message
  ws.send(JSON.stringify({
    type: 'welcome',
    id: playerId,
    worldChanges: Array.from(worldChanges.entries())
  }));

  // Handle messages
  ws.on('message', (message) => {
    try {
      const data = JSON.parse(message);
      
      switch (data.type) {
        case 'join':
          // Register player
          const player = {
            id: playerId,
            name: (data.name || 'Steve').substring(0, 16),
            skin: data.skin || 'default',
            position: { x: 0, y: 40, z: 0 },
            rotation: { x: 0, y: 0 },
            lastUpdate: Date.now()
          };
          players.set(playerId, player);
          
          console.log(`👤 ${player.name} joined the game`);
          
          // Notify others
          broadcast({
            type: 'playerJoin',
            id: playerId,
            name: player.name,
            skin: player.skin,
            position: player.position
          }, playerId);
          
          // Send current player list
          const playerList = Array.from(players.values()).map(p => ({
            id: p.id,
            name: p.name,
            skin: p.skin,
            position: p.position,
            rotation: p.rotation
          }));
          
          ws.send(JSON.stringify({
            type: 'playerList',
            players: playerList
          }));
          
          // Send recent chat history
          if (chatHistory.length > 0) {
            ws.send(JSON.stringify({
              type: 'chatHistory',
              messages: chatHistory.slice(-20)
            }));
          }
          break;

        case 'position':
          // Update player position
          const p = players.get(playerId);
          if (p) {
            p.position = data.position;
            p.rotation = data.rotation;
            p.velocity = data.velocity;
            p.onGround = data.onGround;
            p.lastUpdate = Date.now();
            
            // Broadcast to other players
            broadcast({
              type: 'playerPosition',
              id: playerId,
              position: data.position,
              rotation: data.rotation,
              velocity: data.velocity,
              onGround: data.onGround
            }, playerId);
          }
          break;

        case 'blockBreak':
          // Handle block breaking
          const breakKey = `${data.x},${data.y},${data.z}`;
          worldChanges.set(breakKey, { type: 0, x: data.x, y: data.y, z: data.z }); // 0 = air
          
          broadcast({
            type: 'blockChange',
            x: data.x,
            y: data.y,
            z: data.z,
            blockType: 0
          }, playerId);
          
          console.log(`🔨 ${players.get(playerId)?.name} broke block at ${data.x}, ${data.y}, ${data.z}`);
          break;

        case 'blockPlace':
          // Handle block placement
          const placeKey = `${data.x},${data.y},${data.z}`;
          worldChanges.set(placeKey, { type: data.blockType, x: data.x, y: data.y, z: data.z });
          
          broadcast({
            type: 'blockChange',
            x: data.x,
            y: data.y,
            z: data.z,
            blockType: data.blockType
          }, playerId);
          
          console.log(`🧱 ${players.get(playerId)?.name} placed block at ${data.x}, ${data.y}, ${data.z}`);
          break;

        case 'chat':
          // Handle chat message
          const sender = players.get(playerId);
          if (sender && data.message) {
            const sanitizedMsg = data.message.substring(0, 200);
            const chatMsg = {
              id: playerId,
              name: sender.name,
              message: sanitizedMsg,
              timestamp: Date.now()
            };
            
            chatHistory.push(chatMsg);
            if (chatHistory.length > 100) chatHistory.shift();
            
            console.log(`💬 <${sender.name}> ${sanitizedMsg}`);
            
            broadcastAll({
              type: 'chat',
              ...chatMsg
            });
          }
          break;

        case 'ping':
          // Respond to ping for latency measurement
          ws.send(JSON.stringify({ type: 'pong', timestamp: data.timestamp }));
          break;

        case 'requestChunk':
          // Future: send chunk data for server-side world generation
          break;
      }
    } catch (e) {
      console.error('Error parsing message:', e);
    }
  });

  // Handle disconnection
  ws.on('close', () => {
    const player = players.get(playerId);
    if (player) {
      console.log(`👋 ${player.name} left the game`);
      players.delete(playerId);
      
      broadcast({
        type: 'playerLeave',
        id: playerId
      });
    }
  });

  // Handle errors
  ws.on('error', (error) => {
    console.error(`Error with player ${playerId}:`, error.message);
  });
});

// Clean up inactive players
setInterval(() => {
  const now = Date.now();
  const timeout = 30000; // 30 seconds
  
  players.forEach((player, id) => {
    if (now - player.lastUpdate > timeout) {
      console.log(`⏱️ Removing inactive player: ${player.name}`);
      players.delete(id);
      broadcast({ type: 'playerLeave', id });
    }
  });
}, 10000);

// Save world changes periodically
setInterval(() => {
  if (worldChanges.size > 0) {
    const changesJson = JSON.stringify(Array.from(worldChanges.entries()));
    fs.writeFile('world_changes.json', changesJson, (err) => {
      if (err) {
        console.error('Error saving world changes:', err);
      } else {
        console.log(`💾 Saved ${worldChanges.size} world changes`);
      }
    });
  }
}, 60000);

// Load existing world changes
if (fs.existsSync('world_changes.json')) {
  try {
    const saved = JSON.parse(fs.readFileSync('world_changes.json', 'utf8'));
    saved.forEach(([key, value]) => worldChanges.set(key, value));
    console.log(`📂 Loaded ${worldChanges.size} world changes`);
  } catch (e) {
    console.log('⚠️ Could not load world changes');
  }
}

// Start server
server.listen(PORT, '0.0.0.0', () => {
  console.log('');
  console.log('╔═══════════════════════════════════════════════════╗');
  console.log('║        🎮 BLOCKVERSE 3D MULTIPLAYER SERVER 🎮      ║');
  console.log('╠═══════════════════════════════════════════════════╣');
  console.log(`║  HTTP Server:  http://localhost:${PORT}               ║`);
  console.log(`║  WebSocket:    ws://localhost:${PORT}                 ║`);
  console.log('╠═══════════════════════════════════════════════════╣');
  console.log('║  📱 Para jugar desde móvil:                        ║');
  console.log('║  1. Conecta PC y móvil a la misma red WiFi        ║');
  console.log('║  2. Encuentra la IP local del PC (ipconfig)       ║');
  console.log('║  3. En el móvil abre: http://TU_IP:3000           ║');
  console.log('╠═══════════════════════════════════════════════════╣');
  console.log('║  🎨 Tipos de mundo disponibles:                    ║');
  console.log('║  • Infinito - Terreno procedural infinito         ║');
  console.log('║  • Ciudad - Ciudad generada con edificios         ║');
  console.log('║  • Plano - Mundo superplano para construcción     ║');
  console.log('║  • Islas - Archipiélago flotante                  ║');
  console.log('╚═══════════════════════════════════════════════════╝');
  console.log('');
});

// Graceful shutdown
process.on('SIGINT', () => {
  console.log('\n👋 Shutting down server...');
  
  // Save world changes
  if (worldChanges.size > 0) {
    fs.writeFileSync('world_changes.json', JSON.stringify(Array.from(worldChanges.entries())));
    console.log('💾 World changes saved');
  }
  
  // Notify players
  broadcastAll({ type: 'serverShutdown', message: 'Server is shutting down' });
  
  // Close all connections
  wss.clients.forEach(client => client.close());
  
  server.close(() => {
    console.log('✅ Server closed');
    process.exit(0);
  });
});

// Server stats
setInterval(() => {
  console.log(`📊 Players online: ${players.size}/${MAX_PLAYERS} | World changes: ${worldChanges.size}`);
}, 30000);

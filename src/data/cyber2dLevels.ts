import { Cyber2DLevel } from '../components/arcade/Cyber2DCanvas';

export const CYBER_2D_LEVELS: Cyber2DLevel[] = [
  // =========================================================
  // MODE 1: 2D CYBER ARENA (onTick(bot, world))
  // =========================================================
  {
    id: '2d-arena-easy',
    mode: 'arena_bot',
    title: '2D Arena 01: Autonomous Coin Collector',
    difficulty: 'easy',
    instructions:
      'Write onTick(bot, world) to collect all glowing yellow orbs and then enter the cyan portal. Avoid walls!',
    apiGuide:
      'API: bot.nearestCoin(), bot.moveToward(target), bot.move("right"|"left"|"up"|"down"), world.portal',
    starterCode: {
      javascript: `function onTick(bot, world) {
  // 1. Find the nearest coin with bot.nearestCoin()
  // 2. If a coin exists, move toward it; otherwise move toward world.portal
  
}`,
      python: `def on_tick(bot, world):
    # 1. Find nearest coin: coin = bot.nearestCoin()
    # 2. Move toward coin, or toward world.portal when all coins are collected
    pass`
    },
    hint: 'JS: const coin = bot.nearestCoin(); if (coin) { bot.moveToward(coin); } else { bot.moveToward(world.portal); }',
    gridSize: 7,
    start: { x: 0, y: 3 },
    portal: { x: 6, y: 3 },
    coins: [
      { x: 2, y: 1 },
      { x: 4, y: 5 },
      { x: 5, y: 2 }
    ],
    walls: [
      { x: 3, y: 2 },
      { x: 3, y: 3 },
      { x: 3, y: 4 }
    ],
    enemies: []
  },
  {
    id: '2d-arena-medium',
    mode: 'arena_bot',
    title: '2D Arena 02: Dodge Patrol Drones',
    difficulty: 'medium',
    instructions:
      'Red patrol drones are guarding the sector! Check bot.nearestEnemy() & bot.distanceTo(enemy) so your bot dodges drones while collecting all orbs.',
    apiGuide:
      'API: bot.nearestEnemy(), bot.distanceTo(target), bot.scan(dx, dy), bot.moveToward(target), bot.move(dir)',
    starterCode: {
      javascript: `function onTick(bot, world) {
  // Dodge nearby enemies (distance <= 2), otherwise collect coins & reach portal
  
}`,
      python: `def on_tick(bot, world):
    # Check bot.distanceTo(bot.nearestEnemy()) <= 2 to evade, else collect coins
    pass`
    },
    hint: 'const enemy = bot.nearestEnemy(); if (enemy && bot.distanceTo(enemy) <= 2) { bot.move(enemy.y > world.bot.y ? "up" : "down"); return; }',
    gridSize: 8,
    start: { x: 0, y: 0 },
    portal: { x: 7, y: 7 },
    coins: [
      { x: 3, y: 1 },
      { x: 5, y: 4 },
      { x: 2, y: 6 }
    ],
    walls: [
      { x: 2, y: 2 },
      { x: 2, y: 3 },
      { x: 5, y: 5 }
    ],
    enemies: [
      { x: 4, y: 2, dx: 0, dy: 1 },
      { x: 6, y: 5, dx: -1, dy: 0 }
    ]
  },
  {
    id: '2d-arena-hard',
    mode: 'arena_bot',
    title: '2D Arena 03: Maze Gauntlet & Twin Drones',
    difficulty: 'hard',
    instructions:
      'Navigate the cyber maze, evade twin patrolling drones, collect all 4 energy orbs, and unlock the extraction portal within 120 ticks.',
    apiGuide:
      'API: bot.scan(dx, dy) -> "empty"|"wall"|"enemy"|"coin"|"portal", bot.nearestCoin(), bot.moveToward(t)',
    starterCode: {
      javascript: `function onTick(bot, world) {
  // Combine enemy evasion + wall scanning + target priority
  
}`,
      python: `def on_tick(bot, world):
    # Combine enemy evasion + coin collection + portal extraction
    pass`
    },
    hint: 'Check enemy distance <= 2 first and move perpendicular to an empty tile via bot.scan(dx, dy) === "empty", else bot.moveToward(bot.nearestCoin() || world.portal).',
    gridSize: 8,
    start: { x: 0, y: 7 },
    portal: { x: 7, y: 0 },
    coins: [
      { x: 1, y: 1 },
      { x: 4, y: 2 },
      { x: 6, y: 6 },
      { x: 3, y: 5 }
    ],
    walls: [
      { x: 2, y: 1 },
      { x: 2, y: 2 },
      { x: 2, y: 3 },
      { x: 5, y: 3 },
      { x: 5, y: 4 },
      { x: 5, y: 5 }
    ],
    enemies: [
      { x: 3, y: 3, dx: 1, dy: 0 },
      { x: 4, y: 6, dx: 0, dy: -1 }
    ]
  },

  // =========================================================
  // MODE 2: BUILD YOUR OWN 2D GAME (onFrame(player, input, world))
  // =========================================================
  {
    id: '2d-build-easy',
    mode: 'build_game',
    title: 'Game Builder 01: Code WASD Movement & Play',
    difficulty: 'easy',
    instructions:
      'Write onFrame(player, input, world) to control player.vx and player.vy using input.left, input.right, input.up, input.down. Then press Run & Play and use Arrow Keys / WASD!',
    apiGuide:
      'API: player.vx, player.vy | input.left, input.right, input.up, input.down, input.space (booleans)',
    starterCode: {
      javascript: `function onFrame(player, input, world) {
  // Set player.vx and player.vy based on input keys (e.g. speed = 4)
  
}`,
      python: `def on_frame(player, input, world):
    # Set player.vx and player.vy using input.left, input.right, input.up, input.down
    pass`
    },
    hint: 'const speed = input.space ? 7 : 4; player.vx = (input.right ? speed : 0) - (input.left ? speed : 0); player.vy = (input.down ? speed : 0) - (input.up ? speed : 0);',
    gridSize: 7,
    start: { x: 1, y: 3 },
    portal: { x: 6, y: 3 },
    coins: [
      { x: 1, y: 1 },
      { x: 3, y: 2 },
      { x: 5, y: 1 },
      { x: 4, y: 4 },
      { x: 2, y: 4 }
    ],
    walls: [],
    enemies: [{ x: 320, y: 200, dx: 2.2, dy: 1.8 }]
  },
  {
    id: '2d-build-medium',
    mode: 'build_game',
    title: 'Game Builder 02: Code 2D Platformer Gravity & Jump',
    difficulty: 'medium',
    instructions:
      'Code real 2D platformer physics! Apply gravity (player.vy += 0.55), horizontal movement, and jump when player.onGround is true (player.vy = -11).',
    apiGuide:
      'API: player.vx, player.vy, player.onGround (boolean) | input.left, input.right, input.up / input.space',
    starterCode: {
      javascript: `function onFrame(player, input, world) {
  // 1. Horizontal velocity (input.left / input.right)
  // 2. Apply gravity: player.vy += 0.55
  // 3. Jump if (input.up || input.space) && player.onGround
  
}`,
      python: `def on_frame(player, input, world):
    # Apply gravity, horizontal movement, and jump when player.onGround
    pass`
    },
    hint: 'player.vx = (input.right ? 4.5 : 0) - (input.left ? 4.5 : 0); player.vy += 0.55; if ((input.up || input.space) && player.onGround) { player.vy = -11; }',
    gridSize: 7,
    start: { x: 1, y: 4 },
    portal: { x: 6, y: 1 },
    hasGravity: true,
    platforms: [
      { x: 120, y: 300, w: 140, h: 14 },
      { x: 300, y: 230, w: 140, h: 14 },
      { x: 150, y: 150, w: 140, h: 14 },
      { x: 380, y: 120, w: 150, h: 14 }
    ],
    coins: [
      { x: 1, y: 3 },
      { x: 4, y: 2 },
      { x: 2, y: 1 },
      { x: 5, y: 0 }
    ],
    walls: [],
    enemies: [{ x: 350, y: 340, dx: 2.0, dy: 0 }]
  },
  {
    id: '2d-build-hard',
    mode: 'build_game',
    title: 'Game Builder 03: Auto-Pilot Seeker + Dodge AI',
    difficulty: 'hard',
    instructions:
      'Code an autonomous 2D game AI in onFrame(player, input, world) that chases world.coins[0] using vector math while dodging world.enemies[0]!',
    apiGuide:
      'API: world.coins ([{x, y}]), world.enemies ([{x, y}]), player.x, player.y, player.vx, player.vy',
    starterCode: {
      javascript: `function onFrame(player, input, world) {
  // Note: coin grid coords map to canvas px: cx = coin.x * 80 + 50, cy = coin.y * 65 + 45
  // Set player.vx and player.vy to chase coins and dodge enemies!
  
}`,
      python: `def on_frame(player, input, world):
    # Chase world.coins[0] (cx = c.x * 80 + 50, cy = c.y * 65 + 45) & dodge world.enemies[0]
    pass`
    },
    hint: 'const c = world.coins[0]; if (c) { const cx = c.x * 80 + 50, cy = c.y * 65 + 45; player.vx = Math.sign(cx - player.x) * 4; player.vy = Math.sign(cy - player.y) * 4; }',
    gridSize: 7,
    start: { x: 1, y: 3 },
    portal: { x: 6, y: 3 },
    coins: [
      { x: 1, y: 1 },
      { x: 5, y: 1 },
      { x: 5, y: 4 },
      { x: 2, y: 4 },
      { x: 3, y: 2 }
    ],
    walls: [],
    enemies: [
      { x: 260, y: 180, dx: 2.6, dy: 2.1 },
      { x: 420, y: 260, dx: -2.2, dy: 2.4 }
    ]
  }
];

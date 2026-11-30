import React, { useEffect, useRef, useState } from 'react';
import { Play, Pause, RotateCcw, FastForward, ArrowUp, ArrowDown, ArrowLeft, ArrowRight, Sparkles } from 'lucide-react';
import { arcadeAudio } from '../../utils/arcadeAudio';

export interface Vec2 {
  x: number;
  y: number;
}

export interface Cyber2DLevel {
  id: string;
  mode: 'arena_bot' | 'build_game';
  title: string;
  difficulty: 'easy' | 'medium' | 'hard';
  instructions: string;
  apiGuide: string;
  starterCode: {
    javascript: string;
    python: string;
  };
  hint: string;
  gridSize: number;
  start: Vec2;
  portal: Vec2;
  coins: Vec2[];
  walls: Vec2[];
  enemies: Array<{ x: number; y: number; dx: number; dy: number }>;
  platforms?: Array<{ x: number; y: number; w: number; h: number }>;
  hasGravity?: boolean;
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  color: string;
  size: number;
}

interface FloatingText {
  x: number;
  y: number;
  text: string;
  color: string;
  life: number;
}

interface Cyber2DCanvasProps {
  level: Cyber2DLevel;
  userCodeFn: ((...args: any[]) => any) | null;
  runTrigger: number;
  isFullscreen?: boolean;
  onWin: (xp: number, summary: string) => void;
  onFail: (reason: string) => void;
  onDebugTick?: (info: string) => void;
}

export const Cyber2DCanvas: React.FC<Cyber2DCanvasProps> = ({
  level,
  userCodeFn,
  runTrigger,
  isFullscreen = false,
  onWin,
  onFail,
  onDebugTick
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isPaused, setIsPaused] = useState(false);
  const [speedMult, setSpeedMult] = useState<1 | 2>(1);
  const [hud, setHud] = useState({
    hp: 100,
    coins: 0,
    totalCoins: level.coins.length,
    tick: 0,
    status: 'Write code and press Run & Play'
  });

  const keysRef = useRef<Record<string, boolean>>({});
  const stateRef = useRef<any>(null);

  // Reset world state whenever level or runTrigger changes
  const initWorld = () => {
    const startPx = level.mode === 'build_game'
      ? { x: 60, y: level.hasGravity ? 240 : 200 }
      : { ...level.start };

    stateRef.current = {
      running: Boolean(userCodeFn) && runTrigger > 0,
      finished: false,
      tick: 0,
      tickTimer: 0,
      bot: {
        x: startPx.x,
        y: startPx.y,
        renderX: startPx.x,
        renderY: startPx.y,
        vx: 0,
        vy: 0,
        hp: 100,
        onGround: false,
        squashX: 1,
        squashY: 1,
        facing: 'right'
      },
      coins: level.coins.map((c) => ({ ...c, collected: false })),
      enemies: level.enemies.map((e) => ({
        ...e,
        renderX: e.x,
        renderY: e.y
      })),
      particles: [] as Particle[],
      popups: [] as FloatingText[],
      shake: 0
    };

    setIsPaused(false);
    setHud({
      hp: 100,
      coins: 0,
      totalCoins: level.coins.length,
      tick: 0,
      status: userCodeFn && runTrigger > 0 ? 'Simulation active...' : 'Write code & press Run'
    });
  };

  useEffect(() => {
    initWorld();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [level, runTrigger]);

  // Keyboard listener for Playable Build-Your-Own-Game mode
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement)?.tagName;
      if (tag === 'TEXTAREA' || tag === 'INPUT') return;
      if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Space', 'KeyW', 'KeyA', 'KeyS', 'KeyD'].includes(e.code)) {
        if (level.mode === 'build_game' && stateRef.current?.running) {
          e.preventDefault();
        }
        keysRef.current[e.code] = true;
      }
    };
    const onKeyUp = (e: KeyboardEvent) => {
      keysRef.current[e.code] = false;
    };
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('keyup', onKeyUp);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('keyup', onKeyUp);
    };
  }, [level.mode]);

  // Main 60 FPS Canvas Loop
  useEffect(() => {
    let rafId = 0;
    let lastTime = performance.now();

    const spawnParticles = (x: number, y: number, color: string, count = 14) => {
      const st = stateRef.current;
      if (!st) return;
      for (let i = 0; i < count; i++) {
        const ang = Math.random() * Math.PI * 2;
        const spd = Math.random() * 3.5 + 0.8;
        st.particles.push({
          x,
          y,
          vx: Math.cos(ang) * spd,
          vy: Math.sin(ang) * spd,
          life: 1,
          color,
          size: Math.random() * 3 + 2
        });
      }
    };

    const addPopup = (x: number, y: number, text: string, color: string) => {
      const st = stateRef.current;
      if (!st) return;
      st.popups.push({ x, y, text, color, life: 1 });
    };

    const stepArenaTick = () => {
      const st = stateRef.current;
      if (!st || !st.running || st.finished || !userCodeFn) return;

      st.tick += 1;
      const cellSize = 400 / level.gridSize;
      const offsetX = (600 - 400) / 2;

      const isWall = (x: number, y: number) =>
        x < 0 ||
        y < 0 ||
        x >= level.gridSize ||
        y >= level.gridSize ||
        level.walls.some((w) => w.x === x && w.y === y);

      let chosenAction = 'idle';

      const tryMove = (dir: string) => {
        let nx = st.bot.x;
        let ny = st.bot.y;
        if (dir === 'right') nx += 1;
        else if (dir === 'left') nx -= 1;
        else if (dir === 'up') ny -= 1;
        else if (dir === 'down') ny += 1;
        st.bot.facing = dir;

        if (!isWall(nx, ny)) {
          st.bot.x = nx;
          st.bot.y = ny;
          st.bot.squashX = dir === 'left' || dir === 'right' ? 1.25 : 0.82;
          st.bot.squashY = dir === 'up' || dir === 'down' ? 1.25 : 0.82;
          chosenAction = `move(${dir})`;
        } else {
          st.shake = 6;
          chosenAction = `blocked(${dir})`;
        }
      };

      const worldSnapshot = {
        gridSize: level.gridSize,
        tick: st.tick,
        bot: { x: st.bot.x, y: st.bot.y, hp: st.bot.hp },
        portal: { ...level.portal },
        coins: st.coins.filter((c: any) => !c.collected).map((c: any) => ({ x: c.x, y: c.y })),
        enemies: st.enemies.map((e: any) => ({ x: e.x, y: e.y })),
        walls: level.walls.map((w) => ({ ...w }))
      };

      const botApi = {
        move: (dir: string) => tryMove(String(dir).toLowerCase()),
        right: () => tryMove('right'),
        left: () => tryMove('left'),
        up: () => tryMove('up'),
        down: () => tryMove('down'),
        moveToward: (target: Vec2) => {
          if (!target) return;
          const dx = target.x - st.bot.x;
          const dy = target.y - st.bot.y;
          const dirs: string[] = [];
          if (Math.abs(dx) >= Math.abs(dy)) {
            if (dx > 0) dirs.push('right');
            if (dx < 0) dirs.push('left');
            if (dy > 0) dirs.push('down');
            if (dy < 0) dirs.push('up');
          } else {
            if (dy > 0) dirs.push('down');
            if (dy < 0) dirs.push('up');
            if (dx > 0) dirs.push('right');
            if (dx < 0) dirs.push('left');
          }
          for (const d of dirs) {
            let tx = st.bot.x + (d === 'right' ? 1 : d === 'left' ? -1 : 0);
            let ty = st.bot.y + (d === 'down' ? 1 : d === 'up' ? -1 : 0);
            if (!isWall(tx, ty)) {
              tryMove(d);
              return;
            }
          }
          if (dirs[0]) tryMove(dirs[0]);
        },
        scan: (dx: number, dy: number) => {
          const tx = st.bot.x + dx;
          const ty = st.bot.y + dy;
          if (isWall(tx, ty)) return 'wall';
          if (st.enemies.some((e: any) => e.x === tx && e.y === ty)) return 'enemy';
          if (st.coins.some((c: any) => !c.collected && c.x === tx && c.y === ty)) return 'coin';
          if (level.portal.x === tx && level.portal.y === ty) return 'portal';
          return 'empty';
        },
        nearestCoin: () => {
          const remaining = st.coins.filter((c: any) => !c.collected);
          if (remaining.length === 0) return null;
          return remaining.reduce((best: any, cur: any) => {
            const dBest = Math.abs(best.x - st.bot.x) + Math.abs(best.y - st.bot.y);
            const dCur = Math.abs(cur.x - st.bot.x) + Math.abs(cur.y - st.bot.y);
            return dCur < dBest ? cur : best;
          });
        },
        nearestEnemy: () => {
          if (st.enemies.length === 0) return null;
          return st.enemies.reduce((best: any, cur: any) => {
            const dBest = Math.abs(best.x - st.bot.x) + Math.abs(best.y - st.bot.y);
            const dCur = Math.abs(cur.x - st.bot.x) + Math.abs(cur.y - st.bot.y);
            return dCur < dBest ? cur : best;
          });
        },
        distanceTo: (target: Vec2) =>
          target ? Math.abs(target.x - st.bot.x) + Math.abs(target.y - st.bot.y) : 999
      };

      try {
        userCodeFn(botApi, worldSnapshot);
      } catch (err: any) {
        st.running = false;
        st.finished = true;
        arcadeAudio.playError();
        onFail(`Runtime Error on Tick #${st.tick}: ${err.message}`);
        return;
      }

      // Move patrolling enemies every 2 ticks
      if (st.tick % 2 === 0) {
        for (const en of st.enemies) {
          const nx = en.x + en.dx;
          const ny = en.y + en.dy;
          if (isWall(nx, ny)) {
            en.dx *= -1;
            en.dy *= -1;
          } else {
            en.x = nx;
            en.y = ny;
          }
        }
      }

      // Check coin collection
      for (const coin of st.coins) {
        if (!coin.collected && coin.x === st.bot.x && coin.y === st.bot.y) {
          coin.collected = true;
          arcadeAudio.playSuccess();
          const cx = offsetX + (coin.x + 0.5) * cellSize;
          const cy = (coin.y + 0.5) * cellSize;
          spawnParticles(cx, cy, '#FACC15', 16);
          addPopup(cx, cy - 10, '+25 XP', '#FACC15');
        }
      }

      // Check enemy collision
      if (st.enemies.some((e: any) => e.x === st.bot.x && e.y === st.bot.y)) {
        st.bot.hp = Math.max(0, st.bot.hp - 35);
        st.shake = 12;
        arcadeAudio.playError();
        const cx = offsetX + (st.bot.x + 0.5) * cellSize;
        const cy = (st.bot.y + 0.5) * cellSize;
        spawnParticles(cx, cy, '#F43F5E', 18);
        addPopup(cx, cy - 10, '-35 HP', '#F43F5E');

        if (st.bot.hp <= 0) {
          st.running = false;
          st.finished = true;
          onFail('Bot destroyed by patrol drone! Add enemy-avoidance logic.');
          return;
        }
      }

      const collectedCount = st.coins.filter((c: any) => c.collected).length;
      const allCoinsCollected = collectedCount === st.coins.length;

      // Check win condition: portal reached after all coins
      if (st.bot.x === level.portal.x && st.bot.y === level.portal.y) {
        if (allCoinsCollected) {
          st.running = false;
          st.finished = true;
          arcadeAudio.playLevelUp();
          const px = offsetX + (level.portal.x + 0.5) * cellSize;
          const py = (level.portal.y + 0.5) * cellSize;
          spawnParticles(px, py, '#22D3EE', 28);
          addPopup(px, py - 14, 'SECTOR CLEARED!', '#22D3EE');
          onWin(level.difficulty === 'hard' ? 200 : level.difficulty === 'medium' ? 140 : 100, `Cleared in ${st.tick} ticks!`);
        } else {
          chosenAction = 'portal_locked(collect_all_coins)';
        }
      }

      if (st.tick >= 120 && !st.finished) {
        st.running = false;
        st.finished = true;
        arcadeAudio.playError();
        onFail('Tick limit (120) reached! Optimize your bot pathfinding.');
      }

      const debugStr = `Tick #${st.tick} | Pos (${st.bot.x},${st.bot.y}) | Coins ${collectedCount}/${st.coins.length} | ${chosenAction}`;
      onDebugTick?.(debugStr);
      setHud({
        hp: st.bot.hp,
        coins: collectedCount,
        totalCoins: st.coins.length,
        tick: st.tick,
        status: debugStr
      });
    };

    const stepBuildGameFrame = (dt: number) => {
      const st = stateRef.current;
      if (!st || !st.running || st.finished || !userCodeFn) return;

      st.tick += 1;
      const input = {
        left: Boolean(keysRef.current['ArrowLeft'] || keysRef.current['KeyA']),
        right: Boolean(keysRef.current['ArrowRight'] || keysRef.current['KeyD']),
        up: Boolean(keysRef.current['ArrowUp'] || keysRef.current['KeyW']),
        down: Boolean(keysRef.current['ArrowDown'] || keysRef.current['KeyS']),
        space: Boolean(keysRef.current['Space'])
      };

      const worldView = {
        width: 600,
        height: 400,
        portal: { x: level.portal.x * 80 + 40, y: level.portal.y * 65 + 40 },
        coins: st.coins.filter((c: any) => !c.collected),
        enemies: st.enemies
      };

      try {
        userCodeFn(st.bot, input, worldView);
      } catch (err: any) {
        st.running = false;
        st.finished = true;
        arcadeAudio.playError();
        onFail(`Frame Error: ${err.message}`);
        return;
      }

      // Apply velocity
      st.bot.x += (Number(st.bot.vx) || 0) * (dt * 60);
      st.bot.y += (Number(st.bot.vy) || 0) * (dt * 60);

      // Platform collisions if gravity mode
      if (level.hasGravity && level.platforms) {
        st.bot.onGround = false;
        for (const plat of level.platforms) {
          if (
            st.bot.x + 14 > plat.x &&
            st.bot.x - 14 < plat.x + plat.w &&
            st.bot.y + 14 >= plat.y &&
            st.bot.y + 14 <= plat.y + plat.h + 10 &&
            st.bot.vy >= 0
          ) {
            st.bot.y = plat.y - 14;
            st.bot.vy = 0;
            st.bot.onGround = true;
          }
        }
      }

      // Clamp to canvas bounds
      st.bot.x = Math.max(18, Math.min(582, st.bot.x));
      st.bot.y = Math.max(18, Math.min(382, st.bot.y));
      if (st.bot.y >= 382) {
        st.bot.onGround = true;
        if (st.bot.vy > 0) st.bot.vy = 0;
      }

      // Move enemies
      for (const en of st.enemies) {
        en.x += en.dx * (dt * 60);
        en.y += en.dy * (dt * 60);
        if (en.x < 30 || en.x > 570) en.dx *= -1;
        if (en.y < 30 || en.y > 370) en.dy *= -1;

        const dist = Math.hypot(en.x - st.bot.x, en.y - st.bot.y);
        if (dist < 24 && st.tick % 20 === 0) {
          st.bot.hp = Math.max(0, st.bot.hp - 25);
          st.shake = 10;
          arcadeAudio.playError();
          spawnParticles(st.bot.x, st.bot.y, '#F43F5E', 14);
          addPopup(st.bot.x, st.bot.y - 14, '-25 HP', '#F43F5E');
          if (st.bot.hp <= 0) {
            st.running = false;
            st.finished = true;
            onFail('Player HP reached 0! Use WASD/Space or improve dodge physics.');
            return;
          }
        }
      }

      // Collect coins
      for (const coin of st.coins) {
        const cx = coin.x * 80 + 50;
        const cy = coin.y * 65 + 45;
        if (!coin.collected && Math.hypot(cx - st.bot.x, cy - st.bot.y) < 26) {
          coin.collected = true;
          arcadeAudio.playSuccess();
          spawnParticles(cx, cy, '#FACC15', 16);
          addPopup(cx, cy - 12, '+25 XP', '#FACC15');
        }
      }

      const collectedCount = st.coins.filter((c: any) => c.collected).length;
      if (collectedCount === st.coins.length && st.coins.length > 0) {
        st.running = false;
        st.finished = true;
        arcadeAudio.playLevelUp();
        spawnParticles(st.bot.x, st.bot.y, '#22D3EE', 28);
        addPopup(st.bot.x, st.bot.y - 16, 'GAME COMPLETE!', '#22D3EE');
        onWin(180, 'All orbs collected using your custom 2D game physics!');
      }

      if (st.tick % 10 === 0) {
        const msg = `Live 60FPS | Pos (${Math.round(st.bot.x)},${Math.round(st.bot.y)}) | Orbs ${collectedCount}/${st.coins.length}`;
        onDebugTick?.(msg);
        setHud({
          hp: st.bot.hp,
          coins: collectedCount,
          totalCoins: st.coins.length,
          tick: st.tick,
          status: msg
        });
      }
    };

    const render = (now: number) => {
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;

      const canvas = canvasRef.current;
      const st = stateRef.current;
      if (canvas && st) {
        const ctx = canvas.getContext('2d');
        if (ctx) {
          if (!isPaused && st.running && !st.finished) {
            if (level.mode === 'arena_bot') {
              st.tickTimer += dt * 1000 * speedMult;
              if (st.tickTimer >= 220) {
                st.tickTimer = 0;
                stepArenaTick();
              }
            } else {
              stepBuildGameFrame(dt);
            }
          }

          // Update particles & popups
          for (let i = st.particles.length - 1; i >= 0; i--) {
            const p = st.particles[i];
            p.x += p.vx;
            p.y += p.vy;
            p.life -= 0.03;
            if (p.life <= 0) st.particles.splice(i, 1);
          }
          for (let i = st.popups.length - 1; i >= 0; i--) {
            const pop = st.popups[i];
            pop.y -= 0.7;
            pop.life -= 0.02;
            if (pop.life <= 0) st.popups.splice(i, 1);
          }
          if (st.shake > 0) st.shake *= 0.85;

          // Smooth lerp for arena_bot
          st.bot.renderX += (st.bot.x - st.bot.renderX) * 0.28;
          st.bot.renderY += (st.bot.y - st.bot.renderY) * 0.28;
          st.bot.squashX += (1 - st.bot.squashX) * 0.2;
          st.bot.squashY += (1 - st.bot.squashY) * 0.2;

          for (const en of st.enemies) {
            en.renderX += (en.x - en.renderX) * 0.25;
            en.renderY += (en.y - en.renderY) * 0.25;
          }

          // Draw frame
          ctx.save();
          ctx.clearRect(0, 0, 600, 400);

          if (st.shake > 0.4) {
            ctx.translate((Math.random() - 0.5) * st.shake, (Math.random() - 0.5) * st.shake);
          }

          // Background grid
          ctx.fillStyle = '#09090d';
          ctx.fillRect(0, 0, 600, 400);
          ctx.strokeStyle = 'rgba(255,255,255,0.04)';
          ctx.lineWidth = 1;
          for (let gx = 0; gx <= 600; gx += 40) {
            ctx.beginPath();
            ctx.moveTo(gx, 0);
            ctx.lineTo(gx, 400);
            ctx.stroke();
          }
          for (let gy = 0; gy <= 400; gy += 40) {
            ctx.beginPath();
            ctx.moveTo(0, gy);
            ctx.lineTo(600, gy);
            ctx.stroke();
          }

          if (level.mode === 'arena_bot') {
            const cellSize = 400 / level.gridSize;
            const offsetX = 100;

            // Grid arena border
            ctx.strokeStyle = 'rgba(250, 204, 21, 0.25)';
            ctx.lineWidth = 2;
            ctx.strokeRect(offsetX, 0, 400, 400);

            for (let i = 1; i < level.gridSize; i++) {
              ctx.strokeStyle = 'rgba(255,255,255,0.06)';
              ctx.lineWidth = 1;
              ctx.beginPath();
              ctx.moveTo(offsetX + i * cellSize, 0);
              ctx.lineTo(offsetX + i * cellSize, 400);
              ctx.stroke();
              ctx.beginPath();
              ctx.moveTo(offsetX, i * cellSize);
              ctx.lineTo(offsetX + 400, i * cellSize);
              ctx.stroke();
            }

            // Walls
            for (const w of level.walls) {
              ctx.fillStyle = '#1f2937';
              ctx.strokeStyle = '#374151';
              ctx.fillRect(offsetX + w.x * cellSize + 3, w.y * cellSize + 3, cellSize - 6, cellSize - 6);
              ctx.strokeRect(offsetX + w.x * cellSize + 3, w.y * cellSize + 3, cellSize - 6, cellSize - 6);
            }

            // Portal
            const px = offsetX + (level.portal.x + 0.5) * cellSize;
            const py = (level.portal.y + 0.5) * cellSize;
            const pulse = Math.sin(now * 0.005) * 4;
            ctx.beginPath();
            ctx.arc(px, py, cellSize * 0.32 + pulse * 0.3, 0, Math.PI * 2);
            ctx.fillStyle = 'rgba(34, 211, 238, 0.2)';
            ctx.fill();
            ctx.strokeStyle = '#22D3EE';
            ctx.lineWidth = 2.5;
            ctx.stroke();

            // Coins
            for (const c of st.coins) {
              if (c.collected) continue;
              const cx = offsetX + (c.x + 0.5) * cellSize;
              const cy = (c.y + 0.5) * cellSize + Math.sin(now * 0.006 + c.x) * 3;
              ctx.beginPath();
              ctx.arc(cx, cy, cellSize * 0.2, 0, Math.PI * 2);
              ctx.fillStyle = '#FACC15';
              ctx.shadowColor = '#FACC15';
              ctx.shadowBlur = 12;
              ctx.fill();
              ctx.shadowBlur = 0;
            }

            // Enemies
            for (const en of st.enemies) {
              const ex = offsetX + (en.renderX + 0.5) * cellSize;
              const ey = (en.renderY + 0.5) * cellSize;
              ctx.save();
              ctx.translate(ex, ey);
              ctx.rotate(now * 0.004);
              ctx.fillStyle = '#F43F5E';
              ctx.shadowColor = '#F43F5E';
              ctx.shadowBlur = 14;
              ctx.fillRect(-cellSize * 0.24, -cellSize * 0.24, cellSize * 0.48, cellSize * 0.48);
              ctx.restore();
              ctx.shadowBlur = 0;
            }

            // Player Bot
            const bx = offsetX + (st.bot.renderX + 0.5) * cellSize;
            const by = (st.bot.renderY + 0.5) * cellSize;
            ctx.save();
            ctx.translate(bx, by);
            ctx.scale(st.bot.squashX, st.bot.squashY);
            ctx.fillStyle = '#10B981';
            ctx.shadowColor = '#10B981';
            ctx.shadowBlur = 16;
            const bSize = cellSize * 0.56;
            ctx.fillRect(-bSize / 2, -bSize / 2, bSize, bSize);
            ctx.shadowBlur = 0;
            // Eyes
            ctx.fillStyle = '#050505';
            ctx.fillRect(-bSize * 0.25, -bSize * 0.14, bSize * 0.16, bSize * 0.16);
            ctx.fillRect(bSize * 0.09, -bSize * 0.14, bSize * 0.16, bSize * 0.16);
            ctx.restore();
          } else {
            // Build-Your-Own-Game Mode
            if (level.platforms) {
              for (const plat of level.platforms) {
                ctx.fillStyle = '#1e293b';
                ctx.strokeStyle = '#38bdf8';
                ctx.lineWidth = 1.5;
                ctx.fillRect(plat.x, plat.y, plat.w, plat.h);
                ctx.strokeRect(plat.x, plat.y, plat.w, plat.h);
              }
            }

            for (const c of st.coins) {
              if (c.collected) continue;
              const cx = c.x * 80 + 50;
              const cy = c.y * 65 + 45 + Math.sin(now * 0.006 + c.x) * 4;
              ctx.beginPath();
              ctx.arc(cx, cy, 10, 0, Math.PI * 2);
              ctx.fillStyle = '#FACC15';
              ctx.shadowColor = '#FACC15';
              ctx.shadowBlur = 12;
              ctx.fill();
              ctx.shadowBlur = 0;
            }

            for (const en of st.enemies) {
              ctx.save();
              ctx.translate(en.x, en.y);
              ctx.rotate(now * 0.005);
              ctx.fillStyle = '#F43F5E';
              ctx.shadowColor = '#F43F5E';
              ctx.shadowBlur = 12;
              ctx.fillRect(-12, -12, 24, 24);
              ctx.restore();
              ctx.shadowBlur = 0;
            }

            // Player ship/bot
            ctx.save();
            ctx.translate(st.bot.x, st.bot.y);
            ctx.fillStyle = '#FACC15';
            ctx.shadowColor = '#FACC15';
            ctx.shadowBlur = 16;
            ctx.fillRect(-14, -14, 28, 28);
            ctx.shadowBlur = 0;
            ctx.fillStyle = '#09090d';
            ctx.fillRect(-7, -5, 5, 5);
            ctx.fillRect(2, -5, 5, 5);
            ctx.restore();
          }

          // Particles
          for (const p of st.particles) {
            ctx.save();
            ctx.globalAlpha = Math.max(0, p.life);
            ctx.fillStyle = p.color;
            ctx.fillRect(p.x, p.y, p.size, p.size);
            ctx.restore();
          }

          // Floating text popups
          for (const pop of st.popups) {
            ctx.save();
            ctx.globalAlpha = Math.max(0, pop.life);
            ctx.fillStyle = pop.color;
            ctx.font = 'bold 12px monospace';
            ctx.textAlign = 'center';
            ctx.fillText(pop.text, pop.x, pop.y);
            ctx.restore();
          }

          ctx.restore();
        }
      }

      rafId = requestAnimationFrame(render);
    };

    rafId = requestAnimationFrame(render);
    return () => cancelAnimationFrame(rafId);
  }, [isPaused, speedMult, level, userCodeFn, onWin, onFail, onDebugTick]);

  const setTouchKey = (code: string, down: boolean) => {
    keysRef.current[code] = down;
  };

  return (
    <div className="flex flex-col h-full bg-[#0a0a0f] rounded-xl border border-brand-border/80 overflow-hidden">
      {/* HUD Top Bar */}
      <div className="px-4 py-2.5 bg-surface-2/80 border-b border-brand-border/60 flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono">
        <div className="flex items-center gap-3">
          <span className="text-emerald-400 font-bold">HP: {hud.hp}%</span>
          <span className="text-accent font-bold">ORBS: {hud.coins}/{hud.totalCoins}</span>
          <span className="text-cyan-400">TICK: {hud.tick}</span>
        </div>
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setIsPaused((p) => !p)}
            className="px-2.5 py-1 rounded bg-surface-3 hover:bg-white/10 text-white flex items-center gap-1 border border-brand-border/60"
            title={isPaused ? 'Resume' : 'Pause'}
          >
            {isPaused ? <Play size={11} /> : <Pause size={11} />}
            <span>{isPaused ? 'Resume' : 'Pause'}</span>
          </button>
          <button
            type="button"
            onClick={() => setSpeedMult((s) => (s === 1 ? 2 : 1))}
            className={`px-2.5 py-1 rounded border flex items-center gap-1 ${
              speedMult === 2
                ? 'bg-accent/20 text-accent border-accent/50'
                : 'bg-surface-3 text-brand-secondary border-brand-border/60'
            }`}
          >
            <FastForward size={11} />
            <span>{speedMult}x</span>
          </button>
          <button
            type="button"
            onClick={initWorld}
            className="px-2.5 py-1 rounded bg-surface-3 hover:bg-white/10 text-white flex items-center gap-1 border border-brand-border/60"
            title="Reset World"
          >
            <RotateCcw size={11} />
          </button>
        </div>
      </div>

      {/* 2D Canvas Stage */}
      <div className={`relative flex-1 flex items-center justify-center bg-[#060609] p-2 ${isFullscreen ? 'min-h-[55vh]' : 'min-h-[300px]'}`}>
        <canvas
          ref={canvasRef}
          width={600}
          height={400}
          className="w-full max-w-[600px] h-auto aspect-[3/2] rounded-lg border border-white/10 shadow-2xl"
        />

        {level.mode === 'build_game' && (
          <div className="absolute bottom-3 right-3 flex flex-col items-center gap-1 bg-black/75 p-2 rounded-xl border border-white/15 backdrop-blur-sm">
            <button
              type="button"
              onMouseDown={() => setTouchKey('ArrowUp', true)}
              onMouseUp={() => setTouchKey('ArrowUp', false)}
              onTouchStart={() => setTouchKey('ArrowUp', true)}
              onTouchEnd={() => setTouchKey('ArrowUp', false)}
              className="w-8 h-8 rounded bg-surface-2 hover:bg-accent hover:text-black flex items-center justify-center text-white"
            >
              <ArrowUp size={14} />
            </button>
            <div className="flex gap-1">
              <button
                type="button"
                onMouseDown={() => setTouchKey('ArrowLeft', true)}
                onMouseUp={() => setTouchKey('ArrowLeft', false)}
                onTouchStart={() => setTouchKey('ArrowLeft', true)}
                onTouchEnd={() => setTouchKey('ArrowLeft', false)}
                className="w-8 h-8 rounded bg-surface-2 hover:bg-accent hover:text-black flex items-center justify-center text-white"
              >
                <ArrowLeft size={14} />
              </button>
              <button
                type="button"
                onMouseDown={() => setTouchKey('ArrowDown', true)}
                onMouseUp={() => setTouchKey('ArrowDown', false)}
                onTouchStart={() => setTouchKey('ArrowDown', true)}
                onTouchEnd={() => setTouchKey('ArrowDown', false)}
                className="w-8 h-8 rounded bg-surface-2 hover:bg-accent hover:text-black flex items-center justify-center text-white"
              >
                <ArrowDown size={14} />
              </button>
              <button
                type="button"
                onMouseDown={() => setTouchKey('ArrowRight', true)}
                onMouseUp={() => setTouchKey('ArrowRight', false)}
                onTouchStart={() => setTouchKey('ArrowRight', true)}
                onTouchEnd={() => setTouchKey('ArrowRight', false)}
                className="w-8 h-8 rounded bg-surface-2 hover:bg-accent hover:text-black flex items-center justify-center text-white"
              >
                <ArrowRight size={14} />
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Live Tick Debugger */}
      <div className="px-4 py-2 bg-black/80 border-t border-brand-border/60 text-[11px] font-mono text-brand-secondary flex items-center gap-2 truncate">
        <Sparkles size={12} className="text-accent shrink-0" />
        <span className="truncate">{hud.status}</span>
      </div>
    </div>
  );
};

// Turkey Run — the hazards. Fences and hay to jump, mud that slows, pumpkin
// piles, a swinging carving knife to duck under, and the oven in the kitchen.
// One job: what can end the run, and how it moves.

import { RUN } from '../config.js';

// Hazard shapes: width/height of the hitbox and how it sits on the ground.
const KINDS = {
  fence: { w: 84, h: 56, yOff: 0, sprite: 'fence', sw: 100, sh: 64 },
  hay: { w: 72, h: 76, yOff: 0, sprite: 'hay', sw: 88, sh: 88 },
  mud: { w: 128, h: 18, yOff: 0, sprite: 'mud', sw: 140, sh: 28 },
  pumpkins: { w: 76, h: 42, yOff: 0, sprite: 'pumpkins', sw: 88, sh: 48 },
  knife: { w: 48, h: 120, yOff: 0, sprite: 'knife', sw: 96, sh: 140, swing: true },
  oven: { w: 106, h: 118, yOff: 0, sprite: 'oven', sw: 120, sh: 134 },
};

// Which hazards appear in each stage, weighted.
const STAGE_TABLES = [
  ['fence', 'fence', 'hay', 'mud', 'pumpkins'], // farmyard
  ['fence', 'hay', 'hay', 'mud', 'pumpkins', 'knife'], // barnyard
  ['oven', 'knife', 'knife', 'fence', 'hay', 'oven'], // kitchen
];

export class Hazards {
  constructor(scene, groundY) {
    this.scene = scene;
    this.groundY = groundY;
    this.items = [];
    this.spawnTimer = 1.1;
  }

  stageIndex(distance) {
    if (distance < RUN.stageFarmyard) return 0;
    if (distance < RUN.stageBarnyard) return 1;
    return 2;
  }

  pickKind(distance) {
    const table = STAGE_TABLES[this.stageIndex(distance)];
    return table[Math.floor(Math.random() * table.length)];
  }

  spawn(distance, width) {
    const kind = this.pickKind(distance);
    const def = KINDS[kind];
    const x = width + 80 + Math.random() * 120;
    const item = { kind, def, x, passed: false, swingPhase: Math.random() * Math.PI * 2 };
    if (kind === 'knife') {
      // The knife hangs from the top and swings down across the path.
      item.sprite = this.scene.add.image(x, -120, 'knife');
      item.sprite.setOrigin(0.5, 0);
      item.sprite.setDepth(48);
      item.baseY = 40;
    } else if (kind === 'mud') {
      item.sprite = this.scene.add.image(x, this.groundY - 6, 'mud');
      item.sprite.setDepth(6);
    } else {
      item.sprite = this.scene.add.image(x, this.groundY - def.sh / 2, def.sprite);
      item.sprite.setDepth(48);
      if (kind === 'oven') item.sprite.setDepth(47);
    }
    this.items.push(item);
    return item;
  }

  hitbox(item) {
    if (item.kind === 'knife') {
      // The blade sweeps down: its hitbox follows the swing.
      const swing = Math.sin(item.swingPhase);
      const bladeY = item.baseY + (swing * 0.5 + 0.5) * (this.groundY - 130 - item.baseY);
      return { x: item.x - 24, y: bladeY, w: 48, h: 120 };
    }
    return {
      x: item.x - item.def.w / 2,
      y: this.groundY - item.def.h,
      w: item.def.w,
      h: item.def.h,
    };
  }

  update(delta, speed, distance, width, onPass) {
    const dt = delta / 1000;
    // Spawn timer shortens as the run gets harder.
    this.spawnTimer -= dt;
    if (this.spawnTimer <= 0) {
      const difficulty = Math.min(1, distance / RUN.targetDistance);
      const gap = RUN.spawnMax - (RUN.spawnMax - RUN.spawnMin) * difficulty;
      this.spawnTimer = gap * (0.8 + Math.random() * 0.5);
      this.spawn(distance, width);
    }
    for (let i = this.items.length - 1; i >= 0; i -= 1) {
      const item = this.items[i];
      item.x -= speed * dt;
      if (item.kind === 'knife') {
        item.swingPhase += dt * 2.6;
        const swing = Math.sin(item.swingPhase);
        const bladeY = item.baseY + (swing * 0.5 + 0.5) * (this.groundY - 130 - item.baseY);
        item.sprite.setPosition(item.x, bladeY - 20);
        item.sprite.setAngle(swing * 22);
      } else if (item.kind === 'mud') {
        item.sprite.setPosition(item.x, this.groundY - 6);
      } else {
        item.sprite.setPosition(item.x, this.groundY - item.def.sh / 2);
      }
      // Passed cleanly: dodge points.
      if (!item.passed && item.x + item.def.w / 2 < this.scene.turkey.x - 40) {
        item.passed = true;
        if (onPass) onPass(item.kind);
      }
      // Off the left edge: remove.
      if (item.x < -160) {
        item.sprite.destroy();
        this.items.splice(i, 1);
      }
    }
  }

  // Place one hazard by hand (for screenshot states).
  place(kind, x) {
    const def = KINDS[kind];
    const item = { kind, def, x, passed: true, swingPhase: 1.4 };
    if (kind === 'knife') {
      // The blade swung low, so the knife reads as a knife, not a spike.
      const swing = Math.sin(item.swingPhase);
      const bladeY = 40 + (swing * 0.5 + 0.5) * (this.groundY - 130 - 40);
      item.sprite = this.scene.add.image(x, bladeY - 20, 'knife');
      item.sprite.setOrigin(0.5, 0);
      item.sprite.setAngle(swing * 22);
      item.sprite.setDepth(48);
      item.baseY = 40;
    } else if (kind === 'mud') {
      item.sprite = this.scene.add.image(x, this.groundY - 6, 'mud');
      item.sprite.setDepth(6);
    } else {
      item.sprite = this.scene.add.image(x, this.groundY - def.sh / 2, def.sprite);
      item.sprite.setDepth(48);
    }
    this.items.push(item);
    return item;
  }

  clear() {
    for (const item of this.items) item.sprite.destroy();
    this.items = [];
  }
}

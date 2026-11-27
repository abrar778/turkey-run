// Turkey Run — the pickups. Corn for points, pumpkins for more, golden corn
// for a feast. One job: the reason to take a risk on the way out.

import { POINTS } from '../config.js';

const KINDS = {
  corn: { sprite: 'corn', points: POINTS.corn, w: 40, h: 48 },
  pumpkin: { sprite: 'pumpkin', points: POINTS.pumpkin, w: 48, h: 42 },
  golden: { sprite: 'golden-corn', points: POINTS.goldenCorn, w: 40, h: 48 },
};

export class Collectibles {
  constructor(scene, groundY) {
    this.scene = scene;
    this.groundY = groundY;
    this.items = [];
    this.spawnTimer = 1.6;
  }

  spawnRow(width) {
    // A row of 3-5 corn, sometimes with a pumpkin or golden corn at the end.
    const roll = Math.random();
    const kind = roll < 0.12 ? 'golden' : roll < 0.32 ? 'pumpkin' : 'corn';
    const count = 3 + Math.floor(Math.random() * 3);
    const startX = width + 60 + Math.random() * 100;
    const high = Math.random() < 0.35; // a row up in the air, for a jump
    for (let i = 0; i < count; i += 1) {
      const k = i === count - 1 ? kind : 'corn';
      const def = KINDS[k];
      const y = high ? this.groundY - 150 : this.groundY - 52;
      const sprite = this.scene.add.image(startX + i * 52, y, def.sprite);
      sprite.setDepth(45);
      this.items.push({ kind: k, def, x: startX + i * 52, y, sprite, bob: Math.random() * 6 });
    }
  }

  hitbox(item) {
    return { x: item.x - item.def.w / 2, y: item.y - item.def.h / 2, w: item.def.w, h: item.def.h };
  }

  update(delta, speed, width) {
    const dt = delta / 1000;
    this.spawnTimer -= dt;
    if (this.spawnTimer <= 0) {
      this.spawnTimer = 1.8 + Math.random() * 2.2;
      this.spawnRow(width);
    }
    for (let i = this.items.length - 1; i >= 0; i -= 1) {
      const item = this.items[i];
      item.x -= speed * dt;
      item.bob += dt * 5;
      item.sprite.setPosition(item.x, item.y + Math.sin(item.bob) * 4);
      if (item.x < -80) {
        item.sprite.destroy();
        this.items.splice(i, 1);
      }
    }
  }

  // Place one pickup by hand (for screenshot states).
  place(kind, x, y) {
    const def = KINDS[kind];
    const sprite = this.scene.add.image(x, y, def.sprite);
    sprite.setDepth(45);
    const item = { kind, def, x, y, sprite, bob: 0 };
    this.items.push(item);
    return item;
  }

  clear() {
    for (const item of this.items) item.sprite.destroy();
    this.items = [];
  }
}

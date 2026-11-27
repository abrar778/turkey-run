// Turkey Run — the run. The turkey sprints from the farmyard, through the
// barnyard, into the kitchen, chased by the farmer. Jump the fences, duck
// the knife, grab the corn, reach the door.
// One job: the game itself.

import { PALETTE, RUN, POINTS, GROUND_FRACTION, TURKEY_X_FRACTION } from '../config.js';
import { Turkey } from '../entities/Turkey.js';
import { Farmer } from '../entities/Farmer.js';
import { Hazards } from '../entities/Hazards.js';
import { Collectibles } from '../entities/Collectibles.js';
import { Hud } from '../hud.js';
import { TurkeyAudio } from '../audio.js';
import { loadBest, saveBest } from '../scores.js';
import { applyShot } from '../shots.js';

function overlaps(a, b) {
  return a.x < b.x + b.w && a.x + a.w > b.x && a.y < b.y + b.h && a.y + a.h > b.y;
}

export class GameScene extends Phaser.Scene {
  constructor() {
    super({ key: 'GameScene' });
  }

  create(data = {}) {
    this.audio = new TurkeyAudio();
    this.width = this.scale.width;
    this.height = this.scale.height;
    this.groundY = Math.floor(this.height * GROUND_FRACTION);
    this.turkeyX = Math.floor(this.width * TURKEY_X_FRACTION);
    this.scrollX = 0;
    this.distance = 0;
    this.score = 0;
    this.lives = RUN.maxLives;
    this.farmerGap = RUN.farmerStartGap;
    this.speed = RUN.baseSpeed;
    this.best = loadBest();
    this.over = false;
    this.paused = false;
    this.shotMode = false;
    this.elapsed = 0;
    this.mudSlow = 0;
    this.stage = 0;
    this.stageAnnounced = -1;
    this.feathers = [];

    // Background layers.
    this.bg = this.add.graphics();
    this.clouds = [];
    for (let i = 0; i < 6; i += 1) {
      const cloud = this.add.image(Math.random() * this.width, 40 + Math.random() * 130, 'cloud');
      cloud.setScale(1.2 + Math.random() * 1.4);
      cloud.setAlpha(0.9);
      this.clouds.push(cloud);
    }
    this.sun = this.add.image(this.width * 0.84, this.height * 0.15, 'sun');
    this.sun.setScale(0.8);

    // The farm props that scroll past (barn, silo, trees), placed by distance.
    this.props = [];
    this.spawnProps();

    // The kitchen door, waiting at the end of the run.
    this.door = this.add.image(this.width + 200, this.groundY - 95, 'door');
    this.door.setDepth(46);

    this.turkey = new Turkey(this, this.turkeyX, this.groundY);
    this.farmer = new Farmer(this, this.turkeyX, this.groundY);
    this.hazards = new Hazards(this, this.groundY);
    this.collectibles = new Collectibles(this, this.groundY);
    this.hud = new Hud(this);
    this.hud.setScore(0, this.best.score);
    this.hud.setDistance(0, 'FARMYARD');
    this.hud.setLives(this.lives);

    // Input: jump, duck, dash, pause, mute, restart.
    this.input.keyboard.on('keydown-SPACE', () => this.doJump());
    this.input.keyboard.on('keydown-UP', () => this.doJump());
    this.input.keyboard.on('keydown-W', () => this.doJump());
    this.input.keyboard.on('keydown-DOWN', () => this.doDuck());
    this.input.keyboard.on('keydown-S', () => this.doDuck());
    this.input.keyboard.on('keydown-SHIFT', () => this.doDash());
    this.input.keyboard.on('keydown-RIGHT', () => this.doDash());
    this.input.keyboard.on('keydown-D', () => this.doDash());
    this.input.keyboard.on('keydown-P', () => this.togglePause());
    this.input.keyboard.on('keydown-M', () => this.toggleMute());
    this.input.keyboard.on('keydown-R', () => this.restart());
    this.input.on('pointerdown', (pointer) => {
      if (pointer.y > this.height * 0.2) this.doJump();
    });

    // A hook for the playtest harness and the browser console.
    window.__TURKEY_GAME__ = {
      scene: this,
      game: this.game,
      activeScenes: () => this.game.scene.getScenes(true).map((s) => s.scene.key),
      state: () => ({
        distance: Math.floor(this.distance),
        score: Math.floor(this.score),
        lives: this.lives,
        farmerGap: Math.round(this.farmerGap),
        over: this.over,
        stage: this.stage,
        paused: this.paused,
      }),
      jump: () => this.doJump(),
      duck: () => this.doDuck(),
      dash: () => this.doDash(),
      setDistance: (m) => { this.distance = m; },
      setFarmerGap: (px) => { this.farmerGap = px; },
      setLives: (n) => { this.lives = n; this.hud.setLives(n); },
    };

    // Screenshot states set up a fixed moment, then freeze the run.
    if (data.shot) {
      applyShot(this, data.shot);
      this.shotMode = true;
    } else {
      this.audio.ensure();
      this.audio.gobble();
      this.hud.showMessage('RUN! THE FARMER IS COMING!', 2.2);
    }
  }

  spawnProps() {
    // Barns, silos and trees dotted along the farmyard and barnyard.
    const defs = [
      { tex: 'barn', x: 1400, y: 0.62, s: 0.9 },
      { tex: 'silo', x: 2100, y: 0.62, s: 1 },
      { tex: 'tree', x: 900, y: 0.66, s: 1.4 },
      { tex: 'tree', x: 2600, y: 0.64, s: 1.1 },
      { tex: 'barn', x: 3400, y: 0.62, s: 0.8 },
      { tex: 'tree', x: 4200, y: 0.66, s: 1.3 },
      { tex: 'silo', x: 4900, y: 0.62, s: 0.9 },
      { tex: 'tree', x: 5600, y: 0.64, s: 1.2 },
    ];
    for (const def of defs) {
      const img = this.add.image(def.x, this.height * def.y, def.tex);
      img.setScale(def.s);
      img.setDepth(3);
      this.props.push(img);
    }
  }

  doJump() {
    if (this.over || this.paused) return;
    this.audio.ensure();
    this.turkey.jump();
  }

  doDuck() {
    if (this.over || this.paused) return;
    this.audio.ensure();
    this.turkey.duck();
  }

  doDash() {
    if (this.over || this.paused) return;
    this.audio.ensure();
    if (this.turkey.dash()) {
      this.farmerGap = Math.min(RUN.farmerMaxGap, this.farmerGap + RUN.dashGapBonus);
    }
  }

  togglePause() {
    if (this.over) return;
    this.paused = !this.paused;
    this.hud.showMessage(this.paused ? 'PAUSED — P to resume' : 'GO!', 1);
  }

  toggleMute() {
    this.audio.ensure();
    this.audio.setMuted(!this.audio.muted);
    this.hud.showMessage(this.audio.muted ? 'SOUND OFF' : 'SOUND ON', 1);
  }

  restart() {
    this.scene.restart();
  }

  spawnFeathers(x, y, count) {
    for (let i = 0; i < count; i += 1) {
      const f = this.add.image(x + (Math.random() - 0.5) * 40, y - Math.random() * 20, 'feather');
      f.setDepth(60);
      f.setAngle(Math.random() * 360);
      this.feathers.push({ sprite: f, vx: (Math.random() - 0.5) * 120 - 60, vy: -40 - Math.random() * 60, life: 0.9 });
    }
  }

  burst(x, y, golden) {
    for (let i = 0; i < (golden ? 10 : 6); i += 1) {
      const s = this.add.image(x, y, 'spark');
      s.setDepth(60);
      s.setTint(golden ? 0xffd23e : 0xffffff);
      this.feathers.push({ sprite: s, vx: (Math.random() - 0.5) * 220, vy: -60 - Math.random() * 120, life: 0.6 });
    }
  }

  stageName() {
    return this.stage === 0 ? 'FARMYARD' : this.stage === 1 ? 'BARNYARD' : 'KITCHEN';
  }

  // The turkey hit something. Lose a heart, stumble, the farmer gains.
  hitHazard(kind) {
    if (this.turkey.invulnerableTimer > 0 || this.over) return;
    if (kind === 'mud') {
      // Mud does not cost a heart: it slows the turkey and the farmer gains.
      this.mudSlow = 0.9;
      this.farmerGap = Math.max(RUN.farmerCatchGap, this.farmerGap - RUN.farmerGainOnMud);
      this.hud.showMessage('MUD! THE FARMER GAINS!', 1.2);
      return;
    }
    if (!this.turkey.stumble()) return;
    this.lives -= 1;
    this.farmerGap = Math.max(RUN.farmerCatchGap, this.farmerGap - RUN.farmerGainOnHit);
    this.hud.setLives(this.lives);
    this.spawnFeathers(this.turkey.x, this.turkey.y - 40, 6);
    this.hud.showMessage(this.lives > 0 ? 'OUCH! KEEP RUNNING!' : 'CAUGHT!', 1.4);
    if (this.lives <= 0) this.endRun(false);
  }

  collect(item) {
    const golden = item.kind === 'golden';
    this.score += item.def.points;
    this.audio.collect(golden);
    this.burst(item.x, item.y, golden);
    this.hud.showMessage(golden ? 'GOLDEN CORN! +50' : '', 0.8);
  }

  endRun(escaped) {
    if (this.over) return;
    this.over = true;
    const finalScore = Math.floor(this.score);
    const finalDistance = Math.floor(this.distance);
    const best = saveBest(finalScore, finalDistance);
    if (escaped) {
      this.audio.escaped();
      this.spawnFeathers(this.turkey.x, this.turkey.y - 40, 10);
    } else {
      this.audio.caught();
      this.farmer.grab();
    }
    this.time.delayedCall(900, () => {
      this.scene.start('EndScene', {
        escaped,
        score: finalScore,
        distance: finalDistance,
        best: best.score,
        bestDistance: best.distance,
      });
    });
  }

  update(time, delta) {
    this.elapsed += delta / 1000;
    if (this.paused || this.over) {
      this.hud.update(delta);
      return;
    }
    if (this.shotMode) {
      // A frozen moment for a screenshot: idle animation only.
      this.turkey.update(delta, 0);
      this.farmer.update(delta, 0);
      this.hud.update(delta);
      this.drawBackground(delta);
      return;
    }
    const dt = Math.min(0.05, delta / 1000);

    // Speed grows with distance; mud and stumble slow the turkey.
    const difficulty = Math.min(1, this.distance / RUN.targetDistance);
    let speed = RUN.baseSpeed + (RUN.maxSpeed - RUN.baseSpeed) * difficulty;
    if (this.turkey.stumbleTimer > 0) speed *= 0.45;
    if (this.mudSlow > 0) {
      speed *= 0.6;
      this.mudSlow -= dt;
    }
    if (this.turkey.dashing) speed *= RUN.dashMultiplier;
    this.speed = speed;

    // Distance and score.
    this.distance += (speed * dt) / RUN.pxPerMetre;
    this.score += speed * dt * 0.02 + dt * POINTS.metre * (speed / RUN.baseSpeed);
    this.scrollX += speed * dt;

    // Stage changes.
    const stage = this.distance < RUN.stageFarmyard ? 0 : this.distance < RUN.stageBarnyard ? 1 : 2;
    if (stage !== this.stage) {
      this.stage = stage;
      if (stage === 1) this.hud.showMessage('THE BARNYARD — THE KNIFE IS OUT!', 2);
      if (stage === 2) this.hud.showMessage('THE KITCHEN — DODGE THE OVEN!', 2);
    }

    // The farmer: falls back while the turkey runs clean, gains on trouble.
    this.farmerGap = Math.min(RUN.farmerMaxGap, this.farmerGap + RUN.farmerFallBack * dt);

    // Move the world.
    this.turkey.update(delta, speed);
    this.farmer.update(delta, speed);
    this.farmer.setGap(this.farmerGap, this.turkeyX);
    this.hazards.update(delta, speed, this.distance, this.width, (kind) => {
      this.score += POINTS.dodge;
    });
    this.collectibles.update(delta, speed, this.width);

    // The kitchen door slides in at the end of the run.
    const doorX = this.width + 160 - (this.distance - (RUN.targetDistance - 60)) * RUN.pxPerMetre;
    if (this.distance > RUN.targetDistance - 60) {
      this.door.setPosition(Math.max(this.width - 130, doorX), this.groundY - 95);
    }

    // Collisions.
    const turkeyBox = this.turkey.hitbox();
    for (const item of this.hazards.items) {
      if (overlaps(turkeyBox, this.hazards.hitbox(item))) {
        this.hitHazard(item.kind);
        // Remove the hazard so one hit is one hit.
        item.sprite.destroy();
        this.hazards.items.splice(this.hazards.items.indexOf(item), 1);
        break;
      }
    }
    for (let i = this.collectibles.items.length - 1; i >= 0; i -= 1) {
      const item = this.collectibles.items[i];
      if (overlaps(turkeyBox, this.collectibles.hitbox(item))) {
        this.collect(item);
        item.sprite.destroy();
        this.collectibles.items.splice(i, 1);
      }
    }

    // Feathers and sparks drift.
    for (let i = this.feathers.length - 1; i >= 0; i -= 1) {
      const f = this.feathers[i];
      f.life -= dt;
      f.vy += 300 * dt;
      f.sprite.x += f.vx * dt;
      f.sprite.y += f.vy * dt;
      f.sprite.setAngle(f.sprite.angle + dt * 180);
      if (f.life <= 0) {
        f.sprite.destroy();
        this.feathers.splice(i, 1);
      }
    }

    // HUD.
    this.hud.setScore(Math.floor(this.score), this.best.score);
    this.hud.setDistance(this.distance, this.stageName());
    this.hud.setFarmerGap(this.farmerGap / RUN.farmerMaxGap);
    this.hud.setDash(this.turkey.dashCooldown > 0 ? 1 - this.turkey.dashCooldown / RUN.dashCooldown : 1);
    this.hud.update(delta);

    // End conditions.
    if (this.distance >= RUN.targetDistance) {
      this.endRun(true);
    } else if (this.farmerGap <= RUN.farmerCatchGap) {
      this.endRun(false);
    }

    this.drawBackground(delta);
  }

  drawBackground(delta) {
    const w = this.width;
    const h = this.height;
    const g = this.bg;
    g.clear();
    const kitchen = this.stage === 2;
    // Sky (or kitchen wall).
    if (kitchen) {
      g.fillGradientStyle(0x8a5a3b, 0x8a5a3b, 0x5a3a28, 0x5a3a28, 1);
      g.fillRect(0, 0, w, h);
      // Checkered kitchen floor.
      const tile = 46;
      for (let x = 0; x < w / tile + 1; x += 1) {
        for (let y = 0; y < 3; y += 1) {
          g.fillStyle((x + y) % 2 === 0 ? 0xd8c8a8 : 0x8a6a4a, 1);
          g.fillRect(x * tile, this.groundY + y * tile, tile, tile);
        }
      }
      // Window with evening light.
      g.fillStyle(0x3d2b22, 1);
      g.fillRoundedRect(w * 0.62, 60, 180, 150, 8);
      g.fillStyle(0xffe3a1, 0.9);
      g.fillRoundedRect(w * 0.62 + 10, 70, 160, 130, 6);
      g.fillStyle(0x3d2b22, 1);
      g.fillRect(w * 0.62 + 86, 70, 8, 130);
      g.fillRect(w * 0.62 + 10, 130, 160, 8);
    } else {
      g.fillGradientStyle(PALETTE.skyTop, PALETTE.skyTop, PALETTE.skyBottom, PALETTE.skyBottom, 1);
      g.fillRect(0, 0, w, h);
      // Rolling hills.
      g.fillStyle(0x8a6f3a, 1);
      g.fillEllipse(w * 0.2, h * 0.66, w * 0.9, 90);
      g.fillStyle(0x6b9a44, 1);
      g.fillEllipse(w * 0.78, h * 0.68, w * 1.1, 110);
      // Ground.
      g.fillStyle(this.stage === 1 ? 0x6b7a3a : PALETTE.grass, 1);
      g.fillRect(0, this.groundY, w, h - this.groundY);
      g.fillStyle(PALETTE.grassDark, 1);
      g.fillRect(0, this.groundY, w, 8);
      g.fillStyle(PALETTE.dirt, 1);
      g.fillRect(0, this.groundY + 34, w, 10);
    }
    // Clouds drift (outdoors only).
    if (!kitchen) {
      for (const cloud of this.clouds) {
        cloud.x += delta * 0.008;
        if (cloud.x > w + 80) cloud.x = -80;
      }
      this.sun.setVisible(true);
    } else {
      this.sun.setVisible(false);
      for (const cloud of this.clouds) cloud.setVisible(false);
    }
    // Scrolling props (outdoors only).
    for (const prop of this.props) {
      if (kitchen) {
        prop.setVisible(false);
        continue;
      }
      prop.setVisible(true);
      prop.x -= this.speed * delta / 1000 * 0.55;
      if (prop.x < -200) prop.x = w + 200 + Math.random() * 400;
    }
  }
}

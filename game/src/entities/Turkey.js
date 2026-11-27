// Turkey Run — the turkey. A plump bird that runs, jumps, ducks and dashes
// across the farmyard. One job: the player, and how it moves and feels.

import { RUN } from '../config.js';

export class Turkey {
  constructor(scene, x, groundY) {
    this.scene = scene;
    this.groundY = groundY;
    this.x = x;
    this.y = groundY;
    this.vy = 0;
    this.onGround = true;
    this.ducking = false;
    this.duckTimer = 0;
    this.dashing = false;
    this.dashTimer = 0;
    this.dashCooldown = 0;
    this.stumbleTimer = 0;
    this.invulnerableTimer = 0;
    this.frozen = false; // a screenshot pose: no gravity, the bird stays put
    this.bobPhase = 0;
    this.dead = false;

    this.container = scene.add.container(x, groundY);
    this.container.setDepth(50);
    this.shadow = scene.add.image(x, groundY + 6, 'shadow');
    this.shadow.setDepth(4);
    this.body = scene.add.image(0, -42, 'turkey');
    this.body.setOrigin(0.5, 0.5);
    this.wing = scene.add.image(-8, -48, 'turkey-wing');
    this.wing.setOrigin(0.85, 0.5);
    this.wing.setDepth(1);
    this.container.add([this.body, this.wing]);
    this.container.setScale(1);
  }

  // The hitbox, in world coordinates. Ducking makes it shorter.
  hitbox() {
    const h = this.ducking ? 44 : 72;
    const w = 78;
    return {
      x: this.x - w / 2 + 8,
      y: this.y - h,
      w: w - 8,
      h,
    };
  }

  jump() {
    if (this.dead || !this.onGround) return false;
    this.vy = RUN.jumpVelocity;
    this.onGround = false;
    this.ducking = false;
    this.scene.audio.jump();
    return true;
  }

  duck() {
    if (this.dead || !this.onGround) return false;
    this.ducking = true;
    this.duckTimer = 0.55;
    return true;
  }

  dash() {
    if (this.dead || this.dashCooldown > 0) return false;
    this.dashing = true;
    this.dashTimer = RUN.dashTime;
    this.dashCooldown = RUN.dashCooldown;
    this.scene.audio.dash();
    return true;
  }

  stumble() {
    if (this.invulnerableTimer > 0 || this.dead) return false;
    this.stumbleTimer = RUN.stumbleTime;
    this.invulnerableTimer = RUN.invulnerableTime;
    this.scene.audio.hit();
    this.scene.audio.stumble();
    return true;
  }

  update(delta, speed) {
    const dt = delta / 1000;
    this.bobPhase += dt * (this.onGround ? speed * 0.045 : 6);
    // Gravity and landing (skipped for a frozen screenshot pose).
    if (!this.frozen && !this.onGround) {
      this.vy += RUN.gravity * dt;
      this.y += this.vy * dt;
      if (this.y >= this.groundY) {
        this.y = this.groundY;
        this.vy = 0;
        this.onGround = true;
        this.scene.audio.land();
        this.scene.spawnFeathers(this.x, this.groundY - 4, 3);
      }
    }
    // Ducking times out.
    if (this.duckTimer > 0) {
      this.duckTimer -= dt;
      if (this.duckTimer <= 0) this.ducking = false;
    }
    // Dash times out and cools down.
    if (this.dashTimer > 0) this.dashTimer -= dt;
    if (this.dashTimer <= 0) this.dashing = false;
    if (this.dashCooldown > 0) this.dashCooldown -= dt;
    if (this.stumbleTimer > 0) this.stumbleTimer -= dt;
    if (this.invulnerableTimer > 0) this.invulnerableTimer -= dt;

    // Pose: run bob, wing flap, duck squash, stumble wobble.
    const bob = this.onGround ? Math.abs(Math.sin(this.bobPhase)) * 5 : 0;
    const squash = this.ducking ? 0.82 : 1;
    this.container.setPosition(this.x, this.y - bob);
    this.container.setScale(1, squash);
    this.container.setAngle(this.ducking ? 6 : this.onGround ? 0 : (this.vy < 0 ? -8 : 10));
    this.wing.setAngle(Math.sin(this.bobPhase * 2.2) * 28 - 10);
    // Blink while invulnerable.
    this.container.setAlpha(this.invulnerableTimer > 0 ? (Math.floor(this.invulnerableTimer * 10) % 2 === 0 ? 0.35 : 1) : 1);
    this.shadow.setPosition(this.x, this.groundY + 6);
    const airFrac = this.onGround ? 1 : Math.max(0.3, 1 - (this.groundY - this.y) / 260);
    this.shadow.setScale(airFrac, airFrac);
  }

  destroy() {
    this.container.destroy();
    this.shadow.destroy();
  }
}

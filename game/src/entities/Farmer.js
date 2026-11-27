// Turkey Run — the farmer. He chases from behind, gains on every stumble,
// falls back when the turkey runs clean, and grabs the bird when he gets
// close enough. One job: the pressure that makes the run scary.

import { RUN } from '../config.js';

export class Farmer {
  constructor(scene, turkeyX, groundY) {
    this.scene = scene;
    this.groundY = groundY;
    this.gap = RUN.farmerStartGap; // px behind the turkey
    this.bobPhase = 0;
    this.grabbing = false;
    this.sprite = scene.add.image(turkeyX - this.gap, groundY - 62, 'farmer');
    this.sprite.setDepth(49);
    this.shadow = scene.add.image(turkeyX - this.gap, groundY + 6, 'shadow');
    this.shadow.setDepth(4);
  }

  // gap in px behind the turkey; the scene owns the numbers, this draws it.
  setGap(gap, turkeyX) {
    this.gap = gap;
    this.sprite.setPosition(turkeyX - gap, this.groundY - 62);
    this.shadow.setPosition(turkeyX - gap, this.groundY + 6);
  }

  grab() {
    this.grabbing = true;
    this.sprite.setAngle(-14);
  }

  update(delta, speed) {
    const dt = delta / 1000;
    this.bobPhase += dt * (this.grabbing ? 4 : speed * 0.05);
    const bob = this.grabbing ? 0 : Math.abs(Math.sin(this.bobPhase)) * 4;
    this.sprite.y = this.groundY - 62 - bob;
    this.sprite.setAngle(this.grabbing ? -14 : Math.sin(this.bobPhase) * 4);
  }

  destroy() {
    this.sprite.destroy();
    this.shadow.destroy();
  }
}

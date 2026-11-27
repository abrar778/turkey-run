// Turkey Run — the boot scene. Draws every texture the game needs from
// shapes (no image files), then hands over to the title — or straight to a
// screenshot state when the URL asks for one.
// One job: make the art, then start the game.

import { buildTurkeyTextures } from './textures.js';
import { shotFromUrl } from './shots.js';

export class BootScene extends Phaser.Scene {
  constructor() {
    super({ key: 'BootScene' });
  }

  create() {
    buildTurkeyTextures(this);
    const { shot } = shotFromUrl();
    if (shot === 'cover' || shot === 'hazard') {
      this.scene.start('GameScene', { shot });
    } else if (shot === 'end') {
      this.scene.start('EndScene', {
        escaped: false,
        score: 480,
        distance: 210,
        best: 520,
        bestDistance: 210,
      });
    } else {
      this.scene.start('TitleScene');
    }
  }
}

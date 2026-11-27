// Turkey Run — the game boot. Creates the Phaser game, registers the
// scenes and exposes the game for the playtest harness and the console.
// One job: start Phaser.

import { BootScene } from './boot.js';
import { TitleScene } from './scenes/TitleScene.js';
import { GameScene } from './scenes/GameScene.js';
import { EndScene } from './scenes/EndScene.js';

const game = new Phaser.Game({
  type: Phaser.AUTO,
  parent: 'game',
  backgroundColor: '#7ec8e8',
  scale: {
    mode: Phaser.Scale.RESIZE,
    width: window.innerWidth,
    height: window.innerHeight,
  },
  render: { antialias: true },
  fps: { target: 60 },
  scene: [BootScene, TitleScene, GameScene, EndScene],
});

// A hook for the playtest harness and the browser console.
window.__TURKEY_GAME__ = game;

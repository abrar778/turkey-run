// Turkey Run — the end screen. Caught by the farmer, or escaped through
// the kitchen door, with the run's numbers and a way back in.
// One job: how the run ends, and the restart.

import { loadBest } from '../scores.js';

export class EndScene extends Phaser.Scene {
  constructor() {
    super({ key: 'EndScene' });
  }

  create(data = {}) {
    const w = this.scale.width;
    const h = this.scale.height;
    const escaped = data.escaped === true;
    const score = data.score || 0;
    const distance = data.distance || 0;
    const best = data.best ?? loadBest().score;
    const isNewBest = score >= best && score > 0;

    // Backdrop: the farm at dusk, dimmed.
    this.bg = this.add.graphics();
    this.bg.fillGradientStyle(escaped ? 0x2a6e3a : 0x5a2a1a, escaped ? 0x2a6e3a : 0x5a2a1a, 0x1a1210, 0x1a1210, 1);
    this.bg.fillRect(0, 0, w, h);
    this.add.image(w * 0.5, h * 0.42, escaped ? 'door' : 'farmer').setScale(escaped ? 1.1 : 1.6);
    if (!escaped) {
      const turkey = this.add.image(w * 0.5 + 60, h * 0.48, 'turkey');
      turkey.setScale(0.9);
      turkey.setAngle(24);
    }

    // Headline.
    this.add.text(w / 2, h * 0.16, escaped ? 'ESCAPED!' : 'CAUGHT!', {
      fontSize: '88px', color: escaped ? '#7fd34a' : '#ff6a5a', fontFamily: 'Verdana, sans-serif', fontStyle: 'bold',
      stroke: '#141a22', strokeThickness: 10,
    }).setOrigin(0.5);
    this.add.text(w / 2, h * 0.16 + 70, escaped
      ? 'You slipped through the kitchen door. Thanksgiving dinner is someone else\'s problem.'
      : 'The farmer got you. Dinner is served... and it is you.', {
      fontSize: '19px', color: '#fff6e0', fontFamily: 'Verdana, sans-serif',
      stroke: '#141a22', strokeThickness: 4,
    }).setOrigin(0.5);

    // The run's numbers.
    const stats = [
      `SCORE  ${score}`,
      `DISTANCE  ${distance} m`,
      `BEST  ${Math.max(best, score)}`,
    ];
    stats.forEach((line, i) => {
      this.add.text(w / 2, h * 0.62 + i * 38, line, {
        fontSize: '26px', color: '#ffe9a8', fontFamily: 'Verdana, sans-serif', fontStyle: 'bold',
        stroke: '#141a22', strokeThickness: 5,
      }).setOrigin(0.5);
    });
    if (isNewBest) {
      this.add.text(w / 2, h * 0.62 + 3 * 38 + 6, 'NEW BEST RUN!', {
        fontSize: '22px', color: '#ffd23e', fontFamily: 'Verdana, sans-serif', fontStyle: 'bold',
        stroke: '#141a22', strokeThickness: 5,
      }).setOrigin(0.5);
    }

    // Restart button.
    const btnW = 300;
    const btnH = 64;
    const btnY = h * 0.86;
    const btn = this.add.container(w / 2, btnY);
    const back = this.add.graphics();
    back.fillStyle(0xe86a1c, 1);
    back.fillRoundedRect(-btnW / 2, -btnH / 2, btnW, btnH, 14);
    back.lineStyle(4, 0xfff6e0, 1);
    back.strokeRoundedRect(-btnW / 2, -btnH / 2, btnW, btnH, 14);
    const label = this.add.text(0, 0, 'RUN AGAIN', {
      fontSize: '24px', color: '#ffffff', fontFamily: 'Verdana, sans-serif', fontStyle: 'bold',
    }).setOrigin(0.5);
    btn.add([back, label]);
    btn.setSize(btnW, btnH);
    btn.setInteractive({ useHandCursor: true });
    btn.on('pointerdown', () => this.scene.start('GameScene'));

    this.input.keyboard.on('keydown-ENTER', () => this.scene.start('GameScene'));
    this.input.keyboard.on('keydown-SPACE', () => this.scene.start('GameScene'));
    this.input.keyboard.on('keydown-R', () => this.scene.start('GameScene'));
  }
}

// Turkey Run — the title screen. The farm at golden hour, the turkey front
// and centre, the story in one line, and the controls plain to read.
// One job: the front door of the game.

import { GAME_TITLE, GAME_TAGLINE } from '../config.js';
import { loadBest } from '../scores.js';

export class TitleScene extends Phaser.Scene {
  constructor() {
    super({ key: 'TitleScene' });
    this.elapsed = 0;
  }

  create() {
    const w = this.scale.width;
    const h = this.scale.height;
    this.bg = this.add.graphics();
    this.clouds = [];
    for (let i = 0; i < 6; i += 1) {
      const cloud = this.add.image(Math.random() * w, 40 + Math.random() * 130, 'cloud');
      cloud.setScale(1.2 + Math.random() * 1.4);
      cloud.setAlpha(0.9);
      this.clouds.push(cloud);
    }
    this.add.image(w * 0.82, h * 0.16, 'sun').setScale(0.9);
    this.add.image(w * 0.12, h * 0.62, 'barn').setScale(0.9);
    this.add.image(w * 0.9, h * 0.66, 'tree').setScale(1.4);
    this.add.image(w * 0.06, h * 0.64, 'tree').setScale(1.1);

    // The turkey, big and proud, mid-gobble.
    this.turkey = this.add.image(w * 0.5, h * 0.52, 'turkey');
    this.turkey.setScale(2.1);
    this.turkeyWing = this.add.image(w * 0.5 - 18, h * 0.52 - 8, 'turkey-wing');
    this.turkeyWing.setScale(2.1);
    this.turkeyWing.setOrigin(0.85, 0.5);

    // Title.
    this.add.text(w / 2, h * 0.13, GAME_TITLE, {
      fontSize: '84px', color: '#ffffff', fontFamily: 'Verdana, sans-serif', fontStyle: 'bold',
      stroke: '#5a2d10', strokeThickness: 10,
    }).setOrigin(0.5);
    this.add.text(w / 2, h * 0.13 + 64, GAME_TAGLINE, {
      fontSize: '22px', color: '#ffe9a8', fontFamily: 'Verdana, sans-serif', fontStyle: 'bold',
      stroke: '#5a2d10', strokeThickness: 5,
    }).setOrigin(0.5);
    this.add.text(w / 2, h * 0.13 + 96, 'Thanksgiving dinner is tonight — and you are the main course.', {
      fontSize: '17px', color: '#fff6e0', fontFamily: 'Verdana, sans-serif',
      stroke: '#5a2d10', strokeThickness: 4,
    }).setOrigin(0.5);

    // Best run.
    const best = loadBest();
    if (best.score > 0) {
      this.add.text(w / 2, h * 0.30, `BEST RUN: ${best.score} pts  ·  ${best.distance} m`, {
        fontSize: '18px', color: '#ffd23e', fontFamily: 'Verdana, sans-serif', fontStyle: 'bold',
        stroke: '#5a2d10', strokeThickness: 4,
      }).setOrigin(0.5);
    }

    // Start button.
    const btnW = 300;
    const btnH = 64;
    const btnY = h * 0.74;
    this.startBtn = this.add.container(w / 2, btnY);
    const back = this.add.graphics();
    back.fillStyle(0xe86a1c, 1);
    back.fillRoundedRect(-btnW / 2, -btnH / 2, btnW, btnH, 14);
    back.lineStyle(4, 0xfff6e0, 1);
    back.strokeRoundedRect(-btnW / 2, -btnH / 2, btnW, btnH, 14);
    const label = this.add.text(0, 0, 'START THE ESCAPE', {
      fontSize: '24px', color: '#ffffff', fontFamily: 'Verdana, sans-serif', fontStyle: 'bold',
    }).setOrigin(0.5);
    this.startBtn.add([back, label]);
    this.startBtn.setSize(btnW, btnH);
    this.startBtn.setInteractive({ useHandCursor: true });
    this.startBtn.on('pointerdown', () => this.startGame());
    this.startBtn.on('pointerover', () => back.setScale(1.04));
    this.startBtn.on('pointerout', () => back.setScale(1));

    // Controls.
    const controls = [
      'SPACE / UP / CLICK: jump    ·    DOWN: duck under the knife',
      'SHIFT / RIGHT: dash away from the farmer    ·    P: pause    ·    M: sound',
      'Dodge fences, hay and the oven. Grab corn. Do not let the farmer catch you.',
      'Reach the kitchen door at 750 m to escape Thanksgiving dinner.',
    ];
    controls.forEach((line, i) => {
      this.add.text(w / 2, h * 0.83 + i * 24, line, {
        fontSize: '15px', color: '#fff6e0', fontFamily: 'Verdana, sans-serif',
        stroke: '#5a2d10', strokeThickness: 4,
      }).setOrigin(0.5);
    });

    this.input.keyboard.on('keydown-ENTER', () => this.startGame());
    this.input.keyboard.on('keydown-SPACE', () => this.startGame());
    this.input.on('pointerdown', (pointer) => {
      if (pointer.y < btnY - btnH && pointer.y > h * 0.4) this.startGame();
    });
  }

  startGame() {
    this.scene.start('GameScene');
  }

  update(time, delta) {
    this.elapsed += delta / 1000;
    const w = this.scale.width;
    const h = this.scale.height;
    // Golden-hour sky and rolling ground.
    const g = this.bg;
    g.clear();
    g.fillGradientStyle(0x7ec8e8, 0x7ec8e8, 0xffe3a1, 0xffe3a1, 1);
    g.fillRect(0, 0, w, h);
    g.fillStyle(0x8a6f3a, 1);
    g.fillEllipse(w * 0.2, h * 0.66, w * 0.9, 90);
    g.fillStyle(0x7fae4e, 1);
    g.fillEllipse(w * 0.75, h * 0.7, w * 1.1, 110);
    g.fillStyle(0x5d8a38, 1);
    g.fillRect(0, h * 0.72, w, h * 0.28);
    g.fillStyle(0xb98a4e, 1);
    g.fillRect(0, h * 0.86, w, 6);
    for (const cloud of this.clouds) {
      cloud.x += delta * 0.008;
      if (cloud.x > w + 80) cloud.x = -80;
    }
    // The turkey bobs and flaps, ready to run.
    this.turkey.y = h * 0.52 + Math.abs(Math.sin(this.elapsed * 5)) * -6;
    this.turkeyWing.setAngle(Math.sin(this.elapsed * 7) * 26 - 8);
    this.turkeyWing.y = this.turkey.y - 8;
  }
}

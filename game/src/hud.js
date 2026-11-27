// Turkey Run — the HUD. Score, distance and the run to the kitchen, three
// hearts, how close the farmer is, and the dash cooldown. One job: what the
// player sees about the run while it happens.

import { PALETTE, RUN } from './config.js';

export class Hud {
  constructor(scene) {
    this.scene = scene;
    this.width = scene.scale.width;
    this.height = scene.scale.height;
    this.messageTimer = 0;
    this.build();
  }

  build() {
    const w = this.width;
    // Top panel.
    this.panel = this.scene.add.graphics();
    this.panel.fillStyle(PALETTE.hudPanel, 0.88);
    this.panel.fillRoundedRect(10, 10, w - 20, 64, 12);
    this.panel.setDepth(100);

    const textStyle = { fontFamily: 'Verdana, sans-serif', fontStyle: 'bold' };
    this.scoreText = this.scene.add.text(26, 22, 'SCORE 0', {
      ...textStyle, fontSize: '24px', color: '#ffe9a8',
    }).setDepth(101);
    this.bestText = this.scene.add.text(26, 50, 'BEST 0', {
      ...textStyle, fontSize: '13px', color: '#cfe0ea',
    }).setDepth(101);

    // Distance: metres + a progress bar to the kitchen door.
    this.distanceText = this.scene.add.text(w - 26, 22, '0 m', {
      ...textStyle, fontSize: '24px', color: '#ffffff',
    }).setOrigin(1, 0).setDepth(101);
    this.barBack = this.scene.add.graphics().setDepth(101);
    this.barFill = this.scene.add.graphics().setDepth(102);
    this.barLabel = this.scene.add.text(w / 2, 52, 'FARMYARD', {
      ...textStyle, fontSize: '12px', color: '#ffe9a8',
    }).setOrigin(0.5, 0).setDepth(101);

    // Hearts (lives) under the score.
    this.hearts = [];
    for (let i = 0; i < RUN.maxLives; i += 1) {
      const heart = this.scene.add.text(238 + i * 30, 24, '♥', {
        fontSize: '26px', color: '#ff5a4a',
      }).setDepth(101);
      this.hearts.push(heart);
    }

    // Farmer gap: how close the farmer is, as a bar with a label.
    this.gapLabel = this.scene.add.text(w / 2, 84, '', {
      ...textStyle, fontSize: '14px', color: '#ffb0a0',
    }).setOrigin(0.5, 0).setDepth(101);
    this.gapBack = this.scene.add.graphics().setDepth(101);
    this.gapFill = this.scene.add.graphics().setDepth(102);

    // Dash cooldown pip.
    this.dashText = this.scene.add.text(26, 84, 'DASH READY', {
      ...textStyle, fontSize: '13px', color: '#7fd34a',
    }).setDepth(101);

    // Centre message (SPOTTED!, CLOSE ONE!, ...).
    this.messageText = this.scene.add.text(w / 2, this.height * 0.24, '', {
      fontFamily: 'Verdana, sans-serif', fontStyle: 'bold', fontSize: '34px',
      color: '#ffffff', stroke: '#141a22', strokeThickness: 7, align: 'center',
    }).setOrigin(0.5).setDepth(105).setAlpha(0);

    this.setScore(0, 0);
    this.setDistance(0, 'FARMYARD');
    this.setLives(RUN.maxLives);
    this.setFarmerGap(1);
    this.setDash(1);
  }

  setScore(score, best) {
    this.scoreText.setText(`SCORE ${score}`);
    this.bestText.setText(`BEST ${best}`);
  }

  setDistance(metres, stageName) {
    this.distanceText.setText(`${Math.floor(metres)} m`);
    this.barLabel.setText(`${stageName}  ·  ${Math.floor(metres)} / ${RUN.targetDistance} m`);
    const w = this.width;
    const barW = w * 0.42;
    const barX = w / 2 - barW / 2;
    const barY = 34;
    this.barBack.clear();
    this.barBack.fillStyle(0x000000, 0.55);
    this.barBack.fillRoundedRect(barX, barY, barW, 12, 6);
    const frac = Math.min(1, metres / RUN.targetDistance);
    this.barFill.clear();
    this.barFill.fillStyle(frac > 0.66 ? 0xff7a2a : 0xffd23e, 1);
    this.barFill.fillRoundedRect(barX, barY, Math.max(6, barW * frac), 12, 6);
    // The kitchen door marker at the end of the bar.
    this.barFill.fillStyle(0xfff6e0, 1);
    this.barFill.fillRect(barX + barW - 3, barY - 3, 4, 18);
  }

  setLives(lives) {
    this.hearts.forEach((heart, i) => {
      heart.setColor(i < lives ? '#ff5a4a' : '#5a4a44');
      heart.setAlpha(i < lives ? 1 : 0.5);
    });
  }

  // gapFrac: 1 = farmer far behind, 0 = farmer on top of the turkey.
  setFarmerGap(gapFrac) {
    const w = this.width;
    const barW = 220;
    const barX = w / 2 - barW / 2;
    const barY = 106;
    this.gapBack.clear();
    this.gapBack.fillStyle(0x000000, 0.55);
    this.gapBack.fillRoundedRect(barX, barY, barW, 10, 5);
    this.gapFill.clear();
    const frac = Math.max(0, Math.min(1, gapFrac));
    this.gapFill.fillStyle(frac < 0.25 ? 0xe83a2a : frac < 0.5 ? 0xffa02a : 0x7fd34a, 1);
    this.gapFill.fillRoundedRect(barX, barY, Math.max(4, barW * frac), 10, 5);
    const label = frac < 0.25 ? 'THE FARMER IS RIGHT BEHIND YOU!' : frac < 0.5 ? 'FARMER CLOSING IN!' : 'FARMER';
    this.gapLabel.setText(label);
    this.gapLabel.setColor(frac < 0.25 ? '#ff8a7a' : '#ffb0a0');
  }

  // dashFrac: 1 = ready, 0 = just used.
  setDash(dashFrac) {
    if (dashFrac >= 1) {
      this.dashText.setText('DASH READY  [SHIFT]');
      this.dashText.setColor('#7fd34a');
    } else {
      this.dashText.setText(`DASH ${Math.ceil((1 - dashFrac) * 2.5)}s`);
      this.dashText.setColor('#cfe0ea');
    }
  }

  showMessage(text, seconds = 1.6) {
    this.messageText.setText(text);
    this.messageText.setAlpha(1);
    this.messageTimer = seconds;
  }

  update(delta) {
    if (this.messageTimer > 0) {
      this.messageTimer -= delta / 1000;
      if (this.messageTimer <= 0) this.messageText.setAlpha(0);
    }
  }

  destroy() {
    this.panel.destroy();
    this.scoreText.destroy();
    this.bestText.destroy();
    this.distanceText.destroy();
    this.barBack.destroy();
    this.barFill.destroy();
    this.barLabel.destroy();
    this.hearts.forEach((h) => h.destroy());
    this.gapLabel.destroy();
    this.gapBack.destroy();
    this.gapFill.destroy();
    this.dashText.destroy();
    this.messageText.destroy();
  }
}

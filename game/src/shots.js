// Turkey Run — screenshot states. The ?shot= query puts the game into a
// chosen moment so a screenshot is a real render of a good run, not a
// lucky frame. The states are fixed, so the shots are reproducible.
// One job: set the scene up for each named screenshot.

import { RUN, POINTS } from './config.js';

export function applyShot(scene, name) {
  const w = scene.width;
  const groundY = scene.groundY;
  if (name === 'cover') {
    // Mid-run in the farmyard: turkey running, the farmer close behind,
    // a fence and a knife ahead, corn to grab, HUD lit.
    scene.distance = 132;
    scene.score = 340;
    scene.lives = 3;
    scene.farmerGap = 78;
    scene.best = { score: 520, distance: 210 };
    scene.turkey.y = groundY;
    scene.turkey.onGround = true;
    scene.farmer.setGap(78, scene.turkeyX);
    scene.hazards.place('fence', w * 0.62);
    scene.hazards.place('knife', w * 0.82);
    scene.collectibles.place('corn', w * 0.45, groundY - 52);
    scene.collectibles.place('corn', w * 0.45 + 52, groundY - 52);
    scene.collectibles.place('corn', w * 0.45 + 104, groundY - 52);
    scene.hud.setScore(340, 520);
    scene.hud.setDistance(132, 'FARMYARD');
    scene.hud.setLives(3);
    scene.hud.setFarmerGap(78 / RUN.farmerMaxGap);
    scene.hud.showMessage('THE FARMER IS CLOSE!', 999);
  } else if (name === 'hazard') {
    // Kitchen stage: the turkey frozen mid-jump over the oven, the knife
    // swinging low beside it, the farmer nearly on it, one heart left.
    scene.distance = 588;
    scene.score = 615;
    scene.lives = 1;
    scene.farmerGap = 46;
    scene.stage = 2;
    scene.best = { score: 615, distance: 588 };
    scene.turkey.y = groundY - 120;
    scene.turkey.vy = -220;
    scene.turkey.onGround = false;
    scene.turkey.frozen = true;
    scene.farmer.setGap(46, scene.turkeyX);
    const oven = scene.hazards.place('oven', scene.turkeyX + 30);
    oven.passed = true;
    scene.hazards.place('knife', w * 0.78);
    scene.hud.setScore(615, 615);
    scene.hud.setDistance(588, 'KITCHEN');
    scene.hud.setLives(1);
    scene.hud.setFarmerGap(46 / RUN.farmerMaxGap);
    scene.hud.showMessage('CLOSE ONE!', 999);
  }
  // 'title' and 'end' are handled by the boot scene: they never start the run.
}

export function shotFromUrl() {
  const params = new URLSearchParams(window.location.search);
  return { shot: params.get('shot') || '' };
}

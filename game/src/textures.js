// Turkey Run — the art. Every texture is drawn once from shapes, at boot,
// so the game ships no image files. A turkey, a farmer, the farm and the
// kitchen, all in one autumn palette.
// One job: what everything looks like.

import { PALETTE } from './config.js';

// Draw the turkey body (side view, facing right) into a 110 x 84 texture.
function drawTurkey(g) {
  // Tail fan: dark feathers fanning up behind.
  g.fillStyle(0x5a3a1a, 1);
  g.fillTriangle(18, 46, 2, 10, 30, 18);
  g.fillTriangle(24, 44, 12, 4, 38, 14);
  g.fillTriangle(30, 42, 26, 2, 44, 12);
  g.fillStyle(0x8a5a2b, 1);
  g.fillTriangle(34, 42, 38, 6, 48, 16);
  g.fillStyle(0xc08f22, 1);
  g.fillCircle(20, 12, 3);
  g.fillCircle(30, 5, 3);
  g.fillCircle(40, 7, 3);
  // Body: a plump brown oval.
  g.fillStyle(PALETTE.turkeyBrown, 1);
  g.fillEllipse(58, 48, 72, 52);
  g.fillStyle(PALETTE.turkeyDark, 1);
  g.fillEllipse(58, 56, 60, 34);
  // Cream breast.
  g.fillStyle(PALETTE.turkeyCream, 1);
  g.fillEllipse(74, 56, 36, 28);
  // Neck and head.
  g.fillStyle(PALETTE.turkeyBrown, 1);
  g.fillRoundedRect(84, 8, 16, 34, 7);
  g.fillStyle(0x7a4a22, 1);
  g.fillCircle(94, 12, 12);
  // Beak.
  g.fillStyle(PALETTE.beak, 1);
  g.fillTriangle(102, 8, 116, 12, 102, 16);
  // Wattle: the red dangle under the beak.
  g.fillStyle(PALETTE.wattle, 1);
  g.fillEllipse(104, 20, 7, 11);
  // Eye.
  g.fillStyle(0x1a1a1a, 1);
  g.fillCircle(96, 9, 3);
  g.fillStyle(0xffffff, 1);
  g.fillCircle(97, 8, 1);
  // Legs.
  g.fillStyle(PALETTE.beak, 1);
  g.fillRect(48, 72, 5, 12);
  g.fillRect(64, 72, 5, 12);
  g.fillStyle(0x8a5a2b, 1);
  g.fillTriangle(46, 84, 56, 84, 51, 78);
  g.fillTriangle(62, 84, 72, 84, 67, 78);
}

// The wing, drawn apart so the scene can flap it.
function drawWing(g) {
  g.fillStyle(0x6b4420, 1);
  g.fillEllipse(24, 18, 44, 24);
  g.fillStyle(0x8a5a2b, 1);
  g.fillEllipse(24, 16, 36, 18);
  g.fillStyle(0x5a3a1a, 1);
  g.fillTriangle(4, 22, 4, 32, 18, 26);
  g.fillTriangle(8, 26, 8, 36, 22, 28);
}

// The farmer (side view, facing right, mid-stride) into a 96 x 128 texture.
function drawFarmer(g) {
  // Back leg and front leg, running.
  g.fillStyle(PALETTE.farmerOveralls, 1);
  g.fillRoundedRect(30, 78, 13, 34, 5);
  g.fillRoundedRect(52, 78, 13, 30, 5);
  // Boots.
  g.fillStyle(0x3a2a18, 1);
  g.fillRoundedRect(24, 108, 20, 9, 3);
  g.fillRoundedRect(52, 104, 20, 9, 3);
  // Overalls body.
  g.fillStyle(PALETTE.farmerOveralls, 1);
  g.fillRoundedRect(28, 46, 40, 38, 8);
  // Shirt sleeves and arms pumping.
  g.fillStyle(PALETTE.farmerShirt, 1);
  g.fillRoundedRect(18, 48, 12, 26, 5);
  g.fillRoundedRect(58, 48, 12, 26, 5);
  // Hands.
  g.fillStyle(PALETTE.farmerSkin, 1);
  g.fillCircle(24, 78, 6);
  g.fillCircle(64, 78, 6);
  // Shirt chest.
  g.fillStyle(PALETTE.farmerShirt, 1);
  g.fillRoundedRect(30, 44, 36, 20, 6);
  // Head.
  g.fillStyle(PALETTE.farmerSkin, 1);
  g.fillCircle(48, 30, 15);
  // Moustache and beard.
  g.fillStyle(0xd8d8d8, 1);
  g.fillRoundedRect(38, 36, 20, 6, 3);
  g.fillEllipse(48, 44, 16, 7);
  // Angry eyes under the hat brim.
  g.fillStyle(0x1a1a1a, 1);
  g.fillCircle(43, 28, 2);
  g.fillCircle(53, 28, 2);
  // Straw hat.
  g.fillStyle(PALETTE.farmerHat, 1);
  g.fillEllipse(48, 18, 52, 9);
  g.fillRoundedRect(34, 2, 28, 16, 6);
  g.fillStyle(0x8a6a1a, 1);
  g.fillRect(34, 14, 28, 4);
  // Pitchfork held high in the front hand.
  g.fillStyle(0x8a6a3a, 1);
  g.fillRect(66, 8, 4, 76);
  g.fillStyle(0xd8dee6, 1);
  g.fillTriangle(62, 8, 68, 8, 65, -4);
  g.fillTriangle(68, 8, 74, 8, 71, -4);
}

export function buildTurkeyTextures(scene) {
  const g = scene.add.graphics();

  // --- Turkey ---
  drawTurkey(g);
  g.generateTexture('turkey', 118, 86);
  g.clear();
  drawWing(g);
  g.generateTexture('turkey-wing', 48, 40);
  g.clear();

  // --- Farmer ---
  drawFarmer(g);
  g.generateTexture('farmer', 96, 128);
  g.clear();

  // --- Fence: a plank segment with two posts ---
  g.fillStyle(0x6b4420, 1);
  g.fillRect(6, 0, 10, 64);
  g.fillRect(84, 0, 10, 64);
  g.fillStyle(PALETTE.fence, 1);
  g.fillRoundedRect(0, 10, 100, 10, 3);
  g.fillRoundedRect(0, 34, 100, 10, 3);
  g.fillStyle(0x9a6f38, 1);
  g.fillRoundedRect(0, 12, 100, 3, 1);
  g.generateTexture('fence', 100, 64);
  g.clear();

  // --- Hay bale ---
  g.fillStyle(PALETTE.hayDark, 1);
  g.fillCircle(44, 44, 42);
  g.fillStyle(PALETTE.hay, 1);
  g.fillCircle(44, 44, 38);
  g.fillStyle(0xc08f22, 1);
  g.fillCircle(44, 44, 30);
  g.fillStyle(PALETTE.hay, 1);
  g.fillCircle(44, 44, 24);
  g.lineStyle(2, 0xc08f22, 1);
  g.strokeCircle(44, 44, 18);
  g.strokeCircle(44, 44, 10);
  g.generateTexture('hay', 88, 88);
  g.clear();

  // --- Mud puddle ---
  g.fillStyle(0x6b4a2b, 0.95);
  g.fillEllipse(70, 14, 136, 24);
  g.fillStyle(0x8a6a42, 0.8);
  g.fillEllipse(58, 13, 80, 14);
  g.fillEllipse(96, 15, 56, 11);
  g.generateTexture('mud', 140, 28);
  g.clear();

  // --- Pumpkin pile ---
  g.fillStyle(PALETTE.pumpkin, 1);
  g.fillEllipse(26, 34, 44, 34);
  g.fillEllipse(62, 34, 44, 34);
  g.fillStyle(0xd8541a, 1);
  g.fillEllipse(26, 38, 36, 24);
  g.fillEllipse(62, 38, 36, 24);
  g.fillStyle(0x3d7a33, 1);
  g.fillRect(22, 12, 6, 8);
  g.fillRect(58, 12, 6, 8);
  g.generateTexture('pumpkins', 88, 48);
  g.clear();

  // --- Carving knife: a wide blade down, handle up (it swings from above) ---
  g.fillStyle(PALETTE.knifeHandle, 1);
  g.fillRoundedRect(34, 0, 28, 34, 8);
  g.fillStyle(0x3a1a0c, 1);
  g.fillRect(34, 28, 28, 6);
  g.fillStyle(0xd8dee6, 1);
  g.fillCircle(48, 12, 4);
  g.fillStyle(0x8a8a96, 1);
  g.fillRect(40, 34, 16, 6);
  // Wide blade, tapering to a point.
  g.fillStyle(PALETTE.knife, 1);
  g.fillTriangle(8, 40, 88, 40, 48, 140);
  g.fillStyle(0x9aa4b0, 1);
  g.fillTriangle(20, 40, 76, 40, 48, 132);
  g.fillStyle(0xffffff, 0.7);
  g.fillTriangle(14, 42, 26, 42, 48, 128);
  g.generateTexture('knife', 96, 140);
  g.clear();

  // --- Oven: a big kitchen oven, door glowing with fire ---
  g.fillStyle(0x2e2e36, 1);
  g.fillRoundedRect(0, 0, 120, 130, 6);
  g.fillStyle(PALETTE.oven, 1);
  g.fillRoundedRect(4, 4, 112, 122, 5);
  // Top panel with knobs.
  g.fillStyle(0x3a3a44, 1);
  g.fillRoundedRect(8, 8, 104, 22, 4);
  g.fillStyle(0xd8dee6, 1);
  g.fillCircle(24, 19, 5);
  g.fillCircle(48, 19, 5);
  g.fillCircle(72, 19, 5);
  g.fillCircle(96, 19, 5);
  // Door window: fire inside.
  g.fillStyle(0x1a1a1a, 1);
  g.fillRoundedRect(14, 40, 92, 62, 4);
  g.fillStyle(PALETTE.ovenHot, 1);
  g.fillEllipse(60, 72, 66, 40);
  g.fillStyle(0xffc23e, 1);
  g.fillEllipse(60, 76, 42, 24);
  g.fillStyle(0xfff2c0, 1);
  g.fillEllipse(60, 78, 20, 12);
  // Handle.
  g.fillStyle(0x8a8a96, 1);
  g.fillRoundedRect(14, 34, 92, 7, 3);
  // Feet.
  g.fillStyle(0x1a1a1a, 1);
  g.fillRect(10, 126, 12, 8);
  g.fillRect(98, 126, 12, 8);
  g.generateTexture('oven', 120, 134);
  g.clear();

  // --- Corn cob ---
  g.fillStyle(0x3d7a33, 1);
  g.fillTriangle(20, 0, 30, 0, 25, 18);
  g.fillStyle(PALETTE.corn, 1);
  g.fillEllipse(25, 34, 26, 38);
  g.fillStyle(0xe8a91c, 1);
  for (let r = 0; r < 4; r += 1) {
    g.fillRect(14, 20 + r * 9, 22, 2);
  }
  g.generateTexture('corn', 50, 56);
  g.clear();

  // --- Golden corn (rare, worth more) ---
  g.fillStyle(0xfff2c0, 1);
  g.fillEllipse(25, 34, 32, 44);
  g.fillStyle(0xffd23e, 1);
  g.fillEllipse(25, 34, 26, 38);
  g.fillStyle(0xffffff, 0.8);
  g.fillCircle(25, 34, 5);
  g.fillStyle(0x3d7a33, 1);
  g.fillTriangle(20, 0, 30, 0, 25, 18);
  g.generateTexture('golden-corn', 50, 56);
  g.clear();

  // --- Pumpkin pickup ---
  g.fillStyle(PALETTE.pumpkin, 1);
  g.fillEllipse(28, 28, 48, 40);
  g.fillStyle(0xd8541a, 1);
  g.fillEllipse(28, 32, 38, 28);
  g.fillStyle(0x3d7a33, 1);
  g.fillRect(25, 4, 6, 8);
  g.generateTexture('pumpkin', 56, 48);
  g.clear();

  // --- Cloud puff ---
  g.fillStyle(0xffffff, 0.95);
  g.fillEllipse(40, 22, 62, 26);
  g.fillEllipse(22, 26, 34, 18);
  g.fillEllipse(58, 26, 36, 18);
  g.fillStyle(0xdfeaf2, 0.9);
  g.fillEllipse(40, 30, 58, 14);
  g.generateTexture('cloud', 80, 40);
  g.clear();

  // --- Sun ---
  g.fillStyle(0xfff2c0, 0.45);
  g.fillCircle(70, 70, 66);
  g.fillStyle(PALETTE.sun, 1);
  g.fillCircle(70, 70, 42);
  g.generateTexture('sun', 140, 140);
  g.clear();

  // --- Red barn ---
  g.fillStyle(PALETTE.barnDark, 1);
  g.fillRect(0, 60, 160, 90);
  g.fillStyle(PALETTE.barnRed, 1);
  g.fillRect(4, 64, 152, 86);
  g.fillTriangle(80, 0, 0, 64, 160, 64);
  g.fillStyle(PALETTE.barnDark, 1);
  g.fillTriangle(80, 10, 12, 62, 148, 62);
  g.fillStyle(0xfff6e0, 1);
  g.fillRect(66, 96, 28, 54);
  g.lineStyle(3, 0x7e2a1e, 1);
  g.lineBetween(66, 96, 94, 150);
  g.lineBetween(94, 96, 66, 150);
  g.fillStyle(0xfff6e0, 1);
  g.fillRect(16, 80, 20, 16);
  g.fillRect(124, 80, 20, 16);
  g.generateTexture('barn', 160, 150);
  g.clear();

  // --- Silo ---
  g.fillStyle(0xb8c4cc, 1);
  g.fillRoundedRect(0, 20, 56, 120, 10);
  g.fillStyle(0x9aa4b0, 1);
  g.fillRect(0, 50, 56, 4);
  g.fillRect(0, 82, 56, 4);
  g.fillRect(0, 114, 56, 4);
  g.fillStyle(0x8a8a96, 1);
  g.fillEllipse(28, 20, 56, 20);
  g.generateTexture('silo', 56, 140);
  g.clear();

  // --- Tree (autumn) ---
  g.fillStyle(0x6b4a2b, 1);
  g.fillRect(16, 50, 8, 30);
  g.fillStyle(0xe86a1c, 1);
  g.fillCircle(20, 28, 26);
  g.fillStyle(0xffd23e, 1);
  g.fillCircle(12, 20, 14);
  g.fillCircle(30, 16, 12);
  g.fillStyle(0xb03a2a, 1);
  g.fillCircle(26, 34, 10);
  g.generateTexture('tree', 40, 80);
  g.clear();

  // --- Kitchen door: the escape ---
  g.fillStyle(0x5a3a1a, 1);
  g.fillRoundedRect(0, 0, 110, 190, 8);
  g.fillStyle(0x8a5a2b, 1);
  g.fillRoundedRect(6, 6, 98, 178, 6);
  g.fillStyle(0xfff2c0, 1);
  g.fillRoundedRect(16, 16, 78, 70, 4);
  g.fillStyle(0x7ec8e8, 0.9);
  g.fillRoundedRect(22, 22, 66, 58, 3);
  g.fillStyle(0xfff2c0, 1);
  g.fillRoundedRect(16, 100, 78, 70, 4);
  g.fillStyle(0xd8a05a, 1);
  g.fillCircle(92, 100, 6);
  g.generateTexture('door', 110, 190);
  g.clear();

  // --- Spark / feather / shadow ---
  g.fillStyle(0xffffff, 1);
  g.fillCircle(8, 8, 7);
  g.fillStyle(0xffd76a, 1);
  g.fillCircle(8, 8, 4);
  g.generateTexture('spark', 16, 16);
  g.clear();
  g.fillStyle(0x8a5a2b, 1);
  g.fillEllipse(10, 14, 12, 22);
  g.fillStyle(0xf2e3c2, 1);
  g.fillEllipse(10, 14, 6, 16);
  g.generateTexture('feather', 20, 28);
  g.clear();
  g.fillStyle(0x1a2b1a, 0.35);
  g.fillEllipse(32, 10, 60, 16);
  g.generateTexture('shadow', 64, 20);
  g.clear();

  g.destroy();
}

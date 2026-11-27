// Turkey Run — shared tuning, colours and world constants.
// One job: every number the rest of the game agrees on lives here.

export const GAME_NAME = 'Turkey Run';
export const GAME_TITLE = 'TURKEY RUN';
export const GAME_TAGLINE = 'Thanksgiving is coming. Run, gobble, survive.';

// The run: farmyard -> barnyard -> kitchen. Reach the kitchen door to escape.
export const RUN = {
  targetDistance: 750, // metres to the kitchen door
  pxPerMetre: 14, // world scroll per metre
  baseSpeed: 250, // px/s at the start
  maxSpeed: 470, // px/s at full difficulty
  speedRamp: 0.00045, // extra speed per metre run
  gravity: 2600, // px/s^2
  jumpVelocity: -920, // px/s
  dashMultiplier: 1.65,
  dashTime: 0.38, // seconds
  dashCooldown: 2.5, // seconds
  dashGapBonus: 26, // px the farmer loses when you dash
  stumbleTime: 0.55, // seconds of slowdown after a hit
  invulnerableTime: 1.3, // seconds of no-hit after a hit
  maxLives: 3,
  farmerStartGap: 175, // px behind the turkey
  farmerMaxGap: 280, // px, the farmer never falls further back
  farmerCatchGap: 34, // px, at or under this the farmer grabs the turkey
  farmerGainOnHit: 62, // px the farmer closes on a hit
  farmerGainOnMud: 30, // px the farmer closes in mud
  farmerFallBack: 7, // px/s the farmer loses while you run clean
  spawnMin: 0.85, // seconds between hazard spawns (fastest)
  spawnMax: 1.5, // seconds between hazard spawns (slowest)
  stageFarmyard: 250, // metres, farmyard ends
  stageBarnyard: 500, // metres, barnyard ends, kitchen begins
};

// Points.
export const POINTS = {
  corn: 10,
  pumpkin: 25,
  goldenCorn: 50,
  metre: 1, // 1 point per metre survived
  dodge: 5, // passing a hazard cleanly
};

// Autumn palette. Warm, readable at a glance.
export const PALETTE = {
  skyTop: 0x7ec8e8,
  skyBottom: 0xffe3a1,
  kitchenSkyTop: 0x8a5a3b,
  kitchenSkyBottom: 0x3d2b22,
  sun: 0xffd76a,
  grass: 0x7fae4e,
  grassDark: 0x5d8a38,
  dirt: 0xb98a4e,
  dirtDark: 0x9a6f38,
  fence: 0x8a5a2b,
  barnRed: 0xb03a2a,
  barnDark: 0x7e2a1e,
  hay: 0xe0b13e,
  hayDark: 0xc08f22,
  turkeyBrown: 0x8a5a2b,
  turkeyDark: 0x6b4420,
  turkeyCream: 0xf2e3c2,
  wattle: 0xd43d2a,
  beak: 0xe8912d,
  farmerShirt: 0x3d6e9e,
  farmerOveralls: 0x2f4a6b,
  farmerHat: 0xe0b13e,
  farmerSkin: 0xf0c08a,
  oven: 0x4a4a52,
  ovenHot: 0xff7a2a,
  knife: 0xd8dee6,
  knifeHandle: 0x5a2d18,
  corn: 0xffd23e,
  pumpkin: 0xe86a1c,
  hudPanel: 0x1a1410,
  cream: 0xfff6e0,
  danger: 0xe83a2a,
  good: 0x7fd34a,
};

// Ground line: the turkey runs on this y (as a fraction of screen height).
export const GROUND_FRACTION = 0.82;
export const TURKEY_X_FRACTION = 0.24;

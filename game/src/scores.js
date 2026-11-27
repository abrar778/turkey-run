// Turkey Run — the best run. Kept in localStorage so a good escape is a
// reason to run again. One job: remember the best score and distance.

const KEY = 'turkey-run-best-v1';

export function loadBest() {
  try {
    const raw = window.localStorage.getItem(KEY);
    if (!raw) return { score: 0, distance: 0 };
    const parsed = JSON.parse(raw);
    return {
      score: Number(parsed.score) || 0,
      distance: Number(parsed.distance) || 0,
    };
  } catch {
    return { score: 0, distance: 0 };
  }
}

export function saveBest(score, distance) {
  const best = loadBest();
  const next = {
    score: Math.max(best.score, Math.floor(score)),
    distance: Math.max(best.distance, Math.floor(distance)),
  };
  try {
    window.localStorage.setItem(KEY, JSON.stringify(next));
  } catch {
    // Storage unavailable; the run still counts.
  }
  return next;
}

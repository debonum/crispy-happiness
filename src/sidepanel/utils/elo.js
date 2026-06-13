/**
 *
 * src/sidepanel/utils/elo.js
 *
 */

export function updateElo(a, b, winner) {
  const K = 32;

  const expectedA = 1 / (1 + Math.pow(10, (b - a) / 400));
  const expectedB = 1 / (1 + Math.pow(10, (a - b) / 400));

  const scoreA = winner === 'A' ? 1 : winner === 'B' ? 0 : 0.5;
  const scoreB = winner === 'B' ? 1 : winner === 'A' ? 0 : 0.5;

  return {
    a: Math.round(a + K * (scoreA - expectedA)),
    b: Math.round(b + K * (scoreB - expectedB)),
  };
}

/** Enters each pinned scene as its scroll chapter arrives and crossfades at hand-offs. */
export function scrollSceneActivity(progress: number, index: number, count: number) {
  // A lone scene has no neighbor to hand off to, so it stays fully present.
  if (count <= 1) return 1;

  const interval = 1 / count;
  const overlap = interval * 0.2;
  const start = index * interval;
  const enter = Math.max(0, Math.min(1, (progress - (start - overlap)) / (overlap * 2)));
  const leave = Math.max(0, Math.min(1, (start + interval + overlap - progress) / (overlap * 2)));
  return Math.min(enter, leave);
}

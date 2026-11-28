/** Crossfades neighboring pinned scenes across the full scroll interval. */
export function scrollSceneActivity(progress: number, index: number, count: number) {
  // A lone scene has no neighbor to hand off to, so it stays fully present.
  if (count <= 1) return 1;

  const center = index / (count - 1);
  const interval = 1 / (count - 1);
  return Math.max(0, Math.min(1, 1 - Math.abs(progress - center) / interval));
}

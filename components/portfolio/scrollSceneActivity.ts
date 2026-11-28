/** Crossfades neighboring pinned scenes across the full scroll interval. */
export function scrollSceneActivity(progress: number, index: number, count: number) {
  if (count <= 1) return Math.max(0, 1 - Math.abs(progress - 0.5));

  const center = index / (count - 1);
  const interval = 1 / (count - 1);
  return Math.max(0, Math.min(1, 1 - Math.abs(progress - center) / interval));
}

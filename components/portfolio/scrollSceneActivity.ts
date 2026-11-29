/** Keep one scene visible at every scroll position and blend across chapter boundaries. */
export function scrollSceneActivity(progress: number, index: number, count: number) {
  if (count <= 1) return 1;

  const interval = 1 / count;
  const blend = interval * 0.18;
  const smoothstep = (edge0: number, edge1: number) => {
    const t = Math.max(0, Math.min(1, (progress - edge0) / (edge1 - edge0)));
    return t * t * (3 - 2 * t);
  };
  const enter = index === 0 ? 1 : smoothstep(index * interval - blend, index * interval + blend);
  const leave = index === count - 1 ? 1 : 1 - smoothstep((index + 1) * interval - blend, (index + 1) * interval + blend);
  return Math.min(enter, leave);
}

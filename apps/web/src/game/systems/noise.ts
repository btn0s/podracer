export function simplex2D(x: number, y: number): number {
  const F2 = 0.5 * (Math.sqrt(3) - 1);
  const G2 = (3 - Math.sqrt(3)) / 6;
  
  const s = (x + y) * F2;
  const i = Math.floor(x + s);
  const j = Math.floor(y + s);
  
  const t = (i + j) * G2;
  const X0 = i - t;
  const Y0 = j - t;
  const x0 = x - X0;
  const y0 = y - Y0;
  
  const i1 = x0 > y0 ? 1 : 0;
  const j1 = x0 > y0 ? 0 : 1;
  
  const x1 = x0 - i1 + G2;
  const y1 = y0 - j1 + G2;
  const x2 = x0 - 1 + 2 * G2;
  const y2 = y0 - 1 + 2 * G2;
  
  const hash = (n: number) => {
    const h = Math.sin(n * 127.1 + n * 311.7) * 43758.5453;
    return h - Math.floor(h);
  };
  
  const grad = (h: number, gx: number, gy: number) => {
    const angle = h * Math.PI * 2;
    return Math.cos(angle) * gx + Math.sin(angle) * gy;
  };
  
  let n0 = 0, n1 = 0, n2 = 0;
  
  let t0 = 0.5 - x0 * x0 - y0 * y0;
  if (t0 >= 0) {
    t0 *= t0;
    n0 = t0 * t0 * grad(hash(i + j * 57), x0, y0);
  }
  
  let t1 = 0.5 - x1 * x1 - y1 * y1;
  if (t1 >= 0) {
    t1 *= t1;
    n1 = t1 * t1 * grad(hash((i + i1) + (j + j1) * 57), x1, y1);
  }
  
  let t2 = 0.5 - x2 * x2 - y2 * y2;
  if (t2 >= 0) {
    t2 *= t2;
    n2 = t2 * t2 * grad(hash((i + 1) + (j + 1) * 57), x2, y2);
  }
  
  return 70 * (n0 + n1 + n2);
}

export interface CachedNoise {
  lowX: number;
  lowY: number;
  lowZ: number;
  midX: number;
  midY: number;
  highX: number;
  highY: number;
  frameCount: number;
}

export function createCachedNoise(): CachedNoise {
  return {
    lowX: 0,
    lowY: 0,
    lowZ: 0,
    midX: 0,
    midY: 0,
    highX: 0,
    highY: 0,
    frameCount: 0,
  };
}

export interface CameraShakeConfig {
  shakeFrequencyLow: number;
  shakeFrequencyMid: number;
  shakeFrequencyHigh: number;
}

export function updateCachedNoise(
  cache: CachedNoise,
  time: number,
  config: CameraShakeConfig,
  updateInterval: number = 3
): void {
  cache.frameCount++;
  if (cache.frameCount >= updateInterval) {
    cache.frameCount = 0;
    cache.lowX = simplex2D(time * config.shakeFrequencyLow, 0);
    cache.lowY = simplex2D(0, time * config.shakeFrequencyLow);
    cache.midX = simplex2D(time * config.shakeFrequencyMid, 100);
    cache.midY = simplex2D(100, time * config.shakeFrequencyMid);
    cache.highX = simplex2D(time * config.shakeFrequencyHigh, 200);
    cache.highY = simplex2D(200, time * config.shakeFrequencyHigh);
    cache.lowZ = simplex2D(time * config.shakeFrequencyLow, 300);
  }
}

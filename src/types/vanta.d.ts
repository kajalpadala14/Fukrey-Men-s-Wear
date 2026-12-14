declare module "vanta/dist/vanta.net.min" {
  interface VantaOptions {
    el: HTMLElement;
    THREE?: unknown;
    mouseControls?: boolean;
    touchControls?: boolean;
    gyroControls?: boolean;
    minHeight?: number;
    minWidth?: number;
    scale?: number;
    scaleMobile?: number;
    color?: number;
    backgroundColor?: number;
    points?: number;
    maxDistance?: number;
    spacing?: number;
  }
  const VantaNet: (options: VantaOptions) => { destroy: () => void };
  export default VantaNet;
}

declare module "vanta/dist/vanta.waves.min" {
  interface VantaWavesOptions {
    el: HTMLElement;
    THREE?: unknown;
    mouseControls?: boolean;
    touchControls?: boolean;
    gyroControls?: boolean;
    minHeight?: number;
    minWidth?: number;
    scale?: number;
    scaleMobile?: number;
    color?: number;
    shininess?: number;
    waveHeight?: number;
    waveSpeed?: number;
    zoom?: number;
  }
  const VantaWaves: (options: VantaWavesOptions) => { destroy: () => void };
  export default VantaWaves;
}

let rivePromise: Promise<typeof import('@rive-app/canvas')> | null = null;
let wasmConfigured = false;

export function loadRive(): Promise<typeof import('@rive-app/canvas')> {
  if (!rivePromise) {
    rivePromise = import('@rive-app/canvas').then((mod) => {
      if (!wasmConfigured) {
        mod.RuntimeLoader.setWasmUrl('/assets/rive/rive.wasm');
        wasmConfigured = true;
      }
      return mod;
    });
  }
  return rivePromise;
}

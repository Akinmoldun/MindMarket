type RiveModule = typeof import("@rive-app/canvas");

let modulePromise: Promise<RiveModule> | null = null;

/**
 * The Rive canvas runtime is large, so it loads on demand. Its WebAssembly file
 * comes from our local copy instead of a CDN.
 */
export function loadRive(): Promise<RiveModule> {
  if (!modulePromise) {
    modulePromise = import("@rive-app/canvas").then((module) => {
      module.RuntimeLoader.setWasmUrl("/assets/rive/rive.wasm");
      return module;
    });
  }
  return modulePromise;
}

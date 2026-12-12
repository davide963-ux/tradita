// Which heirlooms have a coded 3D model. Kept free of three.js imports so server
// components can check it without pulling the 3D bundle.
export const MODEL_KEYS = ["qeleshe", "ibrik", "djep", "furka"] as const;
export type ModelKey = (typeof MODEL_KEYS)[number];

export function hasModel(key: string): key is ModelKey {
  return (MODEL_KEYS as readonly string[]).includes(key);
}

// Minimal ambient types for opentype.js v2, which ships without declarations.
// Only the surface used by the Signature component is described here.
// Note: v2 removed the working `load()` helper — fonts are fetched by the
// caller and handed to `parse()` as an ArrayBuffer.
declare module 'opentype.js' {
  export interface BoundingBox {
    x1: number;
    y1: number;
    x2: number;
    y2: number;
  }

  export type PathCommand =
    | { type: 'M'; x: number; y: number }
    | { type: 'L'; x: number; y: number }
    | { type: 'Q'; x1: number; y1: number; x: number; y: number }
    | { type: 'C'; x1: number; y1: number; x2: number; y2: number; x: number; y: number }
    | { type: 'Z' };

  export interface Path {
    commands: PathCommand[];
    /** Broken in v2.0.0 — emits NaN. Use a local serialiser instead. */
    toPathData(decimalPlaces?: number): string;
    getBoundingBox(): BoundingBox;
  }

  export interface RenderOptions {
    kerning?: boolean;
    features?: Record<string, boolean>;
    hinting?: boolean;
  }

  export interface Font {
    unitsPerEm: number;
    getPaths(
      text: string,
      x: number,
      y: number,
      fontSize: number,
      options?: RenderOptions,
    ): Path[];
    getAdvanceWidth(text: string, fontSize: number, options?: RenderOptions): number;
  }

  export function parse(buffer: ArrayBuffer, options?: Record<string, unknown>): Font;
}

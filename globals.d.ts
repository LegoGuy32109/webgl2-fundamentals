declare module "*.frag" {
  const source: string;
  export default source;
}

declare module "*.vert" {
  const source: string;
  export default source;
}

/** Where the pointer is on the canvas, kept between frames. */
declare var __animation: { x?: number; y?: number } | undefined;

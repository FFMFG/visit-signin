// Templates are imported as raw strings via Vite's `?raw` suffix, which is
// honored in both the worker build (@hono/vite-build) and the Vitest pipeline.
// (The earlier bare `*.md` import relied on wrangler Text-module `rules`, which
// don't apply under the Vite build — that's what broke `npm run test`.)
declare module "*.md?raw" {
  const content: string;
  export default content;
}

declare module "*.md" {
  const content: string;
  export default content;
}

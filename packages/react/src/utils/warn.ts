// Bundlers replace `process.env.NODE_ENV`, which removes these warnings from
// production builds. The declaration avoids depending on Node's type definitions.
declare const process: { env: { NODE_ENV?: string } };

/** Logs a developer-facing error. Does nothing in production builds. */
export function warn(message: string): void {
  if (typeof process !== 'undefined' && process.env.NODE_ENV === 'production') return;
  console.error(`[calibrated] ${message}`);
}

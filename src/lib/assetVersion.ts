/**
 * Cache-busting version for local CSS/JS, computed once per build.
 *
 * - Committed tree: the short git commit hash, so every commit gets new asset URLs.
 * - Uncommitted site changes (src/ or public/): hash + build timestamp, so a build
 *   of work-in-progress never reuses the previous commit's URLs.
 * - No git available (e.g. some CI): the build timestamp.
 */
import { execSync } from 'node:child_process';

function git(cmd: string): string {
  return execSync(`git ${cmd}`, { stdio: ['ignore', 'pipe', 'ignore'] }).toString().trim();
}

function computeVersion(): string {
  const stamp = Date.now().toString(36);
  try {
    const hash = git('rev-parse --short HEAD');
    const dirty = git('status --porcelain -- src public astro.config.mjs') !== '';
    return dirty ? `${hash}-${stamp}` : hash;
  } catch {
    return stamp;
  }
}

export const assetVersion = computeVersion();

/** Append the version query string to a local asset path. */
export const versioned = (path: string) => `${path}?v=${assetVersion}`;

import { createRoot, type Root } from "react-dom/client";
import { flushSync } from "react-dom";
import type { ReactNode } from "react";

interface MountedIsland {
  root: Root;
  token: symbol;
}

const mountedIslands = new WeakMap<HTMLElement, MountedIsland>();

/**
 * Mounts or updates a React component inside an existing legacy DOM element.
 * A returned disposer only removes the mount it created, not a newer mount
 * that may have replaced it in the meantime.
 */
export function mountReactIsland(
  container: HTMLElement,
  content: ReactNode
): () => void {
  const existing = mountedIslands.get(container);
  const root = existing?.root ?? createRoot(container);
  const token = Symbol("luzacode-react-island");

  mountedIslands.set(container, { root, token });
  flushSync(() => root.render(content));

  return () => {
    const active = mountedIslands.get(container);
    if (active?.token !== token) return;

    active.root.unmount();
    mountedIslands.delete(container);
  };
}

// Counts the API requests that are in flight so the page preloader knows when everything has loaded.
let pending = 0;
const listeners = new Set<() => void>();

export const getPending = () => pending;

export function subscribePending(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

const notify = () => listeners.forEach((listener) => listener());

// wrap a request: it counts as pending until it settles (success or failure)
export async function trackRequest<T>(request: Promise<T>): Promise<T> {
  pending++;
  notify();
  try {
    return await request;
  } finally {
    pending--;
    notify();
  }
}

/** Single-flight discovery within one plugin instance. Never reuse results across different targets or modes. */
export function createDiscoveryRefreshGate<T>() {
  let active: { key: string; promise: Promise<T> } | undefined;
  return {
    run(key: string, operation: () => Promise<T>): Promise<T> {
      if (active) {
        if (active.key === key) return active.promise;
        return Promise.reject(new Error("Discovery refresh already in progress with different parameters; retry after completion."));
      }
      const promise = Promise.resolve().then(operation).finally(() => {
        if (active?.promise === promise) active = undefined;
      });
      active = { key, promise };
      return promise;
    },
  };
}

/** Subscribes to MediaQueryList change events and returns an unsubscribe cleanup. */
export function watchMedia(queries: MediaQueryList[], onChange: () => void): () => void {
  for (const media of queries) media.addEventListener('change', onChange);
  return () => {
    for (const media of queries) media.removeEventListener('change', onChange);
  };
}

/** Observes a single element's viewport intersection when IntersectionObserver is supported. */
export function observeIntersection(
  element: Element,
  onChange: (isIntersecting: boolean) => void,
  fallback?: () => void,
): () => void {
  if (!('IntersectionObserver' in window)) {
    fallback?.();
    return () => {};
  }
  const observer = new IntersectionObserver(([entry]) => onChange(entry.isIntersecting));
  observer.observe(element);
  return () => observer.disconnect();
}

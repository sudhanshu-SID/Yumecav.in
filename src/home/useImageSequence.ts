import { useCallback, useEffect, useRef, useState } from 'react';

// Keep the latest scroll target ahead of speculative requests. A visitor who
// pauses at the first frame should not download the entire sequence.
export function useImageSequence(
  totalFrames: number,
  getFrameSrc: (index: number) => string,
  shouldLoad: boolean
) {
  const [loadedFrames, setLoadedFrames] = useState<Set<number>>(new Set());
  const target = useRef(0);
  const enqueue = useRef(() => {});

  const loadNear = useCallback((index: number) => {
    const next = Math.round(index);
    if (next === target.current) return;
    target.current = next;
    enqueue.current();
  }, []);

  useEffect(() => {
    if (!shouldLoad) return;
    const cache = new Map<number, HTMLImageElement>();
    let queue: number[] = [];
    let pending = 0;

    const pump = () => {
      while (pending < 4 && queue.length) {
        const index = queue.shift()!;
        if (cache.has(index) || index < 0 || index >= totalFrames) continue;
        const image = new Image();
        cache.set(index, image);
        pending++;
        image.fetchPriority = index === target.current ? 'auto' : 'low';
        image.onload = () => {
          pending--;
          setLoadedFrames(previous => new Set(previous).add(index));
          pump();
        };
        image.onerror = () => {
          pending--;
          cache.delete(index);
          pump();
        };
        image.src = getFrameSrc(index);
      }
    };

    enqueue.current = () => {
      const center = target.current;
      queue = [center, 0];
      for (let distance = 1; distance <= 10; distance++) {
        queue.push(center + distance, center - distance);
      }
      pump();
    };
    enqueue.current();
    return () => {
      enqueue.current = () => {};
      cache.forEach(image => {
        image.onload = image.onerror = null;
      });
    };
  }, [totalFrames, getFrameSrc, shouldLoad]);

  return { loadedFrames, loadNear };
}

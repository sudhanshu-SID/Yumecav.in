import { useCallback, useEffect, useRef, useState } from 'react';

export interface FeedPost {
  title: string;
  image: string;
}

function isPost(post: unknown): post is FeedPost {
  if (!post || typeof post !== 'object') return false;
  const { title, image } = post as FeedPost;
  return typeof title === 'string' && !!title.trim() && typeof image === 'string'
    && image.startsWith('/') && new URL(image, location.origin).origin === location.origin;
}

export function useCommunityFeed() {
  const section = useRef<HTMLElement>(null);
  const request = useRef<AbortController | null>(null);
  const [posts, setPosts] = useState<FeedPost[]>([]);
  const [status, setStatus] = useState<'loading' | 'ready' | 'offline'>('loading');

  const refresh = useCallback(async () => {
    if (request.current) return;
    const controller = new AbortController();
    request.current = controller;
    const timeout = window.setTimeout(() => controller.abort(), 10000);
    setStatus('loading');
    try {
      const response = await fetch('/feed.json', { cache: 'no-cache', signal: controller.signal });
      if (!response.ok) throw new Error('Feed unavailable');
      const data: unknown = await response.json();
      if (!Array.isArray(data) || !data.every(isPost)) throw new Error('Invalid feed');
      setPosts(data.slice(0, 5));
      setStatus('ready');
    } catch {
      // Keep the last successful gallery visible during a temporary outage.
      if (request.current === controller) setStatus('offline');
    } finally {
      clearTimeout(timeout);
      if (request.current === controller) request.current = null;
    }
  }, []);

  useEffect(() => {
    let nearby = false;
    let timer: number | undefined;
    const sync = () => {
      clearInterval(timer);
      if (nearby && !document.hidden) {
        refresh();
        timer = window.setInterval(refresh, 60000);
      }
    };
    const observer = new IntersectionObserver(([entry]) => {
      nearby = entry.isIntersecting;
      sync();
    }, { rootMargin: '350px' });
    observer.observe(section.current!);
    document.addEventListener('visibilitychange', sync);
    return () => {
      observer.disconnect();
      document.removeEventListener('visibilitychange', sync);
      clearInterval(timer);
      request.current?.abort();
      request.current = null;
    };
  }, [refresh]);

  return { section, posts, status, refresh };
}

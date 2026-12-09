import { useEffect, useRef, useState } from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { instagramPosts } from '../data/instagram';

type InstagramAPI = { Embeds: { process: () => void } };
const instagramWindow = () => window as Window & { instgrm?: InstagramAPI };
let embedScript: Promise<void> | undefined;

function loadInstagram() {
  if (instagramWindow().instgrm) return Promise.resolve();
  if (!embedScript) {
    embedScript = new Promise<void>((resolve, reject) => {
      const script = document.createElement('script');
      script.src = 'https://www.instagram.com/embed.js';
      script.async = true;
      script.onload = () => resolve();
      script.onerror = () => {
        script.remove();
        embedScript = undefined;
        reject(new Error('Instagram is unavailable'));
      };
      document.head.appendChild(script);
    });
  }
  return embedScript;
}

function InstagramPost({ url, index }: { url: string; index: number }) {
  const { language } = useLanguage();
  const articleRef = useRef<HTMLElement>(null);
  const embedRef = useRef<HTMLDivElement>(null);
  const [status, setStatus] = useState<'waiting' | 'loading' | 'ready' | 'unavailable'>('waiting');
  const c = language === 'no'
    ? { post: 'Instagram-innlegg', open: 'Åpne på Instagram', loading: 'Laster Instagram…', unavailable: 'Innlegget kunne ikke vises her. Du kan åpne det på Instagram.' }
    : { post: 'Instagram post', open: 'Open on Instagram', loading: 'Loading Instagram…', unavailable: 'This post could not be displayed here. You can open it on Instagram.' };

  useEffect(() => {
    const article = articleRef.current;
    const mount = embedRef.current;
    if (!article || !mount) return;
    let disposed = false;
    let started = false;
    let timer: number | undefined;
    let mutationObserver: MutationObserver | undefined;

    const start = () => {
      if (started) return;
      started = true;
      setStatus('loading');
      // Instagram owns this subtree; React only renders the empty mount.
      const blockquote = document.createElement('blockquote');
      blockquote.className = 'instagram-media';
      blockquote.dataset.instgrmPermalink = url;
      blockquote.dataset.instgrmVersion = '14';
      mount.replaceChildren(blockquote);
      mutationObserver = new MutationObserver(() => {
        const frame = mount.querySelector('iframe');
        if (!frame) return;
        frame.title = `Instagram — ${index + 1}`;
        setStatus('ready');
        window.clearTimeout(timer);
        mutationObserver?.disconnect();
      });
      mutationObserver.observe(mount, { childList: true, subtree: true });
      timer = window.setTimeout(() => {
        if (!disposed) setStatus('unavailable');
      }, 12000);
      void loadInstagram().then(() => {
        if (!disposed) instagramWindow().instgrm?.Embeds.process();
      }).catch(() => {
        if (!disposed) {
          window.clearTimeout(timer);
          setStatus('unavailable');
        }
      });
    };

    const observer = new IntersectionObserver((entries) => {
      if (!entries.some((entry) => entry.isIntersecting)) return;
      observer.disconnect();
      start();
    }, { rootMargin: '200px' });
    observer.observe(article);

    return () => {
      disposed = true;
      observer.disconnect();
      mutationObserver?.disconnect();
      window.clearTimeout(timer);
      mount.replaceChildren();
    };
  }, [url, index]);

  return (
    <article ref={articleRef} className="instagram-post" aria-label={`${c.post} ${index + 1}`}>
      <div ref={embedRef} className="instagram-post-embed" />
      {status !== 'ready' && (
        <p className="instagram-post-status" role="status">
          {status === 'unavailable' ? c.unavailable : c.loading}
        </p>
      )}
      <a className="instagram-post-link" href={url} target="_blank" rel="noopener noreferrer">
        {c.open} <span aria-hidden="true">↗</span>
      </a>
    </article>
  );
}

export function InstagramFeed() {
  const { language } = useLanguage();
  const c = language === 'no'
    ? { title: 'Fra Instagram', description: 'Utvalgte innlegg.', hint: 'Scroll i vinduet', feed: 'Utvalgte Instagram-innlegg' }
    : { title: 'From Instagram', description: 'Selected posts.', hint: 'Scroll inside the window', feed: 'Selected Instagram posts' };

  return (
    <section className="instagram-section" aria-labelledby="instagram-heading">
      <div className="instagram-intro">
        <p className="section-kicker">Instagram</p>
        <h3 id="instagram-heading">{c.title}</h3>
        <p>{c.description}</p>
        <p className="instagram-scroll-hint" id="instagram-scroll-hint">{c.hint} <span aria-hidden="true">↓</span></p>
      </div>
      <div className="instagram-feed" role="region" aria-label={c.feed} aria-describedby="instagram-scroll-hint" tabIndex={0}>
        {instagramPosts.map((post, index) => <InstagramPost key={post.id} url={post.url} index={index} />)}
      </div>
    </section>
  );
}

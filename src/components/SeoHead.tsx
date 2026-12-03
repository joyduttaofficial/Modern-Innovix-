import { useEffect } from 'react';
import { useData } from '../context/DataContext';
import { getRouteMeta, renderHeadTags } from '../seo/meta.js';

// Keeps <head> in sync during client-side navigation. The server renders the
// same tags for the first request (see server.js), so crawlers get correct
// metadata without running JavaScript.
export const SeoHead: React.FC = () => {
  const { currentRoute } = useData();

  useEffect(() => {
    const meta = getRouteMeta(currentRoute);
    const html = renderHeadTags(meta);
    const tpl = document.createElement('template');
    tpl.innerHTML = html;
    const fresh = Array.from(tpl.content.children);
    const old = Array.from(document.head.querySelectorAll('[data-seo]'));
    const same =
      old.length === fresh.length && old.every((el, i) => el.outerHTML === fresh[i].outerHTML);
    if (same) return;
    old.forEach((el) => el.remove());
    const anchor = document.head.querySelector('meta[name="viewport"]');
    let ref = anchor ? anchor.nextSibling : null;
    for (const el of fresh) {
      // Scripts created via innerHTML don't execute; JSON-LD doesn't need to.
      document.head.insertBefore(el, ref);
    }
    void ref;
  }, [currentRoute.path, currentRoute.status, (currentRoute as { post?: { title?: string } }).post?.title]);

  return null;
};

/* ============================================================
   BOOTH FOR MAYOR — NEWS POSTS
   This one file feeds both the News page and the "Latest" strip
   on the home page. To add a post, copy a block below, paste it
   inside the brackets, and fill it in. Order doesn't matter —
   posts are sorted newest-first by date automatically.

   Fields:
     id       short-name-with-dashes, unique. Becomes the post's link:
              news.html#your-id
     date     "YYYY-MM-DD"
     tag      a short label: "Update", "Event", "Letter to the editor",
              "Council recap", "Endorsement" …
     title    the headline
     summary  one or two sentences. Shown on the home page and at the
              top of the post. Plain text or simple HTML.
     body     (optional) the rest of the post, as HTML paragraphs:
              "<p>First paragraph.</p><p>Second.</p>"
     link     (optional) { url: "https://…", label: "Read it in the Star-Gazette" }
     image    (optional) "assets/news/filename.jpg"   imageAlt: "what it shows"
     draft    (optional) true hides the post from the public. Drafts
              still show if you open news.html?preview — handy for
              checking a post before it goes live.
   ============================================================ */
window.NEWS_POSTS = [

  {
    id: "example-post",
    date: "2026-12-11",
    tag: "Update",
    title: "Example post: replace or delete me",
    summary: "This is a sample so you can see the layout. It is a draft, so the public never sees it. Open news.html?preview to view it.",
    body: "<p>Longer posts go here, one &lt;p&gt; per paragraph. Short updates can leave the body out entirely and use only the summary.</p>",
    link: { url: "https://www.stargazette.com/opinion/", label: "Example outside link" },
    draft: true
  }

];


/* ============================================================
   Rendering — no need to edit below this line.
   ============================================================ */
(function renderNews(){
  const preview = /[?&]preview\b/.test(location.search);
  const posts = (window.NEWS_POSTS || [])
    .filter(p => p && p.id && p.date && p.title && (preview || !p.draft))
    .sort((a, b) => b.date.localeCompare(a.date));

  const esc = s => String(s).replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
  const fmt = d => {
    const [y, m, day] = d.split('-').map(Number);
    return new Date(y, m - 1, day).toLocaleDateString('en-US', {month:'long', day:'numeric', year:'numeric'});
  };
  const plain = html => { const t = document.createElement('div'); t.innerHTML = html || ''; return t.textContent; };

  /* ---- full list (news.html) ---- */
  const list = document.querySelector('[data-news-list]');
  if (list){
    list.innerHTML = posts.map(p => `
      <article class="post" id="${esc(p.id)}">
        <div class="post-meta">
          <time class="post-date" datetime="${esc(p.date)}">${fmt(p.date)}</time>
          ${p.tag ? `<span class="post-tag">${esc(p.tag)}</span>` : ''}
          ${p.draft ? `<span class="post-tag post-tag--draft">Draft</span>` : ''}
        </div>
        <h2>${esc(p.title)}</h2>
        ${p.image ? `<img class="post-img" src="${esc(p.image)}" alt="${esc(p.imageAlt || '')}" loading="lazy">` : ''}
        <div class="prose">
          ${p.summary ? `<p class="post-summary">${p.summary}</p>` : ''}
          ${p.body || ''}
        </div>
        <div class="post-actions">
          ${p.link && p.link.url ? `<a class="btn btn--sm" href="${esc(p.link.url)}" target="_blank" rel="noopener">${esc(p.link.label || 'Read more')}</a>` : ''}
          <button class="post-copy" type="button" data-copy="${esc(p.id)}">Copy link to this post</button>
        </div>
      </article>`).join('');

    list.querySelectorAll('[data-copy]').forEach(b => b.addEventListener('click', () => {
      const url = location.origin + location.pathname + '#' + b.dataset.copy;
      const done = () => { b.textContent = 'Link copied'; setTimeout(() => b.textContent = 'Copy link to this post', 2000); };
      if (navigator.clipboard) navigator.clipboard.writeText(url).then(done, () => prompt('Copy this link:', url));
      else prompt('Copy this link:', url);
    }));

    const empty = document.querySelector('[data-news-empty]');
    if (empty) empty.hidden = posts.length > 0;

    /* posts are drawn after the page loads, so re-run a #post-id jump */
    if (location.hash){
      const el = document.getElementById(decodeURIComponent(location.hash.slice(1)));
      if (el) requestAnimationFrame(() => el.scrollIntoView());
    }
  }

  /* ---- sidebar jump list (news.html) ---- */
  const jump = document.querySelector('[data-news-jump]');
  if (jump){
    if (posts.length) jump.innerHTML = posts.map(p =>
      `<li><a href="#${esc(p.id)}">${esc(p.title)}</a></li>`).join('');
    else jump.remove();
  }

  /* ---- latest strip (home page) ---- */
  const latest = document.querySelector('[data-news-latest]');
  if (latest){
    const n = parseInt(latest.dataset.count || '3', 10);
    const show = posts.slice(0, n);
    const section = latest.closest('[data-news-section]');
    if (!show.length){ if (section) section.hidden = true; return; }
    if (section) section.hidden = false;
    latest.innerHTML = show.map(p => `
      <a class="news-card" href="news.html#${esc(p.id)}">
        <span class="post-meta">
          <time class="post-date" datetime="${esc(p.date)}">${fmt(p.date)}</time>
          ${p.tag ? `<span class="post-tag">${esc(p.tag)}</span>` : ''}
        </span>
        <h3>${esc(p.title)}</h3>
        <p>${esc(plain(p.summary))}</p>
        <span class="more">Read more &rarr;</span>
      </a>`).join('');
  }
})();

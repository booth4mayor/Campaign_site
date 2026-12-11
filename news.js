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
    id: "letter-next-generation-of-leaders",
    date: "2026-12-11",                 /* change to the day the paper ran it */
    tag: "Letter to the editor",
    title: "What our next generation of leaders can learn from Elmira's past",
    summary: "Putting off hard decisions only makes them more expensive. Why rising taxes drive up rents, and what it will take to break the cycle.",
    body:
      "<p>Elmira has a proud history and generations of people who worked hard to make this city better. At its peak, our city had nearly 50,000 residents. Today we have about half that number, and much of our economic base left with them. Every generation inherits the decisions of the one before it. Our responsibility is to build on what worked, correct what didn&rsquo;t, and leave our home better than we found it.</p>" +
      "<p>Putting off difficult decisions only creates bigger problems. City Hall&rsquo;s clock tower is a reminder of what happens when maintenance is neglected. What routine upkeep could have addressed eventually became a multimillion-dollar restoration. We cannot afford to keep managing problems this way.</p>" +
      "<p>Rents across the city keep climbing, and property taxes are a big reason why. A landlord&rsquo;s tax bill is built into every lease. When the city raises the tax rate, that cost doesn&rsquo;t stay with property owners. It lands on the families renting from them, on small businesses leasing storefronts, and on homeowners living on fixed incomes. Each time the tax rate is used as a band-aid to balance the budget, Elmira becomes more expensive to live in. Higher costs push families out, fewer taxpayers are left to carry the cost of government, and the rate goes up again. We have to break that cycle.</p>" +
      "<p>That starts with making it easier to invest in Elmira. We should modernize outdated zoning ordinances and building codes, streamline permitting, and remove unnecessary barriers to redevelopment. We should work with the Chemung County Industrial Development Agency to attract employers and help existing businesses expand. Working with the county, nonprofits, and private developers, we must return vacant, abandoned, and underutilized properties to productive use and to the tax rolls. A broader tax base means sharing the cost of government more fairly instead of placing an ever-increasing burden on the same taxpayers and their tenants.</p>" +
      "<p>Good intentions are not enough. We need sound financial management, transparent decisions, and the courage to make difficult choices. Every dollar our government spends comes from a taxpayer&rsquo;s hard work. We must scrutinize spending, eliminate unnecessary expenses, and ensure public money delivers real value.</p>" +
      "<p>Other cities have started where we are and recovered. When will it be our time?</p>" +
      "<p>As someone born and raised in Elmira, I have a personal stake in this city&rsquo;s future. I want the next generation to see Elmira as a place where they can build a career, raise a family, start a business, and take pride in their community.</p>" +
      "<p>We cannot change the past, nor should we dismiss those who came before us. But we can learn from their successes and mistakes. The measure of our next generation of leaders will be whether we have the honesty to recognize problems, the discipline to address them, and the determination to leave Elmira better than we found it.</p>" +
      "<p><em>&mdash; John Hunter Booth, Candidate for Mayor of the City of Elmira</em></p>",
    /* link: { url: "PASTE STAR-GAZETTE URL HERE", label: "Read it in the Star-Gazette" }, */
    draft: true                          /* delete this line once it's printed */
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

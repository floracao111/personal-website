/* ==========================================================================
   COMPONENTS — small functions that return HTML strings.
   Identity · Grid · Tile · Media · ProjectPage · Section
   ========================================================================== */

(function () {
  'use strict';

  const esc = (s = '') =>
    String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);

  const isVideo = (src) => /\.(mp4|webm|mov|m4v)(\?|#|$)/i.test(src);
  const videoType = (src) => (/\.webm/i.test(src) ? 'video/webm' : 'video/mp4');

  /* ---------- Media ------------------------------------------------------ */

  function Placeholder({ label, hint, ratio }) {
    return `
      <div class="ph" aria-hidden="true">
        <span class="ph__label">${esc(label || 'Placeholder')}</span>
        <span class="ph__cross"></span>
        <span class="ph__foot">
          <span>${esc(hint || '')}</span>
          <span>${esc((ratio || '').replace(/\s/g, ''))}</span>
        </span>
      </div>`;
  }

  // Vimeo / YouTube player URL → clean embed (no title/byline overlay, no tracking where possible)
  function embedSrc(url) {
    const u = new URL(url, location.href);
    if (/vimeo\.com$/.test(u.hostname)) {
      ['title', 'byline', 'portrait'].forEach((k) => u.searchParams.set(k, '0'));
      u.searchParams.set('dnt', '1');
    }
    return u.href;
  }

  /* ---------- Page reader (PDF / portfolio pages) ---------------------- */

  // item: { pages: ['…/page-01.jpg', …], ratio: '2000 / 1414', alt }
  // A row of page previews on top (click to jump; the bright one is the current page),
  // the current page large below: click its left/right half, swipe, or use ← → to turn.
  function Reader(item) {
    const pages = item.pages.length ? item.pages : [null, null, null]; // placeholders until pages are added
    const ratio = item.ratio || '16 / 9';
    const n = pages.length;
    const label = item.alt || 'Pages';
    return `
      <figure class="reader" data-reader style="--page-ratio:${ratio}" aria-roledescription="carousel" aria-label="${esc(label)}">
        <p class="reader__hint${item.star ? ' reader__hint--star' : ''}">
          ${item.star ? `<svg class="reader__star" viewBox="0 0 24 24" aria-hidden="true" style="color:${esc(item.star)}"><path d="M12.00 1.90L14.61 9.41L22.56 9.57L16.22 14.37L18.52 21.98L12.00 17.44L5.48 21.98L7.78 14.37L1.44 9.57L9.39 9.41Z" fill="currentColor" stroke="currentColor" stroke-width="1" stroke-linejoin="round"/></svg>` : '' /* a big star so nobody misses the pages */}
          <span><span class="reader__hint-mouse">Scroll</span><span class="reader__hint-touch">Swipe</span> to read about this project →</span>
        </p>
        ${
          item.pages.length > 1
            ? `<div class="reader__thumbs">${item.pages
                .map(
                  (src, i) =>
                    `<button class="reader__thumb" aria-label="Page ${i + 1} of ${n}"><img src="${esc(src)}" alt="" draggable="false"></button>`
                )
                .join('')}</div>`
            : ''
        }
        <div class="reader__track" tabindex="0" aria-label="${esc(label)} — use the arrow keys to turn pages">
          ${pages
            .map(
              (src, i) => `
            <div class="reader__page" role="group" aria-label="Page ${i + 1} of ${n}">
              ${
                src
                  ? `<img src="${esc(src)}" alt="${esc(label)} — page ${i + 1}" loading="${i < 2 ? 'eager' : 'lazy'}" decoding="async" draggable="false">`
                  : Placeholder({ label: `Page ${i + 1}`, hint: 'scripts/normalize-pages.sh', ratio })
              }
            </div>`
            )
            .join('')}
        </div>
      </figure>`;
  }

  // item: { src, embed, poster, alt, caption, ratio, audio, hint, fit, position }
  //   position: which part stays in view when the frame crops it, e.g. 'left', 'right', 'top', '30% 50%'
  //   embed: a Vimeo/YouTube player URL (e.g. https://player.vimeo.com/video/123?h=abc) — plays with sound and controls
  // opts: { ratio, label, className, fit, style }
  function Media(item = {}, opts = {}) {
    const srcs = [].concat(item.src || []).filter(Boolean);
    const ratio = item.ratio || opts.ratio || (srcs.length ? '' : '16 / 9'); // embeds and placeholders default to 16:9
    const alt = item.alt || opts.label || '';
    const pos = item.position ? ` style="object-position:${esc(item.position)}"` : '';
    let inner;

    if (item.pages) return Reader(item);
    if (item.embed) {
      inner = `<iframe src="${esc(embedSrc(item.embed))}" title="${esc(alt || 'Video')}" loading="lazy"
        allow="autoplay; fullscreen; picture-in-picture; clipboard-write; encrypted-media; web-share"
        referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>`;
    } else if (!srcs.length) {
      inner = Placeholder({ label: alt, hint: item.hint, ratio });
    } else if (srcs.some(isVideo)) {
      const attrs = item.audio
        ? 'controls playsinline preload="metadata"'
        : 'autoplay muted loop playsinline preload="metadata" data-autoplay';
      inner = `<video ${attrs}${pos}${item.poster ? ` poster="${esc(item.poster)}"` : ''}${alt ? ` aria-label="${esc(alt)}"` : ''}>
        ${srcs.map((s) => `<source src="${esc(s)}" type="${videoType(s)}">`).join('')}
      </video>`;
    } else {
      inner = `<img src="${esc(srcs[0])}" alt="${esc(alt)}"${pos} loading="lazy" decoding="async">`;
    }

    const fit = item.fit || opts.fit;
    const cls = ['media', opts.className, fit === 'contain' ? 'media--contain' : '', item.pixel ? 'media--pixel' : ''].filter(Boolean).join(' '); // pixel: true keeps pixel art crisp when scaled
    const style = [opts.style, item.width ? `max-width:${esc(item.width)}` : ''].filter(Boolean).join(';'); // width: e.g. '720px' to keep a tall item modest
    return `
      <figure class="${cls}"${style ? ` style="${style}"` : ''}>
        <div class="media__frame${ratio ? ' media__frame--fixed' : ''}"${ratio ? ` style="aspect-ratio:${ratio}"` : ''}>${inner}</div>
        ${item.caption ? `<figcaption class="media__caption">${item.caption}</figcaption>` : ''}
      </figure>`;
  }

  /* ---------- Identity panel -------------------------------------------- */

  // edition: a private version's settings (window.EDITIONS), e.g. its intro under the name
  function Identity(active, edition) {
    const s = window.SITE;
    const intro = [].concat((edition && edition.intro) || []);
    return `
      <a class="identity__name${s.nameImage ? ' identity__name--image' : ''}" href="./">${
        s.nameImage ? `<img src="${esc(s.nameImage)}" alt="${esc(s.name)}">` : esc(s.name)
      }</a>
      <div class="identity__info">
        ${!edition && active === 'home' ? `<div class="about identity__bio">
        <section class="block">
          <div class="block__text">
            <p class="label">I’m a</p>
            <div class="block__body"><p>Creative Technologist<br>HCI Researcher<br>Artist</p></div>
          </div>
        </section>

        <section class="block">
          <div class="block__text">
            <p class="label">Currently at</p>
            <div class="block__body"><p>Parsons School of Design<br>BFA Design &amp; Technology&nbsp;’27</p></div>
          </div>
        </section>

        <section class="block identity__also">
          <div class="block__text">
            <p class="label">Also</p>
            <p class="label">An ENTP and a 2nd‑degree black belt, if you care&nbsp;<span class="identity__smiley">☺︎</span></p>
          </div>
        </section>
        </div>` : ''}
        ${intro.length ? `<div class="identity__intro">${intro.map((t) => `<p>${t}</p>`).join('')}</div>` : ''}
        ${(s.focus || []).length ? `<ul class="identity__focus">${s.focus.map((f) => `<li>${esc(f)}</li>`).join('')}</ul>` : ''}
        <nav class="identity__nav" aria-label="Primary">
          ${s.nav
            .map((n) => {
              if (!edition && n.id === 'about') {
                return active === 'about'
                  ? '<a class="identity__link" href="./">Home</a>'
                  : `<a class="identity__link" href="${esc(n.href)}">Contact</a>`;
              }
              return `<a href="${esc(n.href)}"${n.id === active ? ' aria-current="page"' : ''}>${esc(n.label)}</a>`;
            })
            .join('')}
        </nav>
      </div>
      ${
        s.portrait.dots
          ? `<div class="identity__portrait identity__portrait--dots" data-portrait="${esc(s.portrait.dots)}" role="img" aria-label="${esc(s.portrait.alt)}"></div>`
          : s.portrait.src
          ? `<div class="identity__portrait">${Media(s.portrait, { ratio: '4 / 5', fit: 'contain' })}</div>`
          : ''
      }`;
  }

  /* ---------- Grid + tile ----------------------------------------------- */

  function Tile(p) {
    return `
      <li class="grid__item">
        <a class="tile" href="${encodeURIComponent(p.slug)}">
          ${Media(p.cover, { ratio: window.SITE.coverRatio || '3 / 2', label: p.title, className: 'tile__media' })}
          ${
            p.coverLogos || (p.logosOnCover && p.logos)
              ? `<span class="tile__logos${p.coverLogosPanel ? ' tile__logos--panel' : ''}">${(p.coverLogos || p.logos)
                  .map((l) => `<img src="${esc(l.src)}" alt="${esc(l.alt || '')}" style="height:${l.coverHeight || Math.round((l.height || 26) * 0.55)}px">`)
                  .join('')}</span>`
              : ''
          }
          ${p.status ? `<span class="tile__status">${esc(p.status)}</span>` : ''}
          <p class="tile__caption">
            <span class="tile__title">${esc(p.title)}</span>
            ${p.blurb ? `<span class="tile__blurb">${esc(p.blurb)}</span>` : ''}
          </p>
        </a>
      </li>`;
  }

  function Grid(projects) {
    return `<ol class="grid" aria-label="Projects">${projects.map((p) => Tile(p)).join('')}</ol>`;
  }

  // copyright line at the bottom of the homepage and every project page
  const Footer = () =>
    `<footer class="project__foot">${esc(window.SITE.name)} © ${new Date().getFullYear()}. All Rights Reserved</footer>`;

  /* ---------- Project page ---------------------------------------------- */

  const check = '<svg class="gap__icon gap__icon--yes" viewBox="0 0 16 16" aria-label="Yes"><path d="M3 8.5l3.2 3.2L13 4.8"/></svg>';
  const cross = '<svg class="gap__icon gap__icon--no" viewBox="0 0 16 16" aria-label="No"><path d="M4.5 4.5l7 7M11.5 4.5l-7 7"/></svg>';

  // table: { columns: ['Open Source', …], rows: [['Yale OpenHand', true, false, …], …], highlight: 'CuedKit' }
  function GapTable(t) {
    return `
      <div class="gap${t.tone ? ` gap--${esc(t.tone)}` : ''}">
        <table>
          <thead><tr><td></td>${t.columns.map((c) => `<th scope="col">${c}</th>`).join('')}</tr></thead>
          <tbody>${t.rows
            .map(
              ([name, ...cells]) =>
                `<tr${name === t.highlight ? ' class="gap__highlight"' : ''}><th scope="row">${esc(name)}</th>${cells
                  .map((v) => `<td>${v ? check : cross}</td>`)
                  .join('')}</tr>`
            )
            .join('')}</tbody>
        </table>
      </div>`;
  }

  // stat: { value: '73%', text, source }
  const Stat = (st) => `
    <div class="stat">
      <p class="stat__text"><span class="stat__value">${esc(st.value)}</span> ${st.text}</p>
      ${st.source ? `<p class="stat__source">${st.source}</p>` : ''}
    </div>`;

  // list: [{ term, text }, …]
  const List = (items) =>
    `<dl class="qa">${items.map((q) => `<div><dt>${esc(q.term)}</dt><dd>${q.text}</dd></div>`).join('')}</dl>`;

  // figures: [{ value: '13', label: 'HCI researchers' }, …] — big numbers in a row
  const Figures = (items) =>
    `<div class="figures">${items
      .map((f) => `<div class="figures__item"><span class="figures__value">${esc(f.value)}</span><span class="figures__label">${f.label}</span></div>`)
      .join('')}</div>`;

  // flow: ['Storyboard', …] or [{ heading, text }, …] — steps on soft tiles with arrows between
  const arrow = '<span class="flow__arrow" aria-hidden="true"><svg viewBox="0 0 16 16"><path d="M2 8h11M9 4l4 4-4 4"/></svg></span>';
  const Flow = (steps) =>
    `<ol class="flow">${steps
      .map((st, i) => {
        const t = typeof st === 'string' ? { heading: st } : st;
        return `${i ? arrow : ''}<li class="flow__step${t.text ? '' : ' flow__step--short'}"><b>${t.heading}</b>${t.text ? `<span>${t.text}</span>` : ''}</li>`;
      })
      .join('')}</ol>`;

  // cards: [{ tag, heading, text, steps: [...], media }, …] — tinted rounded panels; cardCols: 2 or 3
  const Card = (c) => `
    <div class="card">
      ${c.media ? Media(c.media, { className: 'card__media' }) : ''}
      ${c.tag ? `<span class="card__tag">${esc(c.tag)}</span>` : ''}
      ${c.heading ? `<h4 class="card__heading">${c.heading}</h4>` : ''}
      ${c.text ? `<p class="card__text">${c.text}</p>` : ''}
      ${
        c.steps // a step can be { text, hi: true } to highlight it (e.g. what became automatic)
          ? `<ol class="card__steps">${c.steps
              .map((x) => (typeof x === 'object' ? `<li class="is-hi">${x.text}</li>` : `<li>${x}</li>`))
              .join('')}</ol>`
          : ''
      }
    </div>`;
  // look 'workflow': step lists joined by arrows, with a big arrow from the first list to the second
  const wfArrow = '<span class="cards__vs" aria-label="becomes"><svg viewBox="0 0 16 16"><path d="M2 8h11M9 4l4 4-4 4"/></svg></span>';
  const Cards = (cards, cols, look) =>
    `<div class="cards cards--${cols || 2}${look ? ` cards--${look}` : ''}">${cards.map(Card).join(look === 'workflow' ? wfArrow : '')}</div>`;
  // cardRows: [{ lead: 'Visual anchor', cards: [...] }, …] — a name on the left, its cards beside it, one row each
  const CardRows = (rows) =>
    `<div class="card-rows">${rows
      .map((r) => `<div class="card-rows__row"><p class="card-rows__lead">${esc(r.lead)}</p>${r.cards.map(Card).join('<span class="card-rows__or" aria-hidden="true">/</span>')}</div>`)
      .join('')}</div>`;

  // bars: { caption, rows: [{ label, value, display }], worst } — one-series ranking, longer = better (value lower is better)
  //       { caption, rows, max: 100 } — plain shares instead: bar = value / max
  const Bars = (b) => {
    const best = Math.min(...b.rows.map((r) => r.value));
    const span = b.worst - best;
    const pct = (v) => (b.max ? (v / b.max) * 100 : Math.max(6, ((b.worst - v) / span) * 100));
    return `
      <figure class="bars"${b.valueWidth ? ` style="--bars-value:${esc(b.valueWidth)}"` : ''}>
        ${b.caption ? `<figcaption class="bars__caption">${b.caption}</figcaption>` : ''}
        ${b.rows
          .map(
            (r) => `<div class="bars__row" title="${esc(r.label)}: ${esc(r.value)}">
              <span class="bars__label">${r.label}</span>
              <span class="bars__track"><span class="bars__bar" style="width:${pct(r.value).toFixed(1)}%"></span></span>
              <span class="bars__value">${esc(r.display || r.value)}</span>
            </div>`
          )
          .join('')}
      </figure>`;
  };

  // chat: { who: 'Shi Chengchuan · Founder, Voibook', text, avatar } — feedback shown as a message bubble
  const Chat = (c) => `
    <figure class="chat" data-chat>
      ${c.avatar ? `<img class="chat__avatar" src="${esc(c.avatar)}" alt="">` : ''}
      <div class="chat__body">
        <figcaption class="chat__who">${esc(c.who)}</figcaption>
        <blockquote class="chat__bubble">${c.text}</blockquote>
      </div>
    </figure>`;

  // thought: { text, avatar, who, said } — my reply to a message, coming in from the right:
  //   a cloud with little bubbles trailing to my face, or with said: true a plain speech bubble (something I said out loud)
  const Thought = (t) => `
    <figure class="thought${t.said ? ' thought--said' : ''}" data-chat>
      <div class="thought__body">
        <figcaption class="thought__who">${esc(t.who || (t.said ? 'Me' : 'My thought'))}</figcaption>
        <div class="thought__bubble">${[].concat(t.text).map((x) => `<p>${x}</p>`).join('')}</div>
      </div>
      ${t.said ? '' : '<span class="thought__dots" aria-hidden="true"><i></i><i></i><i></i></span>'}
      ${t.avatar ? `<img class="thought__avatar" src="${esc(t.avatar)}" alt="">` : ''}
    </figure>`;

  // numbered: ['Spatial grounding vs. visual clutter', …] — a list with big numbers
  const Numbered = (items) =>
    `<ol class="numbered">${items
      .map((t, i) => `<li><span class="numbered__n">${String(i + 1).padStart(2, '0')}</span><span>${t}</span></li>`)
      .join('')}</ol>`;

  // justified row: same height, each item keeps its full shape (set `ratio` on every item)
  const Row = (media) =>
    media
      .map((m) => {
        const [w, h] = String(m.ratio || '1 / 1').split('/').map(Number);
        return Media(m, { style: `flex: ${(w / h).toFixed(4)} 1 0` });
      })
      .join('');

  function Section(s) {
    const paras = [].concat(s.text || []);
    const after = [].concat(s.textAfter || []);
    const below = [].concat(s.textBelow || []);
    const hasText =
      s.label || s.heading || paras.length || s.quote || s.stat || s.list || s.table || s.note ||
      s.figures || s.flow || s.cards || s.cardRows || s.bars || s.numbered || s.chat || s.thought;
    const media = s.media || [];
    const mw = s.mediaWidth ? ` style="max-width:${esc(s.mediaWidth)}"` : ''; // keep a row of pictures modest, e.g. '760px'
    return `
      <section class="block${s.split ? ' block--split' : ''}${s.headAbove ? ' block--head-above' : ''}${s.wide ? ' block--wide' : ''}">
        ${
          s.headAbove // titles run the full width above the text and picture, so both start level underneath
            ? `<div class="block__head block__body">
                 ${s.title ? `<h2 class="block__title">${esc(s.title)}</h2>` : ''}
                 ${s.label ? `<p class="label">${esc(s.label)}</p>` : ''}
                 ${s.heading ? `<h3>${s.heading}</h3>` : ''}
               </div>`
            : ''
        }
        ${
          hasText
            ? `<div class="block__text">
                 ${s.title && !s.headAbove ? `<h2 class="block__title">${esc(s.title)}</h2>` : '' /* a big title that opens a run of sections */}
                 ${s.label && !s.headAbove ? `<p class="label">${esc(s.label)}</p>` : ''}
                 <div class="block__body">
                   ${(() => {
                     const tall = s.beside && s.beside.tall; // the picture runs from the heading down, beside every part of the text
                     const head =
                       (s.heading && !s.headAbove ? `<h3>${s.heading}</h3>` : '') + /* HTML allowed */
                       (s.stat && !s.statAfter ? Stat(s.stat) : ''); // statAfter: the figure closes the section instead
                     const ps = paras.map((t) => `<p>${t}</p>`).join('') + (s.stat && s.statAfter ? Stat(s.stat) : '');
                     const short = s.beside && s.beside.short; // a small picture beside the paragraphs only, exactly as tall as them
                     const thens = [].concat(s.then || []) // more headed parts in the same text column, e.g. to share one picture
                       .map((t) => `<h3 class="then">${t.heading}</h3>${[].concat(t.text || []).map((x) => `<p>${x}</p>`).join('')}`)
                       .join('');
                     const thensBeside = short && s.beside.column; // a column picture sits beside those parts too
                     const flow = // the paragraphs and what follows them in the text column
                       (s.chat && !s.chatAfter ? Chat(s.chat) : '') + // feedback first, then what it led to
                       (s.thought && !s.chatAfter ? Thought(s.thought) : '') + // and my reply, from the right
                       (s.figures && !s.figuresAfter ? Figures(s.figures) : '') +
                       (s.textPair // paragraphs side by side, two to a row
                         ? `<div class="text-pair">${ps}</div>`
                         : short
                           ? `<div class="beside beside--short${s.beside.column ? ' beside--column' : ''}"${s.beside.textWidth ? ` style="--beside-text:${esc(s.beside.textWidth)}"` : ''}><div class="beside__media">${Media(s.beside)}</div><div class="beside__text">${tall ? head : ''}${ps}${thensBeside ? thens : ''}</div></div>` /* media first, so on a phone it can float with the text wrapping round it */
                           : ps) +
                       (s.quote ? `<p class="quote">${s.quote}</p>` : '') +
                       (s.list ? List(s.list) : '') +
                       (s.table ? GapTable(s.table) : '') +
                       (s.flow ? Flow(s.flow) : '') +
                       (s.numbered ? Numbered(s.numbered) : '') +
                       (s.figures && s.figuresAfter ? Figures(s.figures) : '') +
                       (s.bars ? Bars(s.bars) : '') +
                       after.map((t) => `<p>${t}</p>`).join('') +
                       (s.chat && s.chatAfter ? Chat(s.chat) : '') +
                       (s.thought && s.chatAfter ? Thought(s.thought) : '') +
                       (s.cards ? Cards(s.cards, s.cardCols, s.cardLook) : '') + // cardLook: 'stat' for big numbers
                       (s.cardRows ? CardRows(s.cardRows) : '') +
                       (thensBeside ? '' : thens);
                     return s.beside && !short // a picture or video to the right of all that, one-third of a row wide
                       ? `${tall ? '' : head}<div class="beside${tall ? ' beside--tall' : ''}"><div class="beside__text">${tall ? head : ''}${flow}</div><div class="beside__media">${Media(s.beside)}</div></div>`
                       : (short && tall ? '' : head) + flow;
                   })()}
                   ${
                     s.note // e.g. an acknowledgement, set apart under its own small label
                       ? `${s.noteLabel ? `<p class="label note__label">${esc(s.noteLabel)}</p>` : ''}<p class="note">${s.note}</p>`
                       : ''
                   }
                 </div>
               </div>`
            : ''
        }
        ${
          media.length
            ? s.columns === 'row'
              ? `<div class="block__media block__media--row"${mw}>${Row(media)}</div>`
              : `<div class="block__media cols-${s.columns || 1}"${mw}>${media.map((m) => Media(m)).join('')}</div>`
            : ''
        }
        ${
          below.length // paragraphs set under the media, e.g. describing what the clips show
            ? `<div class="block__below block__body">${below.map((t) => `<p>${t}</p>`).join('')}</div>`
            : ''
        }
      </section>`;
  }

  function ProjectPage(p, i, all) {
    const meta = Object.entries(p.meta || {});
    const hero = p.hero === false ? null : p.hero || p.cover || {}; // hero: false → page starts with the sections

    return `
      <article class="project${p.column ? ' project--column' : ''}"${p.tone ? ` style="--tone:${esc(p.tone)};--tone-soft:${esc(p.toneSoft || '#f5f5f7')}"` : '' /* the project's own accent for figures, cards and bars */}>
        <header class="project__head">
          <div class="project__titlerow">
            <h1 class="project__title">${
              Array.isArray(p.logo) // several pieces joined edge to edge, e.g. 'Cued' + 'Data'
                ? `<span class="project__logo-set" role="img" aria-label="${esc(p.title)}">${p.logo
                    .map((l) => `<img class="project__logo" src="${esc(l.src)}" alt=""${l.scale ? ` style="--logo-scale:${l.scale}"` : ''}>`)
                    .join('')}</span>`
                : p.logo
                ? `<img class="project__logo" src="${esc(p.logo)}" alt="${esc(p.title)}">`
                : esc(p.title)
            }</h1>
            ${
              p.logos
                ? `<div class="project__logos">${p.logos
                    .map((l) => `<img src="${esc(l.src)}" alt="${esc(l.alt || '')}"${l.height ? ` style="height:${l.height}px"` : ''}>`)
                    .join('')}</div>`
                : ''
            }
          </div>
          ${p.preface ? `<p class="project__preface">${p.preface}</p>` : ''}
          ${p.summary ? `<p class="project__summary">${p.summary}</p>` : ''}
          ${
            meta.length
              ? `<dl class="project__meta">${meta
                  .map(([k, v]) => `<div><dt${v && v.labelColor ? ` style="color:${esc(v.labelColor)}"` : ''}>${esc(k)}</dt><dd>${
                    v && v.href ? `<a href="${esc(v.href)}"${/^https?:/.test(v.href) ? ' target="_blank" rel="noopener"' : ''}>${esc(v.text)}</a>` : esc(v && v.text !== undefined ? v.text : v)
                  }</dd></div>`)
                  .join('')}</dl>`
              : ''
          }
          ${
            (p.tags || []).length
              ? `<ul class="project__tags">${p.tags.map((t) => `<li class="tag">${esc(t)}</li>`).join('')}</ul>`
              : ''
          }
        </header>

        ${p.intro ? Section(p.intro) : '' /* a section shown before the hero, e.g. background */}

        ${
          Array.isArray(hero) && p.heroRow // side by side at equal height, each keeping its shape
            ? `<div class="project__hero block__media block__media--row">${Row(hero)}</div>`
            : Array.isArray(hero) // several images side by side
            ? `<div class="project__hero block__media cols-${hero.length}">${hero.map((m) => Media(m)).join('')}</div>`
            : hero
            ? Media({ alt: `${p.title} — hero`, ...hero }, { className: 'project__hero' })
            : ''
        }

        ${(p.sections || []).map((s) => Section(p.column && s.split ? { ...s, headAbove: true } : s)).join('')}

        ${Footer()}
      </article>`;
  }

  window.C = { Media, Identity, Grid, Tile, ProjectPage, Section, Footer };
})();

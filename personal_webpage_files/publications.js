(() => {
  const topics = document.querySelector('.topics');
  const timeline = document.querySelector('.timeline');
  const views = document.getElementById('paper-views');
  const clear = document.querySelector('.clear-filter');
  const status = document.getElementById('pub-status');
  const selectedOnly = document.getElementById('publications').hasAttribute('data-selected-only');
  const browseView = selectedOnly ? 'selected' : 'all';
  if (selectedOnly) {
    document.querySelectorAll('#papers .paper:not([data-selected])').forEach(article => article.remove());
  }
  const labels = new Map(Array.from(topics.children, b => [b.dataset.area, b.textContent]));
  const papers = Array.from(document.querySelectorAll('#papers .paper'), article => {
    const venue = article.querySelector('.venue');
    const areas = article.dataset.areas.split('|');
    const year = Number(venue.querySelector('time[datetime]')?.dateTime ?? venue.textContent.match(/\b(?:19|20)\d{2}\b/)?.[0]);
    return { article, venue, areas, year, selected: article.hasAttribute('data-selected') };
  });

  for (const button of topics.children) {
    button.hidden = !papers.some(p => p.areas.includes(button.dataset.area));
  }

  // One dot per available paper, even for overlapping topics.
  const years = papers.map(p => p.year).filter(Boolean);
  const firstYear = Math.min(...years);
  const lastYear = Math.max(...years);
  const order = [...labels.keys()];
  for (let year = firstYear; year <= lastYear; year++) {
    const group = document.createElement('div');
    group.className = 'year-group';
    if (year === firstYear || year === lastYear) group.classList.add('edge');
    const entries = papers.filter(p => p.year === year);
    const label = document.createElement(entries.length ? 'button' : 'span');
    label.className = 'year';
    const century = document.createElement('span');
    century.textContent = String(year).slice(0, 2);
    label.append(century, String(year).slice(2));
    if (entries.length) {
      label.type = 'button';
      label.dataset.year = year;
      label.setAttribute('aria-label', 'Papers from ' + year);
      label.setAttribute('aria-pressed', 'false');
    }
    group.append(label);
    entries.sort((a, b) => order.indexOf(a.areas[0]) - order.indexOf(b.areas[0]));
    for (const paper of entries) {
      const dot = document.createElement('button');
      const title = paper.article.querySelector('h3');
      dot.type = 'button';
      dot.className = 'paper-dot';
      dot.setAttribute('aria-label', paper.venue.textContent + ' — ' + title.textContent);
      dot.addEventListener('click', () => {
        if (paper.article.hidden) render(browseView);
        tooltip.hidden = true;
        title.tabIndex = -1;
        title.focus({ preventScroll: true });
        paper.article.scrollIntoView({ block: 'center' });
      });
      dot.addEventListener('pointerenter', event => {
        if (event.pointerType !== 'touch') preview(paper);
      });
      dot.addEventListener('focus', () => {
        if (dot.matches(':focus-visible')) preview(paper);
      });
      dot.addEventListener('pointerleave', hidePreview);
      dot.addEventListener('blur', hidePreview);
      paper.dot = dot;
      group.append(dot);
    }
    timeline.append(group);
  }

  const tooltip = document.createElement('div');
  tooltip.className = 'paper-preview';
  tooltip.hidden = true;
  tooltip.setAttribute('aria-hidden', 'true');
  timeline.append(tooltip);
  function hidePreview() { tooltip.hidden = true; }

  function preview({ article, venue, dot }) {
    const meta = document.createElement('strong');
    meta.textContent = venue.textContent.split(' · ')[0] + ' · ' + labels.get(dot.dataset.area);
    tooltip.replaceChildren(meta, article.querySelector('h3').textContent);
    tooltip.hidden = false;
    const rect = dot.getBoundingClientRect();
    const x = rect.left + (rect.width - tooltip.offsetWidth) / 2;
    const y = rect.top - tooltip.offsetHeight - 10;
    tooltip.style.left = Math.max(10, Math.min(x, document.documentElement.clientWidth - tooltip.offsetWidth - 10)) + 'px';
    tooltip.style.top = (y > 8 ? y : rect.bottom + 10) + 'px';
  }

  let activeFilter = null;
  function render(view, filter = null) {
    const area = filter?.dataset.area;
    const year = Number(filter?.dataset.year);
    activeFilter?.setAttribute('aria-pressed', 'false');
    activeFilter = filter;
    filter?.setAttribute('aria-pressed', 'true');
    for (const button of views.children) button.setAttribute('aria-pressed', button.value === view);
    for (const {article, venue, year: published, areas, selected, dot} of papers) {
      const matches = (!year || published === year) && (!area || areas.includes(area));
      article.hidden = !matches || (view === 'selected' && !selected);
      venue.dataset.area = matches && area ? area : areas[0];
      if (dot) {
        dot.dataset.area = venue.dataset.area;
        dot.classList.toggle('dim', !matches);
      }
    }
    clear.hidden = !filter;
    document.querySelector('.scholar').hidden = !!filter;
    status.textContent = filter ? 'Papers for ' + filter.textContent : view === 'selected' ? 'Selected papers' : 'All papers';
  }

  for (const button of views.children) button.addEventListener('click', () => render(button.value));
  for (const button of document.querySelectorAll('.topics button, button.year')) {
    button.addEventListener('click', () => render(browseView, activeFilter === button ? null : button));
  }
  clear.addEventListener('click', () => {
    const target = selectedOnly ? activeFilter : views.querySelector('[value="all"]');
    render(browseView);
    target?.focus({ preventScroll: true });
  });
  window.addEventListener('scroll', hidePreview, { passive: true });
  window.addEventListener('resize', hidePreview);
  timeline.addEventListener('keydown', event => { if (event.key === 'Escape') hidePreview(); });

  render('selected');
  topics.hidden = timeline.hidden = false;
  views.hidden = selectedOnly;
})();

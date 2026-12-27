'use strict';
const $ = id => document.getElementById(id);
const references = CARDS.filter(c => c.status === 'solo').map(c => ({
  id:c.id.replace('S','R'), title:c.characters[0], characters:c.characters, series:'基础立绘',
  status:'reference', story:c.characters[0] + ' 的全身立绘', dialogue:[], model:'ZipZipPipe'
}));
const gallery = [...CARDS, ...references];
const isReference = card => card.status === 'reference';
const cardById = id => gallery.find(c => c.id === id);
const label = card => card.characters.join(' × ');
const retouched = new Set(["S01","S02","S03","S04","S05","S06","S07","S08","S10","S11","PF-04","PF-06","ST-07"]);
const url = (card, small = false) => 'art/' + card.id + (small && !isReference(card) ? '-small' : '') + '.webp' + (retouched.has(card.id) ? '?v=review1' : '');
const byTwo = n => String(n).padStart(2, '0');
const node = (tag, text, css) => {
  const element = document.createElement(tag);
  if (css) element.className = css;
  if (text) element.textContent = text;
  return element;
};
let kind = "all", visible = [], deck = gallery, current = null;
const dialog = $("viewer");
const filters = [...document.querySelectorAll("[data-kind]")];
function makeTile(card, i) {
  const tile = node('div', '', isReference(card) ? 'card base' : 'card');
  const link = node('a');
  link.href = '#' + card.id;
  link.onclick = e => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    openCard(card, visible);
  };
  const frame = node('span', '', 'picture');
  const picture = node('img');
  picture.loading = i < 4 ? 'eager' : 'lazy';
  picture.src = url(card, true);
  picture.width = 600;
  picture.height = 800;
  picture.alt = card.story;
  frame.append(picture);
  const caption = node('span', '', 'caption');
  caption.append(node('b', card.title), node('small', isReference(card) ? '立绘 · @ZipZipPipe' : label(card) + (card.status === 'candidate' ? ' · 试选' : '')));
  link.append(frame, caption);
  tile.append(link);
  return tile;
}
function refresh() {
  const term = $('query').value.toLowerCase().trim();
  const pool = gallery.filter(c => [label(c), c.title, c.series, c.model, c.id, c.status === 'candidate' ? '试选' : ''].join(' ').toLowerCase().includes(term));
  const groups = { all: pool, solo: pool.filter(c => c.status === 'solo'), duo: pool.filter(c => c.characters.length === 2), base: pool.filter(isReference) };
  visible = groups[kind];
  $('refNote').hidden = kind !== 'base';
  filters.forEach(button => {
    button.setAttribute('aria-pressed', String(button.dataset.kind === kind));
    button.querySelector('small').textContent = groups[button.dataset.kind].length;
  });
  $('grid').replaceChildren(...visible.map(makeTile));
  $('empty').hidden = !!visible.length;
  $('empty').firstElementChild.textContent = '没有找到匹配的作品。';
}
function reset() {
  $('query').value = '';
  kind = 'all';
  refresh();
}
$('reset').onclick = () => reset();
$('query').oninput = refresh;
filters.forEach(btn => btn.onclick = () => { kind = btn.dataset.kind; refresh(); });
const features = [
  ['PF-02', '芭菲时间', '#1b263e', 29, 45],
  ['S01', '单人图鉴', '#2b5066', 20, 15],
  ['ST-07', '双人试选', '#163750', 31, 43],
  ['S04', '单人图鉴', '#374761', 23, 26],
  ['S12', '单人图鉴', '#432d2b', 26, 30]
];
let featured = 0;
function feature(step) {
  featured = (featured + step + features.length) % features.length;
  const [id, series, color, y, mobile] = features[featured];
  const c = cardById(id);
  $('featureCard').href = '#' + id;
  const panel = document.querySelector('.feature');
  panel.style.setProperty('--night', color);
  panel.style.setProperty('--y', y + '%');
  panel.style.setProperty('--mobile', mobile + '%');
  panel.style.setProperty('--progress', (featured + 1) / features.length * 100 + '%');
  $('featureArt').src = url(c);
  $('series').textContent = series;
  $('headline').textContent = c.title;
  $('cast').textContent = id === 'ST-07' ? 'DeepSeek × Flash' : label(c);
  $('quote').replaceChildren(...c.dialogue.map(d => node('div', '「' + d.line + '」')));
  $('pos').textContent = byTwo(featured + 1);
  $('end').textContent = byTwo(features.length);
}
$('featureCard').onclick = e => {
  if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
  e.preventDefault();
  openCard(cardById(features[featured][0]), CARDS);
};
$('prev').onclick = () => feature(-1);
$('nextFeature').onclick = () => feature(1);
const homeTitle = document.title;
function relatedWorks(card) {
  const base = isReference(card);
  const targets = (base ? CARDS : references).filter(r =>
    card.characters.some(person => r.characters.includes(person)));
  const holder = $('related');
  holder.replaceChildren(node('b', base ? '相关剧情插画' : '查看基础立绘'));
  for (const work of targets) {
    const link = node('a', work.title + ' ↗');
    link.href = '#' + work.id;
    link.onclick = e => {
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      e.preventDefault();
      deck = base ? CARDS : references;
      history.replaceState(history.state, '', '#' + work.id);
      display(work);
    };
    holder.append(link);
  }
}
function display(card) {
  const base = isReference(card);
  dialog.classList.toggle('base', base);
  $('role').textContent = base ? '立绘作者' : '人设参考';
  $('whale').hidden = !card.characters.some(person => person.startsWith('DeepSeek'));
  $('story').hidden = $('lines').hidden = document.querySelector('details').hidden = base;
  $('visual').hidden = !card.visualReference;
  if (card.visualReference) {
    $('photo').href = card.visualReference.url;
    $('photoLicense').href = card.visualReference.license;
  }
  relatedWorks(card);
  current = card;
  document.title = card.title + ' · ' + (base ? card.series : label(card)) + ' | LLM 娘图鉴';
  $('art').href = $('large').href = url(card);
  $('artwork').alt = label(card) + ' · ' + card.story;
  $('artwork').src = url(card);
  $('serial').textContent = card.id + '　/　' + (card.status === 'candidate' ? '双人试选' : card.series);
  $('credit').textContent = base ? 'Character Design' : label(card);
  $('name').textContent = card.title;
  $('story').textContent = card.story;
  $('lines').replaceChildren(...card.dialogue.map(d => {
    const line = node('p');
    line.append(node('b', d.speaker), d.line);
    return line;
  }));
  document.querySelector('details').open = false;
  if (!base) {
    $('model').textContent = card.model;
    $('fact').textContent = card.fact;
    $('ref').textContent = card.sourceTitle + ' ↗';
    $('ref').href = card.source;
  }
  $('index').textContent = byTwo(deck.indexOf(card) + 1) + ' / ' + byTwo(deck.length);
  $('before').hidden = $('after').hidden = deck.length < 2;
  if (!dialog.open) dialog.showModal();
  dialog.scrollTop = 0;
  document.querySelector('.copy').scrollTop = 0;
}
function openCard(card, pool) {
  deck = [...pool];
  history.pushState({fromGallery:true}, '', '#' + card.id);
  display(card);
}
function step(offset) {
  if (deck.length <= 1) return;
  const card = deck[(deck.indexOf(current) + offset + deck.length) % deck.length];
  history.replaceState(history.state, '', '#' + card.id);
  display(card);
}
function sync() {
  const card = cardById(location.hash.slice(1));
  if (card) {
    if (isReference(card)) deck = references;
    else if (!deck.includes(card)) deck = gallery;
    display(card);
  } else {
    dialog.close();
    current = null;
    document.title = homeTitle;
  }
}
function closeCard() {
  if (history.state?.fromGallery) history.back();
  else {
    history.replaceState(null, '', location.pathname + location.search);
    sync();
  }
}
window.addEventListener('hashchange', sync);
$('before').onclick = () => step(-1);
$('after').onclick = () => step(1);
$('dismiss').onclick = closeCard;
dialog.oncancel = e => { e.preventDefault(); closeCard(); };
dialog.onclick = e => { if (e.target === dialog) closeCard(); };
document.addEventListener('keydown', e => {
  if (e.metaKey || e.altKey || e.ctrlKey || e.target === $('query')) return;
  const offset = e.key === 'ArrowLeft' ? -1 : e.key === 'ArrowRight' ? 1 : 0;
  if (offset && dialog.open) step(offset);
  else if (offset) feature(offset);
});
let start;
$('art').addEventListener('touchstart', e => { start = e.touches.length === 1 ? e.touches[0] : null; }, {passive:true});
$('art').addEventListener('touchend', e => {
  if (!start) return;
  const dx = e.changedTouches[0].clientX - start.clientX;
  const dy = e.changedTouches[0].clientY - start.clientY;
  start = null;
  if (Math.abs(dx) > 55 && Math.abs(dx) > Math.abs(dy) * 1.5) step(dx < 0 ? 1 : -1);
}, {passive:true});
refresh();
feature(0);
sync();

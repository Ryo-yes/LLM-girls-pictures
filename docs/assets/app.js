'use strict';
const $ = id => document.getElementById(id);
const references = CARDS.filter(c => c.status === 'solo').map(c => ({
  id:c.id.replace('S','R'), title:c.characters[0], characters:c.characters, series:'基础立绘',
  status:'reference', story:c.characters[0] + ' 的全身立绘', dialogue:[], model:'ZipZipPipe'
}));
const stories = [...CARDS].sort((a,b) => b.volume - a.volume);
const gallery = [...stories, ...references];
const volumeName = n => '第' + '一二三四五六七'[n-1] + '辑';
const personName = name => ({'DeepSeek Flash · Q 版':'DeepSeek Flash','混元':'腾讯混元','Seed':'豆包'}[name] || name);
const castOf = card => card.characters.map(personName);
const aliases = {'豆包':'Seed Doubao', '腾讯混元':'Hunyuan', '通义千问':'Qwen', '文心一言':'ERNIE', 'GLM':'智谱', 'DeepSeek':'深度求索', 'DeepSeek Flash':'深度求索 Flash'};
const normalize = value => value.normalize('NFKC').toLowerCase().replace(/[\s·-]+/g,'');
const searchIndex = new Map(gallery.map(card => [card.id, normalize([card.id, card.title, card.series, card.model, card.story, ...card.characters, ...castOf(card).flatMap(n => [n, aliases[n]]), card.status === 'candidate' ? '试选' : '', card.volume ? volumeName(card.volume) : ''].join(' '))]));
for (let i=ALBUMS.length; i>0; i--) $('volume').add(new Option(volumeName(i) + ' · ' + ALBUMS[i-1], i));
for (const ref of references) $('person').add(new Option(ref.title === '豆包' ? '豆包 / Seed' : ref.title, ref.title));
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
  if (card.wide) tile.classList.add('wide');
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
  picture.width = card.wide ? 1200 : 600;
  picture.height = 800;
  picture.alt = card.title + ' · ' + label(card);
  frame.append(picture);
  if (card.volume) frame.append(node('span', volumeName(card.volume), 'edition'));
  const caption = node('span', '', 'caption');
  caption.append(node('b', card.title), node('small', isReference(card) ? '立绘 · @ZipZipPipe' : label(card) + (card.status === 'candidate' ? ' · 试选' : '')));
  link.append(frame, caption);
  tile.append(link);
  return tile;
}
function refresh() {
  const term = normalize($('query').value);
  const volume = Number($('volume').value);
  const person = $('person').value;
  const pool = gallery.filter(c => (!person || castOf(c).includes(person)) && searchIndex.get(c.id).includes(term));
  const selected = pool.filter(c => !volume || c.volume === volume);
  const groups = { all:selected, solo:selected.filter(c => !isReference(c) && c.characters.length === 1), duo:selected.filter(c => c.characters.length > 1), base:pool.filter(isReference) };
  visible = groups[kind];
  $('refNote').hidden = kind !== 'base';
  $('selection').hidden = !(term || volume || person);
  $('summary').textContent = (volume ? volumeName(volume) + ' · ' + ALBUMS[volume-1] + '　' : '') + '共 ' + visible.length + ' 张';
  filters.forEach(button => {
    button.setAttribute('aria-pressed', String(button.dataset.kind === kind));
    button.querySelector('small').textContent = groups[button.dataset.kind].length;
  });
  $('grid').replaceChildren(...visible.map(makeTile));
  $('empty').hidden = !!visible.length;
  $('empty').firstElementChild.textContent = '没有找到匹配的作品。';
}
function reset() {
  $('query').value = $('person').value = $('volume').value = '';
  kind = 'all';
  refresh();
}
$('reset').onclick = $('clear').onclick = reset;
$('person').onchange = refresh;
$('volume').onchange = () => {
  if (kind === 'base') kind = 'all';
  refresh();
};
$('query').oninput = refresh;
filters.forEach(btn => btn.onclick = () => { kind = btn.dataset.kind; if (kind === 'base') $('volume').value = ''; refresh(); });
const features = [
  ['W01', '#232b46', 29, 36],
  ['P01', '#40273a', 26, 40],
  ['Y01', '#25344d', 28, 38],
  ['F01', '#263f50', 26, 38],
  ['T05', '#634134', 13, 23],
  ['L01', '#4d2e38', 30, 36],
  ['PF-02', '#1b263e', 29, 45]
];
let featured = 0;
function feature(step) {
  featured = (featured + step + features.length) % features.length;
  const [id, color, y, mobile] = features[featured];
  const c = cardById(id);
  $('featureCard').href = '#' + id;
  const panel = document.querySelector('.feature');
  panel.style.setProperty('--night', color);
  panel.style.setProperty('--y', y + '%');
  panel.style.setProperty('--mobile', mobile + '%');
  panel.style.setProperty('--progress', (featured + 1) / features.length * 100 + '%');
  $('featureArt').src = url(c);
  $('series').textContent = volumeName(c.volume) + ' · ' + c.series;
  $('headline').textContent = c.title;
  $('cast').textContent = label(c);
  $('quote').replaceChildren(...c.dialogue.slice(0, 2).map(d => node('div', '「' + d.line + '」')));
  $('pos').textContent = byTwo(featured + 1);
  $('end').textContent = byTwo(features.length);
}
$('featureCard').onclick = e => {
  if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
  e.preventDefault();
  openCard(cardById(features[featured][0]), stories);
};
$('prev').onclick = () => feature(-1);
$('nextFeature').onclick = () => feature(1);
const homeTitle = document.title;
function relatedWorks(card) {
  const base = isReference(card);
  const targets = (base ? stories : references).filter(r =>
    castOf(card).some(person => castOf(r).includes(person)));
  const holder = $('related');
  holder.replaceChildren(node('b', base ? '相关剧情插画' : '查看基础立绘'));
  for (const work of targets) {
    const link = node('a', work.title + ' ↗');
    link.href = '#' + work.id;
    link.onclick = e => {
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      e.preventDefault();
      deck = base ? stories : references;
      history.replaceState(history.state, '', '#' + work.id);
      display(work);
    };
    holder.append(link);
  }
}
function display(card) {
  const base = isReference(card);
  dialog.classList.toggle('base', base);
  dialog.classList.toggle('wide', !!card.wide);
  $('model').hidden = base;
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
  $('serial').textContent = card.id + '　/　' + (base ? '' : volumeName(card.volume) + ' · ') + (card.status === 'candidate' ? '双人试选' : card.series);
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
    const links = card.sources || [{title:card.sourceTitle,url:card.source}];
    $('sources').replaceChildren(...links.map(source => {
      const link = node('a', source.title + ' ↗');
      link.href = source.url;
      link.rel = 'noopener noreferrer';
      link.target = '_blank';
      return link;
    }));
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
  if (e.metaKey || e.altKey || e.ctrlKey || e.target.matches('input, select')) return;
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

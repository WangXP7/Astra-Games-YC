const byId = (id) => document.getElementById(id);
const make = (tag, className, text) => {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text) node.textContent = text;
  return node;
};
const fields = ['search', 'category', 'sort', 'available', 'favorites', 'direct', 'screenshots'].map(byId);
const [search, category, sort, available, favorites, direct, screenshots] = fields;
const quickTags = byId('quick-tags');
const commonTags = ['竞速', '探索', '解谜', '动作', '模拟', '3D'];
const pageSize = 18;
const storageKey = 'astra-yc-favorites';
let saved = new Set();
try {
  saved = new Set(JSON.parse(localStorage.getItem(storageKey) || '[]'));
} catch {
  // Browsing remains available when local storage is unavailable.
}
const data = { games: [], prompts: [] };
let mode = 'games';
let pageLimit = pageSize;
let featureIndex = 0;
let features = [];
let promptRequest;
let promptsLoaded = false;

function externalLink(url, label, className) {
  try {
    if (!['https:', 'http:'].includes(new URL(url).protocol)) return null;
  } catch {
    return null;
  }
  const link = make('a', className, label);
  link.href = url;
  link.target = '_blank';
  link.rel = 'noopener noreferrer';
  return link;
}

function isAvailable(game) {
  return Boolean(game.playPath) || (!game.linkKind && /可玩|可访问/.test(game.status) && !/未确认|访问失败|地区限制/.test(game.status));
}

const linkLabels = {
  introduction: ['介绍页', '查看介绍'],
  login: ['需要登录', '前往登录'],
  unavailable: ['入口失效', '查看原入口'],
  unverified: ['试玩未确认', '查看原入口'],
  blocked: ['访问受限', '查看原入口'],
  collection: ['游戏合集', '打开合集'],
  tool: ['工具或演示', '查看演示'],
  download: ['下载入口', '查看下载'],
  store: ['商店页面', '查看商店'],
  source: ['源码入口', '查看源码'],
};

function externalEntryLabel({ url, status = '', linkKind }) {
  if (linkKind) return linkLabels[linkKind][1];
  if (/^下载/.test(status) || /^https?:\/\/drive\.google\.com\//i.test(url)) return '查看下载';
  if (/^商店/.test(status)) return '查看商店';
  if (/^官网/.test(status)) return '查看官网';
  if (/^源码/.test(status) || /^https?:\/\/(?:www\.)?(?:github\.com|gist\.github\.com|gitlab\.com|codeberg\.org)\//i.test(url)) {
    return '查看源码';
  }
  return '去玩';
}

function playLink(entry, className) {
  if (entry.playPath) {
    const link = make('a', className + ' play-direct', '直接开玩');
    link.href = entry.playPath;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    return link;
  }
  return externalLink(entry.url, externalEntryLabel(entry) + ' ↗', className + ' play-external');
}

function repositoryLink(entry) {
  if (!entry.sourceRepo || !entry.revision) return null;
  if (entry.sourceRepo.startsWith('https://patch.gg/')) return externalLink(entry.sourceRepo, 'Patch 源码页 ↗', 'quiet');
  const separator = entry.sourceRepo.startsWith('https://gist.github.com/') ? '/' : '/tree/';
  return externalLink(entry.sourceRepo + separator + entry.revision, '源码基线 ↗', 'quiet');
}

function searchMatches(entry, query) {
  return [entry.title, entry.author, entry.note, entry.kind, ...(entry.tags || [])]
    .filter(Boolean).join(' ').toLocaleLowerCase().includes(query);
}

function options() {
  const counts = new Map();
  for (const entry of data[mode]) {
    for (const key of mode === 'games' ? entry.tags || [] : [entry.kind || '其他']) {
      counts.set(key, (counts.get(key) || 0) + 1);
    }
  }
  const selected = category.value;
  category.replaceChildren(new Option(mode === 'games' ? '所有类型' : '所有类别', ''));
  [...counts].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0], 'zh'))
    .forEach(([key, count]) => category.add(new Option(key + ' (' + count + ')', key)));
  if (counts.has(selected)) category.value = selected;
  if (mode !== 'games') return;
  quickTags.replaceChildren(...['', ...commonTags.filter((tag) => counts.has(tag))].map((tag) => {
    const button = make('button', '', tag || '全部');
    button.type = 'button';
    button.dataset.category = tag;
    button.addEventListener('click', () => {
      category.value = tag;
      pageLimit = pageSize;
      render();
    });
    return button;
  }));
}

function statusChip(entry) {
  if (!entry.playPath && entry.linkKind) {
    const chip = make('span', 'chip link-status', linkLabels[entry.linkKind][0]);
    chip.title = entry.linkReason;
    return chip;
  }
  const short = entry.status === '可玩' ? '可玩' : isAvailable(entry) ? '页面可访问' : '状态待确认';
  const chip = make('span', 'chip' + (isAvailable(entry) ? ' reachable' : ''), short);
  chip.title = entry.status || short;
  return chip;
}

function bookmark(entry) {
  const button = make('button', 'bookmark', saved.has(entry.id) ? '★' : '☆');
  button.type = 'button';
  const update = () => {
    const active = saved.has(entry.id);
    button.textContent = active ? '★' : '☆';
    button.setAttribute('aria-pressed', active);
    button.setAttribute('aria-label', (active ? '取消收藏 ' : '收藏 ') + entry.title);
  };
  update();
  button.addEventListener('click', () => {
    if (saved.has(entry.id)) saved.delete(entry.id);
    else saved.add(entry.id);
    try { localStorage.setItem(storageKey, JSON.stringify([...saved])); } catch {}
    update();
    if (favorites.checked) render();
  });
  return button;
}

function imageFor(entry) {
  const image = make('img');
  image.src = entry.image;
  image.alt = entry.title + '截图';
  image.loading = 'lazy';
  image.decoding = 'async';
  return image;
}

function coverPlaceholder(entry) {
  const fallback = make('div', 'cover-fallback');
  const image = make('img', 'cover-symbol');
  image.src = 'gallery/x-mark.svg';
  image.alt = '';
  image.width = image.height = 48;
  fallback.append(image, make('span', 'cover-tag', entry.image ? '截图暂不可用' : '暂无截图'));
  return fallback;
}

function showDetail(entry, prompt) {
  const dialog = byId('detail');
  const content = byId('detail-content');
  const title = make('h2', '', entry.title);
  title.id = 'detail-title';
  content.replaceChildren(title);
  if (entry.author) content.append(make('p', 'muted', entry.author));
  if (entry.image) {
    const image = imageFor(entry);
    image.loading = 'eager';
    content.append(image);
  }
  if (entry.note) content.append(make('p', 'description', entry.note));
  if (entry.linkReason) content.append(make('p', 'link-notice', entry.linkReason));
  else if (entry.status) content.append(make('p', 'muted', entry.status));
  const actions = make('div', 'detail-actions');
  const play = prompt ? externalLink(entry.gameUrl, '去玩 ↗', 'primary') : playLink(entry, 'primary');
  const source = externalLink(entry.source, prompt ? '提示词来源 ↗' : '原作者链接 ↗', 'quiet');
  const repository = !prompt && (entry.playPath || externalEntryLabel(entry) !== '查看源码') ? repositoryLink(entry) : null;
  if (play) actions.append(play);
  if (repository) actions.append(repository);
  if (source && entry.source !== entry.sourceRepo && entry.source !== entry.url) actions.append(source);
  if (prompt) {
    const copy = make('button', 'primary', '复制提示词');
    const feedback = make('span', 'muted');
    feedback.setAttribute('role', 'status');
    copy.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(entry.text);
        feedback.textContent = '已复制';
      } catch {
        feedback.textContent = '请选中下方文字并手动复制';
      }
    });
    actions.prepend(copy, feedback);
  }
  content.append(actions);
  if (prompt) content.append(make('pre', 'prompt-text', entry.text));
  if (!dialog.open) dialog.showModal();
}

function card(entry) {
  const prompt = mode === 'prompts';
  const item = make('li', 'card');
  const body = make('div', 'card-body');
  if (!prompt) {
    const cover = make('div', entry.image ? 'cover' : 'cover no-image');
    if (entry.image) {
      const image = imageFor(entry);
      image.addEventListener('error', () => {
        cover.classList.add('no-image');
        image.replaceWith(coverPlaceholder(entry));
      }, { once: true });
      cover.append(image);
    } else cover.append(coverPlaceholder(entry));
    cover.append(bookmark(entry));
    item.append(cover);
  }
  const meta = make('div', 'card-meta');
  if (prompt) meta.append(make('span', 'chip', entry.kind || '提示词'));
  else meta.append(statusChip(entry));
  const label = prompt ? [entry.language, entry.completeness].filter(Boolean).join(' · ') : entry.tags?.slice(0, 2).join(' · ');
  if (label) meta.append(make('span', 'muted', label));
  const title = make('h3', '', entry.title);
  const summary = prompt ? entry.text.replace(/\s+/g, ' ') : entry.note;
  const action = make('div', 'card-actions');
  const detail = make('button', 'text-button', prompt ? '查看 / 复制' : '详情');
  detail.type = 'button';
  detail.addEventListener('click', () => showDetail(entry, prompt));
  if (!prompt) {
    const play = playLink(entry, 'text-button');
    if (play) action.append(play);
  }
  action.append(detail);
  body.append(meta, title);
  if (summary) body.append(make('p', 'summary', summary));
  if (!prompt && entry.linkReason) body.append(make('p', 'link-notice', entry.linkReason));
  body.append(make('p', 'author', entry.author || ''), action);
  item.append(body);
  return item;
}

function render() {
  const prompt = mode === 'prompts';
  const query = search.value.trim().toLocaleLowerCase();
  const entries = data[mode].filter((entry) =>
    (!query || searchMatches(entry, query)) &&
    (!category.value || (prompt ? (entry.kind || '其他') === category.value : entry.tags?.includes(category.value))) &&
    (prompt || ((!available.checked || isAvailable(entry)) && (!favorites.checked || saved.has(entry.id)) &&
      (!direct.checked || entry.playPath) && (!screenshots.checked || entry.image))));
  if (!prompt && sort.value === 'default') entries.sort((a, b) => Number(Boolean(b.playPath)) - Number(Boolean(a.playPath)));
  if (!prompt && sort.value === 'newest') entries.sort((a, b) => String(b.added || '').localeCompare(String(a.added || '')));
  if (!prompt && sort.value === 'title') entries.sort((a, b) => a.title.localeCompare(b.title, 'zh'));
  const loading = prompt && !promptsLoaded;
  byId('entries').classList.toggle('prompt-grid', prompt);
  byId('entries').replaceChildren(...entries.slice(0, pageLimit).map(card));
  for (const button of quickTags.children) button.setAttribute('aria-pressed', button.dataset.category === category.value);
  byId('result-count').textContent = loading ? '正在读取提示词' : entries.length + ' 项结果';
  byId('empty').hidden = loading || entries.length > 0;
  byId('more').hidden = entries.length <= pageLimit;
}

async function load(name) {
  const response = await fetch('gallery/' + name + '.json');
  if (!response.ok) throw new Error('无法读取目录');
  return response.json();
}

function showLoadError(error) {
  console.error(error);
  byId('result-count').textContent = '目录加载失败，请刷新重试';
}

function setMode(next, scroll) {
  if (mode !== next) {
    mode = next;
    search.value = '';
    category.value = '';
    pageLimit = pageSize;
  }
  document.querySelectorAll('[data-mode]').forEach((node) => {
    const active = node.dataset.mode === mode;
    if (node.tagName === 'BUTTON') node.setAttribute('aria-pressed', active);
    if (node.closest('nav')) {
      if (active) node.setAttribute('aria-current', 'true');
      else node.removeAttribute('aria-current');
    }
  });
  for (const id of ['available-field', 'favorites-field', 'direct-field', 'screenshots-field', 'sort-field', 'quick-tags']) {
    byId(id).hidden = mode === 'prompts';
  }
  search.placeholder = mode === 'prompts' ? '搜索提示词标题、作者或类别' : '搜索作品、作者或标签';
  options();
  render();
  if (scroll) byId('catalog').scrollIntoView({ block: 'start' });
  if (mode === 'prompts' && !promptRequest) {
    promptRequest = load('prompts').then((entries) => {
      data.prompts = entries;
      promptsLoaded = true;
      if (mode === 'prompts') { options(); render(); }
    }).catch(showLoadError);
  }
}

function showFeature(step) {
  if (!features.length) return;
  featureIndex = (featureIndex + step + features.length) % features.length;
  const game = features[featureIndex];
  byId('feature-image').src = game.image;
  byId('feature-image').alt = game.title + '截图';
  const link = externalLink(game.url, game.title + ' ↗', '');
  if (link) {
    link.id = 'feature-link';
    byId('feature-link').replaceWith(link);
  }
}

function reset() {
  search.value = '';
  category.value = '';
  sort.value = 'default';
  available.checked = favorites.checked = direct.checked = screenshots.checked = false;
  pageLimit = pageSize;
  render();
}

document.querySelectorAll('[data-mode]').forEach((node) => node.addEventListener('click', (event) => {
  event.preventDefault();
  const next = node.dataset.mode;
  history.pushState(null, '', '#' + next);
  setMode(next, node.tagName === 'A');
}));
window.addEventListener('popstate', () => setMode(location.hash === '#prompts' ? 'prompts' : 'games', true));
fields.forEach((field) => field.addEventListener(field === search ? 'input' : 'change', () => {
  pageLimit = pageSize;
  render();
}));
byId('reset').addEventListener('click', reset);
byId('more').addEventListener('click', () => {
  const index = pageLimit;
  pageLimit += pageSize;
  render();
  byId('entries').children[index]?.querySelector('a,button')?.focus({ preventScroll: true });
});
byId('feature-prev').addEventListener('click', () => showFeature(-1));
byId('feature-next').addEventListener('click', () => showFeature(1));
byId('random').addEventListener('click', () => {
  const choices = data.games.filter((game) => game.status === '可玩' && isAvailable(game));
  if (choices.length) showDetail(choices[Math.floor(Math.random() * choices.length)], false);
});

Promise.all([load('games'), load('stats')]).then(([games, stats]) => {
  data.games = games;
  byId('game-total').textContent = games.length;
  byId('prompt-total').textContent = stats.prompts;
  features = ['c1-003', 'c1-001', 'c1-004', 'c1-005', 'c1-009']
    .map((id) => games.find((game) => game.id === id && game.image && isAvailable(game))).filter(Boolean);
  showFeature(0);
  setMode(location.hash === '#prompts' ? 'prompts' : 'games', Boolean(location.hash));
}).catch(showLoadError);

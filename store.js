'use strict';
const icons = {
  book: '<path d="M16 9c-3-3-7-4-12-3v18c5-1 9 0 12 3 3-3 7-4 12-3V6c-5-1-9 0-12 3zm0 0v18M8 11l4 1m-4 3 4 1m8-4 4-1m-4 5 4-1"/>' ,
  calendar: '<rect x="4" y="6" width="24" height="22" rx="4"/><path d="M10 3v6m12-6v6M4 13h24m-18 7 4 4 8-7"/>',
  briefcase: '<rect x="4" y="9" width="24" height="18" rx="4"/><path d="M11 9V6a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v3M4 16h24M13 16v3h6v-3"/>',
  cricket: '<path d="M19 7l4-4 5 5-4 4m-5-5 5 5-13 15-6-6z"/><circle cx="25" cy="24" r="3"/>',
  gamepad: '<path d="M10 10h12c3 0 5 2 6 5l2 7c.8 4-3 6-6 3l-3-3H11l-3 3c-3 3-6.8 1-6-3l2-7c1-3 3-5 6-5zM10 13v6m-3-3h6m8-1h.01m4 3h.01"/>',
  train: '<rect x="7" y="3" width="18" height="21" rx="5"/><path d="M7 14h18M16 4v10M11 24l-3 5m13-5 3 5M11 29h10"/><circle cx="12" cy="19" r="1"/><circle cx="20" cy="19" r="1"/>',
  play: '<rect x="3" y="6" width="26" height="20" rx="6"/><path d="m13 11 8 5-8 5z"/>'
};
const platform = {web: 'Web app', android: 'Android APK', game: 'Browser game'};
const grid = document.querySelector('#catalog-grid');
const search = document.querySelector('#search');
const results = document.querySelector('#results');
const empty = document.querySelector('#empty');
const filters = Array.from(document.querySelectorAll('[data-filter]'));
let selected = 'all';
function el(tag, cls, label) {
  const node = document.createElement(tag);
  if (cls) node.className = cls;
  if (label) node.textContent = label;
  return node;
}
function card(app) {
  const item = el('article', 'card');
  const top = el('div', 'card-top');
  const mark = el('span', 'app-icon ' + app.theme);
  mark.innerHTML = '<svg aria-hidden="true" viewBox="0 0 32 32">' + (icons[app.icon] || icons.play) + '</svg>';
  top.append(mark);
  if (app.badge) top.append(el('span', 'badge ' + (app.badge === 'Featured' ? 'featured' : ''), app.badge));
  item.append(top, el('p', 'meta', platform[app.group] + ' · ' + app.category), el('h3', '', app.name), el('p', 'description', app.description));
  const actions = el('div', 'actions');
  const primary = el('a', 'open', app.action);
  primary.href = app.url;
  primary.setAttribute('aria-label', app.action + ' for ' + app.name);
  actions.append(primary);
  if (app.size) actions.append(el('span', 'size', app.size));
  item.append(actions);
  return item;
}
function matching(apps, kind, query) {
  const q = query.toLowerCase().trim();
  return apps.filter(app => {
    const isGroup = kind === 'all' || kind === app.group || (kind === 'game' && app.category.toLowerCase().includes('game'));
    return isGroup && [app.name, app.category, platform[app.group], app.description].join(' ').toLowerCase().includes(q);
  });
}
function render() {
  const items = matching(window.storeApps, selected, search.value);
  grid.replaceChildren(...items.map(card));
  results.textContent = items.length + (items.length === 1 ? ' app' : ' apps');
  empty.hidden = items.length !== 0;
}
for (const button of filters) button.addEventListener('click', () => {
  selected = button.dataset.filter;
  filters.forEach(b => b.setAttribute('aria-pressed', String(b === button)));
  render();
});
search.addEventListener('input', render);
render();

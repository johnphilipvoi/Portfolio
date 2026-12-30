// Self-contained front-end prototypes. Text is rendered with textContent, never user HTML.
const project = new URLSearchParams(location.search).get('project') || 'taskflow';
const catalog = {
  taskflow: ['Taskflow', 'Make room for good work. Add a task, find your focus, and enjoy checking it off.'],
  helpdesk: ['Support Desk', 'Every ticket is a person. Log a support request and keep track of what needs attention.'],
  notes: ['Daily Notes', 'A quiet space for the ideas worth holding on to. Capture a thought and come back to it later.'],
  minimal: ['Minimal Store', 'Less, but better. Explore a small collection of everyday essentials and try the shopping bag.'],
};
const kind = Object.hasOwn(catalog, project) ? project : 'taskflow';
const [title, description] = catalog[kind];
document.title = `${title} — Interactive demo`;
document.getElementById('title').replaceChildren(document.createTextNode(title), el('span', '.'));
document.getElementById('description').textContent = description;
const app = document.getElementById('app');
const feedback = document.getElementById('feedback');
const storageKey = `portfolio-demo-${kind}`;

function el(tag, text, className) {
  const node = document.createElement(tag);
  if (text !== undefined) node.textContent = text;
  if (className) node.className = className;
  return node;
}
function button(text, action, secondary = false) {
  const node = el('button', text, secondary ? 'secondary' : '');
  node.type = 'button';
  node.addEventListener('click', action);
  return node;
}
function load(fallback) {
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey));
    if (kind === 'minimal') {
      if (saved && !Array.isArray(saved) && typeof saved === 'object' && Object.values(saved).every((value) => Number.isInteger(value) && value >= 0 && value <= 99)) return saved;
    } else if (Array.isArray(saved) && saved.every((item) => item && typeof item.id === 'string' && typeof item.text === 'string' && typeof item.done === 'boolean')) return saved;
  } catch { /* Corrupt or unavailable storage falls back to sample data. */ }
  return fallback;
}
function save(data) {
  try { localStorage.setItem(storageKey, JSON.stringify(data)); } catch { feedback.textContent = 'Browser storage is unavailable. Changes will last until this page is closed.'; }
}

if (kind === 'minimal') {
  const products = [{ id: 'mug', name: 'The everyday mug', price: 24, path: 'M20 24h35v38H20z M55 29h7q16 10 0 23h-7' }, { id: 'notebook', name: 'The pocket notebook', price: 18, path: 'M22 10h38v60H22z M29 20h23 M29 28h23 M29 36h14' }, { id: 'lamp', name: 'The desk companion', price: 48, path: 'M18 37l12-24h20l12 24z M40 37v27 M25 66h30' }];
  let bag = load({});
  const grid = el('div', undefined, 'grid');
  const bagBox = el('section');
  app.append(grid, bagBox);
  products.forEach((product) => {
    const card = el('article', undefined, 'product');
    const object = el('div', undefined, 'object');
    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('viewBox', '0 0 80 80');
    svg.setAttribute('aria-hidden', 'true');
    const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    path.setAttribute('d', product.path);
    path.setAttribute('fill', 'none');
    path.setAttribute('stroke', '#111');
    path.setAttribute('stroke-width', '3');
    svg.append(path); object.append(svg);
    card.append(object, el('h2', product.name), el('p', `$${product.price}.00`), button('Add to bag +', () => { bag[product.id] = Math.min(99, (bag[product.id] || 0) + 1); save(bag); renderBag(); feedback.textContent = `${product.name} added to your bag.`; }));
    grid.append(card);
  });
  function renderBag() {
    bagBox.replaceChildren();
    const summary = el('div', undefined, 'summary');
    const count = products.reduce((sum, item) => sum + (bag[item.id] || 0), 0);
    const total = products.reduce((sum, item) => sum + item.price * (bag[item.id] || 0), 0);
    summary.append(el('h2', `Your bag (${count})`), el('strong', `$${total.toFixed(2)}`));
    bagBox.append(summary);
    products.filter((item) => bag[item.id] > 0).forEach((item) => {
      const row = el('div', undefined, 'row');
      const quantity = el('div', undefined, 'quantity');
      const adjust = (delta) => {
        bag[item.id] = Math.max(0, Math.min(99, bag[item.id] + delta));
        save(bag); renderBag();
        feedback.textContent = `${item.name}: quantity ${bag[item.id]}.`;
        bagBox.querySelector(`[aria-label="${delta < 0 ? 'Remove one' : 'Add one'} ${item.name}"]`)?.focus();
      };
      const minus = button('−', () => adjust(-1), true);
      const plus = button('+', () => adjust(1), true);
      minus.setAttribute('aria-label', `Remove one ${item.name}`);
      plus.setAttribute('aria-label', `Add one ${item.name}`);
      quantity.append(minus, el('span', String(bag[item.id])), plus);
      row.append(el('p', item.name), quantity);
      bagBox.append(row);
    });
    bagBox.append(el('p', count ? 'This is a shopping bag demo. No orders or payments are collected.' : 'Your bag is ready for something good.', 'empty'));
  }
  renderBag();
} else {
  let items = load([
    { id: 'sample-1', text: kind === 'helpdesk' ? 'Set up the new office printer' : kind === 'notes' ? 'Build something useful. Keep it simple. Make it feel considered.' : 'Sketch the next big idea', done: false },
    { id: 'sample-2', text: kind === 'helpdesk' ? 'Help a teammate reset their password' : kind === 'notes' ? 'A little progress every day adds up.' : 'Make something that makes someone’s day', done: false },
  ]);
  let filter = 'all';
  let query = '';
  const form = el('form');
  const label = el('label', kind === 'notes' ? 'What’s on your mind?' : kind === 'helpdesk' ? 'New support request' : 'What needs to get done?');
  label.htmlFor = 'new-item';
  const input = el(kind === 'notes' ? 'textarea' : 'input');
  input.id = 'new-item';
  input.required = true;
  input.maxLength = 2000;
  input.placeholder = kind === 'notes' ? 'Write a thought worth keeping…' : 'Add a short description…';
  const submit = el('button', kind === 'notes' ? 'Save note ↗' : kind === 'helpdesk' ? 'Create ticket +' : 'Add task +');
  submit.type = 'submit';
  form.append(label, input, submit);
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    if (!input.value.trim()) { input.setCustomValidity('Please enter some text.'); input.reportValidity(); return; }
    items.unshift({ id: crypto.randomUUID(), text: input.value.trim(), done: false });
    save(items); input.value = ''; filter = 'all'; query = '';
    if (search) search.value = '';
    render(); input.focus(); feedback.textContent = kind === 'notes' ? 'Your note is saved.' : 'Added. One step closer.';
  });
  input.addEventListener('input', () => input.setCustomValidity(''));
  const toolbar = el('div', undefined, 'toolbar');
  const stats = el('div', undefined, 'stats');
  const list = el('div');
  let search;
  if (kind === 'notes') {
    search = el('input');
    search.type = 'search';
    search.placeholder = 'Search your notes…';
    search.setAttribute('aria-label', 'Search notes');
    search.addEventListener('input', () => { query = search.value.toLowerCase(); render(); });
    toolbar.append(search);
  } else {
    for (const [value, name] of [['all', 'All'], ['active', kind === 'helpdesk' ? 'Open' : 'Active'], ['done', kind === 'helpdesk' ? 'Resolved' : 'Completed']]) {
      const control = button(name, () => { filter = value; render(); }, true);
      control.dataset.filter = value;
      toolbar.append(control);
    }
  }
  app.append(stats, form, toolbar, list);
  function render() {
    list.replaceChildren();
    stats.replaceChildren();
    for (const [number, name] of [[items.length, kind === 'notes' ? 'Notes saved' : 'Total'], ...(kind === 'notes' ? [] : [[items.filter((item) => !item.done).length, kind === 'helpdesk' ? 'Open' : 'Active'], [items.filter((item) => item.done).length, kind === 'helpdesk' ? 'Resolved' : 'Completed']])]) {
      const stat = el('div');
      stat.append(el('strong', String(number)), document.createTextNode(name));
      stats.append(stat);
    }
    toolbar.querySelectorAll('button').forEach((control) => control.setAttribute('aria-pressed', String(control.dataset.filter === filter)));
    const visible = items.filter((item) => (filter === 'all' || (filter === 'done' ? item.done : !item.done)) && item.text.toLowerCase().includes(query));
    if (!visible.length) list.append(el('p', 'A clean slate. Nothing here just yet.', 'empty'));
    visible.forEach((item) => {
      const row = el('article', undefined, kind === 'notes' ? 'note' : `row ${item.done ? 'done' : ''}`);
      row.append(el('p', item.text));
      if (kind === 'notes') {
        row.append(button('Delete note', () => { items = items.filter((entry) => entry.id !== item.id); save(items); render(); input.focus(); feedback.textContent = 'Note deleted.'; }, true));
      } else {
        const toggle = button(item.done ? 'Reopen' : kind === 'helpdesk' ? 'Resolve' : 'Complete', () => {
          item.done = !item.done; save(items); render();
          list.querySelector(`[data-id="${item.id}"]`)?.focus();
          if (!list.querySelector(`[data-id="${item.id}"]`)) input.focus();
          feedback.textContent = item.done ? 'Nice work. Marked complete.' : 'Reopened.';
        }, item.done);
        toggle.dataset.id = item.id;
        toggle.setAttribute('aria-label', `${item.done ? 'Reopen' : 'Complete'}: ${item.text}`);
        row.append(toggle);
      }
      list.append(row);
    });
  }
  render();
}

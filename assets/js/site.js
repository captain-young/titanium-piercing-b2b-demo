const $ = (selector, root = document) => root.querySelector(selector);
const mount = (name) => $(`[data-mount="${name}"]`);
const esc = (value) => String(value).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
const plural = (n, word) => `${n} ${word}${n === 1 ? '' : 's'}`;
const PAGE = document.body.dataset.page;
const UNDO_MS = 8000;
const HOT_COUNT = 8; // two full rows on a desktop screen
const SAMPLE = '<span class="sample">sample</span>';

const ICON_PATHS = {
  list: '<path d="M8 4H6a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2h-2"/><rect x="8" y="2.5" width="8" height="4" rx="1"/><path d="M8 11.5h8M8 16h5"/>',
  menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
  close: '<path d="M6 6l12 12M18 6L6 18"/>',
  chat: '<path d="M4 20l1.3-4A8.5 8.5 0 1 1 8.5 19z"/><path d="M8.5 10.5h7M8.5 13.5h4.5"/>',
  check: '<path d="M5 12.5l4.5 4.5L19 7.5"/>',
  alert: '<circle cx="12" cy="12" r="9"/><path d="M12 7.5v5.5M12 16.5v.01"/>',
  camera: '<path d="M4 8h3.5L9 5.5h6L16.5 8H20a1 1 0 0 1 1 1v9a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V9a1 1 0 0 1 1-1z"/><circle cx="12" cy="13" r="3.5"/>',
  factory: '<path d="M3 20V10l6 3.5V10l6 3.5V4h5v16z"/><path d="M7 17h2M12 17h2"/>',
  layers: '<path d="M12 3.5l9 4.5-9 4.5L3 8z"/><path d="M3 12.5l9 4.5 9-4.5M3 16.5L12 21l9-4.5"/>',
  pencil: '<path d="M4 20l1-4.5L16.5 4a2 2 0 0 1 3 3L8.5 19z"/><path d="M14.5 6l3 3"/>',
  palette: '<path d="M12 3.5a8.5 8.5 0 1 0 0 17c1.5 0 2-1 1.5-2.2-.6-1.6.4-2.8 2-2.8H18a2.8 2.8 0 0 0 2.5-3C20.5 7.5 16.8 3.5 12 3.5z"/><path d="M7.5 12v.01M9.5 8v.01M14.5 8v.01"/>',
  search: '<circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5L21 21M8 10.5l2 2 3.2-3.5"/>',
  box: '<path d="M3.5 7.5L12 3l8.5 4.5v9L12 21l-8.5-4.5z"/><path d="M3.5 7.5L12 12l8.5-4.5M12 12v9"/>',
};
const icon = (name) => `<svg class="icon" viewBox="0 0 24 24" aria-hidden="true">${ICON_PATHS[name]}</svg>`;

const productBySku = (sku) => PRODUCTS.find((p) => p.sku === sku);
const categoryById = (id) => CATEGORIES.find((c) => c.id === id);
const inCategory = (id) => PRODUCTS.filter((p) => p.cat === id);
const drawingUrl = (name) => `assets/img/${name}.svg`;
const photoUrl = (file) => `assets/img/products/${file}`;
const mainPhoto = (p) => photoUrl(p.photos[0]);
const productUrl = (p) => `product.html?sku=${encodeURIComponent(p.sku)}`;
const categoryUrl = (c) => `products.html?cat=${encodeURIComponent(c.id)}`;

// ---------- Inquiry list storage: [{ sku, qty, note }]

const inquiry = {
  read() {
    return JSON.parse(localStorage.getItem(SITE.storageKey) || '[]').filter((item) => productBySku(item.sku));
  },
  write(items) {
    localStorage.setItem(SITE.storageKey, JSON.stringify(items));
    renderBadge();
  },
  has(sku) {
    return this.read().some((item) => item.sku === sku);
  },
  add(product) {
    if (this.has(product.sku)) return;
    this.write([...this.read(), { sku: product.sku, qty: product.moq, note: '' }]);
  },
};

function announce(text) {
  $('#live').textContent = text;
}

// ---------- Shared chrome

function renderChrome() {
  const navLinks = SITE.nav.map((item) => {
    const current = item.pages.includes(PAGE) ? ' aria-current="page"' : '';
    return `<li><a href="${item.href}"${current}>${item.label}</a></li>`;
  }).join('');

  $('#site-top').outerHTML = `
    <a class="skip-link" href="#main">Skip to content</a>
    <p class="demo-bar"><span lang="zh-CN">${SITE.demoNotice.zh}</span><span class="demo-sep" aria-hidden="true"> / </span><span>${SITE.demoNotice.en}</span></p>
    <header class="site-header">
      <div class="wrap header-inner">
        <a class="brand" href="index.html">${SITE.brand}</a>
        <button class="icon-btn menu-btn" type="button" aria-expanded="false" aria-controls="site-nav" aria-label="Menu">${icon('menu')}${icon('close')}</button>
        <nav class="site-nav" id="site-nav" aria-label="Main"><ul>${navLinks}</ul></nav>
        <a class="icon-btn list-btn" href="inquiry.html">${icon('list')}<span class="badge" hidden></span></a>
      </div>
    </header>
    <div class="sr-only" id="live" aria-live="polite"></div>`;

  $('#site-bottom').outerHTML = `
    <footer class="site-footer">
      <div class="wrap footer-inner">
        <div>
          <a class="brand" href="index.html">${SITE.brand}</a>
          <p>Titanium piercing jewelry for wholesale buyers, brands and piercing studios.</p>
        </div>
        <nav aria-label="Footer"><ul>${navLinks}</ul></nav>
        <dl>
          <div><dt>Email</dt><dd>${SITE.email}</dd></div>
          <div><dt>WhatsApp</dt><dd>${SITE.whatsapp}</dd></div>
          <div><dt>Address</dt><dd>${SITE.address}</dd></div>
        </dl>
      </div>
      <p class="wrap footer-note">Demo site. Numbers and contact details are placeholders, and inquiries are not sent.</p>
    </footer>
    <div class="whatsapp">
      <p class="whatsapp-tip" role="status"></p>
      <button class="whatsapp-btn" type="button" aria-label="WhatsApp">${icon('chat')}<span>WhatsApp</span></button>
    </div>`;

  setUpMenu();
  setUpWhatsApp();
}

function setUpMenu() {
  const header = $('.site-header');
  const button = $('.menu-btn');
  const setOpen = (open) => {
    header.classList.toggle('menu-open', open);
    button.setAttribute('aria-expanded', open);
  };
  button.addEventListener('click', () => setOpen(!header.classList.contains('menu-open')));
  document.addEventListener('click', (e) => {
    if (!header.contains(e.target)) setOpen(false);
  });
  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape' || !header.classList.contains('menu-open')) return;
    setOpen(false);
    button.focus();
  });
  window.addEventListener('pagehide', () => setOpen(false));
}

function setUpWhatsApp() {
  const tip = $('.whatsapp-tip');
  let timer;
  $('.whatsapp-btn').addEventListener('click', () => {
    tip.textContent = 'WhatsApp number will be added';
    clearTimeout(timer);
    timer = setTimeout(() => { tip.textContent = ''; }, 4000);
  });
}

function renderBadge() {
  const count = inquiry.read().length;
  const badge = $('.badge');
  badge.hidden = count === 0;
  badge.textContent = count;
  $('.list-btn').setAttribute('aria-label', `Inquiry list, ${count === 0 ? 'empty' : plural(count, 'product')}`);
}

// ---------- Shared pieces

const productCard = (p) => `
  <li><a class="card" href="${productUrl(p)}">
    <span class="card-image card-photo"><img src="${mainPhoto(p)}" alt="" loading="lazy"></span>
    <span class="card-body">
      <span class="card-cat">${categoryById(p.cat).name}</span>
      <span class="card-name">${p.name}</span>
      <span class="card-sku">${p.sku}</span>
    </span>
  </a></li>`;

const photoBlock = (label, note) => `
  <div class="photo">${icon('camera')}<strong>${label}</strong><span>${note}</span></div>`;

function renderBreadcrumb(trail) {
  const items = [{ label: 'Home', href: 'index.html' }, ...trail];
  return `<ol>${items.map((item) => `<li>${item.href
    ? `<a href="${item.href}">${item.label}</a>`
    : `<span aria-current="page">${item.label}</span>`}</li>`).join('')}</ol>`;
}

const renderProcess = () => SITE.process.map((step) => `<li><h3>${step.title}</h3><p>${step.text}</p></li>`).join('');

// ---------- Pages

const PAGES = {
  index() {
    mount('categories').innerHTML = CATEGORIES.map((c) => `
      <li><a class="card" href="${categoryUrl(c)}">
        <span class="card-image card-drawing"><img src="${drawingUrl(c.image)}" alt=""></span>
        <span class="card-body"><span class="card-name">${c.name}</span><span class="card-sku">${plural(inCategory(c.id).length, 'style')}</span></span>
      </a></li>`).join('');
    mount('hot').innerHTML = PRODUCTS.filter((p) => p.hot).slice(0, HOT_COUNT).map(productCard).join('');
    mount('strengths').innerHTML = SITE.strengths.map((s) => `<li>${icon(s.icon)}<div><h3>${s.title}</h3><p>${s.text}</p></div></li>`).join('');
    mount('lead-photo').innerHTML = photoBlock('Factory photo', SITE.photos[0].note);
    mount('numbers').innerHTML = SITE.numbers.map((n) => `<div><dt>${n.label} ${SAMPLE}</dt><dd>${n.value}</dd></div>`).join('');
    mount('process').innerHTML = renderProcess();
  },

  products() {
    const category = categoryById(new URLSearchParams(location.search).get('cat'));
    const items = category ? inCategory(category.id) : PRODUCTS;
    mount('breadcrumb').innerHTML = renderBreadcrumb(category
      ? [{ label: 'Products', href: 'products.html' }, { label: category.name }]
      : [{ label: 'Products' }]);
    mount('title').textContent = category ? `${category.name} piercing jewelry` : 'All products';
    mount('intro').textContent = category ? category.text : 'Every style in the catalog, grouped by where it is worn.';
    document.title = `${category ? category.name : 'Products'} | ${SITE.brand}`;
    const tab = (label, count, href, selected) =>
      `<a class="tab" href="${href}"${selected ? ' aria-current="page"' : ''}>${label} <span>${count}</span></a>`;
    mount('tabs').innerHTML = tab('All', PRODUCTS.length, 'products.html', !category)
      + CATEGORIES.map((c) => tab(c.name, inCategory(c.id).length, categoryUrl(c), c === category)).join('');
    mount('products').innerHTML = items.map(productCard).join('');
  },

  product() {
    const sku = new URLSearchParams(location.search).get('sku');
    const product = productBySku(sku);
    if (product) renderProduct(product);
    else renderProductNotFound(sku);
  },

  inquiry() {
    mount('breadcrumb').innerHTML = renderBreadcrumb([{ label: 'Request a Quote' }]);
    setUpInquiryList();
    setUpInquiryForm();
  },

  factory() {
    mount('breadcrumb').innerHTML = renderBreadcrumb([{ label: 'Factory' }]);
    mount('facts').innerHTML = SITE.facts.map((f) => `<div><dt>${f}</dt><dd>To be added</dd></div>`).join('');
    mount('photos').innerHTML = SITE.photos.map((p) => `<li>${photoBlock(`Factory photo: ${p.label}`, p.note)}</li>`).join('');
    mount('process').innerHTML = renderProcess();
  },
};

// ---------- Product page

function renderProductNotFound(sku) {
  document.title = `Product not found | ${SITE.brand}`;
  mount('product').innerHTML = `
    <div class="empty">
      <h1>Product not found</h1>
      <p>${sku ? `There is no product with the number “${esc(sku)}”.` : 'This link has no product number.'} It may have been renamed or removed.</p>
      <a class="btn btn-primary" href="products.html">Browse Products</a>
    </div>`;
}

function relatedProducts(product) {
  // Types share a word when they belong together: "Barbell post", "Curved barbell", "Straight barbell".
  // "Post" alone does not count, or a labret post would pass for a barbell post.
  const words = (p) => p.type.toLowerCase().split(' ').filter((word) => word !== 'post');
  const sameFamily = (p) => words(p).some((word) => words(product).includes(word));
  const rank = (p) => (p.cat === product.cat ? 2 : 0) + (sameFamily(p) ? 1 : 0);
  return PRODUCTS.filter((p) => p !== product).sort((a, b) => rank(b) - rank(a)).slice(0, 4);
}

function photoAlt(product, index) {
  return product.photos.length > 1 ? `${product.name}, photo ${index + 1} of ${product.photos.length}` : product.name;
}

function setUpGallery(product) {
  const image = $('.product-image img');
  const thumbs = [...document.querySelectorAll('.thumbs button')];
  for (const [i, thumb] of thumbs.entries()) {
    thumb.addEventListener('click', () => {
      image.src = photoUrl(product.photos[i]);
      image.alt = photoAlt(product, i);
      for (const other of thumbs) other.setAttribute('aria-pressed', other === thumb);
    });
  }
}

function renderProduct(product) {
  const category = categoryById(product.cat);
  const options = [
    ['Gauge', product.gauge],
    [product.sizeLabel, product.size],
    ['Stone', product.stone],
    ['Finish', product.finish],
  ];
  const specs = [
    ['Product number', product.sku],
    ['Placement', category.name],
    ['Style', product.type],
    ['Material', MATERIAL],
    ['Thread', product.thread],
    ...options.map(([label, values]) => [label, values.join(', ')]),
    ['Minimum order', `${product.moq} pcs ${SAMPLE}`],
  ];

  document.title = `${product.name} | ${SITE.brand}`;
  mount('product').innerHTML = `
    <nav class="breadcrumb" aria-label="Breadcrumb">${renderBreadcrumb([
      { label: 'Products', href: 'products.html' },
      { label: category.name, href: categoryUrl(category) },
      { label: product.name },
    ])}</nav>
    <div class="product">
      <div class="gallery">
        <div class="product-image"><img src="${mainPhoto(product)}" alt="${photoAlt(product, 0)}"></div>
        ${product.photos.length > 1 ? `<div class="thumbs" role="group" aria-label="Product photos">${product.photos.map((file, i) => `
          <button type="button" aria-label="Show photo ${i + 1} of ${product.photos.length}" aria-pressed="${i === 0}"><img src="${photoUrl(file)}" alt=""></button>`).join('')}</div>` : ''}
      </div>
      <div class="product-info">
        <h1>${product.name}</h1>
        <p class="product-sku">${product.sku}</p>
        <h2 class="small-title">Available options</h2>
        <dl class="options">${options.map(([label, values]) => `
          <div><dt>${label}</dt><dd>${values.map((v) => `<span class="chip">${v}</span>`).join('')}</dd></div>`).join('')}</dl>
        <p class="muted">For reference only. Write the options you need in the notes of your inquiry list.</p>
        <div class="custom-box">
          <strong>Need something different?</strong>
          <p>Other sizes, stones and finishes can be made to order. Describe them in the notes, or send a drawing later by email.</p>
        </div>
        <div id="add-action"></div>
        <p class="price-note"><strong>Price on request.</strong> <span id="add-status"></span></p>
      </div>
    </div>
    <div class="product-details">
      <section>
        <h2>Specifications</h2>
        <table class="specs"><tbody>${specs.map(([k, v]) => `<tr><th scope="row">${k}</th><td>${v}</td></tr>`).join('')}</tbody></table>
      </section>
      <section>
        <h2>Description</h2>
        <p>${product.text}</p>
      </section>
    </div>
    <section class="related">
      <h2>Related products</h2>
      <ul class="product-grid">${relatedProducts(product).map(productCard).join('')}</ul>
    </section>`;

  setUpGallery(product);
  renderAddAction(product);
  onListChangedElsewhere(() => renderAddAction(product));
}

function renderAddAction(product) {
  const added = inquiry.has(product.sku);
  $('#add-action').innerHTML = added
    ? `<a class="btn btn-added btn-block" href="inquiry.html">${icon('check')}Added · View Inquiry List</a>`
    : '<button class="btn btn-primary btn-block" type="button">Add to Inquiry List</button>';
  $('#add-status').textContent = added
    ? 'Not sent yet: open your list to set quantities and send the inquiry.'
    : 'Add this style to your list and we will quote it with the rest of your inquiry.';
  if (added) return;

  $('#add-action button').addEventListener('click', () => {
    inquiry.add(product);
    renderAddAction(product);
    announce(`${product.name} added. ${plural(inquiry.read().length, 'product')} in your inquiry list.`);
    // The link takes the button's place, so the second half of a double click would follow it.
    const link = $('#add-action a');
    const addedAt = Date.now();
    link.focus();
    link.addEventListener('click', (e) => {
      if (Date.now() - addedAt < 600) e.preventDefault();
    });
  });
}

// ---------- Inquiry page: list

// Removed rows stay here, marked, until their undo time runs out. Storage only holds the others.
let rows = [];
const activeRows = () => rows.filter((row) => !row.removed);

function saveRows() {
  inquiry.write(activeRows().map(({ sku, qty, note }) => ({ sku, qty, note })));
  renderListSummary();
}

function renderListSummary() {
  const count = activeRows().length;
  $('#list-count').textContent = count ? plural(count, 'product') : '';
  $('#form-summary').textContent = count
    ? `Your inquiry includes ${plural(count, 'product')}.`
    : 'No products selected. You can still send a general question.';
}

function setUpInquiryList() {
  const load = () => {
    for (const row of rows) clearTimeout(row.timer);
    rows = inquiry.read();
    renderList();
  };
  load();
  onListChangedElsewhere(load);
}

function renderList() {
  const list = $('#list');
  renderListSummary();
  if (!rows.length) {
    list.innerHTML = `
      <div class="empty empty-boxed">
        ${icon('list')}
        <h3>Your list is empty</h3>
        <p>Add styles from their product pages. They stay here until you send the inquiry, even if you close this page.</p>
        <a class="btn btn-secondary" href="products.html">Browse Products</a>
      </div>`;
    return;
  }
  list.innerHTML = '<ul class="rows"></ul>';
  for (const row of rows) {
    row.el = document.createElement('li');
    $('.rows').append(row.el);
    renderRow(row);
  }
}

function renderRow(row) {
  if (row.removed) renderRemovedRow(row);
  else renderActiveRow(row);
}

function renderActiveRow(row) {
  const product = productBySku(row.sku);
  row.el.className = 'row';
  row.el.innerHTML = `
    <a class="row-image" href="${productUrl(product)}" tabindex="-1" aria-hidden="true"><img src="${mainPhoto(product)}" alt=""></a>
    <div class="row-info">
      <a class="row-name" href="${productUrl(product)}">${product.name}</a>
      <p>${product.sku}</p>
      <p>Minimum order ${product.moq} pcs ${SAMPLE}</p>
    </div>
    <div class="stepper" role="group" aria-label="Quantity of ${product.name}">
      <button type="button" data-step="-1" aria-label="Decrease quantity">−</button>
      <input type="text" inputmode="numeric" maxlength="7" autocomplete="off" aria-label="Quantity in pieces" value="${row.qty}">
      <button type="button" data-step="1" aria-label="Increase quantity">+</button>
    </div>
    <button class="remove" type="button" aria-label="Remove ${product.name}">Remove</button>
    <div class="row-note">
      <label for="note-${row.sku}">Notes</label>
      <input id="note-${row.sku}" type="text" maxlength="300" autocomplete="off" placeholder="16G, 8 mm × 50; 10 mm × 50" value="${esc(row.note)}">
    </div>`;

  const qtyInput = $('.stepper input', row.el);
  const minus = $('[data-step="-1"]', row.el);
  const setQty = (qty) => {
    row.qty = qty;
    minus.setAttribute('aria-disabled', qty === 1);
    saveRows();
  };
  minus.setAttribute('aria-disabled', row.qty === 1);

  for (const button of row.el.querySelectorAll('[data-step]')) {
    button.addEventListener('click', () => {
      // Orders run in the hundreds, so step by 10 and land on round numbers. Typing gives exact values.
      const next = button.dataset.step === '1' ? Math.floor(row.qty / 10) * 10 + 10 : Math.ceil(row.qty / 10) * 10 - 10;
      setQty(Math.min(Math.max(next, 1), 9999999));
      qtyInput.value = row.qty;
      announce(`Quantity ${row.qty}`);
    });
  }
  qtyInput.addEventListener('input', () => {
    qtyInput.value = qtyInput.value.replace(/\D/g, '');
    if (Number(qtyInput.value) >= 1) setQty(Number(qtyInput.value));
  });
  qtyInput.addEventListener('change', () => { qtyInput.value = row.qty; });
  $('.row-note input', row.el).addEventListener('input', (e) => {
    row.note = e.target.value;
    saveRows();
  });
  $('.remove', row.el).addEventListener('click', () => removeRow(row));
}

function renderRemovedRow(row) {
  const { name } = productBySku(row.sku);
  row.el.className = 'row-removed';
  row.el.innerHTML = `<p><span>${name}</span> Removed · <button class="undo" type="button" aria-label="Undo removing ${name}">Undo</button></p>`;
  $('.undo', row.el).addEventListener('click', () => {
    clearTimeout(row.timer);
    row.removed = false;
    saveRows();
    renderRow(row);
    $('.remove', row.el).focus();
    announce(`${name} restored.`);
  });
}

function removeRow(row) {
  row.removed = true;
  saveRows();
  renderRow(row);
  $('.undo', row.el).focus({ preventScroll: true });
  announce(`${productBySku(row.sku).name} removed. Undo is available for 8 seconds.`);
  row.timer = setTimeout(() => {
    const hadFocus = row.el.contains(document.activeElement);
    rows = rows.filter((other) => other !== row);
    if (rows.length) row.el.remove();
    else renderList();
    if (hadFocus) $('#list-title').focus({ preventScroll: true });
  }, UNDO_MS);
}

// ---------- Inquiry page: form

const VALIDATORS = {
  name: (v) => (v ? '' : 'Enter your name.'),
  company: (v) => (v ? '' : 'Enter your company name.'),
  country: (v) => (v ? '' : 'Choose your country.'),
  email: (v) => {
    if (!v) return 'Enter your email address.';
    return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v) ? '' : 'Check the email, e.g. name@company.com';
  },
};

function setUpInquiryForm() {
  const form = $('#inquiry-form');
  const optionList = (first, values) => `<option value="">${first}</option>${values.map((v) => `<option>${v}</option>`).join('')}`;
  form.elements.country.innerHTML = optionList('Choose a country', COUNTRIES);
  form.elements.type.innerHTML = optionList('Choose a type', BUSINESS_TYPES);

  const validate = (name) => {
    const field = form.elements[name];
    const message = VALIDATORS[name](field.value.trim());
    const error = $(`#e-${name}`);
    if (error.dataset.message !== message) {
      error.dataset.message = message;
      error.innerHTML = message && `${icon('alert')}${message}`;
    }
    field.setAttribute('aria-invalid', Boolean(message));
    return !message;
  };

  for (const name of Object.keys(VALIDATORS)) {
    const field = form.elements[name];
    let edited = false;
    field.addEventListener('input', () => {
      edited = true;
      if (field.getAttribute('aria-invalid') === 'true') validate(name);
    });
    field.addEventListener('blur', () => { if (edited) validate(name); });
  }

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const invalid = Object.keys(VALIDATORS).filter((name) => !validate(name));
    if (invalid.length) {
      form.elements[invalid[0]].focus();
      return;
    }
    showSuccess(Object.fromEntries([...new FormData(form)].map(([k, v]) => [k, v.trim()])));
  });
}

function showSuccess(contact) {
  const sent = activeRows();
  const contactRows = [
    ['Name', contact.name], ['Company', contact.company], ['Country', contact.country], ['Email', contact.email],
    ['WhatsApp', contact.whatsapp], ['Business type', contact.type], ['Message', contact.message],
  ].filter(([, value]) => value);

  $('#success-view').innerHTML = `
    <div class="success">
      <span class="success-mark">${icon('check')}</span>
      <h1 tabindex="-1">Your inquiry is complete</h1>
      <p class="demo-result"><strong>Demo only — nothing was sent.</strong> On the live site, the factory would now have this inquiry.</p>
      <h2>${sent.length ? `Products <span class="count">${plural(sent.length, 'product')}</span>` : 'Products'}</h2>
      ${sent.length ? `<ul class="sent">${sent.map((row) => {
        const p = productBySku(row.sku);
        return `<li>
          <img src="${mainPhoto(p)}" alt="">
          <div><strong>${p.name}</strong><p>${p.sku}</p>${row.note ? `<p class="sent-note">${esc(row.note)}</p>` : ''}</div>
          <span class="sent-qty">${row.qty.toLocaleString('en-US')} pcs</span>
        </li>`;
      }).join('')}</ul>` : '<p>No products were attached. This is a general question.</p>'}
      <h2>Contact details</h2>
      <table class="specs"><tbody>${contactRows.map(([k, v]) => `<tr><th scope="row">${k}</th><td>${esc(v)}</td></tr>`).join('')}</tbody></table>
      <h2>What happens on the live site</h2>
      <ol class="next-steps">
        <li>The inquiry is saved and emailed to the factory.</li>
        <li>The buyer receives a confirmation email with this list.</li>
        <li>The factory replies with a quote.</li>
      </ol>
      <a class="btn btn-primary" href="products.html">Back to Products</a>
    </div>`;

  for (const row of rows) clearTimeout(row.timer);
  rows = [];
  inquiry.write([]);
  $('#inquiry-view').hidden = true;
  $('#success-view').hidden = false;
  document.title = `Inquiry complete | ${SITE.brand}`;
  window.scrollTo(0, 0);
  $('#success-view h1').focus({ preventScroll: true });
}

// ---------- Start

// Another tab changed the list, or the browser restored this page from its back/forward cache.
function onListChangedElsewhere(callback) {
  window.addEventListener('storage', (e) => { if (e.key === SITE.storageKey || e.key === null) callback(); });
  window.addEventListener('pageshow', (e) => { if (e.persisted) callback(); });
}

document.title = `${document.title} | ${SITE.brand}`;
renderChrome();
renderBadge();
onListChangedElsewhere(renderBadge);
PAGES[PAGE]();

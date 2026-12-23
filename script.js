const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.main-nav');
if (menuButton && nav) {
  menuButton.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    menuButton.setAttribute('aria-expanded', String(open));
    menuButton.textContent = open ? '×' : '☰';
  });
  nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
    nav.classList.remove('open');
    menuButton.setAttribute('aria-expanded', 'false');
    menuButton.textContent = '☰';
  }));
}

const year = document.getElementById('year');
if (year) year.textContent = new Date().getFullYear();

const search = document.getElementById('product-search');
const max = document.getElementById('max-price');
const sort = document.getElementById('product-sort');

function photoLink(product, index) {
  const link = document.createElement('a');
  link.href = product.images[index];
  link.target = '_blank';
  link.rel = 'noopener';
  const image = document.createElement('img');
  image.loading = 'lazy';
  image.alt = product.name + ' – Ansicht ' + (index + 1);
  image.src = product.images[index];
  link.append(image);
  return link;
}

function productCard(product) {
  const card = document.createElement('article');
  card.className = 'product-card';
  const cover = photoLink(product, 0);
  cover.className = 'product-photo';

  const info = document.createElement('div');
  info.className = 'product-info';
  if (product.category === 7) {
    const label = document.createElement('p');
    label.className = 'product-type';
    label.textContent = 'Privatverkauf';
    info.append(label);
  }

  const title = document.createElement('h3');
  title.textContent = product.name;
  const price = document.createElement('p');
  price.className = 'price';
  price.textContent = product.priceLabel;

  const details = document.createElement('details');
  details.className = 'product-details';
  const summary = document.createElement('summary');
  const more = product.images.length - 1;
  summary.textContent = 'Beschreibung';
  if (more) summary.textContent += more === 1 ? ' und 1 weiteres Bild' : ' und ' + more + ' weitere Bilder';
  details.append(summary);
  // Galerie und Beschreibung erst beim ersten Aufklappen laden.
  details.addEventListener('toggle', () => {
    if (more) {
      const gallery = document.createElement('div');
      gallery.className = 'product-gallery';
      for (let i = 1; i < product.images.length; i++) gallery.append(photoLink(product, i));
      details.append(gallery);
    }
    const description = document.createElement('p');
    description.textContent = product.description;
    details.append(description);
  }, { once: true });

  const ad = document.createElement('a');
  ad.className = 'product-link';
  ad.href = product.url;
  ad.target = '_blank';
  ad.rel = 'noopener';
  ad.textContent = 'Zur Einzelanzeige ↗';
  const mail = document.createElement('a');
  mail.className = 'product-link';
  mail.href = 'mailto:dolmar.wuchner@googlemail.com?subject=' + encodeURIComponent('Anfrage: ' + product.name);
  mail.textContent = 'Produkt anfragen';
  info.append(title, price, details, ad, document.createElement('br'), mail);
  card.append(cover, info);
  return card;
}

const cards = new Map(PRODUCTS.map(product => [product, productCard(product)]));

function renderCatalog() {
  const query = search.value.trim().toLocaleLowerCase('de');
  const limit = max.value === '' ? Infinity : Number(max.value);
  const items = PRODUCTS.filter(p =>
    (p.name + ' ' + p.description).toLocaleLowerCase('de').includes(query) &&
    (limit === Infinity || (p.price !== null && p.price <= limit))
  );
  if (sort.value === 'asc') items.sort((a, b) => (a.price ?? Infinity) - (b.price ?? Infinity));
  if (sort.value === 'desc') items.sort((a, b) => (b.price ?? -Infinity) - (a.price ?? -Infinity));
  if (sort.value === 'name') items.sort((a, b) => a.name.localeCompare(b.name, 'de'));

  document.querySelectorAll('[data-category]').forEach(category => {
    const list = items.filter(p => p.category === Number(category.dataset.category));
    category.hidden = !list.length;
    category.querySelector('.product-grid').replaceChildren(...list.map(p => cards.get(p)));
    if (query || limit !== Infinity || sort.value !== 'default') category.open = !!list.length;
  });
  document.getElementById('product-count').textContent =
    items.length + ' von ' + PRODUCTS.length + ' erfassten Artikeln';
}

[search, max, sort].forEach(control => control.addEventListener('input', renderCatalog));
document.getElementById('reset-filter').addEventListener('click', () => {
  search.value = '';
  max.value = '';
  sort.value = 'default';
  document.querySelectorAll('[data-category]').forEach(category => {
    category.open = category.dataset.category === '0';
  });
  renderCatalog();
});
renderCatalog();

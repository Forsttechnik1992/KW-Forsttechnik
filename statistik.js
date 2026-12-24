(() => {
  'use strict';
  // Öffentliche Website-ID aus Umami Cloud. Ohne ID bleibt die Statistik aus.
  const website = '';
  if (!website || location.hostname !== 'kw-forsttechnik.github.io' || window.top !== window.self) return;

  const key = 'kw-statistik-v1';
  const lifetime = 180 * 86400000;
  let temporary;
  function preference() {
    try {
      const record = temporary || JSON.parse(localStorage.getItem(key));
      if (record && record.until > Date.now()) return record.allowed;
    } catch { /* Bei gesperrtem Speicher gilt die Wahl nur für diese Seite. */ }
  }

  const settings = document.createElement('button');
  settings.className = 'stats-settings';
  function updateSettings() {
    const status = preference() === true ? 'an' : 'aus';
    settings.textContent = 'Statistik-Einstellungen (' + status + ')';
  }
  updateSettings();
  window.addEventListener('storage', updateSettings);
  window.addEventListener('pageshow', updateSettings);
  document.querySelector('.footer-bottom').append(settings);

  const panel = document.createElement('aside');
  panel.className = 'stats-panel';
  panel.setAttribute('aria-label', 'Freiwillige Besucherstatistik');
  const message = document.createElement('p');
  message.textContent = 'Dürfen wir Seitenaufrufe und Klicks mit Umami Cloud auswerten? Dabei verarbeitet Umami auch deine IP-Adresse in den USA. Deine Wahl kannst du unten jederzeit ändern. ';
  const privacy = document.createElement('a');
  privacy.href = 'datenschutz.html#statistik';
  privacy.textContent = 'Datenschutz';
  message.append(privacy);
  panel.append(message);
  for (const allowed of [false, true]) {
    const button = document.createElement('button');
    button.textContent = allowed ? 'Erlauben' : 'Ablehnen';
    button.addEventListener('click', () => {
      const previous = preference();
      const record = { allowed, until: Date.now() + lifetime };
      try {
        localStorage.setItem(key, JSON.stringify(record));
        temporary = undefined;
      } catch { temporary = record; }
      updateSettings();
      panel.hidden = true;
      if (previous !== true && allowed) send();
      if (previous !== undefined) settings.focus({ preventScroll: true });
    });
    panel.append(button);
  }
  panel.hidden = preference() !== undefined || location.pathname === '/datenschutz.html';
  document.body.append(panel);
  settings.addEventListener('click', () => {
    const active = preference() === true;
    panel.querySelector('button').textContent = active ? 'Widerrufen' : 'Ablehnen';
    panel.hidden = false;
    panel.querySelector('button').focus();
  });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && !panel.hidden) {
      panel.hidden = true;
      settings.focus({ preventScroll: true });
    }
  });

  // Keine vollständigen URLs, Eingabefelder oder individuellen Besucherkennungen senden.
  function send(name, data) {
    if (preference() !== true) return;
    const url = location.pathname === '/index.html' ? '/' : location.pathname;
    const payload = { website, hostname: location.hostname, url, title: document.title,
      language: navigator.language, screen: screen.width + 'x' + screen.height, name, data };
    if (!name && document.referrer) {
      try {
        const source = new URL(document.referrer);
        if (source.origin !== location.origin) payload.referrer = source.origin;
      } catch { /* Unbekannte Herkunft auslassen. */ }
    }
    fetch('https://gateway.umami.is/api/send', {
      method: 'POST', credentials: 'omit', referrerPolicy: 'no-referrer', keepalive: true,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ type: 'event', payload })
    }).catch(() => { /* Statistikblocker dürfen die Website nicht beeinträchtigen. */ });
  }
  send();

  const contacts = [
    ['.whatsapp', 'WhatsApp'], ['a[href^="tel:"]', 'Telefon'],
    ['a[href^="mailto:"]', 'E-Mail'], ['.map-link', 'Routenplanung'],
    ['a[href="#oeffnungszeiten"]', 'Öffnungszeiten'],
    ['a[href^="https://www.kleinanzeigen.de/pro/"]', 'Händlerprofil']
  ];
  document.addEventListener('click', e => {
    if (preference() !== true) return;
    const target = e.target.closest('a, summary');
    if (!target) return;
    const category = target.closest('.category');
    const card = target.closest('.product-card');
    if (card) {
      const data = { Artikel: card.querySelector('h3').textContent.slice(0, 100),
        Kategorie: category.querySelector('.category-title').textContent };
      if (target.matches('summary') && !target.parentElement.open) send('Produktdetails', data);
      if (target.matches('a[href^="mailto:"]')) send('Produktanfrage', data);
      if (target.matches('a[href^="https://www.kleinanzeigen.de/s-anzeige/"]')) send('Einzelanzeige', data);
      if (target.querySelector('img')) send('Produktbild', data);
      return;
    }
    if (category && target.matches('summary') && !category.open) {
      send('Kategorie', { Kategorie: category.querySelector('.category-title').textContent });
    }
    for (const [selector, name] of contacts) {
      if (target.matches(selector)) send(name);
    }
  });

  // Nur bekannte Produktbegriffe, niemals freie Eingaben.
  const terms = ['Mulcher', 'Motorsäge', 'Kettensäge', 'Holzspalter', 'Holzgreifer', 'Seilwinde',
    'Rasenmäher', 'Freischneider', 'Bagger', 'Traktor', 'Schneepflug', 'Kehrmaschine', 'HECHT', 'FG27'];
  const search = document.querySelector('#product-search');
  let timer;
  search?.addEventListener('input', () => {
    clearTimeout(timer);
    if (preference() !== true || !search.value.trim()) return;
    timer = setTimeout(() => {
      const query = search.value.trim().toLowerCase();
      if (!query) return;
      const term = terms.find(t => t.toLowerCase() === query);
      send('Suche', { Begriff: term || 'Sonstige' });
    }, 1200);
  });
})();

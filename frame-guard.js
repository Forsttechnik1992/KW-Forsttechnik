// GitHub Pages unterstützt keine eigenen HTTP-Header für frame-ancestors.
// Ergänzender Schutz für eingebettete Seiten bei aktivem JavaScript.
if (window.self !== window.top) {
  document.documentElement.hidden = true;
}

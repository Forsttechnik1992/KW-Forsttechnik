const PRODUCTS = [
  {
    "category": 1,
    "name": "Polterzange mit Niederhalter",
    "price": 1780,
    "priceLabel": "",
    "url": "https://www.kleinanzeigen.de/pro/motorgeraete-und-forstartikel",
    "direct": false
  },
  {
    "category": 4,
    "name": "HECHT 9534SQ Schneefräse",
    "price": 1990,
    "priceLabel": "",
    "url": "https://www.kleinanzeigen.de/pro/motorgeraete-und-forstartikel",
    "direct": false
  },
  {
    "category": 4,
    "name": "HECHT 9542SQ Schneefräse",
    "price": 2000,
    "priceLabel": "",
    "url": "https://www.kleinanzeigen.de/s-anzeige/schneefraese-9542sq-arbeitsbreite-106cm-neu-top/1667461993-276-8179",
    "direct": true
  },
  {
    "category": 2,
    "name": "Technik Plus Öko Air 8",
    "price": null,
    "priceLabel": "VB",
    "url": "https://www.kleinanzeigen.de/pro/motorgeraete-und-forstartikel",
    "direct": false
  },
  {
    "category": 1,
    "name": "Schubentaster Kellfri",
    "price": 12600,
    "priceLabel": "",
    "url": "https://www.kleinanzeigen.de/pro/motorgeraete-und-forstartikel",
    "direct": false
  },
  {
    "category": 3,
    "name": "Hydraulisches Teleskopförderband",
    "price": 4100,
    "priceLabel": "",
    "url": "https://www.kleinanzeigen.de/pro/motorgeraete-und-forstartikel",
    "direct": false
  },
  {
    "category": 5,
    "name": "Schnellwechseladapter MS03 auf MS01",
    "price": 950,
    "priceLabel": "",
    "url": "https://www.kleinanzeigen.de/pro/motorgeraete-und-forstartikel",
    "direct": false
  },
  {
    "category": 2,
    "name": "Schlegelmulcher Stark KS 135",
    "price": 1550,
    "priceLabel": "",
    "url": "https://www.kleinanzeigen.de/pro/motorgeraete-und-forstartikel",
    "direct": false
  },
  {
    "category": 2,
    "name": "Schlegelmulcher Stark KDX200 Profi",
    "price": 4300,
    "priceLabel": "",
    "url": "https://www.kleinanzeigen.de/pro/motorgeraete-und-forstartikel",
    "direct": false
  },
  {
    "category": 4,
    "name": "Salz- und Düngerstreuer",
    "price": 1350,
    "priceLabel": "",
    "url": "https://www.kleinanzeigen.de/s-anzeige/salzstreuer-duengerstreuer-radlader-atv-traktor-winterdienst/2574121216-276-8179",
    "direct": true
  },
  {
    "category": 3,
    "name": "Spaltzange 26 t",
    "price": 2999,
    "priceLabel": "",
    "url": "https://www.kleinanzeigen.de/pro/motorgeraete-und-forstartikel",
    "direct": false
  },
  {
    "category": 1,
    "name": "Holzgreifer Lasco mit Rotator",
    "price": 7800,
    "priceLabel": "",
    "url": "https://www.kleinanzeigen.de/pro/motorgeraete-und-forstartikel",
    "direct": false
  },
  {
    "category": 1,
    "name": "Forstmulcher Stark 165XS (1,65 m)",
    "price": 5700,
    "priceLabel": "",
    "url": "https://www.kleinanzeigen.de/s-anzeige/forstmulcher-stark-zapfwellenantrieb-niederhalter-mulcher/3562066667-276-8179",
    "direct": true
  },
  {
    "category": 1,
    "name": "Rückezange / Holzzange",
    "price": 4200,
    "priceLabel": "",
    "url": "https://www.kleinanzeigen.de/pro/motorgeraete-und-forstartikel",
    "direct": false
  },
  {
    "category": 3,
    "name": "Brennholz-Abpackungsanlage",
    "price": 8999,
    "priceLabel": "",
    "url": "https://www.kleinanzeigen.de/pro/motorgeraete-und-forstartikel",
    "direct": false
  },
  {
    "category": 5,
    "name": "Fällgreifer FG27",
    "price": 4700,
    "priceLabel": "",
    "url": "https://www.kleinanzeigen.de/s-anzeige/faellgreifer-baumschere-fg27-fuer-bagger-etc-/3046239366-276-8179",
    "direct": true,
    "images": [
      "images/fg27-01.webp",
      "images/fg27-02.webp",
      "images/fg27-03.webp"
    ]
  },
  {
    "category": 5,
    "name": "Wurzelschere WSO-450",
    "price": 4900,
    "priceLabel": "",
    "url": "https://www.kleinanzeigen.de/pro/motorgeraete-und-forstartikel",
    "direct": false
  },
  {
    "category": 2,
    "name": "Nero R200 H Böschungsmulcher",
    "price": 4100,
    "priceLabel": "",
    "url": "https://www.kleinanzeigen.de/pro/motorgeraete-und-forstartikel",
    "direct": false
  },
  {
    "category": 2,
    "name": "Nero R180 H Böschungsmulcher",
    "price": 4000,
    "priceLabel": "",
    "url": "https://www.kleinanzeigen.de/pro/motorgeraete-und-forstartikel",
    "direct": false
  },
  {
    "category": 4,
    "name": "Saxonia SPM 180 Solarpark- und Zaunmulcher",
    "price": 2950,
    "priceLabel": "",
    "url": "https://www.kleinanzeigen.de/pro/motorgeraete-und-forstartikel",
    "direct": false
  },
  {
    "category": 1,
    "name": "Fällgreifer FG20 mit Euroaufnahme",
    "price": 3580,
    "priceLabel": "",
    "url": "https://www.kleinanzeigen.de/s-anzeige/faellgreifer-fg-20-mit-euroaufnahme-radlader-traktor-etc-/3002001915-276-8179",
    "direct": true
  },
  {
    "category": 1,
    "name": "Forstfräse 180 cm",
    "price": 6150,
    "priceLabel": "",
    "url": "https://www.kleinanzeigen.de/s-anzeige/forstfraese-forstmulcher-mulcher-traktor-etc-/2731211755-276-8179",
    "direct": true
  },
  {
    "category": 5,
    "name": "A&T Holz- und Reisiggreifer Hardox",
    "price": 1900,
    "priceLabel": "",
    "url": "https://www.kleinanzeigen.de/s-anzeige/holzgreifer-reissiggreifer-hardox-bagger-radlader-rueckewagen/3333382904-276-8179",
    "direct": true
  },
  {
    "category": 2,
    "name": "Heckenschere mit Ausleger 160 cm",
    "price": 4599,
    "priceLabel": "",
    "url": "https://www.kleinanzeigen.de/s-anzeige/heckenschere-mit-ausleger-fuer-traktor-radlader-stapler-etc/2109846072-276-8179",
    "direct": true
  },
  {
    "category": 2,
    "name": "Hydraulischer Schlegelmulcher für Radlader",
    "price": null,
    "priceLabel": "Preis auf Anfrage",
    "url": "https://www.kleinanzeigen.de/s-anzeige/schlegelmulcher-hydraulisch-fuer-radlader-etc-/3102808853-276-8179",
    "direct": true
  }
];

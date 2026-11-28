# Rose Yönetim ve Gayrimenkul – Web Sitesi

Cloudflare Workers (statik site) ile yayınlanır. GitHub'a her yüklemede otomatik deploy olur.

## Yapı
- `wrangler.jsonc`: Cloudflare ayar dosyası (silmeyin)
- `public/`: Sitenin kendisi
  - `index.html`: Ana sayfa
  - Hizmet sayfaları: `site-yonetimi.html`, `gayrimenkul.html`, `mulk-yonetimi.html`, `vergi-danismanligi.html`, `sigorta.html`, `temizlik.html`
  - `kvkk.html`, `404.html`
  - `assets/`: Logo, fotoğraflar, style.css, site.js

## WhatsApp numarası
`public/assets/site.js` dosyasının en üstündeki satıra yazılır:
`var WHATSAPP_NUMBER = "905xxxxxxxxx";`  (ülke kodu ile, boşluksuz)

# Eda Kaş — kişisel web sitesi

Astro ile oluşturulmuş Türkçe ve İngilizce kişisel portföy. Varsayılan dil İngilizcedir; ziyaretçinin dil ve tema seçimi tarayıcıda saklanır.

## Yerel çalışma

Node.js 24 kullanın:

```sh
npm ci
npm run dev
npm run check
npm run build
npm run preview
```

`npm run check` Astro ve TypeScript denetimini, `npm run build` bunu takiben statik üretim derlemesini çalıştırır. Henüz otomatik test veya lint komutu tanımlı değildir.

## İçerik ve görseller

İçerikler `src/content/` altındaki Markdown dosyalarında tutulur; şemalar `src/content.config.ts` içindedir. `draft: true` kayıtlar geliştirme sunucusunda görünür, üretim derlemesinde yayımlanmaz. Mevcut yayımlanmamış taslaklar `.gitignore` ile yerelde tutulur ve herkese açık depoya eklenmez. Yeni bir taslak oluştururken veya bir taslağı yayımlarken `.gitignore` listesini de gözden geçirin.

Orijinal fotoğraflar yerel `src/assets/` dizininde korunur ve Git dışında tutulur. Üretim için gereken optimize edilmiş görseller `src/assets-web/` içinde depoya eklenir. Profil fotoğrafının orijinali de Git dışındadır; optimize edilmiş WebP sürümü `public/` üzerinden dağıtılır.

## GitHub Pages

Site adresi `https://edakass.github.io` olarak yapılandırılmıştır. `.github/workflows/deploy.yml`, `main` dalına gönderilen değişiklikleri Node 24 ile derler ve Pages'e dağıtır. GitHub depo ayarlarında Pages kaynağı **GitHub Actions** olarak seçilmelidir. `main` dalına push yapılması dağıtımı tetikler; öncesinde üretim önizlemesini ve yayımlanacak içerikleri doğrulayın. Eski `index.html` ve profil fotoğrafı yerel bilgisayarda ve Git geçmişinde korunur; yeni commit’te izlenmez. Astro derlemesi `dist/` üretir ve workflow yalnızca bu çıktıyı yayımlar.

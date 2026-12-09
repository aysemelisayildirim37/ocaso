# OCASO — Pareo ve Omuz Şalı Mağazası

OCASO; pareo ve omuz şalı koleksiyonunu tanıtan, ürünleri sepete ekleyip sipariş verilebilen, çok sayfalı ve mobil uyumlu bir e-ticaret vitrini sitesidir.
Web Programlama (MBLP213) dersi dönem sonu projesi olarak hazırlanmıştır.

🔗 **Canlı site:** https://aysemelisayildirim37.github.io/ocaso/

## Amaç

Üç kız kardeşin hayali olan OCASO markasının ürünlerini internette sergilemek; kullanıcının ürünleri kategoriye göre incelemesini, sepete eklemesini, üye olmasını ve sipariş formunu doldurmasını sağlamak.

## Sayfalar

| Sayfa | Dosya | Ne işe yarar? |
|---|---|---|
| Ana Sayfa | `index.html` | Marka tanıtımı ve koleksiyonlara geçiş |
| Hakkımızda | `hakkimizda.html` | Markanın hikâyesi |
| Ürünler | `urunler.html` | Tüm ürünler |
| Pareo / Omuz Şalları | `pareo.html`, `omuz-sallari.html` | Kategori sayfaları |
| Ürün Detayı | `urun-detay.html?urun=...` | Seçilen ürün, adet seçimi, sepete ekleme |
| Sepet | `sepet.html` | Sepetteki ürünler, adet değiştirme, toplam tutar |
| Ödeme | `odeme.html` | Sipariş özeti ve teslimat formu |
| Üye Girişi | `uye-girisi.html` | Giriş ve üyelik formları |
| İletişim | `iletisim.html` | İletişim bilgileri |

## Kullanılan teknolojiler

- **HTML5**: semantik etiketler (header, nav, main, section, footer)
- **CSS3**: harici CSS dosyaları (`style.css`, sayfa CSS'leri ve ortak menü için `ortak.css`), Flexbox, Grid, media query
- **JavaScript**: ürün verisi nesne içinde (`js/urun-islemleri.js`); fonksiyonlar, diziler, koşullar; click / input / submit olayları
- **localStorage**: sepet, üyeler ve giriş yapan kullanıcı sayfa yenilense de kaybolmaz
- Kütüphane veya framework kullanılmamıştır.

## Ekran görüntüleri

| Ana sayfa (masaüstü) | Ana sayfa (mobil) |
|---|---|
| ![Ana sayfa masaüstü](images/ekran/ana-sayfa-masaustu.jpg) | ![Ana sayfa mobil](images/ekran/ana-sayfa-mobil.jpg) |

| Ürünler (masaüstü) | Ürün detayı (mobil) |
|---|---|
| ![Ürünler](images/ekran/urunler-masaustu.jpg) | ![Ürün detayı](images/ekran/urun-detay-mobil.jpg) |

## Klasör yapısı

```
ocaso/
├── index.html ve diğer 9 sayfa
├── css/  (style.css, ortak.css, sayfa CSS dosyaları)
├── js/   (genel-islemler.js, urun-islemleri.js, sepet-islemleri.js, form-kontrol.js)
└── images/ (ürün fotoğrafları, README ekran görüntüleri)
```

## Ne yapmak istedim, nelerle karşılaştım?

- **Amaç:** Markamızın ürünlerini gerçek bir mağaza gibi sergileyen, sepeti çalışan bir site yapmak.
- **Zorluk:** Sayfa yenilenince sepet boşalıyordu.
  **Çözüm:** Sepeti JSON'a çevirip `localStorage`'da sakladım.
- **Zorluk:** Her ürün için ayrı detay sayfası yazmak gerekiyordu.
  **Çözüm:** Tek bir `urun-detay.html` yaptım; adresteki `?urun=` değerine göre ürünü JavaScript nesnesinden buluyorum.

## Kaynaklar

- Ürün fotoğrafları OCASO markasına aittir.
- Klasör düzeni, ortak menü ve rapor düzenlemesinde yapay zekâ asistanı (Claude) yardımı alınmıştır; tüm kodlar incelenip açıklanabilir durumdadır.

# sfluf.org

SFLUF'26, Sakarya Cevat Ayhan Fen Lisesi Ulusal Forumu'nun web sitesi.

Düz HTML, CSS ve JavaScript. Kurulum veya derleme yok: dosyayı değiştirip `main` dalına gönderince site 1–2 dakika içinde güncellenir.

## Dosyalar

| Dosya               | İçinde ne var                                                      |
| ------------------- | ------------------------------------------------------------------ |
| `index.html`        | Sayfadaki bütün yazılar, yukarıdan aşağıya bölüm bölüm             |
| `js/ayarlar.js`     | Başvuru formu bağlantısı, başvuru tarihleri, geri sayım tarihi     |
| `css/temel.css`     | Renkler, yazı tipleri, butonlar                                    |
| `css/menu.css`      | Üst menü ve telefon menüsü                                         |
| `css/bolumler.css`  | Bölümlerin görünümü                                                |
| `css/animasyon.css` | Bütün hareketler                                                   |
| `css/mobil.css`     | Tablet ve telefon düzeni                                           |
| `js/`               | Menü, geri sayım, takvim, sekmeler, program, başvuru, animasyonlar |
| `gorseller/`        | Logolar ve afişler                                                 |
| `takvim.ics`        | "Takvimime ekle" butonunun indirdiği dosya                         |
| `sitemap.xml`       | Google'ın okuduğu site haritası                                   |
| `CNAME`             | Alan adı (silinirse sfluf.org çalışmaz)                            |

## Sık yapılan değişiklikler

**Başvuru formunu eklemek:** `js/ayarlar.js` içindeki `basvuruFormu` satırına bağlantıyı yapıştır. HEMEN BAŞVUR şeridi, başvuru tarihleri arasında delege formuna gider. Altındaki Delege ve Delegasyon butonlarının bağlantıları `index.html` Başvur bölümünde; başvurular kapanınca butonlar kendiliğinden gizlenir.

**Programa satır eklemek:** `index.html` içinde `PROGRAM` bölümündeki günü bul, bir satırı kopyala:

```html
<li class="oturum"><time>19.30 – 20.15</time><span>1. Oturum</span></li>
```

`oturum` ve `seremoni` altın renkte, `ara` soluk görünür. Sınıf yazılmazsa normal satır olur.

**Tarih değiştirmek:** Dört yere bak: `js/ayarlar.js`, `index.html` içindeki `TAKVİM` bölümü, `index.html` başındaki etkinlik verisi (`ld+json`) ve `takvim.ics`.

**Soru eklemek:** `index.html` içindeki `SSS` bölümünde bir `<details>` bloğunu kopyala.

**Renk değiştirmek:** `css/temel.css` dosyasının başındaki `:root` bölümü.

## Bilgisayarda açmak

`index.html` dosyasına çift tıklamak yeterli.

## Yayın

Site GitHub Pages'te durur (repo ayarlarında **Settings → Pages**). `sfluf.org` alan adının DNS kayıtları Cloudflare hesabındadır.

**Instagram'dan son haberler:** `index.html` içindeki `post-grid` bloğu, @sfl.uf'un en son paylaşım gününün tüm gönderilerini (en yeniden eskiye) gösterir. Güncellerken bloğu baştan yaz; görseller `gorseller/instagram/<gönderi kodu>.webp` (720 px genişlik), her kart gönderinin kendi Instagram bağlantısını açar.

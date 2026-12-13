# doubleUp — Portföy ve Yatırım Danışmanlığı Platformu

**doubleUp**, bireysel ve kurumsal yatırımcılara yönelik fon yönetimi, varlık dağılımı analizi ve piyasa duyuruları sunan modern, çok sayfalı ve tamamen istemci tabanlı (serverless) bir fintek web platformudur.

🌐 **Canlı Yayın:** [https://can-vural.github.io/doubleUp-portfolio-management/](https://can-vural.github.io/doubleUp-portfolio-management/)

---

## Öne Çıkan Özellikler

- **Otomatik & Tıklanabilir Ürün Vitrini:** 4 farklı yatırım ürününü tanıtan, üzerine gelince duraklayan ve ürün detay sayfasına (`urun-detay.html`) yönlendiren slider.
- **Etkileşimli Finansal Grafikler (`Chart.js`):** Dönem bazlı kümülatif getiri çizgi grafiği ve risk profiline göre güncellenen varlık dağılımı grafiği.
- **Dinamik Duyuru Sistemi & Çift Yönlü Sıralama:** *Yeniden Eskiye / Eskiden Yeniye* sıralama, kategori filtreleme, anlık arama ve dosya indirme destekli detay modalı.
- **Sunucusuz Admin Paneli (`/admin`):** Backend gerektirmeden `localStorage` ve `FileReader API` kullanarak çoklu dosya (`.pdf`, `.doc`, `.docx`, görsel) ekli duyuru yayınlama ve müşteri bildirimlerini görüntüleme.
- **Merkezi Header & Footer Mimarisi:** Tüm sayfalarda ortak üst menü ve alt bilgi bileşenlerinin tek bir JS motoru üzerinden dinamik yüklenmesi.

---

## Kullanılan Teknolojiler

- **HTML5 & CSS3** (Özel tasarım değişkenleri, responsive ızgara yapısı)
- **Bootstrap 4.1 & Font Awesome**
- **JavaScript (ES6+)** (DOM manipülasyonu, `URLSearchParams`, `FileReader API`, `localStorage` / `sessionStorage`)
- **Chart.js 4.4** (İnteraktif veri görselleştirme)

---

## Nasıl Açılır ve Çalıştırılır?

Bu proje herhangi bir sunucu kurulumu veya veritabanı gerektirmez:

1. **Canlı Bağlantı Üzerinden:** Tarayıcınızdan [Canlı Demo Linkine](https://can-vural.github.io/doubleUp-portfolio-management/) tıklayarak doğrudan görüntüleyebilirsiniz.
2. **Yerel Bilgisayarda:**
   - Depoyu bilgisayarınıza indirin (`git clone` veya **Download ZIP**).
   - Klasör içerisindeki **`index.html`** dosyasına çift tıklayarak herhangi bir modern tarayıcıda (Chrome, Firefox, Edge) açın.

### Admin Paneli Demo Giriş Bilgileri
- **Adres:** `/admin/admin-giris.html` (veya site alt bilgisindeki *Yönetim Paneli* bağlantısı)
- **E-posta:** `admin@doubleup.com.tr`
- **Şifre:** `vault2026`

---

/* ============================================================
   doubleUp Portföy & Yatırım Danışmanlığı Platformu — Core JS
   ============================================================ */

const VE_STORAGE_KEY = 'vaultedge_announcements_v1';
const VE_FEEDBACK_KEY = 'vaultedge_feedbacks_v1';

// 1. Default Investment Products (Used in Slider & Product Detail Page)
const VE_PRODUCTS = {
  'bireysel-portfoy': {
    id: 'bireysel-portfoy',
    badge: 'Özel Varlık Yönetimi',
    title: 'Bireysel Portföy Yönetimi',
    shortDesc: 'Risk profilinize ve finansal hedeflerinize özel algoritmik ve temel analiz destekli dinamik varlık dağılımı.',
    fullDesc: 'Bireysel Portföy Yönetimi hizmetimiz; yatırımcının risk toleransı, nakit akışı ihtiyacı ve yatırım vadesi analiz edilerek SPK lisanslı portföy yöneticilerimiz tarafından kişiye özel oluşturulur. Hisse senedi, Eurobond, altın ve likit enstrümanlar arasında piyasa koşullarına göre aktif dengeleme (rebalancing) yapılır.',
    annualReturn: '%48,6',
    riskLevel: 'Orta - Dinamik (4/7)',
    minInvest: '250.000 ₺',
    managementFee: 'Yıllık %1,25 + Performans Primi (%10)',
    image: 'https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?auto=format&fit=crop&w=1200&q=80',
    features: [
      'Kişiye özel Stratejik Varlık Dağılımı (SAA) ve aylık taktiksel güncelleme',
      '7/24 dijital portföy izleme paneli ve üç aylık detaylı performans raporlaması',
      'Vergi optimizasyonlu fon ve menkul kıymet rotasyonu',
      'Özel müşteri temsilcisi ve birebir strateji toplantıları'
    ],
    chartData: [100, 112, 121, 134, 141, 148.6]
  },
  'algoritmik-fon': {
    id: 'algoritmik-fon',
    badge: 'Kantitatif & Yapay Zeka',
    title: 'Algoritmik Fon Sepeti',
    shortDesc: 'Çok faktörlü kantitatif modeller ve yapay zeka tabanlı sinyal sistemleriyle yönetilen yüksek likiditeli fon sepeti.',
    fullDesc: 'Algoritmik Fon Sepeti, makroekonomik verileri, BIST ve küresel endeks momentumunu saniyeler içinde işleyen kantitatif modellerle yönetilir. Duygusal kararları ortadan kaldırarak düşüş trendlerinde sermaye koruması, yükseliş trendlerinde ise maksimum alfa üretimi hedefler.',
    annualReturn: '%54,2',
    riskLevel: 'Yüksek - Büyüme (5/7)',
    minInvest: '50.000 ₺',
    managementFee: 'Yıllık %1,60 Sabit Yönetim Ücreti',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80',
    features: [
      'Makine öğrenmesi destekli piyasa rejim tespiti ve otomatik stop-loss mekanizması',
      'TEFAS işlem gören en yüksek Sharpe oranlı fonların dinamik ağırlıklandırılması',
      'Günlük likidite imkânı ve T+1 nakde dönüş esnekliği',
      'Düşük korelasyonlu varlık sınıflarıyla volatilite kontrolü'
    ],
    chartData: [100, 115, 128, 136, 146, 154.2]
  },
  'kiymetli-madenler': {
    id: 'kiymetli-madenler',
    badge: 'Enflasyon Koruması',
    title: 'Kıymetli Madenler Danışmanlığı',
    shortDesc: 'Fiziki altın, gümüş, platin ve emtia bazlı borsa yatırım fonları ile alım gücünüzü küresel dalgalanmalara karşı koruyun.',
    fullDesc: 'Kıymetli Madenler Danışmanlığı, portföyünüzde güvenli liman varlıklarını kurumsal saklama güvencesi ve düşük makas aralıklarıyla konumlandırmanızı sağlar. Ons altın/gümüş rasyosu, merkez bankası rezerv alımları ve reel faiz analizleriyle alım-satım zamanlaması optimize edilir.',
    annualReturn: '%44,8',
    riskLevel: 'Düşük - Orta (3/7)',
    minInvest: '100.000 ₺',
    managementFee: 'Yıllık %0,95 Yönetim ve Saklama Ücreti',
    image: 'https://images.unsplash.com/photo-1610375461246-83df859d849d?auto=format&fit=crop&w=1200&q=80',
    features: [
      'Borsa İstanbul Kıymetli Madenler Piyasası doğrudan erişimi ve dar alım-satım makası',
      'Altın/Gümüş rasyosuna dayalı otomatik ağırlık kaydırma stratejisi',
      'Fiziki teslimat veya kaydi güvenli kasa saklama seçenekleri',
      'Küresel jeopolitik risk ve enflasyon hedge raporlaması'
    ],
    chartData: [100, 108, 118, 127, 137, 144.8]
  },
  'kurumsal-hazine': {
    id: 'kurumsal-hazine',
    badge: 'Kurumsal Çözümler',
    title: 'Kurumsal Hazine & Nakit Yönetimi',
    shortDesc: 'Şirketlerin atıl nakit akışlarını vade uyumuna göre değerlendiren, kur ve faiz riskini minimize eden hazine yönetimi.',
    fullDesc: 'Kurumsal Hazine & Nakit Yönetimi, orta ve büyük ölçekli işletmelerin işletme sermayesini vade yapısına uygun para piyasası fonları, özel sektör tahvilleri ve türev koruma (hedging) araçlarıyla değerlendirerek finansal gelirlerini artırır.',
    annualReturn: '%46,1',
    riskLevel: 'Muhafazakâr (2/7)',
    minInvest: '1.000.000 ₺',
    managementFee: 'Yıllık %0,75 Kurumsal Özel Tarife',
    image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=80',
    features: [
      'Günlük, haftalık ve aylık ödeme takvimine uyumlu likidite merdiveni',
      'İhracatçı ve ithalatçı firmalar için forward/opsiyon kur riski koruması',
      'Vergi avantajlı kurumsal yatırım fonu yapılandırması',
      'Yönetim kurullarına özel aylık hazine risk ve getiri sunumu'
    ],
    chartData: [100, 109, 118, 128, 138, 146.1]
  }
};

// 2. Default Announcements (At least 5 items, newest first)
const DEFAULT_ANNOUNCEMENTS = [
  {
    id: 'ann-1',
    title: '2026 Q4 Borsa Görünümü ve Sektörel Fırsat Raporu Yayımlandı',
    category: 'Piyasa Analizi',
    date: '2026-12-04',
    summary: 'Yılın son çeyreğinde BIST 100 değerlemeleri, bankacılık ve teknoloji sektörlerindeki iskonto oranları ile 2027 portföy projeksiyonlarımız.',
    content: 'doubleUp Araştırma & Analiz Birimi tarafından hazırlanan 2026 Q4 Borsa Görünümü Raporu yatırımcılarımızın erişimine açılmıştır. Dezenflasyon sürecinin hızlanmasıyla birlikte özellikle nakit akışı güçlü sanayi, yazılım ve seçici bankacılık hisselerinde orta-uzun vadeli cazip giriş seviyeleri oluşmuştur. Dengeli portföylerde hisse senedi ağırlığımızı %40 seviyesine yükseltirken, kıymetli madenler pozisyonumuzu %25 düzeyinde korumaktayız.',
    attachments: [
      { name: 'doubleUp_2026_Q4_Borsa_Gorunumu.pdf', type: 'pdf', size: '2.4 MB' }
    ]
  },
  {
    id: 'ann-2',
    title: 'Yeni Teknoloji ve Yapay Zeka Fonu (VTE) Halka Arzı Başladı',
    category: 'Yeni Fon / Halka Arz',
    date: '2026-11-28',
    summary: 'Yarı iletkenler, bulut bilişim ve yerli yapay zeka şirketlerine yatırım yapan VTE Fonu TEFAS üzerinden talep toplamaya başladı.',
    content: 'Küresel ve yerel teknoloji ekosisteminin büyüme potansiyelini yatırımcılarımızla buluşturan doubleUp Teknoloji ve Yapay Zeka Değişken Fonu (VTE), 28 Kasım 2026 itibarıyla TEFAS platformunda işlem görmeye başlamıştır. Fon portföyünün %65’i yapay zeka altyapısı ve siber güvenlik şirketlerinden, %35’i ise yüksek büyüme potansiyelli yerli yazılım şirketlerinden oluşmaktadır.',
    attachments: [
      { name: 'VTE_Fon_Izahnamesi_2026.pdf', type: 'pdf', size: '1.8 MB' },
      { name: 'Yatirimci_Bilgi_Formu.docx', type: 'doc', size: '640 KB' }
    ]
  },
  {
    id: 'ann-3',
    title: 'Merkez Bankası Faiz Kararı Sonrası Sabit Getirili Strateji Güncellemesi',
    category: 'Strateji Bülteni',
    date: '2026-11-19',
    summary: 'Para politikası kurulu kararları ışığında tahvil-bono ve para piyasası fonlarındaki vade uzatım stratejimiz.',
    content: 'TCMB Para Politikası Kurulu’nun son toplantısında verdiği mesajlar doğrultusunda, kısa vadeli para piyasası fonlarından orta vadeli devlet iç borçlanma senetleri (DİBS) ve özel sektör tahvillerine kademeli geçiş stratejimiz devreye alınmıştır. Bu hamle ile faiz indirim döngüsünde sermaye kazancı potansiyelinin portföylere yansıtılması hedeflenmektedir.',
    attachments: []
  },
  {
    id: 'ann-4',
    title: '2027 Küresel Altın ve Emtia Piyasaları Beklenti Bülteni',
    category: 'Kıymetli Madenler',
    date: '2026-11-10',
    summary: 'Merkez bankalarının rezerv çeşitlendirme politikaları ve ons altın/gümüş fiyat hedeflerine dair kapsamlı değerlendirme.',
    content: 'Gelişmekte olan ülke merkez bankalarının fiziki altın alımlarını sürdürmesi ve küresel reel faizlerdeki gerileme eğilimi, kıymetli madenleri 2027 yılında da stratejik bir portföy sigortası haline getirmektedir. Kıymetli Madenler Danışmanlığı birimimiz, portföylerde %20 altın ve %5 gümüş dağılımını önermektedir.',
    attachments: [
      { name: '2027_Emtia_Strateji_Ozeti.pdf', type: 'pdf', size: '1.5 MB' }
    ]
  },
  {
    id: 'ann-5',
    title: 'Bireysel Emeklilik (BES) %30 Devlet Katkısı Fon Değişikliği Rehberi',
    category: 'Emeklilik Planları',
    date: '2026-11-02',
    summary: 'Yıl bitmeden BES sözleşmenizdeki fon dağılımını güncelleyerek birikim getirinizi enflasyonun üzerine taşıyın.',
    content: 'Bireysel Emeklilik Sistemi katılımcıları yılda 12 kez fon dağılım değişikliği hakkına sahiptir. doubleUp Emeklilik Planları danışmanlarımız, yaş ve risk profilinize göre hazırlanmış 2026-2027 model BES fon sepetlerini ücretsiz olarak paylaşmaktadır.',
    attachments: []
  },
  {
    id: 'ann-6',
    title: 'Kurumsal Hazine Müşterileri İçin Likidite ve Kur Koruma Çözümleri',
    category: 'Kurumsal Duyuru',
    date: '2026-10-24',
    summary: '2027 bütçe planlaması yapan KOBİ ve büyük ölçekli işletmeler için özel türev ve nakit yönetimi paketleri.',
    content: 'Kurumsal Hazine birimimiz, dış ticaret hacmi yüksek şirketler için vadeli döviz kontratları ve yüksek getirili likit fon kombinasyonlarından oluşan yeni hazine danışmanlığı paketini devreye almıştır.',
    attachments: []
  }
];

function getAnnouncements() {
  try {
    const saved = localStorage.getItem(VE_STORAGE_KEY);
    if (!saved) {
      localStorage.setItem(VE_STORAGE_KEY, JSON.stringify(DEFAULT_ANNOUNCEMENTS));
      return [...DEFAULT_ANNOUNCEMENTS];
    }
    const parsed = JSON.parse(saved);
    return parsed.sort((a, b) => new Date(b.date) - new Date(a.date));
  } catch (e) {
    return [...DEFAULT_ANNOUNCEMENTS];
  }
}

function saveAnnouncements(list) {
  localStorage.setItem(VE_STORAGE_KEY, JSON.stringify(list));
}

function formatDateTR(dateStr) {
  if (!dateStr) return '';
  const months = ['Ocak', 'Şubat', 'Mart', 'Nisan', 'Mayıs', 'Haziran', 'Temmuz', 'Ağustos', 'Eylül', 'Ekim', 'Kasım', 'Aralık'];
  const parts = dateStr.split('-');
  if (parts.length !== 3) return dateStr;
  const y = parts[0];
  const m = parseInt(parts[1], 10) - 1;
  const d = parseInt(parts[2], 10);
  return `${d} ${months[m] || ''} ${y}`;
}

// 3. Shared Header & Footer Injector (Guarantees 100% Consistency Across All Pages)
function renderSharedChrome(activePage) {
  const headerEl = document.getElementById('ve-shared-header');
  if (headerEl) {
    headerEl.innerHTML = `
    <header class="ve-header" id="ve-sticky">
      <div class="container-fluid ve-nav-wrap">
        <div class="ve-logo">
          <a href="index.html" aria-label="doubleUp Ana Sayfa">
            <span class="ve-logo-icon">dU</span>
            <span class="ve-logo-text">double<strong>Up</strong></span>
          </a>
        </div>
        <nav class="ve-nav" aria-label="Ana Menü">
          <ul>
            <li><a href="index.html" class="${activePage === 'index' ? 'active' : ''}">Ana Sayfa</a></li>
            <li class="has-drop">
              <a href="hizmetler.html" class="${activePage === 'hizmetler' || activePage === 'urun' ? 'active' : ''}">Hizmetlerimiz <i class="fa fa-angle-down"></i></a>
              <ul class="ve-dropdown">
                <li><a href="hizmetler.html#hisse-fonlari">Hisse Senedi Fonları <i class="fa fa-angle-right"></i></a></li>
                <li><a href="hizmetler.html#emeklilik-planlari">Emeklilik Planları <i class="fa fa-angle-right"></i></a></li>
                <li><a href="hizmetler.html#kurumsal-hazine">Kurumsal Hazine <i class="fa fa-angle-right"></i></a></li>
                <li><a href="urun-detay.html?urun=bireysel-portfoy">Bireysel Portföy Yönetimi <i class="fa fa-angle-right"></i></a></li>
                <li><a href="urun-detay.html?urun=kiymetli-madenler">Kıymetli Madenler <i class="fa fa-angle-right"></i></a></li>
              </ul>
            </li>
            <li class="has-drop">
              <a href="birimlerimiz.html" class="${activePage === 'birimlerimiz' ? 'active' : ''}">Birimlerimiz <i class="fa fa-angle-down"></i></a>
              <ul class="ve-dropdown">
                <li><a href="birimlerimiz.html#arastirma-analiz">Araştırma &amp; Analiz <i class="fa fa-angle-right"></i></a></li>
                <li><a href="birimlerimiz.html#risk-yonetimi">Risk Yönetimi <i class="fa fa-angle-right"></i></a></li>
                <li><a href="birimlerimiz.html#yatirimci-iliskileri">Yatırımcı İlişkileri <i class="fa fa-angle-right"></i></a></li>
              </ul>
            </li>
            <li><a href="hakkimizda.html" class="${activePage === 'hakkimizda' ? 'active' : ''}">Hakkımızda</a></li>
            <li><a href="misyon-vizyon.html" class="${activePage === 'misyon' ? 'active' : ''}">Misyon-Vizyon</a></li>
            <li><a href="duyurular.html" class="${activePage === 'duyurular' ? 'active' : ''}">Duyurular</a></li>
            <li><a href="iletisim.html" class="${activePage === 'iletisim' ? 'active' : ''}">İletişim</a></li>
          </ul>
        </nav>
        <div class="ve-nav-cta">
          <a href="admin/admin-giris.html" class="ve-cta-btn"><i class="fa fa-lock"></i> Admin Paneli</a>
        </div>
        <button class="ve-toggler" id="ve-toggle" aria-label="Menüyü Aç/Kapat" aria-expanded="false">
          <span></span><span></span><span></span>
        </button>
      </div>
      <div class="ve-mobile-menu" id="ve-mobile-menu">
        <ul>
          <li><a href="index.html">Ana Sayfa</a></li>
          <li><a href="hizmetler.html"><strong>Hizmetlerimiz</strong></a>
            <ul class="ve-mobile-sub">
              <li><a href="hizmetler.html#hisse-fonlari">• Hisse Senedi Fonları</a></li>
              <li><a href="hizmetler.html#emeklilik-planlari">• Emeklilik Planları</a></li>
              <li><a href="hizmetler.html#kurumsal-hazine">• Kurumsal Hazine</a></li>
            </ul>
          </li>
          <li><a href="birimlerimiz.html"><strong>Birimlerimiz</strong></a>
            <ul class="ve-mobile-sub">
              <li><a href="birimlerimiz.html#arastirma-analiz">• Araştırma &amp; Analiz</a></li>
              <li><a href="birimlerimiz.html#risk-yonetimi">• Risk Yönetimi</a></li>
              <li><a href="birimlerimiz.html#yatirimci-iliskileri">• Yatırımcı İlişkileri</a></li>
            </ul>
          </li>
          <li><a href="hakkimizda.html">Hakkımızda</a></li>
          <li><a href="misyon-vizyon.html">Misyon-Vizyon</a></li>
          <li><a href="duyurular.html">Duyurular</a></li>
          <li><a href="iletisim.html">İletişim</a></li>
          <li><a href="admin/admin-giris.html" style="color:#d4a017;font-weight:700;"><i class="fa fa-lock"></i> Yönetim Paneli</a></li>
        </ul>
      </div>
    </header>`;
  }

  const footerEl = document.getElementById('ve-shared-footer');
  if (footerEl) {
    footerEl.innerHTML = `
    <footer class="ve-footer">
      <div class="container">
        <div class="row mb-50">
          <div class="col-12 col-lg-4 mb-4">
            <div class="ve-footer-brand">
              <a href="index.html" class="ve-footer-logo">
                <span class="ve-logo-icon">dU</span>
                <span class="ve-logo-text">double<strong>Up</strong></span>
              </a>
              <p>SPK lisanslı portföy yönetimi, algoritmik fon stratejileri ve kurumsal hazine danışmanlığında şeffaf, veri odaklı finansal çözüm ortağınız.</p>
              <div class="ve-social">
                <a href="https://linkedin.com" target="_blank" rel="noopener" aria-label="LinkedIn"><i class="fa fa-linkedin"></i></a>
                <a href="https://x.com" target="_blank" rel="noopener" aria-label="X Twitter"><i class="fa fa-twitter"></i></a>
                <a href="https://instagram.com" target="_blank" rel="noopener" aria-label="Instagram"><i class="fa fa-instagram"></i></a>
                <a href="https://youtube.com" target="_blank" rel="noopener" aria-label="YouTube"><i class="fa fa-youtube-play"></i></a>
              </div>
            </div>
          </div>
          <div class="col-6 col-md-4 col-lg-2 mb-4">
            <h5 class="ve-footer-title">Hizmetlerimiz</h5>
            <ul class="ve-footer-links">
              <li><a href="hizmetler.html#hisse-fonlari">Hisse Senedi Fonları</a></li>
              <li><a href="hizmetler.html#emeklilik-planlari">Emeklilik Planları</a></li>
              <li><a href="hizmetler.html#kurumsal-hazine">Kurumsal Hazine</a></li>
              <li><a href="urun-detay.html?urun=kiymetli-madenler">Kıymetli Madenler</a></li>
            </ul>
          </div>
          <div class="col-6 col-md-4 col-lg-3 mb-4">
            <h5 class="ve-footer-title">Kurumsal &amp; Birimler</h5>
            <ul class="ve-footer-links">
              <li><a href="hakkimizda.html">Hakkımızda</a></li>
              <li><a href="misyon-vizyon.html">Misyon &amp; Vizyon</a></li>
              <li><a href="birimlerimiz.html#arastirma-analiz">Araştırma &amp; Analiz</a></li>
              <li><a href="birimlerimiz.html#risk-yonetimi">Risk Yönetimi</a></li>
              <li><a href="duyurular.html">Duyurular &amp; Bültenler</a></li>
            </ul>
          </div>
          <div class="col-12 col-md-4 col-lg-3 mb-4">
            <h5 class="ve-footer-title">İletişim Bilgileri</h5>
            <ul class="ve-footer-contact">
              <li><i class="fa fa-map-marker"></i><span>Umuttepe Yerleşkesi, İzmit / Kocaeli Üniversitesi</span></li>
              <li><i class="fa fa-phone"></i><span>+90 (262) 303 10 00</span></li>
              <li><i class="fa fa-envelope"></i><span>bilgi@doubleup.com.tr</span></li>
              <li><i class="fa fa-clock-o"></i><span>Pzt - Cuma: 09:00 - 18:00</span></li>
            </ul>
          </div>
        </div>

        <div class="ve-designer-box">
          <div>
            <strong><i class="fa fa-code"></i> Web Tasarım &amp; Geliştirme:</strong>
            <span><strong>[Can Vural]</strong> — Bilişim Sistemleri &amp; Fintek Arayüz Geliştiricisi | Modern, erişilebilir ve kullanıcı odaklı web çözümleri.</span>
          </div>
          <div>
            <a href="admin/admin-giris.html" style="color:#10b981;font-weight:700;font-size:13px;text-decoration:none;"><i class="fa fa-shield"></i> Yönetici Girişi</a>
          </div>
        </div>
      </div>
      <div class="ve-footer-bottom">
        <div class="container ve-footer-bottom-inner">
          <p>&copy; 2026 doubleUp Portföy ve Yatırım Danışmanlığı A.Ş. Tüm hakları saklıdır.</p>
          <ul>
            <li><a href="hakkimizda.html">Yasal Uyarı &amp; SPK Bilgilendirme</a></li>
            <li><a href="iletisim.html">Şikayet &amp; Öneri</a></li>
          </ul>
        </div>
      </div>
    </footer>`;
  }

  // Mobile Menu Toggle & Sticky Scroll
  const toggleBtn = document.getElementById('ve-toggle');
  const mobileMenu = document.getElementById('ve-mobile-menu');
  if (toggleBtn && mobileMenu) {
    toggleBtn.addEventListener('click', () => {
      const isOpen = mobileMenu.classList.toggle('open');
      toggleBtn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    });
  }
  window.addEventListener('scroll', () => {
    const header = document.getElementById('ve-sticky');
    if (header) {
      header.classList.toggle('scrolled', window.scrollY > 40);
    }
  });
}

// 4. Announcement Modal Renderer (Shared on index.html & duyurular.html)
function openAnnouncementModal(annId) {
  const list = getAnnouncements();
  const item = list.find(x => x.id === annId);
  if (!item) return;

  let modal = document.getElementById('ve-ann-modal');
  if (!modal) {
    modal = document.createElement('div');
    modal.id = 've-ann-modal';
    modal.className = 've-modal-backdrop';
    modal.setAttribute('role', 'dialog');
    modal.setAttribute('aria-modal', 'true');
    document.body.appendChild(modal);
  }

  let filesHtml = '';
  if (item.attachments && item.attachments.length > 0) {
    const items = item.attachments.map(att => {
      let icon = 'fa-file-o';
      if (att.type === 'pdf' || att.name.toLowerCase().endsWith('.pdf')) icon = 'fa-file-pdf-o text-danger';
      else if (att.type === 'doc' || att.name.toLowerCase().match(/\.docx?$/)) icon = 'fa-file-word-o text-primary';
      else if (att.type === 'image' || att.dataUrl) icon = 'fa-file-image-o text-success';

      const imgPreview = att.dataUrl && att.dataUrl.startsWith('data:image')
        ? `<div class="mt-2"><img src="${att.dataUrl}" alt="${att.name}" style="max-height:180px;border-radius:8px;border:1px solid #e2e8f0;"></div>`
        : '';

      const downloadAttr = att.dataUrl
        ? `href="${att.dataUrl}" download="${att.name}"`
        : `href="javascript:void(0)" onclick="alert('Demo belge önizlemesi: ${att.name}')"`;

      return `
        <div class="ve-attachment-item flex-column align-items-stretch">
          <div class="d-flex align-items-center justify-content-between">
            <span><i class="fa ${icon} mr-2"></i> <strong>${att.name}</strong> <small class="text-muted">(${att.size || 'Ek Dosya'})</small></span>
            <a ${downloadAttr} class="btn btn-sm btn-outline-dark"><i class="fa fa-download"></i> İndir / Görüntüle</a>
          </div>
          ${imgPreview}
        </div>`;
    }).join('');

    filesHtml = `
      <div class="ve-attachment-list">
        <strong style="font-size:13px;text-transform:uppercase;color:#4a5568;"><i class="fa fa-paperclip"></i> Ekli Belgeler ve Görseller (${item.attachments.length})</strong>
        ${items}
      </div>`;
  }

  modal.innerHTML = `
    <div class="ve-modal-box">
      <div class="ve-modal-head">
        <div>
          <span class="ve-ann-badge ve-ann-badge-new">${item.category}</span>
          <span class="ml-2 text-muted" style="font-size:13px;"><i class="fa fa-calendar"></i> ${formatDateTR(item.date)}</span>
          <h4 style="font-weight:900;margin-top:8px;margin-bottom:0;">${item.title}</h4>
        </div>
        <button class="ve-modal-close" id="ve-close-modal-btn" aria-label="Pencereyi Kapat">&times;</button>
      </div>
      <div class="ve-modal-body">
        <p style="font-weight:600;color:#1a2f4b;">${item.summary || ''}</p>
        <p style="white-space:pre-line;">${item.content}</p>
        ${filesHtml}
      </div>
    </div>`;

  modal.classList.add('open');
  const closeBtn = document.getElementById('ve-close-modal-btn');
  closeBtn.focus();
  closeBtn.onclick = () => modal.classList.remove('open');
  modal.onclick = (e) => { if (e.target === modal) modal.classList.remove('open'); };
  document.onkeydown = (e) => { if (e.key === 'Escape') modal.classList.remove('open'); };
}

// 5. Homepage Initializer (Slider, Charts, Top 5+ Announcements)
function initHomePage() {
  // A. Product Slider
  const slides = document.querySelectorAll('.ve-slide-item');
  const dots = document.querySelectorAll('.ve-dot');
  let currentSlide = 0;
  let slideTimer = null;

  function showSlide(idx) {
    if (!slides.length) return;
    currentSlide = (idx + slides.length) % slides.length;
    slides.forEach((s, i) => s.classList.toggle('active', i === currentSlide));
    dots.forEach((d, i) => d.classList.toggle('active', i === currentSlide));
  }

  function startAutoSlide() {
    stopAutoSlide();
    slideTimer = setInterval(() => showSlide(currentSlide + 1), 5500);
  }
  function stopAutoSlide() {
    if (slideTimer) clearInterval(slideTimer);
  }

  if (slides.length) {
    const prevBtn = document.getElementById('ve-prev-slide');
    const nextBtn = document.getElementById('ve-next-slide');
    if (prevBtn) prevBtn.onclick = () => { showSlide(currentSlide - 1); startAutoSlide(); };
    if (nextBtn) nextBtn.onclick = () => { showSlide(currentSlide + 1); startAutoSlide(); };
    dots.forEach((dot, i) => {
      dot.onclick = () => { showSlide(i); startAutoSlide(); };
    });
    const sliderSection = document.querySelector('.ve-slider-hero');
    if (sliderSection) {
      sliderSection.addEventListener('mouseenter', stopAutoSlide);
      sliderSection.addEventListener('mouseleave', startAutoSlide);
    }
    startAutoSlide();
  }

  // B. Financial Charts (Chart.js)
  if (typeof Chart !== 'undefined') {
    const perfCtx = document.getElementById('vePerformanceChart');
    if (perfCtx) {
      const datasetsMap = {
        all: [
          { label: 'doubleUp Algoritmik Fon Sepeti (%)', data: [24.5, 38.2, 46.8, 51.4, 54.2], borderColor: '#d4a017', backgroundColor: 'rgba(212,160,23,0.12)', borderWidth: 3, tension: 0.35, fill: true },
          { label: 'Kıymetli Madenler Fonu (%)', data: [21.0, 32.5, 39.4, 42.1, 44.8], borderColor: '#10b981', backgroundColor: 'rgba(16,185,129,0.08)', borderWidth: 3, tension: 0.35, fill: false },
          { label: 'BIST 100 Endeksi (%)', data: [19.8, 29.0, 34.2, 37.5, 39.1], borderColor: '#1a2f4b', borderWidth: 2, borderDash: [6, 4], tension: 0.35, fill: false }
        ],
        q2026: [
          { label: 'doubleUp Fon Sepeti (2026 Çeyreklik %)', data: [11.4, 24.8, 39.5, 54.2], borderColor: '#d4a017', backgroundColor: 'rgba(212,160,23,0.16)', borderWidth: 3, tension: 0.35, fill: true },
          { label: 'BIST 100 Kümülatif (2026 %)', data: [8.2, 18.5, 29.0, 39.1], borderColor: '#10b981', borderWidth: 3, tension: 0.35, fill: false }
        ]
      };

      const perfChart = new Chart(perfCtx, {
        type: 'line',
        data: {
          labels: ['2022', '2023', '2024', '2025', '2026'],
          datasets: datasetsMap.all
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: { legend: { position: 'bottom' } },
          scales: { y: { beginAtZero: true, ticks: { callback: v => '%' + v } } }
        }
      });

      document.querySelectorAll('[data-perf-range]').forEach(btn => {
        btn.addEventListener('click', () => {
          document.querySelectorAll('[data-perf-range]').forEach(b => b.classList.remove('active'));
          btn.classList.add('active');
          const key = btn.getAttribute('data-perf-range');
          perfChart.data.labels = key === 'q2026' ? ['2026 Q1', '2026 Q2', '2026 Q3', '2026 Q4'] : ['2022', '2023', '2024', '2025', '2026'];
          perfChart.data.datasets = datasetsMap[key];
          perfChart.update();
        });
      });
    }

    const allocCtx = document.getElementById('veAllocationChart');
    if (allocCtx) {
      const profiles = {
        dengeli: [40, 25, 20, 15],
        muhafazakar: [15, 30, 25, 30],
        dinamik: [60, 20, 15, 5]
      };
      const allocChart = new Chart(allocCtx, {
        type: 'doughnut',
        data: {
          labels: ['Hisse Senedi Fonları', 'Altın & Kıymetli Madenler', 'Döviz & Eurobond', 'Para Piyasası & Likit'],
          datasets: [{
            data: profiles.dengeli,
            backgroundColor: ['#0d1b2a', '#d4a017', '#10b981', '#64748b'],
            borderWidth: 2,
            borderColor: '#ffffff'
          }]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          cutout: '64%',
          plugins: { legend: { position: 'bottom' } }
        }
      });

      document.querySelectorAll('[data-profile]').forEach(btn => {
        btn.addEventListener('click', () => {
          document.querySelectorAll('[data-profile]').forEach(b => b.classList.remove('active'));
          btn.classList.add('active');
          const p = btn.getAttribute('data-profile');
          allocChart.data.datasets[0].data = profiles[p];
          allocChart.update();
        });
      });
    }
  }

  // C. Render Top 5 Announcements on Homepage (Sıralama Destekli)
  const homeAnnContainer = document.getElementById('ve-home-announcements');
  const homeSortBtn = document.getElementById('ve-home-sort-btn');
  let homeSortAsc = false;

  function renderHomeAnnouncements() {
    if (!homeAnnContainer) return;
    const rawList = getAnnouncements();
    const list = [...rawList].sort((a, b) => {
      return homeSortAsc
        ? new Date(a.date) - new Date(b.date)
        : new Date(b.date) - new Date(a.date);
    }).slice(0, 5);

    homeAnnContainer.innerHTML = list.map((item, idx) => `
      <div class="ve-ann-card" role="button" tabindex="0" onclick="openAnnouncementModal('${item.id}')" onkeypress="if(event.key==='Enter')openAnnouncementModal('${item.id}')">
        <div>
          <span class="ve-ann-badge ${idx === 0 ? 've-ann-badge-new' : ''}">${item.category}</span>
          ${item.attachments && item.attachments.length ? `<span class="ve-ann-badge ml-1"><i class="fa fa-paperclip"></i> ${item.attachments.length} Ek</span>` : ''}
          <h5>${item.title}</h5>
          <p>${item.summary || item.content.substring(0, 145) + '...'}</p>
        </div>
        <div class="ve-ann-right">
          <span class="ve-ann-date"><i class="fa fa-calendar-o"></i> ${formatDateTR(item.date)}</span>
          <span class="ve-ann-action">Detayları Gör <i class="fa fa-arrow-right"></i></span>
        </div>
      </div>
    `).join('');
  }

  if (homeSortBtn) {
    homeSortBtn.addEventListener('click', () => {
      homeSortAsc = !homeSortAsc;
      homeSortBtn.innerHTML = homeSortAsc
        ? '<i class="fa fa-sort-amount-desc"></i> Yeniden Eskiye Sırala'
        : '<i class="fa fa-sort-amount-asc"></i> Eskiden Yeniye Sırala';
      renderHomeAnnouncements();
    });
  }

  renderHomeAnnouncements();
}
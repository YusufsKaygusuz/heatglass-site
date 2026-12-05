// Heatglass site: language, the temperature slider, links and motion.

// Sales and pricing. Pro is bought inside the app; the buy buttons stay disabled until sales open.
const CONFIG = {
  portalURL: "https://polar.sh/heatglass/portal",
  price: "$19.99",
  // Lansman fiyatı: Polar'daki "Launch" indirimi (5$) ile aynı; satın alma sunucusu bu indirimi uygular.
  // Uygulamadaki PolarConfig.launchPrice / launchUntil ile aynı tutulur. Tarih geçince site normal fiyata döner.
  // `ends`: the exact moment the discount ends in Polar (with time zone); the countdown runs to it.
  launch: { price: "$14.99", ends: "2026-12-31T23:59:59+03:00" },
  // Satış açık mı? Polar hesabı onaylanıp lisanslı sürüm (1.4) yayınlanana kadar false: düğmeler "Çok yakında" der.
  salesOpen: true,
};
const RELEASES_API = "https://api.github.com/repos/YusufsKaygusuz/Heatglass-releases/releases/latest";

const TR = {
  skip: "İçeriğe geç",
  navFeatures: "Özellikler", navNormal: "Normal mi?", navPricing: "Fiyat", navFaq: "SSS", navDownload: "İndir",
  heroTitle: "Mac'inin içindeki <span class=\"heat-text\">ısıyı</span> gör.",
  heroLead: "Heatglass Mac'indeki tüm sıcaklık sensörlerini okur ve içerideki parçaların canlı çizimine işler. Yalnızca okur. Hiçbir şeyi değiştirmez.",
  heroDownload: "Ücretsiz indir", heroPro: "Pro'yu al",
  dockBtn: "Mac için indir",
  heroMeta: "macOS 14 ve sonrası · Apple Silicon · Sürüm 1.0",
  stat1: "canlı sensör (M4 Pro MacBook Pro); çekirdekler uyudukça sayı değişir",
  stat2: "ölçüm aralığı, Heatglass ekrandayken; arka planda 4 sn",
  stat3: "canlı grafik: çekirdekler, çip, GPU ve batarya",
  stat4: "Mac'ine yazan komut: kodda hiç yok",
  whyTitle: "Neden Heatglass?",
  iTitle: "İndirme başladı", iLead: "Üç adımda Heatglass çalışır:", iClose: "Kapat",
  i1: "Uygulamalar'a sürükle", i1d: "İndirilenler'deki Heatglass disk görüntüsünü aç ve Heatglass'ı Uygulamalar klasörünün üzerine sürükle.",
  i2: "Aç", i2d: "Heatglass'ı Uygulamalar'dan aç. macOS internetten indirildiği için sorarsa <strong>Aç</strong>'a tıkla.",
  i3: "Menü çubuğuna bak", i3d: "Kısa tanıtımdan sonra en sıcak bölge saatin yanında durur. Tıkla, ana bölgeler ve fanlar açılsın.",
  iRetry: "İndirme başlamadı mı?", iRetryLink: "Yeniden dene", iHelp: "Destek",
  vCap: "30 saniyede Heatglass: bir M4 Pro MacBook Pro'dan gerçek ölçümler, hızlandırılmış.", vPause: "Videoyu durdur", vPlay: "Videoyu oynat",
  whyLead: "Çoğu sıcaklık uygulaması bir sayı listesi verir. Heatglass o sayıların ne anlama geldiğini gösterir.",
  w1: "Liste değil, harita", w1d: "Her sensör tam senin Mac'inin çizimine işlenir. Isının yalnızca kaç derece olduğunu değil, nerede olduğunu da görürsün.",
  w2: "Sayı değil, sebep", w2d: "Uygulamalar çipe bindirdikleri yüke göre sıralanır. Fanlar dönmeye başlayınca neyi kapatacağını bilirsin.",
  w3: "Baştan salt okunur", w3d: "Yönetici şifresi yok, yardımcı araç yok, fan denetimi yok. Mac'inde hiçbir şeyi değiştiremez.",
  f1Title: "Mac'in, içeriden çizilmiş.",
  f1Lead: "Her parça modelinde gerçekte durduğu yerde ve rengini çevresindeki sensörlerden alıyor. Burada dene: yükü kaydır; ısının yayıldığını, fanların hızlandığını ve her şeyin yeniden soğuduğunu izle.",
  f1a: "Fanlar, ısı borusu, çip, SSD, Wi-Fi ve batarya, tam senin modeline göre yerleştirilir.",
  f1b: "30° serinden 100° sıcağa renkler, doğrudan canlı ölçümlerden.",
  f1c: "MacBook Air ve Pro, iMac, Mac mini ve Mac Studio'nun her birinin kendi çizimi var.",
  f1d: "MacBook Air gibi fansız mı? Serin kalmak için macOS'un performansı kısıp kısmadığını gör.",
  simLoad: "Yük", simAuto: "Otomatik", simIdle: "Boşta", simWeb: "Gezinme", simExport: "Video dışa aktarma", simMax: "Tam yük",
  simNote: "Heatglass'ın kendi çizimi ve ısı ölçeğiyle bir simülasyon. Uygulamada her değer canlı bir ölçümdür.",
  f3Title: "Sen yokken ne olduğunu bil.",
  f3Lead: "Heatglass son 30 günün ısısını dakika dakika Mac'inde saklar. Her ısınmada ne zaman olduğunu, ne kadar sürdüğünü, kaç dereceye çıktığını ve hangi uygulamanın sebep olduğunu görürsün.",
  f3a: "Sebebi, en yüksek sıcaklığı, fan devri ve süresiyle her ısınma olayı.",
  f3d: "Son 24 saat, 7 gün ya da 30 gün; toplam fan ve yavaşlama süresiyle.",
  f3b: "macOS Mac'ini ısı yüzünden yavaşlatmaya başladığı anda, sebep olan uygulamayı söyleyen bir bildirim.",
  f3c: "Kayıtlar Mac'inden hiç çıkmaz ve 30 gün sonra silinir.",
  pr7: "30 günlük ısı geçmişi",
  f2Title: "Neyin ısıttığını bul.",
  f2Lead: "Heatglass her uygulamanın çipe bindirdiği yükü, yardımcı süreçleri dahil toplar ve sıralar. Fanlar dönmeye başladığında hangi uygulamayı kapatacağını bilirsin.",
  f2a: "Her uygulamanın işlemci ve ekran kartı kullanımı, süreç sayısıyla.",
  f2b: "macOS ayrı gösterilir; uygulamalarını sistemden ayırt edersin.",
  nChip: "Çip",
  nM3: "%4", nM2: "%6", nL: "%57", nA: "%88", nProc: "12 süreç", nScreen: "Ekran çizimi",
  // Hero çentiği: bu dilin pencere görselindeki değerlerle aynı.
  hT: "111°", hG: "75°", hS: "37°", hB: "30°", hR: "4600", hA: "%84", hM: "%5", hL: "%59",
  hP: "10 süreç", hN2: "Diğer sistem süreçleri", hN3: "Ekran çizimi", hM3: "%5",
  f4Title: "Canlı sıcaklık, tam çentikte.",
  f4Lead: "Çentiğin solunda en sıcak bölge, sağında Mac'ini en çok yoran uygulama durur. Üzerine gel, gerisi açılsın.",
  f4a: "Pro'yu alınca kendiliğinden açık gelir. İstersen Ayarlar'dan kapatırsın.",
  f4b: "Üzerine gelince ana bölgeler, fan devri ve en büyük yükler.",
  f4c: "Çentik yok mu? Ekranın üst ortasında durur.",
  nGpu: "Ekran kartı",
  nBattery: "Batarya",
  nRpm: "dev/dk",
  nHeat: "Isıyı kim yapıyor?",
  nLoad: "Çip yükü",
  n100: "%100", macMenu: "<span>Dosya</span><span>Düzen</span><span>Görüntü</span><span>Pencere</span><span>Yardım</span>",
  nSystem: "Diğer sistem süreçleri",
  pr10: "Çentik göstergesi",
  bentoTitle: "Sensörlerin bildiği her şey.",
  bentoLead: "Pencerede, menü çubuğunda, masaüstünde ve gerektiğinde bir bildirimde.",
  bSensors: "Tüm sensörler, canlı", bSensorsD: "Bölgeye göre gruplu ya da sıcaklığa göre sıralı; her birinin şu anki, en düşük ve en yüksek değeri. °C ya da °F.",
  bMenu: "Menü çubuğunda", bMenuD: "Saatin yanında senin seçtiğin tek bir sayı: en sıcak bölge, performans çekirdekleri, GPU ya da fan hızı. Tıkla, ana bölgeler ve fanlar önünde. İstemezsen kapat.",
  bBattery: "Batarya sağlığı", bBatteryD: "Döngü sayısı, kapasite, voltaj, güç akışı, ömür boyu sıcaklıklar ve her hücre; macOS'tan ve batarya denetleyicisinden.",
  bWidget: "Masaüstünde", bWidgetD: "En sıcak bölge ve ısıl durum, iki boyda; pencere kapalıyken bile.",
  bAlert: "Isınma bildirimleri", bAlertD: "macOS Mac'ini yavaşlatmaya başladığında, ısıl durum ciddileştiğinde ya da en sıcak bölge senin seçtiğin sınırı (80°–110°) geçtiğinde bildirim.",
  bBag: "Çanta alarmı",
  bBagD: "Kapağı kapattın ama Mac uyumadı ve ısınıyor mu? Haberin olur; kapağı açınca da özetini görürsün.",
  nBagTitle: "Kapak kapalı ama Mac'in uyumadı",
  nBagBody: "Isınıyor: 68°. En büyük yük: Python. Çantadaysa çıkar ve uyut.",
  bBatHeat: "Batarya ısı raporu",
  bBatHeatD: "Bataryanın 30 günde ne kadar süre 35° ve 40° üstünde kaldığı, bunun ne kadarının şarjdayken geçtiği ve onu hangi uygulamanın ısıttığı.",
  pr8: "Çanta alarmı",
  pr9: "Batarya ısı raporu",
  now: "şimdi", nTitle: "Mac'in ısınıyor",
  nBody: "Isıl durum: Ciddi. macOS performansı düşürebilir; ağır işleri bir süre azaltmak iyi olur.",
  normalTitle: "Bu sıcaklık normal mi?",
  normalLead: "Gördüğün sayıya kaydır. Heatglass'ın kendi ölçeği ne anlama geldiğini söyler.",
  sliderLabel: "En sıcak bölge", zIdle: "Boşta", zEveryday: "Günlük", zHeavy: "Ağır yük",
  sTitle: "Kodun en derinine kadar salt okunur.",
  sLead: "Heatglass Mac'inin sistem denetleyicisiyle üç okuma komutuyla konuşur. Yazma komutu kazara eksik değil: hiç yazılmadı.",
  p1: "Yönetici şifresi yok", p1d: "Senin yetkinle çalışır. Yardımcı araç yok, root yok.",
  p2: "İzleme yok", p2d: "Analitik yok, hesap yok. Ölçümler Mac'inde kalır.",
  p3: "Fan denetimi yok", p3d: "Fan devirleri ve sınırlar macOS'ta kalır.",
  p4: "Sürpriz yok", p4d: "Girişte yalnızca sen açarsan başlar.",
  codeCap: "Heatglass'ın sensör modülünden. Yazma komutu olmadığı için kod Mac'inden hiçbir şeyi değiştirmesini isteyemez.",
  priceTitle: "Kullanması ücretsiz. Gerekirse Pro.",
  priceLead: "Abonelik yok. Bir kez öde, senin olsun.",
  freeName: "Ücretsiz", freeFor: "İçeride ne olduğunu gör.",
  fr1: "İç görünüm ısı haritası", fr2: "Tüm sensörler, canlı", fr3: "Batarya sağlığı", fr4: "Son beş dakikanın grafiği", fr5: "Menü çubuğunda değer", fr6: "Uygulama içinden tek tıkla güncelleme",
  freeBtn: "İndir",
  proFor: "Buna neyin yol açtığını bil.", once: "tek seferlik",
  pr1: "Ücretsizdeki her şey", pr2: "Uygulama bazında ısı kaynakları", pr3: "Isınma ve yavaşlama bildirimleri", pr4: "Masaüstü araç takımı", pr5: "Anahtarsız: Mac'inde kendiliğinden açılır", pr6: "Güncellemeler dahil",
  proLegal: "Pro ödeme anında açılır; bu yüzden iade yapılmaz. <a href=\"/legal.html#refunds\">Şartlar ve iade</a>",
  proBtn: "Uygulamada satın al", proNote: "Pro, Heatglass'ın içinden alınır (Ayarlar → Heatglass Pro) ve o Mac'te kendiliğinden açılır. Abonelik yok; Polar ile güvenli ödeme, geçerli yerlerde vergi dahil.",
  faqTitle: "Sorular ve cevaplar.",
  q1: "Mac'imin sıcaklığını nasıl öğrenirim?",
  a1: "Heatglass'ı açın. En sıcak bölge menü çubuğunda saatin yanında görünür; pencerede tüm sensörler, fanlar ve batarya, Mac'inizin içinin çizimi üzerinde canlı olarak yer alır. Ücretsiz.",
  q2: "Hangi Mac'lerde çalışır?",
  a2: "macOS 14 Sonoma veya sonrası yüklü Apple Silicon Mac'lerde (M1 ve sonrası). Intel Mac'ler desteklenmiyor. Uygulama Türkçe, İngilizce, Almanca, Fransızca ve İspanyolca; açık ya da koyu görünümde.",
  q3: "Fanlarımı değiştirebilir ya da Mac'ime zarar verebilir mi?",
  a3: "Hayır. Heatglass yalnızca sensörleri okur. Fan devrini ya da sınırları ayarlayamaz; macOS da normal uygulamaların böyle isteklerini zaten reddeder.",
  q4: "İnternete ne gönderir?",
  a4: "Açılışta ve günde bir kez GitHub'a yeni sürüm olup olmadığını sorar (kapatabilirsin) ve yalnızca sen Güncelle'ye basınca indirir. Pro'da lisansını açılışta ve günde bir kez doğrular; yalnızca lisans kaydını ve Mac'in için bir kodu (seri numarası değil, geri çevrilemeyen bir özet) gönderir. Bu site ziyaretleri çerezsiz Cloudflare Web Analytics ile sayar; kişisel veri toplanmaz.",
  q5: "Pro'yu nasıl alırım?",
  a5: "Heatglass'ta Ayarlar → Heatglass Pro'yu aç ve Pro'yu satın al'a tıkla. Polar'ın sayfasında öde; ödeme bitince Pro o Mac'te kendiliğinden açılır. Kopyalanacak bir anahtar yok.",
  q6: "Yeni Mac aldım. Pro'yu taşıyabilir miyim?",
  a6: "Evet, kendin. Yeni Mac'te Ayarlar → Heatglass Pro'da \"Başka bir Mac'ten taşı\"yı seç ve lisans anahtarını yapıştır; anahtar eski Mac'te Ayarlar → Heatglass Pro'da yazıyor. Pro ardından eski Mac'te kapanır. Aynı Mac'e macOS'u yeniden kurarsan buna gerek yok; Pro kendiliğinden geri gelir.",
  q7: "Ödemeyi kim alıyor?",
  a7: "Satıcı sıfatıyla Polar. Kartı işler, ülkene uygun vergiyi ekler ve faturayı gönderir.",
  heroKicker: "Mac sıcaklık göstergesi",
  q9: "MacBook'um neden ısınıyor?",
  a9: "Çoğu zaman tek bir uygulama çipi meşgul tutar: bir tarayıcı sekmesi, bir eşitleme, bir dışa aktarma. Heatglass Pro uygulamaları yükteki paylarına göre sıralar; nedeni bir bakışta görürsünüz. Apple Silicon'da ılıklık tek başına normaldir; yukarıdaki ölçek neyin olağan olduğunu gösterir.",
  altWindow: "Heatglass penceresi: bir MacBook Pro'nun içinin sıcaklığa göre renklenmiş çizimi; yanında ısıyı yapan uygulamalar, fanlar ve batarya.",
  altInside: "Heatglass'ın iç görünümü: yük altında bir MacBook Pro; iki fan da dönüyor, çip 113°.",
  altHeat: "Heatglass'ın ısı kaynakları sayfası: işlemci ve ekran kartı yükü, en çok yük getiren uygulama ve her uygulamanın işlemci ve ekran kartı kullanımı.",
  altHistory: "Heatglass'ın ısı geçmişi sayfası: en yüksek 117°, 15 ısınma olayı, fanlar 1 sa 32 dk döndü, sıcaklığa göre renklenmiş 24 saatlik grafik ve son olaylar nedenleriyle.",
  altSensors: "Heatglass'ın sensörler sayfası: güç regülatörü sensörlerinin anlık, en düşük ve en yüksek değerleri.",
  altMenubar: "Heatglass'ın menü çubuğu paneli: en sıcak bölge, ana bölgeler ve iki fan.",
  altBattery: "Heatglass'ın batarya sayfası: şarj, maksimum kapasite, döngü sayısı, kapasite ve güç ayrıntıları.",
  altWidgetS: "Performans çekirdekleri için 113° gösteren küçük Heatglass araç takımı.",
  altWidgetM: "En sıcak bölge ve sonraki dört bölgeyle orta boy Heatglass araç takımı.",
  altBatHeat: "Heatglass'ın batarya ısı raporu, bu Mac'ten: 30 günde 35° ve 40° üstünde 0 dk, en yüksek 31°.",
  q8: "Bir sorun var. Nereye yazayım?",
  a8: "Destek sayfasına bak ya da support@heatglass.app adresine yaz.",
  finalTitle: "Mac'inin içine bak.", finalLead: "İndirmesi ücretsiz. Saniyeler içinde hazır.",
  fDownload: "İndir", fPortal: "Lisansı yönet", fSupport: "Destek", fPrivacy: "Gizlilik", fTerms: "Şartlar",
  fNote: "Ödemeler satıcı sıfatıyla Polar tarafından alınır.",
};

// Heatglass's heat scale (HeatPalette.swift).
const STOPS = [[30, .22, .54, .87], [45, .11, .62, .46], [60, .94, .75, .20], [75, .94, .48, .16], [88, .89, .27, .25], [100, .62, .10, .25]];
function heatRGB(t) {
  if (t <= STOPS[0][0]) return STOPS[0].slice(1);
  for (let i = 1; i < STOPS.length; i++) {
    if (t <= STOPS[i][0]) {
      const a = STOPS[i - 1], b = STOPS[i], f = (t - a[0]) / (b[0] - a[0]);
      return [1, 2, 3].map(k => a[k] + (b[k] - a[k]) * f);
    }
  }
  return STOPS[STOPS.length - 1].slice(1);
}
const rgb = (c, a = 1) => `rgba(${c.map(v => Math.round(v * 255)).join(",")},${a})`;

// The normal ranges Heatglass shows on its overview page.
function verdictIndex(t) { return t < 35 ? 0 : t <= 50 ? 1 : t <= 70 ? 2 : t < 80 ? 3 : t <= 100 ? 4 : 5; }
function verdict(t, lang) {
  const other = window.HEATGLASS_I18N?.[lang]?.verdicts;
  if (other) return other[verdictIndex(t)];
  const tr = lang === "tr";
  if (t < 35) return tr ? ["Serin", "Boştakinden serin. Mac'in dinleniyor ya da yeni uyandı."] : ["Cool", "Cooler than idle. Your Mac is resting or has just woken up."];
  if (t <= 50) return tr ? ["Boşta", "Apple Silicon bir Mac hiçbir şey yapmazken 35° ile 50° arasında durur."] : ["Idle", "An Apple silicon Mac sits between 35° and 50° when it has nothing to do."];
  if (t <= 70) return tr ? ["Günlük kullanım", "Gezinme, e-posta ve video Mac'i 45° ile 70° arasında tutar. Yapacak bir şey yok."] : ["Everyday use", "Browsing, mail and video keep an Apple silicon Mac between 45° and 70°. Nothing to do."];
  if (t < 80) return tr ? ["Ilık", "Günlük kullanım ile ağır yük arası. Derleme ya da dışa aktarma sırasında olağan."] : ["Warm", "Between everyday use and heavy load. Usual while compiling or exporting."];
  if (t <= 100) return tr ? ["Ağır yük", "Çekirdeklerde 80° ile 100° normaldir. Gerekirse macOS hızı kendisi düşürür."] : ["Heavy load", "80° to 100° is normal on the cores. macOS slows things down by itself if it must."];
  return tr ? ["Sıcak", "Heatglass Pro burada sana haber verir (varsayılan sınır 100°)."] : ["Hot", "Heatglass Pro would alert you here (the default limit is 100°)."];
}
function zones(t) {
  return { idle: t >= 35 && t <= 50, everyday: t >= 45 && t <= 70, heavy: t >= 80 && t <= 100 };
}

const HANDHELD = /iPhone|iPad|iPod|Android/i.test(navigator.userAgent) || (/Mac/.test(navigator.platform) && navigator.maxTouchPoints > 1);

const store = (() => { try { return window.localStorage; } catch { return null; } })();
const LANGS = ["en", "tr", "de", "fr", "es"];
function detectLang() {
  for (const l of navigator.languages || [navigator.language || "en"]) {
    const code = l.toLowerCase().slice(0, 2);
    if (LANGS.includes(code)) return code;
  }
  return "en";
}
// Each language has its own page (/, /tr/, /de/, /fr/, /es/), built by scripts/build-site.py, so search engines
// index every language. The page's language comes from <html data-lang>. Without it (the unbuilt source page)
// the language is picked here, as before.
const PAGE_LANG = LANGS.includes(document.documentElement.dataset.lang) ? document.documentElement.dataset.lang : null;
const stored = LANGS.includes(store?.getItem("lang")) ? store.getItem("lang") : null;
const pageURL = l => (l === "en" ? "/" : `/${l}/`);
// A first visit to the English home page goes to the visitor's own language (search engines crawl in English
// and stay). A language the visitor picked is kept.
if (PAGE_LANG === "en" && location.pathname === "/" && !stored && detectLang() !== "en") {
  location.replace(pageURL(detectLang()) + location.search + location.hash);
}
let lang = PAGE_LANG || stored || detectLang();
const TITLES = { en: "Heatglass — See the heat inside your Mac", tr: "Heatglass — Mac'inin içindeki ısıyı gör" };
const EN = {};
document.querySelectorAll("[data-i18n]").forEach(el => { EN[el.dataset.i18n] ??= el.textContent; });
document.querySelectorAll("[data-i18n-html]").forEach(el => { EN[el.dataset.i18nHtml] ??= el.innerHTML; });
document.querySelectorAll("[data-i18n-alt]").forEach(el => { EN[el.dataset.i18nAlt] ??= el.alt; });

function applyLang() {
  const dict = lang === "en" ? EN : lang === "tr" ? TR : { ...EN, ...window.HEATGLASS_I18N?.[lang] };
  document.documentElement.lang = lang;
  document.querySelectorAll("[data-i18n]").forEach(el => { const v = dict[el.dataset.i18n]; if (v != null) el.textContent = v; });
  document.querySelectorAll("[data-i18n-html]").forEach(el => { const v = dict[el.dataset.i18nHtml]; if (v != null) el.innerHTML = v; });
  document.querySelectorAll("[data-img]").forEach(img => {
    // srcset'teki küçük sürümler de (…-800.webp) aynı dile geçer; tarayıcı ekrana uygun olanı seçer.
    if (img.srcset) img.srcset = img.srcset.replace(/-(en|tr|de|fr|es)(?=[-.])/g, `-${lang}`);
    img.src = `/img/${img.dataset.img}-${lang}.webp`;
  });
  document.querySelectorAll("[data-i18n-alt]").forEach(img => { const v = dict[img.dataset.i18nAlt]; if (v != null) img.alt = v; });
  document.querySelector("[data-lang-select]").value = lang;
  if (!PAGE_LANG) document.title = TITLES[lang] || dict.docTitle || TITLES.en;
  // The date in the hero's menu bar, in macOS order.
  const day = document.querySelector("[data-date]"), now = new Date(), part = o => now.toLocaleDateString(lang, o);
  if (day) day.textContent = lang === "tr" ? `${part({ day: "numeric", month: "short" })} ${part({ weekday: "short" })}`
    : part({ weekday: "short", day: "numeric", month: "short" }).replaceAll(",", "");
  updateTemp();
  renderPrice();
  renderVersion();
  renderHandheld();
  window.HeatglassInside?.setLang(lang);
}
document.querySelector("[data-lang-select]").addEventListener("change", e => {
  lang = LANGS.includes(e.target.value) ? e.target.value : "en";
  store?.setItem("lang", lang);
  if (PAGE_LANG) location.href = pageURL(lang) + location.hash;
  else applyLang();
});

// Temperature slider
const range = document.querySelector("[data-temp]");
const card = document.querySelector(".normal-card");
function updateTemp() {
  const t = Number(range.value);
  const c = heatRGB(t);
  document.querySelector("[data-temp-num]").textContent = String(t);
  card.style.setProperty("--temp", rgb(c));
  card.style.setProperty("--glow", rgb(c, 0.45));
  const [title, text] = verdict(t, lang);
  document.querySelector("[data-verdict-title]").textContent = title;
  document.querySelector("[data-verdict]").textContent = text;
  const z = zones(t);
  document.querySelectorAll("[data-zone]").forEach(el => el.classList.toggle("is-on", z[el.dataset.zone]));
  range.setAttribute("aria-valuetext", `${t}°C, ${title}`);
}
range.addEventListener("input", updateTemp);

// Price, with the launch discount while it lasts, and a live countdown to its end.
const LAUNCH_TEXT = {
  en: { label: "Launch price ends in", units: ["d", "h", "m", "s"] },
  tr: { label: "Lansman fiyatının bitmesine", units: ["gün", "sa", "dk", "sn"] },
  de: { label: "Einführungspreis endet in", units: ["T", "Std", "Min", "Sek"] },
  fr: { label: "Le prix de lancement se termine dans", units: ["j", "h", "min", "s"] },
  es: { label: "El precio de lanzamiento termina en", units: ["d", "h", "min", "s"] },
};
const launchEnd = () => (CONFIG.launch?.price && CONFIG.launch.ends ? new Date(CONFIG.launch.ends) : null);
function launchActive() {
  const end = launchEnd();
  return !!end && Date.now() < end.getTime();
}
const SOON_TEXT = { en: "Coming soon", tr: "Çok yakında", de: "Bald verfügbar", fr: "Bientôt disponible", es: "Muy pronto" };
function renderPrice() {
  if (!CONFIG.salesOpen) {
    document.querySelectorAll("[data-buy]").forEach(a => { a.textContent = SOON_TEXT[lang] || SOON_TEXT.en; });
  }
  const on = launchActive();
  const now = on ? CONFIG.launch.price : CONFIG.price;
  document.querySelectorAll("[data-price]").forEach(el => {
    el.innerHTML = on ? `<s class="was">${CONFIG.price}</s> ${now}` : CONFIG.price;
  });
  document.querySelectorAll("[data-launch]").forEach(el => {
    el.hidden = !on;
    if (!on) return;
    const t = LAUNCH_TEXT[lang] || LAUNCH_TEXT.en;
    el.innerHTML = `<span class="launch-label">${t.label}</span><span class="countdown" role="timer" aria-live="off">${
      t.units.map((u, i) => `<span class="cd"><b data-cd="${i}">00</b><i>${u}</i></span>`).join("")}</span>`;
  });
  // Bottom bar: a compact countdown next to the Pro price while the launch price lasts.
  document.querySelectorAll("[data-dock-timer]").forEach(el => {
    el.hidden = !on;
    if (!on) return;
    const t = LAUNCH_TEXT[lang] || LAUNCH_TEXT.en;
    el.innerHTML = t.units.map((u, i) => `<span class="cd cd-sm"><b data-cd="${i}">00</b><i>${u}</i></span>`).join("");
  });
  tickCountdown();
}
function tickCountdown() {
  const end = launchEnd();
  if (!end) return;
  const left = Math.max(0, end.getTime() - Date.now());
  if (left === 0) { clearInterval(countdownTimer); countdownTimer = null; renderPrice(); return; }
  const s = Math.floor(left / 1000);
  const parts = [Math.floor(s / 86400), Math.floor(s / 3600) % 24, Math.floor(s / 60) % 60, s % 60];
  document.querySelectorAll("[data-cd]").forEach(el => {
    const i = Number(el.dataset.cd);
    el.textContent = i === 0 ? String(parts[0]) : String(parts[i]).padStart(2, "0");
  });
}
let countdownTimer = launchActive() ? setInterval(tickCountdown, 1000) : null;

// The version in the hero follows the latest release.
let latestVersion = null;
function renderVersion() {
  const el = document.querySelector('[data-i18n="heroMeta"]');
  if (el && latestVersion) el.textContent = el.textContent.replace(/\d+(\.\d+)+\s*$/, latestVersion);
}

// Links
// Pro is bought inside the app (so it binds to that Mac); the site's button downloads Heatglass.
document.querySelectorAll("[data-buy]").forEach(a => {
  if (!CONFIG.salesOpen) { a.setAttribute("aria-disabled", "true"); a.addEventListener("click", e => e.preventDefault()); }
});
document.querySelectorAll("[data-portal]").forEach(a => { if (CONFIG.portalURL) a.href = CONFIG.portalURL; else a.hidden = true; });
fetch(RELEASES_API).then(r => r.ok ? r.json() : null).then(release => {
  // Installer disk image; older releases only had a .zip.
  const file = release?.assets?.find(a => a.name.endsWith(".dmg")) || release?.assets?.find(a => a.name.endsWith(".zip"));
  if (file) document.querySelectorAll("[data-download]").forEach(a => { a.href = file.browser_download_url; });
  const tag = release?.tag_name?.replace(/^v/, "").replace(/\.0$/, "");
  if (tag) { latestVersion = tag; renderVersion(); }
}).catch(() => {});

// On a phone or tablet a Mac disk image is useless: the download buttons share the page's link instead
// (AirDrop, Mail, Notes…), so it can be opened on the Mac. iPadOS calls itself a Mac but has a touch screen.
const SEND_TEXT = {
  en: ["Send to my Mac", "Link copied"], tr: ["Mac'ime gönder", "Bağlantı kopyalandı"],
  de: ["An meinen Mac senden", "Link kopiert"], fr: ["Envoyer sur mon Mac", "Lien copié"],
  es: ["Enviar a mi Mac", "Enlace copiado"],
};
function setSendText(a, i) { (a.querySelector("[data-i18n]") || a).textContent = (SEND_TEXT[lang] || SEND_TEXT.en)[i]; }
function renderHandheld() {
  if (!HANDHELD) return;
  document.documentElement.classList.add("is-handheld");
  document.querySelectorAll("[data-download]").forEach(a => setSendText(a, 0));
}
if (HANDHELD) document.querySelectorAll("[data-download]").forEach(a => a.addEventListener("click", async e => {
  e.preventDefault();
  const url = new URL(pageURL(lang), "https://heatglass.app").href;
  if (navigator.share) {
    try { await navigator.share({ title: "Heatglass", url }); return; }
    catch (error) { if (error.name === "AbortError") return; }
  }
  try {
    await navigator.clipboard.writeText(url);
    setSendText(a, 1);
    setTimeout(() => setSendText(a, 0), 2500);
  } catch { location.href = `mailto:?subject=Heatglass&body=${encodeURIComponent(url)}`; }
}));

// After a download starts on a Mac, show the three install steps. Only for the disk image itself: the fallback link
// (before the release is known) opens GitHub's page instead, so there is nothing to explain yet.
(() => {
  const dialog = document.querySelector("[data-install]");
  if (!dialog || HANDHELD || typeof dialog.showModal !== "function") return;
  const retry = dialog.querySelector("[data-download-retry]");
  document.querySelectorAll("[data-download]").forEach(a => a.addEventListener("click", () => {
    if (!/\.(dmg|zip)$/i.test(a.href)) return;
    retry.href = a.href;
    setTimeout(() => { if (!dialog.open) dialog.showModal(); }, 250);
  }));
  dialog.addEventListener("click", e => { if (e.target === dialog) dialog.close(); });
})();

// Menu bar clock in the hero shows the visitor's own time.
const clock = document.querySelector("[data-clock]");
if (clock) clock.textContent = new Date().toLocaleTimeString(undefined, { hour: "2-digit", minute: "2-digit" });

// Sticky nav gets its glass once the page scrolls.
const nav = document.querySelector("[data-nav]");
const onScroll = () => nav.classList.toggle("is-stuck", window.scrollY > 8);
window.addEventListener("scroll", onScroll, { passive: true });
onScroll();

// Spotlight on the bento cards.
document.querySelectorAll("[data-spot]").forEach(el => el.addEventListener("pointermove", e => {
  const r = el.getBoundingClientRect();
  el.style.setProperty("--mx", `${e.clientX - r.left}px`);
  el.style.setProperty("--my", `${e.clientY - r.top}px`);
}));

// Entrances: in reading order, once.
document.querySelectorAll(".stats, .bento, .faq-grid, .plans, .hero-copy").forEach(group => {
  group.querySelectorAll(":scope > .reveal").forEach((el, i) => el.style.setProperty("--d", `${i * 80}ms`));
});
const io = new IntersectionObserver(entries => entries.forEach(e => {
  if (e.isIntersecting) { e.target.classList.add("is-in"); io.unobserve(e.target); }
}), { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
document.querySelectorAll(".reveal, .rise-in").forEach(el => io.observe(el));

applyLang();

// Hero tour: the cursor opens the notch, then walks through the app page by page. On small screens the camera moves
// closer, so what it points at stays readable. Coordinates are in app widths (the window is 1 wide).
(() => {
  const mac = document.querySelector("[data-tour]");
  if (!mac) return;
  const screen = mac.querySelector(".mac-screen"), app = mac.querySelector("[data-tour-app]");
  const cursor = mac.querySelector("[data-tour-cursor]"), notch = mac.querySelector("[data-tour-notch]");
  const link = document.querySelector("[data-tour-link]"), label = document.querySelector("[data-tour-label]");
  const tag = document.querySelector("[data-tour-tag]"), dots = document.querySelector("[data-tour-dots]");
  const calm = matchMedia("(prefers-reduced-motion: reduce)");
  const HOME = { wide: [-0.02, -0.022, 1.04], narrow: [0.232, 0.12, 0.5] };
  // nav: the page's row in the sidebar. wide/narrow: [view x, y, width, cursor x, y] one after another.
  const STEPS = [
    { key: "pr10", pro: true, href: "#notch" },
    { page: "heat", key: "pr2", pro: true, href: "#sources", nav: 0.172,
      wide: [[0.2, 0.02, 0.81, 0.33, 0.305], [0.2, 0.02, 0.81, 0.72, 0.305]],
      narrow: [[0.232, 0.1, 0.5, 0.33, 0.305], [0.5, 0.1, 0.5, 0.72, 0.305]] },
    { page: "history", key: "pr7", pro: true, href: "#history", nav: 0.2,
      wide: [[0.2, 0.2, 0.81, 0.885, 0.36], [0.2, 0.2, 0.81, 0.45, 0.555]],
      narrow: [[0.5, 0.12, 0.5, 0.885, 0.36], [0.232, 0.33, 0.5, 0.45, 0.555]] },
    { page: "sensors", key: "fr2", href: "#everything", nav: 0.228,
      wide: [[0.2, 0.035, 0.81, 0.48, 0.4], [0.2, 0.2, 0.81, 0.5, 0.52]],
      narrow: [[0.232, 0.12, 0.5, 0.5, 0.36], [0.232, 0.3, 0.5, 0.48, 0.52]] },
    { page: "battery", key: "fr3", href: "#everything", nav: 0.257,
      wide: [[0.2, 0.025, 0.81, 0.53, 0.165], [0.2, 0.175, 0.81, 0.4, 0.365]],
      narrow: [[0.232, 0.075, 0.5, 0.36, 0.165], [0.5, 0.075, 0.5, 0.83, 0.165]] },
    { page: "window", key: "fr1", href: "#features", nav: 0.111,
      wide: [[...HOME.wide, 0.47, 0.27], [...HOME.wide, 0.84, 0.21]],
      narrow: [[...HOME.narrow, 0.47, 0.27], [0.5, 0.1, 0.5, 0.85, 0.21]] },
  ];
  const HEIGHT = { window: 0.623, heat: 0.623 };   // the rest are 0.695 tall (or taller and cut there)
  const shots = { window: app.querySelector(".shot") };
  const narrow = () => screen.clientWidth < 480;
  const pause = ms => new Promise(r => setTimeout(r, ms));
  let run = 0, page = "window", visible = false, step = 0;

  const text = key => (lang === "tr" ? TR : { ...EN, ...window.HEATGLASS_I18N?.[lang] })[key] ?? EN[key];
  function look([x, y, w], at) {
    // Never look past the bottom of the page.
    const room = (screen.clientHeight - app.parentElement.offsetTop) / screen.clientWidth * w;
    y = Math.min(y, Math.max(-0.022, (HEIGHT[at] || 0.695) - room + (at === "window" ? 0.012 : 0.02)));
    for (const [k, v] of [["--x", x], ["--y", y], ["--w", w]]) screen.style.setProperty(k, v);
  }
  function point(x, y) { cursor.classList.remove("at-notch"); screen.style.setProperty("--px", x); screen.style.setProperty("--py", y); }
  function show(name) {
    page = name;
    for (const [k, img] of Object.entries(shots)) img.classList.toggle("is-on", k === name);
  }
  function caption(i) {
    step = i;
    const s = STEPS[i];
    label.dataset.i18n = s.key; label.textContent = text(s.key);
    tag.hidden = !s.pro; link.setAttribute("href", s.href);
    [...dots.children].forEach((b, n) => b.setAttribute("aria-current", n === i));
  }
  async function load() {
    for (const name of ["heat", "history", "sensors", "battery"]) {
      if (shots[name]) continue;
      const img = new Image();
      img.className = "shot"; img.alt = ""; img.decoding = "async"; img.dataset.img = name;
      img.sizes = shots.window.sizes;
      img.srcset = `/img/${name}-${lang}-800.webp 800w, /img/${name}-${lang}-1200.webp 1200w, /img/${name}-${lang}.webp 1600w`;
      img.src = `/img/${name}-${lang}.webp`;
      shots[name] = img;
      app.append(img);
    }
    await Promise.all(Object.values(shots).map(i => i.decode().catch(() => {})));
  }

  // Plays from step `i`. Each wait ends early when another run starts (a dot was clicked or the hero left the screen).
  async function play(i) {
    const me = ++run, wait = async ms => { await pause(ms); if (me !== run) throw 0; };
    try {
      for (;; i = (i + 1) % STEPS.length) {
        const s = STEPS[i], size = narrow() ? "narrow" : "wide";
        caption(i);
        notch.classList.remove("is-open");
        if (!s.page) {
          if (page !== "window") show("window");
          look(HOME[size], "window");
          cursor.classList.add("at-notch");
          await wait(1050);
          notch.classList.add("is-open");
          await wait(3400);
          notch.classList.remove("is-open");
          point(...(size === "narrow" ? [0.4, 0.3] : [0.5, 0.34]));
          await wait(650);
          continue;
        }
        look(size === "narrow" ? [0, 0.01, 0.5] : HOME.wide, page);
        point(0.11, s.nav);
        await wait(1250);
        cursor.classList.add("is-click");
        await wait(150);
        cursor.classList.remove("is-click");
        show(s.page);
        await wait(380);
        for (const [x, y, w, px, py] of s[size]) {
          look([x, y, w], s.page);
          point(px, py);
          await wait(2100);
        }
      }
    } catch (e) { if (e !== 0) throw e; }
  }
  // Without motion: a dot simply shows that page (or opens the notch).
  function still(i) {
    caption(i);
    const s = STEPS[i], size = narrow() ? "narrow" : "wide";
    notch.classList.toggle("is-open", !s.page);
    show(s.page || "window");
    look(s.page ? s[size][0] : HOME[size], s.page || "window");
  }
  const go = async i => { if (calm.matches) { await load(); still(i); } else { mac.classList.add("is-touring"); await load(); play(i); } };

  STEPS.forEach((s, i) => {
    const b = document.createElement("button");
    b.type = "button";
    b.setAttribute("aria-label", text(s.key));
    b.addEventListener("click", () => go(i));
    dots.append(b);
  });
  caption(0);
  const start = () => new IntersectionObserver(entries => {
    const now = entries[entries.length - 1].isIntersecting;
    if (now === visible) return;
    visible = now;
    if (calm.matches) return;
    if (visible) go(step); else run++;
  }, { threshold: 0.25 }).observe(mac);
  if (document.readyState === "complete") setTimeout(start, 900); else addEventListener("load", () => setTimeout(start, 900));
})();

// Hero'daki 3B fanlar görüntünün kendi piksel düzleminde (2240 px) kurulur; bu ölçek onu görüntünün o anki genişliğine sığdırır.
(() => {
  const live = document.querySelector(".fan-live");
  if (!live) return;
  const fit = () => live.style.setProperty("--k", live.clientWidth / 2240);
  new ResizeObserver(fit).observe(live);
  fit();
})();

// Tanıtım videosu: sessiz döngü; yalnızca ekrandayken oynar. Hareketi azalt açıksa kendiliğinden başlamaz, düğmeyle oynatılır.
(() => {
  const v = document.querySelector("[data-tour-video]"), btn = document.querySelector("[data-tour-video-btn]");
  if (!v || !btn) return;
  let wanted = !matchMedia("(prefers-reduced-motion: reduce)").matches, seen = false;
  const sync = () => {
    const on = !v.paused;
    btn.classList.toggle("is-playing", on);
    btn.querySelector('[data-i18n="vPause"]').hidden = !on;
    btn.querySelector('[data-i18n="vPlay"]').hidden = on;
  };
  const play = () => v.play().catch(() => {});
  v.addEventListener("play", sync);
  v.addEventListener("pause", sync);
  const toggle = () => { wanted = v.paused; if (wanted) play(); else v.pause(); };
  btn.addEventListener("click", toggle);
  v.addEventListener("click", toggle);
  new IntersectionObserver(([e]) => {
    seen = e.isIntersecting;
    if (seen && wanted) play(); else if (!seen) v.pause();
  }, { threshold: 0.35 }).observe(v);
  sync();
})();

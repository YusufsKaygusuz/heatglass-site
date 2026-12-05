// Heatglass site: privacy, terms of use and refunds. Full text in English and Turkish; German, French and Spanish
// visitors read the English text with a note in their language. Needs shell.js.

const MAIL = '<a class="link" href="mailto:support@heatglass.app?subject=Heatglass">support@heatglass.app</a>';
const POLAR_TERMS = '<a class="link" href="https://polar.sh/legal/checkout-buyer-terms" rel="noopener">';

const LEGAL = {
  en: {
    docTitle: "Privacy, Terms and Refunds — Heatglass",
    title: "Privacy, Terms and Refunds",
    lead: "Heatglass is a read-only app that runs on your Mac. This page explains what leaves your Mac and where it goes, the terms for using Heatglass, and the rules for buying Heatglass Pro.",
    updated: "Last updated: December 4, 2026",
    tocPrivacy: "Privacy", tocTerms: "Terms of use", tocRefunds: "Refunds",
    privacy: `<h2>Privacy</h2>
<h3>Who is responsible</h3>
<p>Heatglass is developed and offered by Yusuf Sami Kaygusuz. For anything on this page, write to ${MAIL}.</p>
<h3>What stays on your Mac</h3>
<p>Temperature, fan, battery and load readings, and the 30-day heat history, are kept only on your Mac and are never sent anywhere. The heat history is deleted automatically after 30 days. Heatglass needs no account and contains no analytics or advertising.</p>
<h3>What goes over the internet</h3>
<ul>
<li><strong>Update check.</strong> At launch and once a day, Heatglass asks GitHub for the latest version. It downloads a new version only when you click Update. As with any internet connection, GitHub sees your IP address. You can turn the check off in Settings.</li>
<li><strong>Pro.</strong> When you buy Pro, and then at launch and once a day, Heatglass sends your Mac's device code to our license server (api.heatglass.app). The device code is derived from your Mac's hardware ID and cannot be turned back into it; it is not the serial number. The server uses it to find your purchase and turn Pro on for that Mac.</li>
</ul>
<h3>Payment</h3>
<p>Payments are taken by Polar Software, Inc. as merchant of record. Card details are handled only by Polar and its payment providers and never reach us. With your order, Polar keeps your email address, the billing details you enter at checkout and your Mac's device code. We can see these to turn Pro on, move it when you change Macs, and help you. Polar also processes them under its own policies.</p>
<p>Our license server keeps no email addresses or names. When Pro is moved to a new Mac, it keeps a record linking the order number to the new device code, and the time of the move.</p>
<h3>This website</h3>
<p>heatglass.app is hosted on GitHub Pages. Visits are counted with Cloudflare Web Analytics, without cookies and without identifying anyone. Hosting and network providers may keep IP addresses in short-lived technical logs.</p>
<h3>Support</h3>
<p>Emails you send us are used to answer you and, if needed, to move Pro. Report a problem in Heatglass opens an email with your Heatglass version, Mac model, macOS version and device code filled in; you see it before you send it.</p>
<h3>Who else handles it</h3>
<p>Your information is not sold and is not used for advertising. Only these providers are used to run the service: Polar (payment and licenses), Cloudflare (license server and visit counting) and GitHub (website and update files). They are based in the United States, so your information may be processed outside your country.</p>
<h3>How long it is kept</h3>
<p>Readings on your Mac are deleted after 30 days. Order and invoice records stay with Polar for as long as the law requires. Support emails are kept as long as needed to answer you and to handle moving Pro.</p>
<h3>Your rights</h3>
<p>If you use Heatglass for free, we hold no personal data about you. If you bought Pro, your order record (email address and billing details) and your Mac's device code are held as described above. To ask for a copy, a correction or deletion, or to use your other rights under data protection law (such as the GDPR or Türkiye's KVKK), write to ${MAIL} from the email address you paid with. We answer within 30 days. After deletion we can no longer move Pro to another Mac. Invoice records may stay with Polar for the legally required period.</p>`,
    terms: `<h2>Terms of use</h2>
<p>By downloading or using Heatglass you agree to these terms.</p>
<h3>License</h3>
<p>You may use the free version of Heatglass on your own Macs. Heatglass Pro is a non-exclusive license to use Pro on one Mac at a time; you may move it to another Mac of yours as described below, but not to someone else. Heatglass and all rights in it remain with the developer: a purchase gives you a right to use it, not ownership.</p>
<h3>What you may not do</h3>
<ul>
<li>share, sell or rent your Pro license so that Pro runs on other Macs;</li>
<li>get around Pro's license check, or distribute anything that does;</li>
<li>redistribute Heatglass, changed or unchanged;</li>
<li>reverse engineer Heatglass, except where the law expressly allows it.</li>
</ul>
<h3>Pro and changing Macs</h3>
<p>Pro has no subscription. Once it is on, it stays on for that Mac and keeps working without an internet connection. If you reinstall macOS on the same Mac, Pro comes back by itself.</p>
<p>Pro is on for one Mac at a time. If you change Macs, open Settings → Heatglass Pro on the new Mac, choose Move from another Mac and paste your license key; you will find it in Settings → Heatglass Pro on the old Mac and in the Polar customer portal. Pro then turns off on the old Mac. A license can be moved once every 7 days. Moving Pro uses our license server and is available while the service runs.</p>
<h3>If the service ends</h3>
<p>Heatglass is made by an individual developer, not a company providing an ongoing service. The license service (restoring and moving Pro) may end at any time, without notice. Pro that is already on a Mac keeps working there, without an internet connection, for at least five years after its last successful check. Once the license service has ended, Pro can no longer be moved to another Mac or restored after it is removed; this is not a defect and does not give a right to a refund, except where the law says otherwise.</p>
<h3>Updates</h3>
<p>Pro stays on in Heatglass updates at no extra cost. There is, however, no obligation to release updates, add features, or keep Heatglass working with future versions of macOS or future Mac models.</p>
<h3>Readings and liability</h3>
<p>Heatglass only reads: it changes no setting, fan speed or limit on your Mac. The values it shows come from macOS and your Mac's sensors; they are for information only and their accuracy is not guaranteed. Heatglass is provided "as is". To the fullest extent the law allows, no liability is accepted for indirect damage such as loss of data, hardware failure or loss of business, and total liability is limited in every case to the amount paid for Pro.</p>
<h3>Ending</h3>
<p>If Heatglass is used against these terms, the license ends by itself and Pro may be turned off.</p>
<h3>Changes</h3>
<p>These terms may be updated. The current text and its date are published on this page. Using Heatglass after a change means you accept the new terms.</p>
<h3>Payment terms and governing law</h3>
<p>The sale and payment of Pro are governed by Polar's ${POLAR_TERMS}Buyer Terms</a>; this page sets out the license to use Heatglass. These terms are governed by the law of the Republic of Türkiye. This does not remove consumer rights that the law of the country you live in does not allow to be waived. If the English and Turkish texts differ, the Turkish text prevails.</p>`,
    refunds: `<h2>Refunds</h2>
<p>Heatglass Pro is a one-time digital license. It turns on on the Mac you bought it for the moment payment completes, so it is delivered immediately. For this reason, to the extent the applicable law allows, <strong>there is no right of withdrawal and no refunds</strong>.</p>
<p>Before buying, you can download Heatglass for free and see that it works on your Mac and suits you.</p>
<p>If you try to buy Pro again for a Mac that already has it, you are not charged again.</p>
<p>If you have a technical problem, such as Pro not turning on, write to ${MAIL} and we will help you fix it.</p>
<p>If Polar, which takes the payment, refunds a payment under its own terms, or a payment is reversed through a chargeback, the Pro license tied to that purchase ends and Pro turns off on that Mac.</p>`,
  },
  tr: {
    docTitle: "Gizlilik, Şartlar ve İade — Heatglass",
    title: "Gizlilik, Şartlar ve İade",
    lead: "Heatglass Mac'inde çalışan, yalnızca okuyan bir uygulamadır. Bu sayfa Mac'inden neyin çıkıp nereye gittiğini, Heatglass'ı hangi şartlarla kullandığını ve Heatglass Pro satın alımının kurallarını anlatır.",
    updated: "Son güncelleme: 4 Aralık 2026",
    tocPrivacy: "Gizlilik", tocTerms: "Kullanım şartları", tocRefunds: "İade",
    privacy: `<h2>Gizlilik</h2>
<h3>Veri sorumlusu</h3>
<p>Heatglass, Yusuf Sami Kaygusuz tarafından geliştirilir ve sunulur. Bu sayfadaki her konu için ${MAIL} adresine yazabilirsin.</p>
<h3>Mac'inde kalanlar</h3>
<p>Sıcaklık, fan, batarya ve yük ölçümleri ile 30 günlük ısı geçmişi yalnızca Mac'inde tutulur ve hiçbir yere gönderilmez. Isı geçmişi 30 gün sonra kendiliğinden silinir. Heatglass hesap istemez; analitik ya da reklam aracı içermez.</p>
<h3>İnternete gidenler</h3>
<ul>
<li><strong>Güncelleme denetimi.</strong> Heatglass açılışta ve günde bir kez GitHub'dan en son sürümün bilgisini ister. Yeni sürümü yalnızca sen Güncelle'ye basınca indirir. Her internet bağlantısında olduğu gibi GitHub IP adresini görür. Denetimi Ayarlar'dan kapatabilirsin.</li>
<li><strong>Pro.</strong> Pro'yu satın aldığında ve sonrasında açılışta ve günde bir kez, Heatglass lisans sunucumuza (api.heatglass.app) Mac'inin cihaz kodunu gönderir. Cihaz kodu, Mac'in donanım kimliğinden türetilen ve geri çevrilemeyen bir koddur; seri numarası değildir. Sunucu bu kodla satın alımını bulur ve Pro'yu o Mac'te açar.</li>
</ul>
<h3>Ödeme</h3>
<p>Ödemeyi satıcı sıfatıyla (merchant of record) Polar Software, Inc. alır. Kart bilgileri yalnızca Polar ve ödeme kuruluşları tarafından işlenir; bize hiç ulaşmaz. Polar siparişinle birlikte e-posta adresini, ödeme sırasında girdiğin fatura bilgilerini ve Mac'inin cihaz kodunu saklar. Pro'yu açmak, Mac değiştirdiğinde taşımak ve sana yardımcı olmak için bunları görebiliriz. Polar bu bilgileri kendi politikalarına göre de işler.</p>
<p>Lisans sunucumuz e-posta adresi ya da ad saklamaz. Pro yeni bir Mac'e taşındığında yalnızca sipariş numarasını yeni cihaz koduyla eşleştiren bir kayıt ve taşıma zamanını tutar.</p>
<h3>Bu site</h3>
<p>heatglass.app GitHub Pages üzerinde barındırılır. Ziyaretler Cloudflare Web Analytics ile, çerez kullanılmadan ve kimse tanımlanmadan sayılır. Barındırma ve ağ sağlayıcıları IP adreslerini kısa süreli teknik kayıtlarda tutabilir.</p>
<h3>Destek</h3>
<p>Bize yazdığın e-postalar sana yanıt vermek ve gerekirse Pro'yu taşımak için kullanılır. Heatglass'taki Sorun bildir; Heatglass sürümün, Mac modelin, macOS sürümün ve cihaz kodunla doldurulmuş bir e-posta açar. Göndermeden önce içeriğini görürsün.</p>
<h3>Kimlerle paylaşılır</h3>
<p>Bilgilerin satılmaz ve reklam için kullanılmaz. Hizmeti sağlamak için yalnızca şu sağlayıcılar kullanılır: Polar (ödeme ve lisans), Cloudflare (lisans sunucusu ve ziyaret sayımı) ve GitHub (site ve güncelleme dosyaları). Bu sağlayıcılar ABD merkezlidir; bu nedenle bilgilerin yurt dışında işlenebilir.</p>
<h3>Saklama süresi</h3>
<p>Mac'indeki ölçümler 30 gün sonra silinir. Sipariş ve fatura kayıtları yasaların öngördüğü süre boyunca Polar'da kalır. Destek e-postaları, yanıt vermek ve Pro taşıma işlemleri için gerektiği sürece saklanır.</p>
<h3>Hakların</h3>
<p>Heatglass'ı ücretsiz kullanıyorsan hakkında hiçbir kişisel veri tutmuyoruz. Pro aldıysan sipariş kaydın (e-posta adresi ve fatura bilgileri) ve Mac'inin cihaz kodu yukarıda anlatıldığı gibi tutulur. Bu bilgilerin bir kopyasını istemek, düzeltilmesini ya da silinmesini istemek veya KVKK ve GDPR gibi veri koruma mevzuatındaki diğer haklarını kullanmak için ödeme yaptığın e-posta adresinden ${MAIL} adresine yaz. 30 gün içinde yanıtlarız. Silme işleminden sonra Pro'yu başka bir Mac'e taşıyamayız. Fatura kayıtları yasal saklama süresi boyunca Polar'da kalabilir.</p>`,
    terms: `<h2>Kullanım şartları</h2>
<p>Heatglass'ı indirerek ya da kullanarak bu şartları kabul etmiş olursun.</p>
<h3>Lisans</h3>
<p>Heatglass'ın ücretsiz sürümünü kendi Mac'lerinde kullanabilirsin. Heatglass Pro, aynı anda tek bir Mac'te kullanılmak üzere verilen, münhasır olmayan bir kullanım lisansıdır; aşağıda anlatıldığı gibi kendi başka Mac'ine taşıyabilirsin, başkasına devredemezsin. Heatglass ve ona ilişkin tüm haklar geliştiricide kalır: satın alma sana mülkiyet değil, kullanım hakkı verir.</p>
<h3>Yapılamayanlar</h3>
<ul>
<li>Pro'nun başka Mac'lerde çalışması için lisansı paylaşmak, satmak ya da kiralamak;</li>
<li>Pro'nun lisans denetimini atlatmak ya da buna yarayan bir şey dağıtmak;</li>
<li>Heatglass'ı değiştirerek ya da olduğu gibi yeniden dağıtmak;</li>
<li>yasanın açıkça izin verdiği durumlar dışında Heatglass üzerinde tersine mühendislik yapmak.</li>
</ul>
<h3>Pro ve Mac değişimi</h3>
<p>Pro'nun aboneliği yoktur. Bir kez açıldıktan sonra o Mac'te açık kalır ve internet bağlantısı olmadan da çalışır. Aynı Mac'e macOS'u yeniden kurarsan Pro kendiliğinden geri gelir.</p>
<p>Pro aynı anda tek bir Mac'te açık kalır. Mac'ini değiştirirsen yeni Mac'te Ayarlar → Heatglass Pro'da "Başka bir Mac'ten taşı"yı seç ve lisans anahtarını yapıştır; anahtarı eski Mac'te Ayarlar → Heatglass Pro'da ve Polar müşteri portalında bulursun. Pro ardından eski Mac'te kapanır. Bir lisans 7 günde bir taşınabilir. Taşıma, lisans sunucumuzu kullanır ve hizmet sürdüğü sürece yapılabilir.</p>
<h3>Hizmetin sona ermesi</h3>
<p>Heatglass'ı sürekli bir hizmet sunan bir şirket değil, bireysel bir geliştirici yapar. Lisans hizmeti (Pro'yu geri yükleme ve taşıma) herhangi bir zamanda, önceden bildirilmeden sona erebilir. Bir Mac'te açık olan Pro, son başarılı denetiminden sonra en az beş yıl boyunca o Mac'te, internet bağlantısı olmadan da çalışmaya devam eder. Lisans hizmeti sona erdikten sonra Pro başka bir Mac'e taşınamaz ve kaldırılırsa geri yüklenemez; bu bir ayıp sayılmaz ve yasanın aksini öngördüğü durumlar dışında iade hakkı doğurmaz.</p>
<h3>Güncellemeler</h3>
<p>Pro, Heatglass güncellemelerinde ek ücret olmadan açık kalır. Ancak güncelleme yayınlama, yeni özellik ekleme ya da Heatglass'ı gelecekteki macOS sürümleri ve Mac modelleriyle çalışır tutma yükümlülüğü yoktur.</p>
<h3>Ölçümler ve sorumluluk</h3>
<p>Heatglass yalnızca okur: Mac'inde hiçbir ayarı, fan hızını ya da sınırı değiştirmez. Gösterdiği değerler macOS'tan ve Mac'inin sensörlerinden gelir; bilgi amaçlıdır ve doğrulukları garanti edilmez. Heatglass "olduğu gibi" sunulur. Yasanın izin verdiği en geniş ölçüde veri kaybı, donanım arızası ya da iş kaybı gibi dolaylı zararlardan sorumluluk kabul edilmez ve toplam sorumluluk her durumda Pro için ödenen bedelle sınırlıdır.</p>
<h3>Sona erme</h3>
<p>Heatglass bu şartlara aykırı kullanılırsa lisans kendiliğinden sona erer ve Pro kapatılabilir.</p>
<h3>Değişiklikler</h3>
<p>Bu şartlar güncellenebilir. Güncel metin ve tarihi bu sayfada yayımlanır. Değişiklikten sonra Heatglass'ı kullanmaya devam etmen yeni şartları kabul ettiğin anlamına gelir.</p>
<h3>Ödeme şartları ve geçerli hukuk</h3>
<p>Pro'nun satışı ve ödemesi Polar'ın ${POLAR_TERMS}Alıcı Şartları</a>'na tabidir; bu sayfa Heatglass'ın kullanım lisansını düzenler. Bu şartlara Türkiye Cumhuriyeti hukuku uygulanır. Bu, yaşadığın ülkenin hukukunun vazgeçilmesine izin vermediği tüketici haklarını ortadan kaldırmaz. İngilizce ve Türkçe metinler arasında fark olursa Türkçe metin esas alınır.</p>`,
    refunds: `<h2>İade</h2>
<p>Heatglass Pro tek seferlik bir dijital lisanstır. Ödeme tamamlandığı anda satın alındığı Mac'te açılır; yani anında teslim edilir (anında ifa). Bu nedenle, yürürlükteki mevzuatın izin verdiği ölçüde <strong>cayma hakkı ve ücret iadesi yoktur</strong>.</p>
<p>Satın almadan önce Heatglass'ı ücretsiz indirip Mac'inde çalıştığını ve sana uygun olduğunu görebilirsin.</p>
<p>Pro'su zaten açık olan bir Mac için yeniden satın almaya çalışırsan ikinci kez ödeme alınmaz.</p>
<p>Pro'nun açılmaması gibi teknik bir sorun yaşarsan ${MAIL} adresine yaz; sorunu gidermen için yardımcı oluruz.</p>
<p>Ödemeyi alan Polar kendi şartları gereği bir ödemeyi iade ederse ya da ödeme itiraz yoluyla (chargeback) geri alınırsa, o satın alıma bağlı Pro lisansı sona erer ve Pro o Mac'te kapanır.</p>`,
  },
  de: {
    docTitle: "Privacy, Terms and Refunds — Heatglass",
    langNote: "Diese Seite ist auf Englisch und Türkisch verfügbar.",
  },
  fr: {
    docTitle: "Privacy, Terms and Refunds — Heatglass",
    langNote: "Cette page est disponible en anglais et en turc.",
  },
  es: {
    docTitle: "Privacy, Terms and Refunds — Heatglass",
    langNote: "Esta página está disponible en inglés y en turco.",
  },
};

HG.page(LEGAL);
HG.onLang(lang => {
  const note = document.querySelector('[data-t="langNote"]');
  note.hidden = lang === "en" || lang === "tr";
  // German, French and Spanish visitors read the English text: mark it so screen readers pronounce it correctly.
  document.querySelectorAll(".legal-section, .notes-head h1, .notes-head p:not(.legal-lang), .legal-toc")
    .forEach(el => { if (lang === "en" || lang === "tr") el.removeAttribute("lang"); else el.lang = "en"; });
});
// The sections are filled in by script, so a link to #terms or #refunds is scrolled to once they are there.
if (location.hash) document.getElementById(location.hash.slice(1))?.scrollIntoView();

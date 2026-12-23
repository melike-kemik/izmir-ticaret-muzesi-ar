/* =====================================================================
   MÜZE AR — İÇERİK DOSYASI
   Tüm içerik burada. Yeni eser eklemek için "eserler" listesine bir blok
   kopyalayıp düzenlemek yeterli. Kod bilgisi gerekmez.

   ÖRNEK: Aşağıdaki 3 eser yer tutucudur (ornek: true). Gerçek bilgiler
   geldiğinde değiştirilecek veya silinecek.
   ===================================================================== */
window.MUZE_VERI = {
  muze: {
    ad: "Müze Rehberi",
    altBaslik: "QR kodu okut, eseri 3B incele, odana getir.",
    // QR kodlarının açacağı adres. Site nerede yayınlanacaksa onu yazın
    // (ör. "https://kullanici.github.io/muze/"). Boş bırakılırsa sayfanın
    // kendi adresi kullanılır.
    siteAdresi: ""
  },

  kategoriler: [
    { id: "gemi",    ad: "Gemi maketleri", aciklama: "Akdeniz'in tahta kalyonlarından savaş gemilerine." },
    { id: "seramik", ad: "Seramik",        aciklama: "Pişmiş topraktan kaplar, amforalar, kandiller." },
    { id: "sikke",   ad: "Sikkeler",       aciklama: "Elde taşınan en küçük tarih belgeleri." }
  ],

  eserler: [
    {
      id: "gemi-01",                 // sadece küçük harf, rakam ve tire. QR bu kimliği açar.
      kategori: "gemi",
      ornek: true,
      ad: "Trireme maketi",
      donem: "MÖ 5. yüzyıl (Klasik Dönem)",
      koken: "Ege, Yunan dünyası",
      malzeme: "Ahşap maket (temsilî)",
      boyut: "Maket boyu yaklaşık 1 m",
      envanterNo: "",
      ozet: "Üç sıra kürekli, bronz mahmuzlu hızlı savaş gemisi.",
      aciklama: "Trireme, adını her iki yanda üst üste dizilmiş üç sıra kürekten alır. Yaklaşık 170 kürekçinin uyum içinde çektiği gemi, düşman gemisinin gövdesine burnundaki bronz mahmuzla vurarak savaşırdı. Yelken uzun yolculuklarda kullanılır, savaştan önce indirilirdi.",
      model: "models/gemi.glb",
      gorsel: "",                    // isteğe bağlı kapak görseli: "gorseller/gemi-01.jpg"
      noktalar: [
        { baslik: "Bronz mahmuz", metin: "Su hizasındaki bu bronz uç, düşman gövdesini delmek için tasarlanmıştı.", konum: "0.56 0.06 0", normal: "1 0 0" },
        { baslik: "Direk ve seren", metin: "Seyir sırasında yelken açılır, savaşta direk indirilerek gemi hafifletilirdi.", konum: "0.05 0.6 0", normal: "0 1 0" },
        { baslik: "Kürekler", metin: "Üç kat halinde dizilen kürekçiler gemiye 9 knot'a varan hız kazandırırdı.", konum: "0 0.09 0.29", normal: "0 0 1" }
      ],
      quiz: [
        { soru: "Trireme adını neyden alır?", secenekler: ["Üç direğinden", "Üç sıra küreğinden", "Üç kaptanından"], dogru: 1, aciklama: "Her iki yanda üst üste üç sıra kürek bulunur." },
        { soru: "Triremenin ana silahı neydi?", secenekler: ["Mancınık", "Bronz mahmuz", "Topçu bataryası"], dogru: 1, aciklama: "Gemi, mahmuzla düşman gövdesine çarpardı." }
      ]
    },

    {
      id: "seramik-01",
      kategori: "seramik",
      ornek: true,
      ad: "Ticari amfora",
      donem: "MÖ 4. – 1. yüzyıl",
      koken: "Doğu Akdeniz",
      malzeme: "Pişmiş toprak",
      boyut: "Yükseklik yaklaşık 60 cm",
      envanterNo: "",
      ozet: "Şarap ve zeytinyağı taşıyan iki kulplu sivri dipli kap.",
      aciklama: "Amforalar antik dünyanın taşıma kaplarıydı. Sivri dip, gemi ambarında kaplar kuma ya da birbirine yaslanarak istiflensin diye yapılırdı. Kulpların üzerindeki mühürler çoğu zaman üretim yerini ve yılını gösterir.",
      model: "models/amfora.glb",
      gorsel: "",
      noktalar: [
        { baslik: "Ağız", metin: "Ağız kil ya da reçineyle mühürlenerek içerik korunurdu.", konum: "0 0.63 0", normal: "0 1 0" },
        { baslik: "Kulplar", metin: "İki kulp taşımayı kolaylaştırır. Mühür baskıları genellikle burada bulunur.", konum: "0.1 0.55 0", normal: "1 0 0" },
        { baslik: "Sivri dip", metin: "Sivri dip, ambarda sıkı istif ve kuma saplamak içindi.", konum: "0 0.01 0", normal: "0 -1 0" }
      ],
      quiz: [
        { soru: "Amforaların dibi neden sivridir?", secenekler: ["Süs için", "İstiflemek ve kuma saplamak için", "Daha az kil harcamak için"], dogru: 1, aciklama: "Gemi ambarında sıkı istif sağlar." },
        { soru: "Amfora kulplarındaki mühürler bize ne söyler?", secenekler: ["Üretim yeri ve yılı", "Sahibinin yaşı", "Fiyatı"], dogru: 0, aciklama: "Mühürler tarihleme için önemli bir kaynaktır." }
      ]
    },

    {
      id: "sikke-01",
      kategori: "sikke",
      ornek: true,
      ad: "Gümüş sikke",
      donem: "MÖ 6. yüzyıl ve sonrası",
      koken: "Batı Anadolu",
      malzeme: "Gümüş (temsilî)",
      boyut: "Çap yaklaşık 2,5 cm (model büyütülmüştür)",
      envanterNo: "",
      ozet: "Basılı para geleneğinin Anadolu'da doğduğunu hatırlatan sikke.",
      aciklama: "Bilinen en eski sikkeler MÖ 7. yüzyılda Lidya'da, altın ve gümüş karışımı elektrondan basıldı. Bir yüzde hükümdar ya da kent simgesi, diğer yüzde zımba izi veya yazı bulunur. Ağırlık ve saflık standardı, sikkeyi güvenilir bir ödeme aracı yapardı.",
      model: "models/sikke.glb",
      gorsel: "",
      noktalar: [
        { baslik: "Ön yüz (obverse)", metin: "Genellikle hükümdar portresi ya da kent tanrısı bulunur.", konum: "0 0.05 0.012", normal: "0 0 1" },
        { baslik: "Kenar", metin: "Kenar kırpılmasın diye sonraki dönemlerde tırtıllı kenar kullanıldı.", konum: "0.05 0.05 0", normal: "1 0 0" },
        { baslik: "Arka yüz (reverse)", metin: "Arka yüzde kentin adı, darp yeri ya da bir simge yer alır.", konum: "0 0.05 -0.011", normal: "0 0 -1" }
      ],
      quiz: [
        { soru: "Bilinen en eski sikkeler nerede basıldı?", secenekler: ["Mısır", "Lidya", "Roma"], dogru: 1, aciklama: "MÖ 7. yüzyılda Batı Anadolu'da, Lidya'da." },
        { soru: "Elektron nedir?", secenekler: ["Altın ve gümüş karışımı", "Bakır ve kalay karışımı", "Bir tür pişmiş toprak"], dogru: 0, aciklama: "Doğal olarak da bulunan altın gümüş alaşımıdır." }
      ]
    }
  ]
};

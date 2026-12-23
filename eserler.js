/* =====================================================================
   IŞINLANMA PORTALI · ESER LİSTESİ
   Her eser = bir QR kodu = bir deneyim.
   QR'ın adresi: yayın-adresi/#kod   (ör. https://.../#hydrophora)

   ALANLAR
   kod      : QR'da kullanılacak kısa ad (küçük harf, Türkçe karakter yok)
   ad, tur, yer, tarih, olculer : başlık bilgileri
   katalog  : müze kataloğundaki metin (bilgi kartında aynen gösterilir)
   ortam    : içinde yürünen 3B mekân: 'roma-liman', 'sardes', 'han-avlusu'
   secenekler: (isteğe bağlı) kapıda seçilen alt mekânlar: { ad, tarih, sayfa, sahne, karsilama }. sayfa'sı olmayan 'Yakında' görünür
   sayfa    : (isteğe bağlı) Işınlan'a basınca 3B sahne yerine açılacak hazır mekân sayfası, ör. 'ortamlar/han-avlusu.html'
   sahne    : mekânın 360° görseli (2:1 oranında, ör. 4096x2048 jpg)
   model    : kaidede duran ve "Odana getir" ile AR'da açılan 3B dosya (.glb)
   olcek    : eserin kaidede kaç metre görüneceği · kaide: kaidenin yüksekliği (metre)
   don      : false yazılırsa eser kaidede dönmez
   anlati   : kapıdan geçince okunan kısa giriş (2-3 cümle)
   etiketler: modelin üstündeki dokunulabilir noktalar (konum: modelin kendi ölçüsünde x y z)

   HİKÂYE (video oyunu gibi)
   hikaye.anlatici : konuşan karakterin adı
   hikaye.adimlar  : sırayla oynanan adımlar. Her adımda:
       soz   : karakterin söylediği (ekranda ve sesli)
       gorev : ekranın üstünde görünen görev cümlesi (isteğe bağlı)
       dokun : görevi bitiren dokunuş: bir etiketin adı, 'eser' ya da mekândaki bir nesnenin adı
       git   : görevi bitiren yer: mekândaki bir noktanın adı (o noktada ışık sütunu yanar)
               roma-liman: 'gemi', 'amforalar' · sardes: 'tezgah', 'cay' · han-avlusu: 'sadirvan', 'kapi'
   hikaye.final    : hikâye bitince söylenen son söz

   Hikâyeler şu an ÖRNEKTİR; ekibin hikâyeleri gelince bu bölümler değişecek.
   ===================================================================== */

window.PORTAL = {
  muzeAdi: 'Ticaret Müzesi',

  eserler: [
    {
      kod: 'hydrophora', ad: 'Hydrophora', tur: 'Cam eser', yer: 'Cam eserler',
      tarih: 'MS 1. yüzyılın ikinci yarısı – 2. yüzyıl ortaları', renk: '#2f7d6b',
      olculer: 'Yükseklik 12 cm · Ağız çapı 6 cm · Dip çapı 5,8 cm',
      katalog: 'Tamdır. Açık yeşil renkte saydam camdan yapılmıştır. Serbest üfleme ve aletle şekillendirme teknikleriyle üretilmiştir. Cam ipliği bezemeye sahiptir. Dudak yuvarlatılmıştır. Kulpun iki ucunda ve ortasında oluşturulmuş katlamalar tutmayı kolaylaştırmaktadır. Gövdede aynı renkte cam ipliğiyle yapılmış 12 adet kaburga vardır. Çökertilmiş dipte pontil izi bulunmaktadır. Cam içinde hava kabarcıkları vardır. Cam yüzeyinde matlaşma ve iç kısımda ince bir toprak tabakası görülmektedir.',
      ortam: 'roma-liman', sahne: 'sahneler/antik-liman.jpg', model: 'modeller/hydrophora.glb',
      olcek: 0.7, kaide: 1.0,
      karsilama: 'Roma döneminde bir Ege limanındasın. Cam kaplar gemilere yükleniyor.',
      anlati: 'Bu açık yeşil cam kap yaklaşık iki bin yıl önce üflenerek şekillendirildi. Gövdesindeki on iki kaburga ve kulpundaki katlamalar ustasının imzası gibi.',
      etiketler: [
        { ad: 'Kulp katlamaları', konum: '0.058 0.095 0', bilgi: 'Kulpun iki ucunda ve ortasında yapılan katlamalar kabı tutmayı kolaylaştırır.' },
        { ad: '12 kaburga', konum: '0 0.05 0.05', bilgi: 'Gövdeye aynı renkte cam ipliğiyle 12 kaburga eklenmiştir.' },
        { ad: 'Ağız', konum: '0 0.124 -0.03', bilgi: 'Dudak, sıcak camın kenarı ısıtılarak yuvarlatılmıştır.' },
        { ad: 'Pontil izi', konum: '0 0.004 0.03', bilgi: 'Çökertilmiş dipteki iz, üfleme sırasında kabı tutan demir çubuğun (pontil) izidir.' }
      ],
      hikaye: {
        anlatici: 'Cam ustası',
        adimlar: [
          { soz: 'Hoş geldin! Bu sabah fırından çıkan en güzel kabı bir tüccara satacağım ama önce senin gözünle kontrol etmeni istiyorum.' },
          { soz: 'İyi bir kap elden kaymamalı. Kulpuna bak.', gorev: 'Kulptaki katlamaları bul', dokun: 'Kulp katlamaları' },
          { soz: 'Gövdeyi cam ipliğiyle süsledim. Tam on iki tane olmalı.', gorev: 'Gövdedeki kaburgalara dokun', dokun: '12 kaburga' },
          { soz: 'Kabı üflerken dibinden bir demir çubukla tuttum. İzi hâlâ orada.', gorev: 'Dipteki pontil izini bul', dokun: 'Pontil izi' },
          { soz: 'Harika, kap sağlam. Şimdi onu rıhtımdaki gemiye götür, tüccar bekliyor.', gorev: 'Rıhtımdaki gemiye yürü', git: 'gemi' }
        ],
        final: 'Kap yola çıktı! Belki de iki bin yıl sonra bir müzede, senin gibi birinin önünde duracak.'
      }
    },
    {
      kod: 'sardes', ad: 'Sardes elektron sikkesi', tur: 'Antik sikke', yer: 'Antik sikkeler',
      tarih: 'MÖ 600–550', renk: '#9a7420',
      olculer: 'Elektron (EL) · Katalog no. 69',
      katalog: 'Ö/ Kükreyen aslan başı sağa, alnında ışık saçan topuz. A/ İki tane çukur (kare zımba izi).',
      ortam: 'sardes', sahne: 'sahneler/sardes.jpg', model: 'modeller/sardes.glb',
      olcek: 0.55, kaide: 1.15,
      karsilama: 'Lidya’nın başkenti Sardes’tesin. Paktolos çayı altın tozu taşıyor.',
      anlati: 'Bu sikke altın ve gümüşün doğal karışımı olan elektrondan basıldı. Ön yüzünde kükreyen bir aslan başı, arka yüzünde iki kare zımba izi var. Dünyanın ilk sikkeleri bu topraklarda kullanıldı.',
      etiketler: [
        { ad: 'Kükreyen aslan', konum: '0.004 -0.001 0.005', bilgi: 'Ön yüzde ağzı açık, sağa bakan kükreyen bir aslan başı vardır.' },
        { ad: 'Işın saçan topuz', konum: '0.0012 0.0085 0.0045', bilgi: 'Aslanın alnında ışınlar saçan bir topuz bulunur.' },
        { ad: 'Kare zımba izleri', konum: '0 0 -0.0055', bilgi: 'Arka yüzde iki kare çukur vardır: sikke basılırken kullanılan zımbaların izleri.' }
      ],
      hikaye: {
        anlatici: 'Sardesli sarraf',
        adimlar: [
          { soz: 'Çarşıya hoş geldin yabancı. Hâlâ takasla mı alışveriş yapıyorsun? Sana yeni bir şey göstereyim.' },
          { soz: 'Bu parçanın üzerindeki işarete bak. Kralın aslanı, kimse taklit edemez.', gorev: 'Sikkedeki aslan başını bul', dokun: 'Kükreyen aslan' },
          { soz: 'Alnındaki ışın saçan topuzu gör, o da işaretin bir parçası.', gorev: 'Işın saçan topuza dokun', dokun: 'Işın saçan topuz' },
          { soz: 'Şimdi çevir. Arkada ne var?', gorev: 'Arka yüzdeki kare izleri bul', dokun: 'Kare zımba izleri' },
          { soz: 'Bununla tezgâhtan istediğini alabilirsin. Haydi, dene!', gorev: 'Çarşıdaki tezgâha git', git: 'tezgah' }
        ],
        final: 'Tebrikler! Sikkeyle ilk alışverişini yaptın. Takas devri kapanıyor, para devri başlıyor.'
      }
    },
    {
      kod: 'maketler', ad: 'Tarihî İzmir Rotası', tur: 'Bir yapı seç, onun zamanına ışınlan', yer: '',
      tarih: '', renk: '#a0522d',
      /* Ziyaretçi kapıda bir maket seçer. Şimdilik yalnızca Kızlarağası Hanı açık;
         diğerlerine sayfa eklenince (sayfa: 'ortamlar/...html') kendiliğinden seçilebilir olur. */
      secenekler: [
        { ad: 'Aya Yorgos Kilisesi' },
        { ad: 'Frenk Caddesi' },
        { ad: 'Kızlarağası Hanı', tarih: 'MS 1744', sayfa: 'ortamlar/han-avlusu.html', sahne: 'sahneler/han-avlusu.webp',
          karsilama: '1744, İzmir. Kızlarağası Hanı’nın avlusundasın.' },
        { ad: 'Hisar Camii' },
        { ad: 'Kemeraltı Camii' },
        { ad: 'Sulu Han' }
      ],
      olculer: 'Maket',
      katalog: 'Kızlarağası Hanı, MS 1744.',
      ortam: 'han-avlusu', sahne: 'sahneler/han-avlusu.webp', model: 'modeller/kizlaragasi.glb',
      sayfa: 'ortamlar/han-avlusu.html',
      olcek: 1.5, kaide: 0.7,
      karsilama: '1744, İzmir. Kızlarağası Hanı’nın avlusundasın.',
      anlati: 'Kızlarağası Hanı 1744 yılında yapıldı. İki katlı, ortasında avlusu olan bu yapıda tüccarlar konaklar, mallarını saklar ve ticaret yaparlardı.',
      etiketler: [
        { ad: 'Avlu', konum: '0 0.06 0.15', bilgi: 'Ortadaki avlu hanın kalbidir: hayvanlar, yükler ve tüccarlar burada buluşurdu.' },
        { ad: 'Revaklar', konum: '0.28 0.27 0.0', bilgi: 'Avluya bakan kemerli revaklar odalara açılır.' },
        { ad: 'Bacalar', konum: '-0.33 0.42 0.39', bilgi: 'Çatıdaki bacalar odalardaki ocaklardan gelir.' },
        { ad: 'Kapı', konum: '0 0.14 0.51', bilgi: 'Hana tek bir büyük kapıdan girilirdi, gece kapanırdı.' }
      ],
      hikaye: {
        anlatici: 'Hancı',
        adimlar: [
          { soz: 'Yolun uzun olmuş tüccar, hanımıza hoş geldin! Gece kapı kapanmadan yerleşmen gerek.' },
          { soz: 'Önce maketten hanı bir tanı. Nereden girdin?', gorev: 'Maketteki kapıyı bul', dokun: 'Kapı' },
          { soz: 'Odalar avluya bakan revaklara açılır.', gorev: 'Revaklara dokun', dokun: 'Revaklar' },
          { soz: 'Yorgun develerin su istiyor. Onları şadırvana götür.', gorev: 'Avludaki şadırvana yürü', git: 'sadirvan' }
        ],
        final: 'Develer su içti, yükün odanda. İzmir’in en işlek hanlarından birinde artık sen de bir tüccarsın.'
      }
    }
  ]
};

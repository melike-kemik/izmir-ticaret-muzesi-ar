# Müze AR rehberi: içerik gönderme ve yayınlama

## Klasör
- `index.html`  uygulama (dokunmaya gerek yok)
- `data.js`     TÜM içerik burada (eser bilgileri, bilgi noktaları, quiz)
- `models/`     3B modeller (.glb)
- `gorseller/`  isteğe bağlı kapak görselleri

## Her eser için gönderilecekler
1. **3B model**: `.glb` (tek dosya, dokular içine gömülü). Gerekirse `.gltf` + dokular ya da `.obj/.fbx` da olur, biz çeviririz.
   - Boyut: tercihen 5 MB altı, en fazla 10 MB (telefonda müze Wi-Fi'ı ile hızlı açılsın).
   - Üçgen sayısı: 50–100 bin civarı yeterli.
   - Dokular: 2048×2048 px veya daha küçük, JPG/PNG.
   - Ölçek metre cinsinden olsun (AR'da gerçek boyutta görünür). Model yerde dursun, ön yüzü +Z'ye baksın.
   - Fotogrametri için: Polycam, RealityScan, Luma gibi uygulamalarla telefonda tarama yapılıp GLB dışa aktarılabilir.
2. **Kapak görseli** (isteğe bağlı): 1600×1200 px, JPG, 500 KB altı.
3. **Metin şablonu** (aşağıdakini kopyalayıp doldurun):

```
Kimlik (ör. sikke-02):
Bölüm (gemi / seramik / sikke):
Eser adı:
Dönem:
Köken / buluntu yeri:
Malzeme:
Boyut:
Envanter no:
Kısa özet (1 cümle, en fazla 120 karakter):
Hikâyesi (60–120 kelime):
Bilgi noktaları (2–5 adet; her biri başlık + 1–2 cümle; modelde nereyi gösterdiği):
  1.
  2.
  3.
Quiz (2–3 soru; 3 şık; doğru şık; 1 cümle açıklama):
  1.
  2.
Kaynakça / metni hazırlayan:
```

## Bilgi noktasının konumu
Eser sayfasının altındaki "İçerik ekleyenler için: bilgi noktası konumu bul" bölümünü açın, modelde ilgili yere dokunun. Çıkan satırı `data.js` içindeki `noktalar` listesine yapıştırın.

## Yayınlama (AR'ın tam çalışması için)
Telefonda "Odana yerleştir (AR)" için site kendi adresinde, HTTPS ile açılmalı. Ücretsiz seçenekler: GitHub Pages, Netlify, Cloudflare Pages. Klasörü olduğu gibi yükleyin, sonra `data.js` içindeki `siteAdresi` alanına yeni adresi yazın ve QR kodları sayfasından kodları indirin.

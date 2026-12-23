# İzmir Ticaret Tarihi Müzesi — Işınlanma Portalı ve Müze AR

İzmir Ticaret Odası Tarihi Müzesi İdeathon'u için "Hafızanın Mühendisleri" ekibiyle geliştirilen web tabanlı prototip.

## İçerik
- **Işınlanma portalı** (`index.html`) — Ziyaretçiyi Han Avlusu, Antik Liman, Kızlarağası Hanı ve Sardes sahnelerine "ışınlayan", Three.js ile çalışan etkileşimli sayfa. Eser bilgileri `eserler.js` içinde.
- **Han Avlusu ortamı** (`ortamlar/han-avlusu.html`) — Tek dosyalık, sesli/sessiz gezilebilen 3B han avlusu sahnesi.
- **Müze AR** (`muze-ar/`) — Telefonda QR ile açılan, eserleri (sikke, amfora, gemi) artırılmış gerçeklikte gösteren ve kısa quiz içeren uygulama. İçerik `muze-ar/data.js`, içerik ekleme rehberi `muze-ar/ICERIK-REHBERI.md`.

## Çalıştırma
Kurulum gerekmez. Klasörde basit bir sunucu başlatıp tarayıcıda açmak yeterli:
```bash
python -m http.server 8000
```
`http://localhost:8000` (portal) · `http://localhost:8000/muze-ar/` (AR)

## Teknolojiler
HTML · CSS · JavaScript · Three.js · model-viewer (WebXR/AR) · glTF/GLB

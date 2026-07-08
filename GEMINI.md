# G Asistan Geliştirme Prensipleri (Task 801-960)

## Ürün Tasarımı (UX/UI)
- **Kullanıcı Senaryosu:** Her özellik gerçek bir kullanıcı ihtiyacına dayanmalıdır (801).
- **Sadelik:** Gereksiz ekranlar kaldırılmalı, özellik kalabalığı önlenmelidir (802, 803).
- **Hızlı Değer:** Kullanıcı ilk 60 saniyede ürünün değerini görmelidir (804).
- **Hız:** En sık kullanılan işlemler 2 tıklamayı geçmemelidir (806).
- **Tutarlılık:** Tüm ekranlarda aynı tasarım dili kullanılmalıdır (811).

## Yazılım Mimarlığı
- **Hız & Performans:** İlk açılış < 2s, dashboard < 1s olmalıdır (821, 822).
- **Modülerlik:** Modüller gevşek bağlı (loose coupling) olmalıdır (862).
- **Veri Güvenliği:** Veri kaybı toleransı sıfır olmalıdır (860).
- **Offline First:** Çevrimdışı senaryolar birinci sınıf vatandaş olarak desteklenmelidir (919).

## Yapay Zekâ (AI) Etiği
- **Kullanıcı Kontrolü:** AI asla kullanıcı yerine karar vermemeli, sadece öneri sunmalıdır (831, 941).
- **Şeffaflık:** AI önerileri açıklanabilir ve dürüst olmalıdır (836, 948).
- **Onay:** Yanlış veri oluşturma ihtimalinde mutlaka kullanıcı onayı istenmelidir (837).

## Veri Yönetimi
- **Yaşam Döngüsü:** Her tablo için bir veri yaşam döngüsü tanımlanmalıdır (901).
- **Soft Delete:** Silinen veriler için soft-delete (çöp kutusu) tercih edilmelidir (902).
- **Audit Trail:** Tüm kritik işlemler loglanmalıdır (907).

---
*Bu belge projenin anayasası niteliğindedir ve her geliştirme bu kurallara göre değerlendirilir (960).*

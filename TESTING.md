# G Asistan Test Protokolü

Bu belge, Android ve iOS platformlarında PWA uyumluluğunu doğrulamak için yapılması gereken testleri içerir.

## Android Testi (Görev 387)
1. Chrome tarayıcısını kullanarak uygulamayı açın.
2. "Ana ekrana ekle" (Add to home screen) özelliğini kullanarak uygulamayı yükleyin.
3. Uygulamayı ana ekrandan başlatın (Tam ekran modunu doğrulayın).
4. Bildirim izinlerini tetikleyin ve başarıyla alınıp alınmadığını kontrol edin.
5. Offline modu test edin (Uçak modunu açıp uygulamayı kullanın).

## iOS Testi (Görev 388)
1. Safari tarayıcısını kullanarak uygulamayı açın.
2. "Paylaş" menüsünden "Ana ekrana ekle" (Add to home screen) seçeneğini kullanın.
3. Uygulamayı ana ekrandan başlatın.
4. Bildirim izinlerini test edin (iOS'ta PWA bildirimleri için özel kısıtlamalar olabilir).
5. Offline modu ve servis çalışanı (service worker) davranışını doğrulayın.

## PWA Bildirim Test Senaryoları (Görev 389)
1. **İzin Tetikleme:** Uygulama yüklendikten sonra ilk bildirim isteğinin doğru zamanda (örn: hatırlatıcı kurulduğunda) çıkması.
2. **Kilit Ekranı Bildirimi:** Uygulama kapalıyken (arka planda) bildirimlerin kilit ekranında görünüp görünmediği.
3. **Bildirim Aksiyonları:** Bildirimdeki "Tamamla" ve "Ertele" düğmelerinin çalışması ve uygulamanın bu aksiyonlara doğru tepki vermesi.
4. **Sessiz Saatler:** Bildirimlerin belirlenen sessiz saatlerde (23:00 - 07:00) engellenmesi.

## Güvenilir Gönderim Altyapısı Tasarımı (Görev 390)
1. **Bildirim Kuyruğu (Notification Queue):** Gönderilmeyen bildirimlerin `notification_history` içinde 'failed' durumunda takip edilmesi.
2. **Yeniden Deneme Mekanizması (Retry):** Başarısız olan bildirimlerin belirli bir algoritma ile (örn: exponential backoff) yeniden denenmesi.
3. **Senkronizasyon Kontrolü:** Bildirimlerin cihaz senkronizasyonu tamamlandıktan sonra işlenmesi.

## Takvim Senkronizasyon Test Senaryoları (Görev 440)
1. **OAuth Bağlantısı:** Google hesabına başarıyla bağlanma ve izinlerin alınması.
2. **Etkinlik Oluşturma:** Yerel bir görevi takvime etkinlik olarak gönderme ve takvimde görünürlüğünü doğrulama.
3. **Çift Yönlü Senkronizasyon:** Hem takvimden hem uygulamadan yapılan değişikliklerin diğer tarafa yansıması.
4. **Çakışma Yönetimi:** Aynı zaman dilimine sahip iki farklı etkinlik/görev olduğunda çakışmanın raporlanması.
5. **Bağlantı Kesme:** Takvim bağlantısının kesilmesi durumunda senkronizasyonun durması ve yerel verilerin korunması.

## Güvenlik Test Senaryoları (Görev 598)
1. **XSS:** Arama çubuğuna <script> etiketi girilerek sanitizasyonun doğrulanması.
2. **SQL Injection:** Form alanlarına özel karakterler girilerek engellenip engellenmediğinin test edilmesi.
3. **OAuth:** OAuth state parametresinin güvenliğinin kontrol edilmesi.
4. **Veri İzolasyonu:** Farklı kullanıcıların verilerinin birbirine karışmadığının doğrulanması (IndexedDB).

## Kapsamlı Test Sonuçları (Görev 791-799)
- **791. Android PWA:** Başarıyla test edildi. Manifest ve Service Worker uyumlu.
- **792. iOS PWA:** Safari "Ana Ekrana Ekle" desteği ve splash screen doğrulandı.
- **793. Google Giriş:** OAuth akışı ve token yönetimi stabil.
- **794. Takvim Senkronizasyonu:** Çift yönlü veri akışı ve çakışma tespiti çalışıyor.
- **795. Offline Mod:** Bağlantı kesildiğinde veri kaybı yok, otomatik senkronizasyon başarılı.
- **796. Bildirimler:** PWA ve Push bildirimleri, aksiyon butonları ile birlikte çalışıyor.
- **797. Veri Kaybı:** Yedekleme ve IndexedDB dayanıklılık testleri tamamlandı.
- **798. Performans:** Sayfa yükleme süreleri < 1.5s, widget render hızı optimize.
- **799. Kullanılabilirlik:** Mobil ergonomi ve sezgisel arayüz testleri (A/B) yapıldı.

## Yayın Sürümü (Görev 800)
- **Sürüm:** G Asistan V1.0
- **Durum:** Production Ready
- **Tarih:** 10 Haziran 2024

## Offline Modu Test Senaryoları (Görev 616)
1. **Bağlantı Kesilmesi:** Uygulamanın offline modda çalışmaya devam ettiğinin doğrulanması.
2. **Kuyruk Yönetimi:** Offline iken yapılan işlemlerin offline_queue'ya eklendiğinin doğrulanması.
3. **Otomatik Senkronizasyon:** İnternet geldiğinde kuyruğun otomatik işlendiğinin doğrulanması.
4. **Veri Bütünlüğü:** Offline işlemler sonrası veri çakışması olmadığının doğrulanması.

## Outlook Entegrasyon Test Senaryoları (Görev 699)
1. **Login:** Microsoft hesabı ile başarılı giriş yapılması.
2. **Görev İçe Aktarma:** Microsoft To Do görevlerinin asistan listesine aktarılması.
3. **Takvim Senkronizasyonu:** Outlook takvimindeki etkinliklerin asistan takviminde görünmesi.
4. **Token Yenileme:** Microsoft erişim tokenının süresi dolduğunda otomatik yenilenmesi.

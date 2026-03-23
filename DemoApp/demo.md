# Demo Notları

## Demo Food Ordering Uygulaması

Demo uygulama `DemoApp` klasöründe bulunmaktadır.

### Uygulama Özellikleri

| Modül | Özellikler |
|-------|------------|
| **Login** | Giriş, Kayıt, Şifre sıfırlama, 5 deneme sonrası hesap kilitleme |
| **Menu** | Kategori filtreleme, Arama, Ürün detayları |
| **Cart** | Sepete ekleme, Miktar güncelleme, Silme, Kupon kodu |
| **Checkout** | Adres, UPI/Kredi kartı ödeme, Sipariş onayı |

### Demo Uygulamayı Çalıştırma

```bash
cd DemoApp
npm install
npm start
```

Uygulama şu adreste çalışacaktır: **http://localhost:3000**

### Test Bilgileri

| Bilgi | Değer |
|-------|-------|
| URL | http://localhost:3000 |
| Email | test@example.com |
| Password | Test@1234 |

### Geçerli Kupon Kodları

| Kod | İndirim |
|-----|---------|
| SAVE10 | 10% indirim |
| FLAT5 | $5 indirim |
| WELCOME20 | 20% indirim |

### Playwright Testlerini Çalıştırma

```bash
cd AutomatedTests
npm install
npx playwright install
npm test #all test
npx playwright test --grep "TC_CART_001_06" --headed #specific one

```

Tüm `data-testid` attribute'ları Page Object'lerdeki locator'larla eşleşecek şekilde eklenmiştir.




## Playwright Test Hatası ve Çözümü

### Hata

```
Error: page.goto: net::ERR_CONNECTION_REFUSED at http://localhost:3000/menu
```

**Neden:** Demo uygulama sunucusu (`http://localhost:3000`) çalışmıyordu. Testler sunucuya bağlanamadı.

### Çözüm

`playwright.config.ts` dosyasına `webServer` konfigürasyonu eklendi:

```typescript
/* Start the demo app server before running tests */
webServer: {
  command: 'npm start',
  cwd: '../DemoApp',
  url: 'http://localhost:3000',
  reuseExistingServer: !process.env.CI,
  timeout: 30000,
},
```

### Konfigürasyon Açıklaması

| Özellik | Değer | Açıklama |
|---------|-------|----------|
| `command` | `npm start` | Sunucuyu başlatma komutu |
| `cwd` | `../DemoApp` | Komutun çalışacağı dizin |
| `url` | `http://localhost:3000` | Sunucunun hazır olup olmadığını kontrol edecek URL |
| `reuseExistingServer` | `!process.env.CI` | Yerel geliştirmede çalışan sunucuyu yeniden kullan |
| `timeout` | `30000` | Sunucunun başlaması için maksimum bekleme süresi (30sn) |

### Sonuç

Artık `npm test` çalıştırdığınızda Playwright otomatik olarak:
1. Önce DemoApp sunucusunu başlatır
2. Sunucunun hazır olmasını bekler
3. Testleri çalıştırır
4. Testler bittikten sonra sunucuyu kapatır
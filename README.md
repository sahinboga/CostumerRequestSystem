# Müşteri Talep Sistemi

Next.js, React, Redux Toolkit ve RTK Query ile geliştirilmiş müşteri talep (ticket) yönetim sistemi.

## Teknolojiler

- **React** + **Next.js 16**
- **Redux Toolkit** + **RTK Query** (global state & API)
- **JSON Server** (mock backend)
- **Tailwind CSS**

## Kurulum

```bash
npm install
```

## Çalıştırma

Uygulama JSON Server (mock API) ile birlikte çalışır. İki seçenek:

### 1. Her iki sunucuyu birlikte başlat (önerilen)

```bash
npm run dev:all
```

Bu komut Next.js (port 3000) ve JSON Server (port 3001) sunucularını aynı anda başlatır.

### 2. Ayrı terminallerde çalıştır

**Terminal 1 – Next.js:**
```bash
npm run dev
```

**Terminal 2 – JSON Server:**
```bash
npm run dev:api
```

Tarayıcıda [http://localhost:3000](http://localhost:3000) adresini açın.

## Ortam Değişkenleri

`.env.local` dosyası oluşturup (veya `.env.example`'dan kopyalayıp) API URL'ini ayarlayabilirsiniz:

```
NEXT_PUBLIC_API_URL=http://localhost:3001
```

Varsayılan değer `http://localhost:3001`'dir.

## API Endpoints (JSON Server)

| Method | Endpoint | Açıklama |
|--------|----------|----------|
| GET | `/requests` | Tüm talepleri listele |
| GET | `/requests/:id` | Tek talep getir |
| POST | `/requests` | Yeni talep oluştur |
| PATCH | `/requests/:id` | Talep güncelle (durum, yorum) |

## Test Hesapları

- **Standart kullanıcı:** `user@test.com` / `user123`
- **Admin:** `admin@test.com` / `admin123`

## Proje Yapısı

```
├── app/                 # Next.js App Router sayfaları
├── components/          # React bileşenleri
├── store/
│   ├── api/             # RTK Query API tanımları
│   └── slices/          # Redux slice'ları
├── lib/                 # Yardımcı fonksiyonlar, çeviriler
├── db.json              # JSON Server veritabanı
```

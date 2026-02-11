# Portfolio 2026

Modern ve profesyonel portfolio web sitesi - Next.js, TypeScript ve Tailwind CSS ile geliştirildi.

## 🚀 Kurulum

### Gereksinimler
- Node.js 18+ (LTS versiyonu önerilir)
- npm veya yarn

### Projeyi Çalıştırma

Geliştirme sunucusunu başlatmak için:

```bash
npm run dev
```

Tarayıcıda [http://localhost:3000](http://localhost:3000) adresini açarak projeyi görüntüleyebilirsiniz.

Sayfayı düzenlemek için `app/page.tsx` dosyasını değiştirebilirsiniz. Dosyayı kaydettiğinizde sayfa otomatik olarak güncellenir.

## 📦 Teknolojiler

- **Next.js 16** - React framework
- **TypeScript** - Tip güvenliği
- **Tailwind CSS 4** - Modern CSS framework
- **ESLint** - Kod kalitesi

## 🔗 GitHub'a Bağlama

1. GitHub'da yeni bir repository oluşturun:
   - GitHub.com'a giriş yapın
   - Sağ üstteki "+" butonuna tıklayın
   - "New repository" seçin
   - Repository adı: `Portfolio-2026` (veya istediğiniz isim)
   - Public veya Private seçin
   - **"Initialize this repository with a README" seçeneğini işaretlemeyin** (zaten README var)
   - "Create repository" butonuna tıklayın

2. Yerel repository'yi GitHub'a bağlayın:

```bash
git remote add origin https://github.com/KULLANICI_ADINIZ/Portfolio-2026.git
git branch -M main
git push -u origin main
```

**Not:** `KULLANICI_ADINIZ` kısmını kendi GitHub kullanıcı adınızla değiştirin.

## 🛠️ VS Code Eklentileri (Önerilen)

VS Code'da şu eklentileri kurmanız önerilir:

1. **Tailwind CSS IntelliSense** - Tailwind class'ları için otomatik tamamlama
2. **ESLint** - Kod kalitesi kontrolü
3. **Prettier** - Kod formatlama
4. **TypeScript and JavaScript Language Features** - TypeScript desteği (genelde varsayılan olarak gelir)

Eklentileri kurmak için:
- VS Code'da `Ctrl+Shift+X` tuşlarına basın
- Eklenti adını arayın
- "Install" butonuna tıklayın

## 🎨 Proje Yapısı

```
portfolio-2026/
├── app/              # Next.js App Router dosyaları
│   ├── page.tsx      # Ana sayfa
│   ├── layout.tsx    # Root layout
│   └── globals.css   # Global stiller
├── public/           # Statik dosyalar (resimler, ikonlar vb.)
├── package.json      # Proje bağımlılıkları
└── tsconfig.json     # TypeScript yapılandırması
```

## 📚 Öğrenme Kaynakları

- [Next.js Dokümantasyonu](https://nextjs.org/docs)
- [Next.js Öğretici](https://nextjs.org/learn)
- [Tailwind CSS Dokümantasyonu](https://tailwindcss.com/docs)

## 🚢 Deployment

En kolay deployment yöntemi [Vercel](https://vercel.com) kullanmaktır:

1. GitHub repository'nizi Vercel'e bağlayın
2. Otomatik olarak deploy edilecektir
3. Her push'ta otomatik güncellenir

Alternatif olarak:
- [Netlify](https://www.netlify.com)
- [AWS Amplify](https://aws.amazon.com/amplify/)
- Kendi sunucunuz

## 📝 Lisans

Bu proje kişisel kullanım içindir.

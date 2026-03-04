# Environment Setup Guide

## 📋 Overview

Aplikasi ini menggunakan **single `.env` file** untuk semua environment variables. File `.env.local` **tidak digunakan lagi**.

## 🔐 Environment Variables

### Database Configuration
```bash
DATABASE_URL="mysql://root@localhost:3306/db_gen_article"
```
- Format: `mysql://username:password@host:port/database_name`
- **Required**: Ya
- **Production**: Gunakan connection string MySQL production

### Authentication Configuration
```bash
AUTH_SECRET=""
AUTH_URL="http://localhost:3000"
```
- `AUTH_SECRET`: Generate dengan `openssl rand -base64 32`
- **Required**: Ya
- **Production**: **WAJIB** ganti dengan secret yang kuat!

### AI Provider Configuration
```bash
# Gemini API Key - https://makersuite.google.com/app/apikey
GEMINI_API_KEY=""

# OpenAI API Key - https://platform.openai.com/api-keys
OPENAI_API_KEY=""

# DeepSeek API Key - https://platform.deepseek.com/api-keys
DEEPSEEK_API_KEY=""

# Default AI Provider (gemini | openai | deepseek)
DEFAULT_AI_PROVIDER="gemini"

# Default Models
DEFAULT_GEMINI_MODEL="gemini-2.0-flash"
DEFAULT_OPENAI_MODEL="gpt-4o-mini"
DEFAULT_DEEPSEEK_MODEL="deepseek-chat"
```
- **Required**: Minimal satu provider harus diisi
- Bisa menggunakan multiple providers sekaligus

### Midtrans Payment Gateway
```bash
MIDTRANS_SERVER_KEY=""
MIDTRANS_CLIENT_KEY=""
MIDTRANS_IS_PRODUCTION="false"
```
- Dapatkan dari [Midtrans Dashboard](https://dashboard.midtrans.com)
- `MIDTRANS_IS_PRODUCTION`: `"true"` untuk production, `"false"` untuk sandbox

### Application Configuration
```bash
NODE_ENV="development"
NEXT_PUBLIC_APP_URL="http://localhost:3000"
```

## 🚀 Setup Steps

### 1. Copy Environment File
```bash
cp .env.example .env
```

### 2. Configure Database
```bash
# Edit .env dan sesuaikan DATABASE_URL
DATABASE_URL="mysql://root:password@localhost:3306/db_gen_article"
```

### 3. Generate AUTH_SECRET
```bash
openssl rand -base64 32
# Copy hasilnya ke .env
AUTH_SECRET="hasil-dari-openssl"
```

### 4. Setup Database
```bash
# Buat database
mysql -u root -p -e "CREATE DATABASE db_gen_article;"

# Jalankan migration
npx prisma migrate dev --name init

# Jalankan seeder
npx prisma db seed
```

### 5. Configure API Keys
Isi API keys yang diperlukan di `.env`:
```bash
GEMINI_API_KEY="your-gemini-api-key"
# atau
OPENAI_API_KEY="your-openai-api-key"
# atau
DEEPSEEK_API_KEY="your-deepseek-api-key"
```

### 6. Run Development Server
```bash
npm run dev
```

## 🔒 Security Best Practices

### Production Checklist
- [ ] Generate `AUTH_SECRET` yang baru dan kuat
- [ ] Gunakan database MySQL production
- [ ] Set `MIDTRANS_IS_PRODUCTION="true"`
- [ ] Gunakan API keys production
- [ ] Set `NODE_ENV="production"`
- [ ] Update `AUTH_URL` dan `NEXT_PUBLIC_APP_URL` ke domain production
- [ ] **Jangan commit `.env` ke Git!**

### Default Credentials (Development Only)
```
Email: admin@example.com
Password: admin123
```
**⚠️ GANTI password admin di production!**

## 📝 Available Scripts

```bash
# Development
npm run dev          # Start development server

# Database
npm run db:migrate   # Run migrations
npm run db:seed      # Seed database
npm run db:generate  # Generate Prisma Client
npm run db:push      # Push schema to database
npm run db:studio    # Open Prisma Studio

# Production
npm run build        # Build for production
npm run start        # Start production server

# Linting
npm run lint         # Run ESLint
```

## 🐛 Troubleshooting

### Environment Validation Error
Jika muncul error validasi environment:
```bash
# Pastikan semua required variables terisi di .env
# Cek typo pada nama variables
```

### Database Connection Error
```bash
# Pastikan MySQL running
# Cek DATABASE_URL format
# Pastikan database sudah dibuat
```

### Migration Error
```bash
# Reset migrations
rm -rf prisma/migrations
npx prisma migrate dev --name init
```

## 📚 Additional Resources

- [Prisma Documentation](https://www.prisma.io/docs)
- [Next.js Documentation](https://nextjs.org/docs)
- [NextAuth.js Documentation](https://next-auth.js.org/)
- [Midtrans Documentation](https://docs.midtrans.com/)

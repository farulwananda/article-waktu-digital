# AI SEO Article Generator App

Aplikasi pembuat artikel SEO-optimized dengan bantuan AI. Buat konten berkualitas tinggi dalam hitungan detik dengan dukungan multi-AI provider (Gemini, OpenAI, DeepSeek).

![Next.js](https://img.shields.io/badge/Next.js-16.1.6-black?logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5.9.3-blue?logo=typescript)
![Prisma](https://img.shields.io/badge/Prisma-6.19.2-green?logo=prisma)
![MySQL](https://img.shields.io/badge/Database-MySQL-orange?logo=mysql)

## 🚀 Fitur Utama

### Untuk Client
- ✅ **Generate Artikel AI** - Buat artikel SEO dalam detik
- ✅ **Multi-AI Provider** - Gemini, OpenAI, DeepSeek
- ✅ **SEO Optimization** - Keyword research & analysis
- ✅ **Article History** - Lihat riwayat artikel
- ✅ **Subscription Management** - Upgrade paket kapan saja
- ✅ **Transaction History** - Pantau pembayaran

### Untuk Admin
- ✅ **User Management** - CRUD users
- ✅ **Package Management** - CRUD paket subscription
- ✅ **Transaction Monitoring** - Lihat semua transaksi
- ✅ **Dashboard Analytics** - Statistik platform

## 📋 Tech Stack

| Category | Technology |
|----------|-----------|
| **Framework** | Next.js 16.1.6 (App Router) |
| **Language** | TypeScript 5.9.3 |
| **Database** | MySQL |
| **ORM** | Prisma 6.19.2 |
| **Authentication** | NextAuth.js v5 |
| **UI Components** | Radix UI + Tailwind CSS |
| **AI Providers** | Gemini, OpenAI, DeepSeek |
| **Payment** | Midtrans |

## 🏗️ Project Structure

```
article-ai-generator-app/
├── app/
│   ├── (public)/           # Landing page
│   ├── dashboard/          # Client dashboard
│   ├── panel/              # Admin panel
│   ├── api/                # API routes
│   ├── components/         # UI components (Atomic Design)
│   │   ├── atoms/          # Basic components
│   │   ├── molecules/      # Combined atoms
│   │   ├── organisms/      # Complex components
│   │   └── ui/             # shadcn components
│   └── lib/                # Utilities & configs
├── prisma/
│   ├── schema.prisma       # Database schema
│   ├── migrations/         # Database migrations
│   └── seed.ts             # Database seeder
├── .env                    # Environment variables
└── package.json
```

## 🛠️ Setup & Installation

### Prerequisites
- Node.js 18+ 
- MySQL 8+
- npm/yarn

### 1. Clone Repository
```bash
git clone <repository-url>
cd article-ai-generator-app
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Setup Environment Variables
```bash
# Copy example env
cp .env.example .env

# Edit .env dan sesuaikan:
# - DATABASE_URL
# - AUTH_SECRET (generate dengan: openssl rand -base64 32)
# - AI Provider API Keys (GEMINI_API_KEY, OPENAI_API_KEY, dll)
# - Midtrans Keys (jika pakai payment)
```

### 4. Setup Database
```bash
# Buat database MySQL
mysql -u root -p -e "CREATE DATABASE db_gen_article;"

# Jalankan migrations
npm run db:migrate

# Seed database (buat data awal)
npm run db:seed
```

### 5. Run Development Server
```bash
npm run dev
```

Buka [http://localhost:3000](http://localhost:3000)

## 📝 Important Commands

### Development
```bash
npm run dev              # Start development server
npm run build            # Build for production
npm run start            # Start production server
npm run lint             # Run ESLint
```

### Database
```bash
npm run db:migrate       # Run migrations (dev)
npm run db:generate      # Generate Prisma Client
npm run db:push          # Push schema to database
npm run db:seed          # Seed database
npm run db:studio        # Open Prisma Studio
npm run db:reset         # Reset database + seed
```

### Environment & Validation
```bash
npm run env:validate     # Validate environment variables
```

## 👥 Default Users

Setelah menjalankan seeder, gunakan credentials berikut:

### Admin Account
```
Email: admin@example.com
Password: admin123
Role: ADMIN
Access: /panel (Admin Panel)
```

### Client Account
```
Email: user@example.com
Password: user123
Role: CLIENT
Access: /dashboard (Client Dashboard)
```

## 🌐 Routes & Endpoints

### Public Routes
| Route | Description |
|-------|-------------|
| `/` | Landing page |
| `/login` | Login page |
| `/api/packages` | Get all packages (public) |

### Client Routes (Protected)
| Route | Description |
|-------|-------------|
| `/dashboard` | Client dashboard |
| `/dashboard/generate` | Generate article |
| `/dashboard/articles` | Article history |
| `/dashboard/my-transactions` | Transaction history |
| `/dashboard/billing` | Upgrade package |

### Admin Routes (Protected)
| Route | Description |
|-------|-------------|
| `/panel` | Admin dashboard |
| `/panel/users` | User management |
| `/panel/packages` | Package management |
| `/panel/transactions` | Transaction monitoring |

### API Endpoints
| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| `GET` | `/api/my-subscription` | ✅ | Get user subscription |
| `POST` | `/api/transaction/create` | ✅ | Create transaction |
| `POST` | `/api/article` | ✅ | Generate article |
| `POST` | `/api/seo-outline` | ✅ | Generate SEO outline |
| `GET` | `/api/admin/users` | ✅ Admin | Get all users |
| `POST` | `/api/admin/users` | ✅ Admin | Create user |
| `PUT` | `/api/admin/users/[id]` | ✅ Admin | Update user |
| `DELETE` | `/api/admin/users/[id]` | ✅ Admin | Delete user |
| `GET` | `/api/admin/packages` | ✅ Admin | Get all packages |
| `POST` | `/api/admin/packages` | ✅ Admin | Create package |
| `PUT` | `/api/admin/packages/[id]` | ✅ Admin | Update package |
| `DELETE` | `/api/admin/packages/[id]` | ✅ Admin | Delete package |

## 🔐 Environment Variables

### Required Variables
```bash
# Database
DATABASE_URL="mysql://root@localhost:3306/db_gen_article"

# Authentication
AUTH_SECRET="your-secret-key-here"
AUTH_URL="http://localhost:3000"

# AI Providers (minimal 1)
GEMINI_API_KEY="your-gemini-key"
OPENAI_API_KEY="your-openai-key"
DEEPSEEK_API_KEY="your-deepseek-key"

# Default AI Settings
DEFAULT_AI_PROVIDER="gemini"
DEFAULT_GEMINI_MODEL="gemini-2.0-flash"
```

### Optional Variables
```bash
# Midtrans (Payment Gateway)
MIDTRANS_SERVER_KEY="your-server-key"
MIDTRANS_CLIENT_KEY="your-client-key"
MIDTRANS_IS_PRODUCTION="false"

# Application
NODE_ENV="development"
NEXT_PUBLIC_APP_URL="http://localhost:3000"
```

## 📦 Database Schema

### Main Models
- **User** - Users (CLIENT & ADMIN)
- **Package** - Subscription packages (FREE, BASIC, PRO, ENTERPRISE)
- **Subscription** - User subscriptions
- **Transaction** - Payment transactions
- **Usage** - Article generation usage tracking
- **Account** - NextAuth accounts
- **Session** - NextAuth sessions

## 🎨 UI Components (Atomic Design)

### Atoms
- ThemeToggle
- ErrorBoundary

### Molecules
- ToastProvider
- ThemeProvider
- AuthProvider

### Organisms
- AiProviderSelector
- AnalyzerPanel
- ArticleEditor
- Controls
- FormInput
- SeoPanel
- UserMenu

### UI (shadcn)
- Button, Card, Badge, Input, Dialog, dll

## 🚀 Deployment

### Production Checklist
- [ ] Generate new `AUTH_SECRET` (strong random string)
- [ ] Use production MySQL database
- [ ] Set `MIDTRANS_IS_PRODUCTION="true"`
- [ ] Use production API keys
- [ ] Set `NODE_ENV="production"`
- [ ] Update `AUTH_URL` & `NEXT_PUBLIC_APP_URL`
- [ ] Change default admin password
- [ ] Enable HTTPS
- [ ] Set up monitoring

### Build for Production
```bash
npm run build
npm start
```

## 🧪 Testing

```bash
# Validate environment
npm run env:validate

# Check database connection
npx prisma studio

# Test API endpoints
curl http://localhost:3000/api/packages
```

## 📚 Additional Documentation

- [Environment Setup Guide](ENV_SETUP.md)
- [Code Audit Summary](CODE_AUDIT_SUMMARY.md)
- [Prisma Documentation](https://www.prisma.io/docs)
- [Next.js Documentation](https://nextjs.org/docs)
- [NextAuth.js Documentation](https://next-auth.js.org/)

## 🤝 Contributing

1. Fork the repository
2. Create feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit changes (`git commit -m 'Add AmazingFeature'`)
4. Push to branch (`git push origin feature/AmazingFeature`)
5. Open Pull Request

## 📄 License

ISC License - see LICENSE file for details.

## 👨‍💻 Author

AI SEO Article Generator App

Built with ❤️ using Next.js, TypeScript, Prisma, and MySQL

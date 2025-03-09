# Blog Platform

A full-stack blog platform built with Next.js 14, Drizzle ORM, and PostgreSQL.

## 🚀 Features

- **Authentication**: JWT-based auth with HTTP-only cookies
- **CRUD Operations**: Full post management (Create, Read, Update, Delete)
- **User Profiles**: Customizable user profiles
- **Search**: Full-text search across posts
- **Tags**: Organize posts with tags
- **Responsive Design**: Mobile-friendly UI
- **FSD Architecture**: Feature-Sliced Design for scalable codebase

## 🛠️ Tech Stack

### Frontend
- Next.js 14 (App Router)
- TypeScript
- Tailwind CSS
- React Hooks

### Backend
- Next.js API Routes
- Drizzle ORM
- PostgreSQL
- JWT (jose)
- bcryptjs

## 📁 Project Structure

```
src/
├── app/              # Next.js App Router pages & API
├── entities/         # Business entities (User, Post)
├── features/         # User-facing features (auth, search)
├── shared/           # Shared utilities and UI components
└── widgets/          # Composite components (Header, Footer)
```

## 🚦 Getting Started

### Prerequisites
- Node.js 18+
- PostgreSQL 15+

### Installation

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```

3. Set up environment variables:
   ```bash
   cp .env.example .env
   # Edit .env with your database credentials
   ```

4. Run database migrations:
   ```bash
   npm run db:push
   ```

5. Start development server:
   ```bash
   npm run dev
   ```

6. Open [http://localhost:3000](http://localhost:3000)

## 📝 API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `POST /api/auth/logout` - Logout user

### Posts
- `GET /api/posts` - Get all posts (with pagination)
- `GET /api/posts/:id` - Get single post
- `POST /api/posts` - Create new post (auth required)
- `PUT /api/posts/:id` - Update post (auth required)
- `DELETE /api/posts/:id` - Delete post (auth required)
- `GET /api/posts/my` - Get current user's posts

### Profile
- `GET /api/profile` - Get current user profile
- `PUT /api/profile` - Update profile

### Search
- `GET /api/search?q=query` - Search posts

## 🔒 Environment Variables

```env
DATABASE_URL=postgresql://user:password@localhost:5432/blog
JWT_SECRET=your-secret-key-change-in-production
```

## 📚 Learning Outcomes

This project demonstrates:
- JWT authentication patterns
- CRUD operations on full stack
- Database relations with Drizzle
- FSD architecture principles
- TypeScript best practices
- Next.js App Router

## 🤝 Contributing

1. Create a feature branch
2. Make your changes
3. Submit a PR

## 📄 License

MIT

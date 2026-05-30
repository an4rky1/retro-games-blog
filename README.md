# Blog Platform

![License](https://img.shields.io/badge/license-MIT-green)
![Next.js](https://img.shields.io/badge/Next.js-14-black)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue)

## Overview

Full-stack blog platform with JWT authentication, full-text search, tags, and user profiles. Built with Feature-Sliced Design architecture for scalability, smooth scroll with Lenis, and Zod validation.

## Features

- **Authentication** — JWT-based auth with HTTP-only cookies
- **CRUD Operations** — Full post management (Create, Read, Update, Delete)
- **User Profiles** — Customizable user profiles and avatars
- **Search** — Full-text search across posts
- **Tags** — Organize posts with tags and categories
- **Smooth Scroll** — Lenis-powered smooth scrolling experience
- **FSD Architecture** — Feature-Sliced Design for scalable codebase

## Tech Stack

| Category    | Technology           |
|-------------|---------------------|
| Framework   | Next.js 14          |
| Language    | TypeScript          |
| Styling     | Tailwind CSS 3      |
| Database    | PostgreSQL          |
| ORM         | Drizzle ORM         |
| Validation  | Zod                 |
| Animations  | Framer Motion       |
| Scroll      | Lenis               |
| Auth        | JWT (jose)          |

## Project Structure

```
src/
├── app/                  # Next.js App Router (pages, layout)
│   ├── api/              # API routes
│   ├── dashboard/
│   ├── login/
│   ├── posts/
│   ├── profile/
│   ├── register/
│   ├── search/
│   └── page.tsx
├── db/                   # Database schema (Drizzle ORM)
├── entities/             # Business entities
│   ├── post/             # Post entity
│   └── user/             # User entity
├── features/             # User-facing features
│   ├── auth-by-email/    # Email authentication
│   ├── create-post/      # Post creation
│   └── search/           # Search
├── shared/               # Shared code
│   ├── hooks/            # Shared hooks
│   ├── lib/              # Shared utilities
│   ├── types/            # Shared types
│   └── ui/               # UI primitives
└── widgets/              # Complex components
    └── header/
```

## Getting Started

```bash
npm install
docker-compose up -d
npm run db:migrate
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Environment Variables

```env
DATABASE_URL=postgresql://user:password@localhost:5432/blog
JWT_SECRET=your_secret_key
```

## License

MIT

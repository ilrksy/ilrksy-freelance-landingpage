<div align="center">
<a name="readme-top"></a>

![Freelance Before You Graduate](./cover.png)

<img src="./logo.svg" width="60" height="60" alt="">

# Freelance Before You Graduate

A student freelancing concept with a public landing page, account routes and a dashboard of example jobs.

[Quick start](#quick-start)  ·  [Walkthrough](#walkthrough)  ·  [Source guide](#source-guide)  ·  [Production build](#production-build)

<kbd>Next.js</kbd> <kbd>React</kbd> <kbd>TypeScript</kbd> <kbd>Framer Motion</kbd>

</div>

---

## Quick start

Use Node.js 22 and npm from the repository root.

For account flows, provide a local PostgreSQL database and a private `SESSION_SECRET` in `.env.local` alongside `DATABASE_URL`. Set up the tables described in [the schema](src/db/schema.ts) in your development database. The Drizzle configuration has a separate local connection setting. Check it before applying schema changes.

```sh
npm install
npm run dev
```

Open the URL printed in the terminal.

## Walkthrough

Check the landing page first, then use a test account to verify the login and dashboard routes.

## Source guide

| File | Responsibility |
| :--- | :--- |
| [`src/app/page.tsx`](src/app/page.tsx) | Public landing page |
| [`src/app/dashboard/page.tsx`](src/app/dashboard/page.tsx) | Student dashboard |
| [`src/db/schema.ts`](src/db/schema.ts) | Database tables |
| [`src/lib/auth.ts`](src/lib/auth.ts) | Password and session logic |

## Production build

Run `npm run build` to create the Next.js production build, then `npm start` to serve it.

<p align="right"><a href="#readme-top">↑ Back to top</a></p>

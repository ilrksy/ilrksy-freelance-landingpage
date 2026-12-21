<div align="center">
<a name="readme-top"></a>

![Freelance Before You Graduate](./cover.png)

<img src="./logo.svg" width="60" height="60" alt="">

# Freelance Before You Graduate

A student freelancing concept with a public landing page, account routes and a dashboard of example jobs.

[Quick start](#quick-start)  ·  [Walkthrough](#walkthrough)  ·  [Source guide](#source-guide)  ·  [Production build](#production-build)

[Visit website](https://ilrksy-freelance-landingpage.onrender.com/) · [Portfolio](https://ilrksy.com/)

<kbd>Next.js</kbd> <kbd>React</kbd> <kbd>TypeScript</kbd> <kbd>Framer Motion</kbd>

</div>

<!-- tour -->
## Preview

[![Freelance Before You Graduate](./tour.png)](./sample.mp4)

[Watch the sample video](./sample.mp4) · [Open the full preview](./tour.png)

Local preview with external requests blocked. Remote media and account data may be absent.

### How to use this project

1. Configure a development PostgreSQL database before testing accounts.
2. Browse the landing page and sign in with a disposable test account.
3. Open the dashboard and sign out before testing the next account.

<!-- /tour -->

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

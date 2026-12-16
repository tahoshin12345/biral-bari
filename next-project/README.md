# Biral Bari

Cat boarding marketplace, account registration, sign-in, and role-based dashboards, built with Next.js.

## Run the app

```bash
npm install
npm run dev
```

## PostgreSQL registration database

1. Create a PostgreSQL database with your preferred provider.
2. Copy `.env.example` to `.env.local` and set `DATABASE_URL` to your provider's connection string. Keep `.env.local` private; it is ignored by Git.
3. Apply the database schema:

   ```bash
   npm run db:migrate
   ```

The registration form is available at `/register`. It stores cat-owner and sitter accounts in the `users` table, then redirects to `/login?registered=1`. Passwords are stored as salted scrypt hashes, never as plain text.

Sign in at `/login`. A successful sign-in creates a seven-day, database-backed session using an HTTP-only cookie and redirects to `/dashboard`, which loads the authenticated account and displays owner- or sitter-specific information. Signing out revokes the session. Apply migrations after updating the database schema with `npm run db:migrate`.

Booking management is not implemented yet; the dashboards show the account profile and role-specific next steps without inventing booking data.

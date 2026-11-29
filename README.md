# Arlanda Tours and Travel: Safari Guest Feedback website

A single-purpose website: after their trip, guests fill in the **Safari Guest Feedback Form**
(built from `ARLANDA_TOURS_AND_TRAVEL_LTD_INFO_FORM.docx`) and send their feedback to the Arlanda admin team. Responses are stored
in a database and reviewed in a private admin area.

## Public pages
- `/` home page: how it works and a photo gallery
- `/feedback` the guest feedback form (10 steps, one per section of the supplied Word form; `/guest-form` redirects here)
- `/contact`, `/privacy`

## The form
Sections 1 to 9 follow the Word form question by question, with the same options. Section 10 (guest
confirmation) is the last step. Only **Full Name** and **Email** are required; everything else is optional.
Name, email and phone are copied onto each response so they appear in the admin list.
The starter questions live in `src/lib/db/seed-data.ts`. Admins can also edit them in **Admin → Forms**.

## Branding
- Colours come from the logo: navy (`forest` scale) and golden yellow (`clay` scale) in `tailwind.config.ts`.
- Favicon / app icons: `src/app/icon.png`, `src/app/apple-icon.png`, `src/app/favicon.ico` (the Arlanda emblem).
- Photos are in `public/images`; the text for tour ideas and destinations is in `src/lib/media.ts`.
- Contact details are in `src/lib/contact.ts`.

## Run it
```bash
cp .env.example .env.local   # fill in TURSO_DATABASE_URL, AUTH_SECRET, ADMIN_SETUP_TOKEN
npm install
npm run dev                  # http://localhost:3000
npm test                     # unit tests
```
For local testing you can use `TURSO_DATABASE_URL=file:local.db` with `ALLOW_LOCAL_DB=true`.
On first run, open `/admin/setup` with your `ADMIN_SETUP_TOKEN` to create the first admin.
Deploy with `render.yaml` (Render) and a Turso Cloud database.

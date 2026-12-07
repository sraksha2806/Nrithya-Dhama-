# Nrithya Dhama website (MVP)

A responsive Next.js website with Home, About, Programmes, Gallery, Admissions, Contact, a Supabase-backed enquiry form, and a staff login/dashboard for reviewing and updating enquiry statuses.

## 1. Install and run

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## 2. Configure Supabase (needed for saved enquiries and admin)

1. Create a project at https://supabase.com.
2. In Project Settings > API, copy the Project URL and anon/public key.
3. Copy `.env.example` to `.env.local` and fill in:

```env
NEXT_PUBLIC_SUPABASE_URL=https://YOUR_PROJECT.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=YOUR_SUPABASE_ANON_KEY
```

4. In Supabase > SQL Editor, run `supabase/schema.sql`.
5. In Supabase Authentication > Providers, keep Email enabled. Disable public sign-ups after creating staff accounts.
6. In Authentication > Users, manually invite/create accounts only for Dr Rekha Raju and authorized staff.
7. Restart the development server after editing `.env.local`.

**Important security note:** This MVP's RLS policy allows authenticated users to manage enquiries. Keep public sign-ups disabled and create accounts only for authorized staff. For a larger deployment, add role-based staff permissions and audit logging before inviting more users.

## 3. Pages

- `/` Home
- `/about` About
- `/programmes` Programmes
- `/gallery` Seven supplied YouTube videos
- `/admissions` Enquiry form
- `/contact` Contact details and enquiry form
- `/admin/login` Staff login
- `/admin` Enquiry dashboard (requires Supabase setup and staff login)

## 4. Deploy

Push the project to GitHub, import it into Vercel, and add the two environment variables from `.env.local` in Vercel Project Settings > Environment Variables. Deploy. Never commit `.env.local` or share your Supabase keys.

## 5. Content and permissions

Review all text, contact details, address, and video embeds before publishing. Ensure the academy has permission to publish identifiable student images/videos. The project intentionally does not invent class timings, fees, awards, testimonials, or founder biography.

## MVP limits

This version includes working enquiry persistence and status management once Supabase is configured. Video entries are currently maintained in the source code, not through an admin editor. Events management, student records, attendance, fee management, chatbot, and advanced analytics are not included in this MVP.

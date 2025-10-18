# SLTC Uni Votes - Setup Guide

## Email Confirmation Setup

By default, Supabase requires email confirmation for new user registrations. This is a security feature to verify user email addresses.

### For Development/Testing

If you want to disable email confirmation during development:

1. Go to your Supabase Dashboard
2. Navigate to **Authentication** → **Providers** → **Email**
3. Scroll down to **Email Confirmation**
4. Toggle **OFF** the "Enable email confirmations" option
5. Click **Save**

**Note:** Users will be able to log in immediately after registration without email confirmation.

### For Production

Keep email confirmation **enabled** for security. Make sure to:

1. **Configure Email Settings:**
   - Go to **Authentication** → **Email Templates**
   - Customize the confirmation email template
   - Add your organization's branding

2. **Set up Custom SMTP (Optional but Recommended):**
   - Go to **Project Settings** → **Auth**
   - Scroll to **SMTP Settings**
   - Configure your own email service (Gmail, SendGrid, etc.)
   - This ensures better email deliverability

3. **Email Deliverability Tips:**
   - Emails may go to spam folder initially
   - Ask users to check spam/junk folders
   - Whitelist your sending domain
   - Use a custom domain for better deliverability

### Troubleshooting Email Issues

**Email not received?**

1. **Check Spam/Junk Folder** - Supabase emails often end up here initially
2. **Wait 5-10 minutes** - Email delivery can be delayed
3. **Check Supabase Logs:**
   - Go to **Authentication** → **Users**
   - Find the user and check their confirmation status
4. **Resend Confirmation:**
   - Users can request a new confirmation email from the login page
5. **Verify Email Settings:**
   - Ensure SMTP is configured correctly
   - Check Supabase service status

### Email Domains

This system only allows registration with:
- `@sltc.ac.lk`
- `@sltc.edu`

Make sure users register with valid SLTC email addresses.

## Database Setup

Run the SQL scripts in order:

\`\`\`bash
# In Supabase SQL Editor, run these scripts in order:
1. scripts/001_create_tables.sql
2. scripts/002_create_policies.sql
3. scripts/003_create_profile_trigger.sql
4. scripts/004_create_vote_count_function.sql
5. scripts/005_enable_realtime.sql
\`\`\`

## Creating Admin Users

After a user registers, you can manually set them as admin:

1. Go to Supabase Dashboard → **Table Editor** → **profiles**
2. Find the user by email
3. Change their `role` from `student` to `admin`
4. User must log out and log back in to access admin dashboard

## Environment Variables

Make sure these are set in your Vercel project or `.env.local`:

\`\`\`
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
NEXT_PUBLIC_DEV_SUPABASE_REDIRECT_URL=http://localhost:3000/student
\`\`\`

## Running the Application

\`\`\`bash
npm install
npm run dev
\`\`\`

Visit `http://localhost:3000` to see the landing page.

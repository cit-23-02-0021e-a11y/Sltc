# Supabase Email Configuration Guide

## Problem
Registration emails are not being sent, and users cannot confirm their accounts.

## Solution Options

### Option 1: Disable Email Confirmation (For Testing Only)

1. Go to your Supabase Dashboard
2. Navigate to **Authentication** → **Providers** → **Email**
3. Scroll down to **Email Confirmation**
4. **Uncheck** "Enable email confirmations"
5. Click **Save**

Now users can register and login immediately without email confirmation.

⚠️ **Warning**: This is only for testing. In production, you should enable email confirmation for security.

---

### Option 2: Configure Email Provider (For Production)

#### Using Supabase's Built-in Email (Recommended for Testing)

Supabase provides limited free emails for testing:
1. Go to **Authentication** → **Email Templates**
2. Verify that templates are configured
3. Test by registering with a real email address

**Limitations**: 
- Limited to 4 emails per hour
- May go to spam folder
- Not reliable for production

#### Using Custom SMTP (Recommended for Production)

1. Go to **Project Settings** → **Auth** → **SMTP Settings**
2. Enable **Custom SMTP**
3. Configure your SMTP provider:

**Example with Gmail:**
\`\`\`
SMTP Host: smtp.gmail.com
SMTP Port: 587
SMTP User: your-email@gmail.com
SMTP Password: your-app-password (not regular password!)
Sender Email: your-email@gmail.com
Sender Name: SLTC Uni Votes
\`\`\`

**Example with SendGrid:**
\`\`\`
SMTP Host: smtp.sendgrid.net
SMTP Port: 587
SMTP User: apikey
SMTP Password: your-sendgrid-api-key
Sender Email: noreply@yourdomain.com
Sender Name: SLTC Uni Votes
\`\`\`

4. Click **Save**
5. Test by registering a new user

---

## Checking if Users are Created

Even if emails aren't sent, users are still created in Supabase:

1. Go to **Authentication** → **Users**
2. You should see registered users listed
3. If email confirmation is enabled, they will show as "unconfirmed"

---

## Manual Email Confirmation (For Testing)

If you need to manually confirm a user:

1. Go to **Authentication** → **Users**
2. Find the user
3. Click on the user
4. Click **Confirm Email**

---

## Recommended Setup for SLTC Voting System

**For Development/Testing:**
- Disable email confirmation temporarily
- Test all functionality
- Re-enable before production

**For Production:**
- Use custom SMTP with a reliable provider (SendGrid, AWS SES, etc.)
- Enable email confirmation
- Customize email templates with SLTC branding
- Test thoroughly before launch

---

## Troubleshooting

### Emails going to spam
- Configure SPF, DKIM, and DMARC records for your domain
- Use a reputable SMTP provider
- Avoid using Gmail for production

### Users not appearing in database
- Check if SQL scripts have been executed (especially `003_create_profile_trigger.sql`)
- Check Supabase logs for errors
- Verify RLS policies are not blocking inserts

### "Failed to fetch" error
- Check internet connection
- Verify Supabase project is not paused
- Check browser console for CORS errors

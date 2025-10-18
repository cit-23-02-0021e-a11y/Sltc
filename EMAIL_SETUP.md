# Email Confirmation Setup Guide

## Problem: Confirmation Emails Not Arriving

If users are not receiving confirmation emails after registration, follow these steps:

## Quick Fix for Development/Testing

**Disable Email Confirmation in Supabase:**

1. Go to your Supabase Dashboard: https://supabase.com/dashboard
2. Select your project
3. Navigate to **Authentication** → **Providers**
4. Click on **Email** provider
5. Scroll down to find **"Confirm email"** toggle
6. **Turn OFF** the "Confirm email" option
7. Click **Save**

After disabling email confirmation:
- Users can register and login immediately without email verification
- No confirmation email will be sent
- Perfect for development and testing

## Production Setup (Recommended)

For production, keep email confirmation enabled but configure reliable email delivery:

### Option 1: Use Supabase's Built-in Email (Limited)
- Free tier has limited email sending
- Emails may go to spam
- Not recommended for production

### Option 2: Configure Custom SMTP (Recommended)

1. Go to **Authentication** → **Email Templates** → **SMTP Settings**
2. Configure your SMTP provider:

**Using Gmail:**
\`\`\`
Host: smtp.gmail.com
Port: 587
Username: your-email@gmail.com
Password: [App Password - not your regular password]
Sender email: your-email@gmail.com
Sender name: SLTC Uni Votes
\`\`\`

**Using SendGrid:**
\`\`\`
Host: smtp.sendgrid.net
Port: 587
Username: apikey
Password: [Your SendGrid API Key]
Sender email: noreply@yourdomain.com
Sender name: SLTC Uni Votes
\`\`\`

**Using AWS SES, Mailgun, or other providers:**
- Follow their SMTP configuration documentation
- Add the credentials in Supabase SMTP settings

### Option 3: Custom Email Templates

1. Go to **Authentication** → **Email Templates**
2. Customize the "Confirm signup" template
3. Make it match your SLTC branding
4. Ensure the confirmation link is prominent

## Testing Email Delivery

After setup:
1. Register a new test user
2. Check inbox and spam folder
3. Verify the confirmation link works
4. Test with different email providers (Gmail, Outlook, etc.)

## Current System Behavior

The registration system now automatically detects if email confirmation is enabled:

- **If disabled:** Shows "Registration successful! You can now login" and auto-switches to login tab
- **If enabled:** Shows "Please check your email for confirmation link"

## Troubleshooting

**Emails going to spam:**
- Configure SPF, DKIM, and DMARC records for your domain
- Use a custom domain email (not Gmail/Yahoo)
- Warm up your email sending reputation

**Emails not sending at all:**
- Check Supabase logs in Dashboard → Logs
- Verify SMTP credentials are correct
- Check your email provider's sending limits
- Ensure your IP is not blacklisted

**Users can't login after registration:**
- Verify email confirmation is disabled OR user clicked confirmation link
- Check Supabase Authentication → Users to see user status
- Look for "email_confirmed_at" timestamp

## For SLTC Admins

Recommended production setup:
1. Keep email confirmation enabled for security
2. Use institutional email server (if available) or SendGrid
3. Customize email templates with SLTC branding
4. Set up proper DNS records for email deliverability
5. Monitor email delivery rates in your SMTP provider dashboard

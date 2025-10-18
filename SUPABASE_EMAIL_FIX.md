# Email Confirmation Issue Fix කරන විදිය

## Problem: Registration කරද්දී email එකක් එන්නේ නැහැ

Supabase default settings වලින් email confirmation enable වෙලා තියෙනවා, ඒත් development mode එකේ emails යවන්නේ නැහැ. මේක fix කරන්න ඔයාට Supabase dashboard එකේ settings change කරන්න ඕනේ.

## Solution 1: Email Confirmation Disable කරන්න (Recommended for Development)

### Step-by-Step Instructions:

1. **Supabase Dashboard එකට යන්න**
   - Browser එකේ https://supabase.com/dashboard open කරන්න
   - ඔයාගේ account එකට login වෙන්න

2. **Project එක Select කරන්න**
   - ඔයාගේ SLTC Voting System project එක click කරන්න

3. **Authentication Settings එකට යන්න**
   - Left sidebar එකේ **"Authentication"** icon එක click කරන්න (shield icon එක)
   - Top menu එකේ **"Providers"** tab එක click කරන්න

4. **Email Provider Settings Open කරන්න**
   - "Auth Providers" list එකේ **"Email"** provider එක හොයන්න
   - Email provider එකේ right side එකේ තියෙන **expand arrow** (>) click කරන්න

5. **Email Confirmation Disable කරන්න**
   - "Confirm email" කියන toggle switch එක හොයන්න
   - ඒක **OFF** කරන්න (toggle එක left side එකට යන්න ඕනේ)
   - Page එකේ bottom එකේ **"Save"** button එක click කරන්න

6. **Test කරන්න**
   - දැන් ඔයාගේ voting system එකට යන්න
   - Register form එක fill කරන්න
   - Register button එක click කරන්න
   - Email confirmation එකක් නැතිව immediately login කරන්න පුළුවන් වෙන්න ඕනේ

## Solution 2: Custom SMTP Setup කරන්න (For Production)

Production එකට යන්න නම් email confirmation enable කරලා තියෙන්න ඕනේ security වලට. ඒත් emails properly යවන්න custom SMTP provider එකක් setup කරන්න ඕනේ.

### Gmail SMTP Setup:

1. **Gmail App Password එකක් හදන්න**
   - Google Account Settings → Security → 2-Step Verification → App passwords
   - "Mail" select කරලා password එකක් generate කරන්න

2. **Supabase SMTP Settings Configure කරන්න**
   - Supabase Dashboard → Project Settings → Authentication
   - "SMTP Settings" section එකට scroll කරන්න
   - Enable Custom SMTP toggle එක ON කරන්න
   - Fill කරන්න:
     - Host: `smtp.gmail.com`
     - Port: `587`
     - Username: ඔයාගේ Gmail address
     - Password: Generate කරපු app password එක
     - Sender email: ඔයාගේ Gmail address
     - Sender name: `SLTC Uni Votes`

3. **Save කරලා Test කරන්න**

## Verification

Email confirmation disable කරලා තියෙනවද කියලා check කරන්න:

1. Register form එක fill කරන්න
2. Register button එක click කරන්න
3. Success message එකේ කියනවා:
   - ✅ "Registration successful! You can now login with your credentials." - Email confirmation disabled (හරි!)
   - ❌ "Please check your email inbox..." - Email confirmation still enabled (තවම fix වෙලා නැහැ)

## Troubleshooting

### Still not working?

1. **Browser cache clear කරන්න**
   - Ctrl + Shift + Delete (Windows/Linux)
   - Cmd + Shift + Delete (Mac)
   - Clear cookies and cache

2. **Supabase project restart කරන්න**
   - Dashboard → Project Settings → General
   - "Pause project" click කරලා wait කරන්න
   - "Resume project" click කරන්න

3. **Settings double-check කරන්න**
   - Authentication → Providers → Email
   - "Confirm email" toggle එක OFF ද කියලා check කරන්න
   - Save කරලා තියෙනවද කියලා check කරන්න

## Admin Account එකක් හදන්න

Email confirmation disable කරලා register වෙච්ච පස්සේ admin account එකක් හදන්න:

1. **Supabase Dashboard → Table Editor → profiles**
2. ඔයාගේ user record එක හොයන්න
3. "role" column එක edit කරන්න
4. "student" වෙනුවට "admin" type කරන්න
5. Save කරන්න
6. Logout කරලා login වෙන්න - admin dashboard එකට redirect වෙන්න ඕනේ

## Questions?

මේ steps follow කරලා තවම work වෙන්නේ නැත්තං:
- Browser console එකේ errors තියෙනවද කියලා check කරන්න (F12 press කරන්න)
- Supabase project logs check කරන්න (Dashboard → Logs)

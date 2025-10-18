# SLTC Uni Votes - Quick Start Guide (Sinhala)

## 1. Database Setup කරන්න

### SQL Scripts Run කරන්න:

1. **Supabase Dashboard එකට යන්න**
   - https://supabase.com/dashboard
   - ඔයාගේ project එක select කරන්න

2. **SQL Editor Open කරන්න**
   - Left sidebar එකේ "SQL Editor" click කරන්න
   - "New query" click කරන්න

3. **Scripts Run කරන්න (Order එකට)**
   
   **Script 1:** `scripts/001_create_tables.sql`
   - File එක open කරලා content එක copy කරන්න
   - SQL Editor එකේ paste කරන්න
   - "Run" button එක click කරන්න
   
   **Script 2:** `scripts/002_create_policies.sql`
   - Same process repeat කරන්න
   
   **Script 3:** `scripts/003_create_profile_trigger.sql`
   - Same process repeat කරන්න
   
   **Script 4:** `scripts/004_create_vote_count_function.sql`
   - Same process repeat කරන්න
   
   **Script 5:** `scripts/005_enable_realtime.sql`
   - Same process repeat කරන්න

## 2. Email Confirmation Disable කරන්න

**මේක කරන්නේ නැත්තං register වෙන්න බැහැ!**

1. Dashboard → Authentication → Providers
2. Email provider expand කරන්න
3. "Confirm email" toggle එක **OFF** කරන්න
4. **Save** click කරන්න

විස්තර instructions: `SUPABASE_EMAIL_FIX.md` file එක බලන්න

## 3. Application Run කරන්න

\`\`\`bash
# Development server start කරන්න
npm run dev
\`\`\`

Browser එකේ http://localhost:3000 open කරන්න

## 4. Test කරන්න

### Student Account එකක් හදන්න:

1. Landing page එකේ "Register" button එක click කරන්න
2. Form එක fill කරන්න:
   - Full Name: ඔයාගේ නම
   - Student ID: SLT12345 (example)
   - Email: student@sltc.ac.lk
   - Password: ඔයාගේ password එකක්
3. "Register" click කරන්න
4. Success message එකක් පෙන්නන්න ඕනේ
5. "Login" tab එකට switch වෙන්න
6. Login කරන්න - Student dashboard එකට redirect වෙන්න ඕනේ

### Admin Account එකක් හදන්න:

1. Supabase Dashboard → Table Editor → profiles
2. ඔයාගේ user record එක හොයන්න
3. "role" column එක "admin" කරන්න
4. Save කරන්න
5. Logout කරලා login වෙන්න
6. Admin dashboard එකට redirect වෙන්න ඕනේ

## 5. Election එකක් Create කරන්න (Admin)

1. Admin dashboard එකට login වෙන්න
2. "Create New Election" button එක click කරන්න
3. Election details fill කරන්න:
   - Title: "Student Council President 2025"
   - Description: Election description එකක්
   - Start Date & Time
   - End Date & Time
4. "Create Election" click කරන්න
5. Election එක list එකේ පෙන්නන්න ඕනේ

## 6. Candidates Add කරන්න (Admin)

1. Election එකක් select කරන්න
2. "Add Candidate" button එක click කරන්න
3. Candidate details fill කරන්න:
   - Name
   - Position
   - Manifesto
   - Image URL (optional)
4. "Add Candidate" click කරන්න
5. Candidate එක list එකේ පෙන්නන්න ඕනේ

## 7. Vote කරන්න (Student)

1. Student account එකකින් login වෙන්න
2. Active elections list එකේ election එකක් select කරන්න
3. "Vote Now" button එක click කරන්න
4. Candidate එකක් select කරන්න
5. "Confirm Vote" click කරන්න
6. Vote එක cast වෙන්න ඕනේ
7. Vote count එක real-time එකේ update වෙන්න ඕනේ

## Common Issues

### 1. Email එකක් එන්නේ නැහැ
→ `SUPABASE_EMAIL_FIX.md` file එක බලන්න

### 2. Login වෙන්න බැහැ
→ Email confirmation disable කරලා තියෙනවද check කරන්න

### 3. Admin dashboard එකට access එකක් නැහැ
→ Database එකේ role එක "admin" කරලා තියෙනවද check කරන්න

### 4. Vote count update වෙන්නේ නැහැ
→ Script 5 (realtime) run කරලා තියෙනවද check කරන්න

## Support

Issues තියෙනවනම්:
1. Browser console check කරන්න (F12)
2. Supabase logs check කරන්න
3. Setup files වලින් troubleshooting steps follow කරන්න

# Admin Setup Guide

## Creating Admin Accounts

### Method 1: Using Admin Code (Recommended for Testing)

1. Click "Register" on the landing page
2. Switch to "Admin" mode using the toggle
3. Fill in the registration form
4. Enter the admin code: `SLTC2025ADMIN`
5. Complete registration

**Note:** Change the admin code in `components/auth-modal.tsx` for production use.

### Method 2: Manual Database Setup (Recommended for Production)

1. Register a normal student account first
2. Go to Supabase Dashboard → Table Editor → profiles
3. Find your user record
4. Change the `role` field from `student` to `admin`
5. Save changes
6. Log out and log back in

## Admin Dashboard Features

Once logged in as admin, you can:

- **Create Elections**: Add new elections with title, description, and dates
- **Manage Candidates**: Add candidates to elections with details and manifestos
- **Control Election Status**: Start and end elections
- **View Real-time Results**: See vote counts update in real-time
- **Delete Candidates**: Remove candidates if needed

## Security Notes

- Admin code should be changed before production deployment
- Consider removing admin registration entirely for production
- Manually create admin accounts in the database for better security
- Use strong passwords for admin accounts
- Limit admin access to trusted personnel only

## Default Admin Code

**Development:** `SLTC2025ADMIN`

**Production:** Change this immediately in the code!

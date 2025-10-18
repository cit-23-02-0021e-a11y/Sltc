# Disable Email Confirmation in Supabase

To allow users to register without email confirmation (no OTP/verification email), follow these steps:

## Steps to Disable Email Confirmation

1. **Go to your Supabase Dashboard**
   - Visit: https://supabase.com/dashboard
   - Select your project: `sltcvotingsystem1`

2. **Navigate to Authentication Settings**
   - Click on "Authentication" in the left sidebar
   - Click on "Providers" 
   - Find "Email" provider

3. **Disable Email Confirmation**
   - Scroll down to find "Enable email confirmations"
   - **Toggle it OFF** (disable it)
   - Click "Save"

4. **Alternative: Auto-confirm emails (Recommended for Testing)**
   - Go to Authentication → Settings
   - Find "Email Auth" section
   - Enable "Confirm email" toggle to OFF
   - This allows users to sign up and immediately access the system

## Important Notes

- **For Testing/Development**: Disabling email confirmation is fine
- **For Production**: You should enable email confirmation and configure proper SMTP settings for security
- After disabling, users can register and immediately log in without checking their email
- The profile will be created automatically via the database trigger

## Verify It's Working

After disabling email confirmation:
1. Try registering a new user
2. You should see "Registration successful! Redirecting to your dashboard..."
3. The user should be immediately redirected to their dashboard
4. Check Supabase → Authentication → Users to see the new user listed

## Re-enable for Production

When ready for production:
1. Re-enable email confirmation
2. Configure SMTP settings (see SUPABASE_EMAIL_SETUP.md)
3. Test the email flow thoroughly

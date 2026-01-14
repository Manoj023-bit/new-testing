# Resend Email Setup Guide

## Current Status
Currently, the email API is configured to send emails only to `gauravharal1001@gmail.com` because Resend's testing mode only allows sending to verified email addresses.

## To Send Emails to hr@mitgub.com

### Step 1: Verify Your Domain
1. Go to [resend.com/domains](https://resend.com/domains)
2. Click "Add Domain"
3. Enter your domain: `mitgub.com`
4. Add the DNS records provided by Resend to your domain's DNS settings:
   - SPF record
   - DKIM record
   - DMARC record (optional but recommended)

### Step 2: Update Email Configuration
Once domain is verified, update `app/api/send-email/route.ts`:

```typescript
const emailData = {
  from: "noreply@mitgub.com", // Use your verified domain
  to: ["hr@mitgub.com", "gauravharal1001@gmail.com"], // Can send to multiple emails
  replyTo: email,
  // ... rest of the config
};
```

### Step 3: Update Environment Variables (Optional)
Add to `.env.local`:
```
RESEND_API_KEY=your_api_key_here
```

## Current Working Configuration
- ✅ Sends to: `gauravharal1001@gmail.com`
- ✅ Uses: `onboarding@resend.dev` (Resend's test domain)
- ⚠️ Cannot send to: `hr@mitgub.com` (until domain is verified)

## Testing
The contact form will now work and send emails to `gauravharal1001@gmail.com` successfully.


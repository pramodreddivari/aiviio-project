# Cloudflare Turnstile Integration

This project uses Cloudflare Turnstile for bot protection on the contact form.

## Setup Instructions

### 1. Get Turnstile Keys

1. Go to [Cloudflare Dashboard](https://dash.cloudflare.com/)
2. Navigate to **Turnstile** section
3. Create a new site
4. Copy your **Site Key** and **Secret Key**

### 2. Configure Environment Variables

Create a `.env.local` file in the root directory:

```env
# Cloudflare Turnstile
NEXT_PUBLIC_TURNSTILE_SITE_KEY=your_turnstile_site_key_here

# Backend API (Cloudflare Worker)
NEXT_PUBLIC_API_URL=your_cloudflare_worker_url_here
```

**Important:** Never commit `.env.local` to version control. Use `.env.example` as a template.

### 3. Backend Integration

The form submits to your Cloudflare Worker with the following payload:

```json
{
  "name": "John Doe",
  "phone": "+91 99999 99999",
  "email": "john@example.com",
  "course": "genai",
  "turnstileToken": "token_from_turnstile"
}
```

Your Cloudflare Worker should:
1. Verify the Turnstile token using Cloudflare's siteverify API
2. Validate the form data
3. Store in D1 database
4. Send email via Resend
5. Return appropriate response

### 4. Turnstile Verification (Backend)

Example Worker code to verify the token:

```javascript
const verifyTurnstile = async (token, ip) => {
  const formData = new FormData();
  formData.append('secret', env.TURNSTILE_SECRET_KEY);
  formData.append('response', token);
  formData.append('remoteip', ip);

  const result = await fetch(
    'https://challenges.cloudflare.com/turnstile/v0/siteverify',
    {
      method: 'POST',
      body: formData,
    }
  );

  const outcome = await result.json();
  return outcome.success;
};
```

## Features

- ✅ Bot protection with Cloudflare Turnstile
- ✅ Dark theme integration
- ✅ Loading states during submission
- ✅ Success/error feedback
- ✅ Form validation
- ✅ Disabled state after successful submission
- ✅ Auto-reset on token expiry

## Testing

For local development, you can use Cloudflare's test keys:
- **Site Key:** `1x00000000000000000000AA` (Always passes)
- **Secret Key:** `1x0000000000000000000000000000000AA` (Always passes)

## Troubleshooting

**Turnstile widget not showing:**
- Check that `NEXT_PUBLIC_TURNSTILE_SITE_KEY` is set correctly
- Ensure the domain is added to your Turnstile site configuration

**Form submission failing:**
- Verify `NEXT_PUBLIC_API_URL` points to your Cloudflare Worker
- Check browser console for CORS errors
- Ensure your Worker has proper CORS headers

## Security Notes

- The Turnstile token is single-use and expires after verification
- Always verify the token on the backend, never trust client-side validation
- Keep your secret key secure and never expose it in frontend code

# Quick Waitlist Setup Guide

## Method 1: Netlify Forms (Recommended for your current setup)

1. **Deploy to Netlify first**:
   - Drag your website folder to netlify.com/drop
   - Get your live URL

2. **Update your form** (I'll do this for you):
   ```html
   <form netlify name="juni-waitlist" method="POST">
     <input type="email" name="email" required>
     <button type="submit">Join Waitlist</button>
   </form>
   ```

3. **Access emails**:
   - Go to your Netlify dashboard
   - Click "Forms" tab
   - See all submissions + download as CSV

## Method 2: Quick External Setup

### Formspree (2 min setup):
1. Go to formspree.io
2. Create account with your email
3. Get your form endpoint
4. Replace form action in your HTML

### ConvertKit (For serious email marketing):
1. Sign up at convertkit.com (free for 1000 subscribers)
2. Create a form
3. Embed the code or use API

## Your Next Steps:
1. Deploy to Netlify
2. I'll update your form for Netlify Forms
3. Start collecting emails immediately
4. Export to proper email service when you're ready to send campaigns
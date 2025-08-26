# Juni Landing Page

A modern, responsive landing page for Juni - your 24×7 smart parenting assistant.

## Features

- **Homepage**: Hero section with waitlist signup
- **Contact Form**: Name, email, and question fields
- **Responsive Design**: Works on all devices
- **Modern UI**: Clean, professional design with animations
- **Form Validation**: Client-side validation for all forms
- **Analytics Ready**: Basic event tracking setup

## Files Structure

```
website/
├── index.html          # Homepage
├── contact.html        # Contact Us page
├── styles.css          # All CSS styles
├── script.js           # JavaScript functionality
└── README.md           # This file
```

## Local Development

1. Open `index.html` in your browser to view the homepage
2. Navigate to Contact Us to test the contact form
3. Both forms include validation and success messages

## Form Handling

Currently, the forms use localStorage for demonstration. In production, you'll want to:

1. Replace the `submitWaitlistForm()` and `submitContactForm()` functions in `script.js`
2. Connect to your backend API
3. Set up email notifications
4. Add proper analytics tracking

## Deployment Options

See deployment instructions below for various hosting platforms.

## Browser Support

- Chrome (latest)
- Firefox (latest)  
- Safari (latest)
- Edge (latest)
- Mobile browsers

## Performance Features

- Optimized CSS with efficient animations
- Lightweight JavaScript
- No external dependencies
- Fast loading times
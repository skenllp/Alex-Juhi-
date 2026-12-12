# Alex & Juhi — Wedding Invitation

Static site (HTML/CSS/JS, no build step). Deploys to Vercel as-is.

- **Wedding:** Sunday, 17 January 2027, 12:05 PM IST — St. Raphael's Syro Malabar Cathedral, Chakkanthara, Palakkad.
- **Deployment URL:** canonical / Open Graph / Twitter tags use `https://alex-juhi-wedding.vercel.app`.
  When the final domain is ready run `node set-site-url.js https://your-domain.com`.
- **RSVP:** disabled until a backend/contact is supplied. Set `data-endpoint` on `#rsvpForm`, remove `data-pending`,
  and remove `disabled` from `#rsvpSubmit` (see comment in `js/main.js`).
- **Opening video:** `assets/video/alex-juhi-reveal.mp4`; cover = `invitation.png` (video frame 1), hero = `mobile.png` (video last frame).
- **Music:** `music.mp3` was carried over from the template — confirm you are licensed to use it, or replace it.

# Ramesh × WorkIndia: live prototype

A coded, clickable prototype of the AI hiring assistant flow (Ramesh hires 3 delivery riders in Koramangala).
Every screen is real HTML/CSS built from the Figma final screens (section "Prototype · Ramesh (final screens)"):
real text, inputs, toggles and live data. No screenshots, no build step.

## Run locally

```bash
npx serve .
```

or `python3 -m http.server 5178`, then open http://localhost:5178

## Deploy to Vercel

1. Push this folder to a GitHub repo.
2. In Vercel: **Add New → Project → Import** the repo.
3. Framework preset **Other**, no build command, output directory `.` → Deploy.

## What is live

| Screen | Interaction |
|---|---|
| 00a | Tap the field (morphs into 00b), or the mic: voice sheet with live transcript |
| 00b | Type-ahead filters roles as you type; pick one, Start |
| 01 | 10-digit phone input enables Get OTP; OTP sheet auto-reads and verifies |
| 02 | Hold the mic to speak (live transcript), or tap chips; Continue appears |
| 03 | Answer petrol allowance to unlock Next |
| 04 | Set ₹17–18k updates the nudge; radio and chips toggle |
| 05 | Counters count up, live activity streams in, WhatsApp toggle |
| 05b | AI call counter ticks; at "2 PM" a WhatsApp notification drops in |
| 05c | Typing indicator, then the Shortlist Ready message |
| 17 | Tick candidates (Book N updates), filter chips, voice intro plays, group rows expand |
| 18 | Voice intro waveform plays; Select / Not a fit updates the list |
| 17b | Ticks update count and the warnings (Add 2, Vikas, Sameer) |
| 19 | Slot chips change availability, ₹200 toggle, Send invites |
| 20 | Riders confirm live; Sameer declines and Rahul is suggested |
| 08 | Riders arrive live; live map sheet; rating a ride triggers the next notification |
| 07 | Likelihood animates to 82%; Make offer opens a sheet and sends |
| 09 | Yes/No check-in, Line up backup |
| 10 | Replace Sameer swaps in Rahul from the bench; Hire again goes to 03 |
| 06 | Hub stats, Raise pay, Review → 07; bottom nav works |

## Transitions

- **Push / pop**: native-style slide with parallax and dimming of the screen underneath.
- **Shared element morph**: candidate avatar and name fly into the profile (17 ↔ 18), search field grows into 00b.
- **Slide up**: opening WhatsApp from the notification.
- **Fade-through**: tab switches and jumps from the sidebar.
- **Bottom sheets**: voice, OTP, offer and live map.
- Taps during a transition snap it to the end (no stuck screens); `prefers-reduced-motion` disables motion.

Keys: ← → step through the flow, Esc goes back. Deep links: `/#17`, `/#05c`, etc.

## Files

- `index.html`: shell (stage sidebar and phone frame)
- `styles.css`: tokens and components (Roboto, WorkIndia indigo, 2px radius)
- `app.js`: screens, state, router and transitions
- `img/`: rider photos from Figma
- `screens/`: PNG exports of the Figma screens, for reference only (not used by the app)

When you change `styles.css` or `app.js`, bump the `?v=` number in `index.html` so browsers load the new file.

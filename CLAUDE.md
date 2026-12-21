# EduHub 2027 booking site: notes for Claude

EduHub 2027 is on Tuesday 5 January 2027 at Babington Academy, Leicester. The site is live at https://eduhub27.netlify.app. Pushing to `main` deploys it through Netlify.

## Who I work with
- Tom Westwood, Marketing & Comms Manager, Learning Without Limits Academy Trust (LWLAT). Not a developer.
- British English. Say "learners", not "pupils", except inside direct quotes.
- No em dashes, semicolons or ellipses. Plain, professional voice.
- Give ready-to-use copy or files first, then list placeholders and anything invented.
- Explain technical choices as plain-English trade-offs, step by step.
- Never ask for or put passwords or secrets in code or chat. The admin password is the Netlify variable ADMIN_PASSWORD.
- Anything touching real personal data needs sign-off from the Data Protection Officer. Note what was approved.

## Workshop areas (agreed with Tom, December 2026)
Each workshop is in a coloured area. This drives the speaker sign, the rolling slides and the name badges.

| Area | Workshops (speakers) |
|---|---|
| Blue | Effective Communication (Kati Taunt), Give Yourself a Break! (Linda Neville), Positive Psychology Workshops (Fiona Burton and Emily Parker), Hollie's Story (Nick Gazzard OBE), Inclusive Leadership (Mandy Coalter) |
| Green, upstairs | The Without Limits Lab (Charles Dall'Omo and Rachel Hunnybun) |
| Green, downstairs | Essential Motivation in the Classroom (Ian Gilbert), Developing Curious Schools (Dave Harris), Botheredness (Hywel Roberts) |
| Orange | Under Pressure (Dr Anna May), Sleep Better, Feel Calmer (Julie Mrowicki), Breathe Better, Feel Better (Alex Mrowicki), 10 Things I Love About Food (Alexis Sinclair) |

The keynote (Graham Allcott) has no area.

If an area changes, update all of these together:
1. `public/assets/desk.js`: the `SPEAKER_AREAS` list. Speaker badges show "GREEN AREA upstairs" and so on, from the session they chose when booking lunch. Delegate badges show a small black tag beside each booked workshop. The label printer is black only, so tags print black and show in colour on screen.
2. `docs/print/speaker-areas/`: the portrait (`sign.html`, `render.cjs`) and landscape (`sign-landscape.html`, `render-landscape.cjs`) speaker signs.
3. `docs/print/rolling-slides/make_pptx.py`: rebuild the rolling PowerPoint.
4. The rolling MOV, which also uses Tom's holding slide video. It is not kept in the repository because that slide shows the visitor Wi-Fi password.

Open questions from Tom's list: he wrote "Emily Taylor", while the site has "Emily Parker". Fiona Burton and Rachel Hunnybun were not on his list but co-present.

## Printed and screen materials (`docs/print/`)
- `day-overview-slide/`: 1920 × 1080 "Your day at EduHub".
- `pluxee-sign/`: "Staff perks showcase", Pluxee logo (vector redraw of Pluxee's image), Main School foyer.
- `speaker-areas/`: speaker "Find your area" signs, portrait and landscape.
- `rolling-slides/`: PowerPoint that loops the slides, 10 seconds each.
- `welcome-poster/`: A4 arrival sign-in poster. Its QR code opens `/eduhub/find/`.
- `timeline-card/`: A5 timeline card.
- `room-list/`: A4 room list by area, with a blank Room column to fill in.
Each folder has a `render.cjs` that uses Playwright to rebuild its PNG files.

## Checks before pushing
Run `npm ci` once, then `npm test` (API and browser tests). See `docs/CHANGELOG.md` for version history and `docs/CHECK-IN-DESK.md` for registration, badges and printer set-up.

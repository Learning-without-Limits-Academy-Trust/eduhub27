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

## Workshop rooms (agreed with Tom, December 2026)
Each workshop is in a coloured area and a named room. The operational plan says the room name must match on the badge, the room sign and the schedule slide.

| Room | Floor | Workshop (speakers) |
|---|---|---|
| Blue 6 and 7 | first floor | Effective Communication (Kati Taunt). Tom confirmed 6 and 7; the operational plan said 7 and 8 |
| Blue 1 | first floor | Give Yourself a Break! (Linda Neville) |
| Blue 2 | first floor | Positive Psychology Workshops (Fiona Burton and Emily Taylor) |
| Blue 3 | first floor | Hollie's Story (Nick Gazzard OBE) |
| Blue 9 | | Inclusive Leadership (Mandy Coalter) |
| Green open area | upstairs, café style | The Without Limits Lab (Charles Dall'Omo and Rachel Hunnybun) |
| Green 14 | ground floor | Essential Motivation in the Classroom (Ian Gilbert) |
| Green 9 | ground floor | Developing Curious Schools (Dave Harris) |
| Green 10 | ground floor | Botheredness (Hywel Roberts) |
| Orange 3 and 4 | | Under Pressure (Dr Anna May). Orange 5 is a quiet space |
| Orange 1 | ground floor | Sleep Better, Feel Calmer (Julie Mrowicki) |
| Orange 2 | ground floor | Breathe Better, Feel Better (Alex Mrowicki) |
| Orange open area | | 10 Things I Love About Food (Alexis Sinclair) |

Rooms come from Tom's "Operational Plan EduHub 27" document. That document holds speakers' phone numbers, so never copy it into the repository.

The keynote (Graham Allcott) has no area.

If an area changes, update all of these together:
1. `public/assets/desk.js`: the `SPEAKER_AREAS` list. Speaker badges show the room, for example "BLUE 6 AND 7 first floor", from the session they chose when booking lunch. Delegate badges show a small black tag beside each booked workshop. The label printer is black only, so tags print black and show in colour on screen.
2. `docs/print/room-list/rooms.html`: the A4 room list.
3. `docs/print/speaker-areas/`: the portrait (`sign.html`, `render.cjs`) and landscape (`sign-landscape.html`, `render-landscape.cjs`) speaker signs.
4. `docs/print/rolling-slides/make_pptx.py`: rebuild the rolling PowerPoint.
5. The rolling MOV, which also uses Tom's holding slide video. It is not kept in the repository because that slide shows the visitor Wi-Fi password.

Names: Tom and the operational plan say "Emily Taylor". The booking site has "Emily Parker". Signs and the room list use Emily Taylor. Badges print whatever name the person booked with.

## Printed and screen materials (`docs/print/`)
- `day-overview-slide/`: 1920 × 1080 "Your day at EduHub".
- `pluxee-sign/`: "Staff perks showcase", Pluxee logo (vector redraw of Pluxee's image), Main School foyer.
- `speaker-areas/`: speaker "Find your area" signs, portrait and landscape.
- `rolling-slides/`: PowerPoint that loops the slides, 10 seconds each.
- `welcome-poster/`: A4 arrival sign-in poster. Its QR code opens `/eduhub/find/`.
- `timeline-card/`: A5 timeline card.
- `room-list/`: A4 room list by area and room.
Each folder has a `render.cjs` that uses Playwright to rebuild its PNG files.

## Checks before pushing
Run `npm ci` once, then `npm test` (API and browser tests). See `docs/CHANGELOG.md` for version history and `docs/CHECK-IN-DESK.md` for registration, badges and printer set-up.

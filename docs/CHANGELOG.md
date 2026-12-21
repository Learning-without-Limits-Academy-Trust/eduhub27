# Changelog

## Version 6.15: room names on badges

### Changed
- **Name badges** now show the room, taken from the EduHub 27 operational plan, in place of the colour alone. Speakers get a band such as "BLUE 6 AND 7 first floor". Delegates get a tag beside each workshop, such as "10:30 GREEN 9 Developing Curious Schools". Rooms: Kati Taunt Blue 6 and 7, Linda Neville Blue 1, Positive Psychology Blue 2, Nick Gazzard Blue 3, Mandy Coalter Blue 9, The Without Limits Lab Green open area (upstairs), Ian Gilbert Green 14, Dave Harris Green 9, Hywel Roberts Green 10, Dr Anna May Orange 3 and 4 (Orange 5 quiet space), Julie Mrowicki Orange 1, Alex Mrowicki Orange 2, Alexis Sinclair Orange open area.

## Version 6.14: badges show the coloured area for each workshop

### Changed
- **Speaker name badges** now show the coloured area the speaker works in, as a bold black band (for example "GREEN AREA upstairs"). The area comes from the session they chose when booking lunch, so co-presenters get the same area. Blue: Effective Communication, Give Yourself a Break, Positive Psychology, Hollie's Story, Inclusive Leadership. Green, upstairs: The Without Limits Lab. Green, downstairs: Essential Motivation, Developing Curious Schools, Botheredness. Orange: Under Pressure, Sleep Better, Breathe Better, 10 Things I Love About Food. The keynote and "Other" have no area. The list is in `public/assets/desk.js` (SPEAKER_AREAS).
- **Delegate name badges** show the area beside each workshop they booked, as a small black tag (for example "10:30 GREEN DOWNSTAIRS Developing Curious Schools").
- **Welcome poster** now fits on a single A4 page.

## Version 6.13: caterer's private link to live food orders

### Changed
- **Live food orders** moved to `/food/` and opens with the caterer's private link, with no admin password. Without a valid link it shows nothing; signed-in admins can still open it. The page receives only what the caterer needs: meal counts, allergens, and for dietary needs the name, school, food choice and details. No email addresses or booking references.
- **Caterer's private link** in admin (EduHub 2027, Catering summary): create it, copy it, open it, or replace it, which stops the old link working at once. The code is stored apart from the event record, so it can never appear in public data.

## Version 6.12: live food orders

### New
- **Live food orders** (`/food`, admin only, also in the admin menu). Confirmed orders for every meal, grouped into hot meals and grab bags, with allergens, subtotals, a total and each meal's share. Counts for meals to prepare (including speakers), people bringing their own food, and people with dietary needs, then a confidential list of their names, schools, food choices and details. Refreshes every 20 seconds, shows +1, +2 for new orders, and prints on A4 portrait.

## Version 6.11: name badges for the Brother QL-800

### Changed
- **Badge contents,** in this order: the EduHub 27 logo, the person's name, their school (or Governor and school, Trustee or Speaker), their job title or the session a speaker is leading, their lunch choice, and their workshops with times and rooms. Never allergy or accessibility details.
- **Badge size:** a new **85 × 62 mm** size for Brother 62 mm continuous rolls, cut at 8.5 cm. It is now the first choice under Badge settings. A 100 × 62 mm size for Brother DK-11202 labels is also available.

## Version 6.10: keep only some workshops open

### New
- **Keep only some workshops open** (EduHub sessions, Workshop numbers). Tick the workshops that should stay open and press **Close all other workshops**: every session of every other workshop closes to new bookings in one step. Invitation-only workshops are not affected. **Reopen every session** undoes it. People already booked keep their places.

## Version 6.9.1: printable live session bookings

### New
- **Print or save as PDF** on the live session bookings page. It prints on landscape A4 with the EduHub 27 logo, the date and time it was printed, the totals and the full table. Buttons, the sort menu and the +1 markers are left off, and only full or closed sessions are labelled, to keep it on one page.

## Version 6.9: quick fire register and live session bookings

### New
- **Quick access to the fire register:** the short address `/fire`, a sign-in box on the fire register itself (no need to go through admin first), a red home-screen icon when added to a phone's home screen, a QR code (`docs/print/fire-register-qr.png`), and a red **Fire register** link at the top of the admin menu.
- **Live session bookings** (`/live`, admin only): every workshop and round with confirmed bookings against its limit, a bar, and its state (open, nearly full, full, closed), totals, and +1, +2 for bookings made since the page was opened. Refreshes every 20 seconds.

## Version 6.8: fire register

### New
- **Fire register** (`/admin/fire/`, admin only), linked from admin Overview and the check-in desk. It lists everyone checked in, with their school or role and check-in time, sorted by surname or grouped by school. Tick boxes for the roll call, with counts for on site, accounted for and still to find, a search box and an option to hide people already found. It refreshes every 30 seconds, keeps working without a connection, keeps ticks on the device through a reload, and prints as a paper register.

## Version 6.7: closing busy sessions and a limit of 25

### New
- **Places in each workshop session** (EduHub sessions screen). Workshops without their own "Places per round" now take at most this many bookings in each round. It is 25 unless changed, including on the live site, where it applies as soon as this version is published. 0 means no limit.
- **Close busy sessions** (EduHub sessions, Workshop numbers). Closes every open session with at least the number of bookings you enter (15 to start with). It lists them and asks first. Each session row also has **Close** and **Reopen** buttons. Closed sessions show as "Full in this round" on the booking form. People already booked keep their places.
- **Nobody is stuck when a round is full.** If every workshop in one of someone's rounds is full or closed, the form offers "Every workshop in this round is full", and they can still book their place for the day.

## Version 6.6.1: speaker page order

### Changed
- On the speaker page, **The day at a glance** and **Who is speaking** now come first, straight after the banner, and the lunch form follows under the heading "Choose your lunch". The banner has a **Choose my lunch** button that jumps to the form, and a link to the day and speakers.

## Version 6.6: speakers see the day and who else is speaking

### New
- The speaker lunch page now shows, below the form, **The day at a glance** (the structure of the day, with the primary and central timetable beside the secondary one) and **Who is speaking** (the keynote and every workshop speaker, with photo, name and session). Both update automatically from admin. Invitation-only workshops, such as Rational Training, are not shown. They appear only with a valid speaker link.

## Version 6.5: clearer tickets and poster

### Changed
- **Welcome poster:** "Scan this code with your own phone's camera as you arrive", with a highlighted line: "No app to download and no account needed. Nothing is saved on your phone." The sign-in page says the same under the Sign in button.
- **Tickets:** a bold "Show this code at registration" banner sits above the QR code on the ticket page and the confirmation screen, and the email heading reads "Your ticket: show this code at registration".

### Fixed
- Someone who signs in with the welcome QR after already being checked in at the desk is told "You are already checked in", and is not added to Arriving now again.

## Version 6.4: arriving now

### New
- **Welcome QR and "Arriving now".** The poster is now a welcome poster for everyone: "Welcome! Scan to sign in". People scan it on arrival and enter their surname and booking email address. Their name then appears within a few seconds under **Arriving now** at the top of the check-in desk, with their school and how long ago they arrived. One click checks them in and prints their badge. "Not here" removes a name. Names drop off once checked in, or after four hours.
- After signing in, the person's phone shows their ticket with "Thank you, the registration desk can see you have arrived. Please go to the desk to collect your name badge."
- The arrivals list is for signed-in administrators only (`/api/arrivals`).

### Changed
- The sign-in page reads "Welcome! Sign in", with a **Sign in** button.

## Version 6.3: registration on the day

### New
- **Email all tickets** (admin, Overview). Sends every confirmed EduHub booking their confirmation email and QR ticket again, about 25 a minute so as to stay inside Microsoft's sending limit. Shows progress, can be stopped, and lists any that failed. Disabled until email is set up.
- **Find my booking** (`/eduhub/find/`). Someone enters their surname and the email address they booked with, and their ticket with its QR code appears on their phone. Both must match; the reply never says which was wrong, and repeated failures from one network are limited.
- **QR poster** (`/admin/desk/poster.html`, linked from admin Overview). A branded A4 poster whose QR code opens Find my booking.
- **Check-in desk** (`/admin/desk/`, admin only). Scan a ticket with a USB or Bluetooth QR scanner, or search by surname, to check someone in. Their name badge prints automatically: EduHub 27 logo, name, school or role, and workshops with times and rooms. Never dietary or allergy details. Badge sizes: 90 × 62 mm, 102 × 76 mm or A6. With Chrome's kiosk printing switched on, badges print without a print window. Setup steps are in `docs/CHECK-IN-DESK.md`.
- The ticket page now uses the white Trust logo in its header.

## Version 6.2: no timetable clashes

### Fixed
- **Central staff and trustees were shown two things at once.** On the live site the workshop rounds place central staff with primary staff (Session 1 at 11:20, Session 2 at 12:10), but the structure of the day still placed them with secondary staff. Their timetable therefore showed the People Strategy launch at 11:20 and lunch at 12:10, on top of the workshops they had booked.
- The structure of the day now follows the rounds automatically. A workshop line takes the groups of its round. A line for some groups only (such as the People Strategy launch or lunch) that runs at the same time as a workshop goes to the groups not in a workshop then. Central staff and trustees now see: People Strategy launch 10:30, workshops 11:20 and 12:10, lunch 12:55. Bookings already made are unchanged and remain correct.

### New
- **Timetable clash warning** on the EduHub sessions screen in admin. If any group would be in two places at once, a red warning lists each overlap. Saving the sessions says whether there are any clashes.
- The workshop booklet's starting timetable now puts central staff with primary staff, to match the live site.

## Version 6.1: Quorn supplied free of charge

### New
- Wherever a food choice contains Quorn, the site says so: "The Quorn in our meals has been supplied locally and free of charge. We are very grateful for this generous support."
  - On the staff booking form and the speaker lunch form, the note sits above the group of meals that includes Quorn, and each Quorn meal carries a "Quorn supplied free of charge" tag.
  - The speaker lunch page shows the note in its introduction.
  - Confirmation screens and confirmation emails show it under the food choice when a Quorn meal was chosen.
- The wording is set in `public/assets/food-options.js` (QUORN_NOTE) and, for emails, in `netlify/functions/_tickets.mjs`.

## Version 6.0: the immersive redesign

Follows "LwLAT Pulse homepage: Concept C" and the house site-thumbnail style.

### Changed
- **Backdrop.** The home, EduHub, speaker and ticket pages sit on one fixed teal backdrop: a radial gradient from Mission teal (#098F88) through darkest teal (#00706A) to a deep shade (#00524E), with a faint 50px grid and ring arcs from the brand cover artwork.
- **Header.** A frosted bar with the white LwLAT logo (`public/assets/lwlat-logo-white.png`), a divider and "Learning Hub".
- **Heroes.** An eyebrow pill with a glowing light-green dot, a heavy two-line heading whose second line uses the light green to orange gradient ("Learning / Hub", "EduHub 2027 / Better Together"), and a light-green call-to-action button. On the right, a tilted white "app window" holds the EduHub 27 "Better together" logo, with window dots, a date pill, a strip of five coloured circles, and a floating badge. On phones the window sits under the heading and straightens.
- **Content.** The structure of the day, the booking form, the sidebar and the home page tiles are white window cards with deep soft shadows. Section headings are white on the teal. The keynote banner is frosted glass. Focus outlines are light green.
- **EduHub '27 thumbnail.** A new 960x600 thumbnail in the house style (`public/assets/lwlat-eduhub-27-thumbnail-960x600.png`), with the Better together logo in the app window. It is the EduHub tile on the home page and the image shown when the EduHub link is shared.
- **EduHub 27 logo** also appears at the top of the "Your booking" panel beside the form.
- **Type.** Source Sans 3 stands in for the brand typeface The Sans, with Inter for window labels, as the concept specifies.
- **Footer.** "Learning without Limits Academy Trust" with a lower-case "w", as the brand guidelines require, and a link to lwlat.org.uk. The mission line was removed, because the guidelines allow it only as supplied artwork.
- Admin pages are unchanged.

## Version 5.15.1: workshops optional for trustees too

### Changed
- **Trustees** now have the same choice as governors. Both can book a place for the day and join as many or as few workshops as they like, or none. The notice reads "Workshops are optional for governors and trustees", and each round starts with **No workshop in this round**. Staff still choose a workshop in every round.

## Version 5.15: workshops optional for governors

### Changed
- **Governors** no longer have to choose a workshop in every round. When "A governor" is chosen, the form shows a notice, "Workshops are optional for governors", and the heading reads "Choose your workshops (optional for governors)". Each round begins with a **No workshop in this round** option, so a governor can join as many or as few workshops as they like, or none.
- Staff and trustees still choose a workshop in every round while **Staff must choose a workshop in every round** is ticked in admin. The server checks this too.

## Version 5.14.4: own food, and round names without times

### Changed
- The option for people who do not want a meal now reads **I will bring my own food**, and is recorded as "Bringing own food" in admin and the caterer's lists. It shows when **Offer an "I will bring my own food" option** is ticked under EduHub 2027 in admin.
- The workshop picker shows only the round name, such as "Step 1 of 2: Choose your workshop for Session 1", because times differ between groups. The same applies to the summary of rounds already chosen.

## Version 5.14.3: school email addresses

### Fixed
- Staff can book with their school's email address, such as name@babington.lwlat.org.uk, name@lancaster.lwlat.org.uk, name@heatherbrook.lwlat.org.uk, name@woodstock.lwlat.org.uk or name@southwigston.lwlat.org.uk. Any address ending in .lwlat.org.uk is now accepted alongside @lwlat.org.uk, so schools added later work too. The same applies to any other ending listed under Staff email addresses in admin. The email box says that school addresses work.

## Version 5.14.2: the EduHub 27 logo

### Fixed
- The site now uses the EduHub 27 "Better together" logo. It is stored as `public/assets/Eduhub-logo.png` (capital E), the name already on GitHub, and the old `eduhub-logo.png` is no longer used. The logo is included in the package from now on, so uploading a package can no longer lose it.

## Version 5.14.1: time on the home page

### Fixed
- The EduHub card on the Learning Hub home page always shows the time. It uses the time from admin (Event details), or "08:00 to 15:00" if none has been entered. Before, the line was left out when the admin box was empty.
- The card's description now says the event is for staff, governors and trustees.

## Version 5.14: invitation-only workshops and Rational Training

### New
- **Invitation-only workshops.** A workshop can be marked **Invitation only** on the EduHub sessions screen. It is then hidden from the booking page, and only people who open its private link can see and book it. The link appears on the workshop after saving, with a **Copy link** button, and stays the same each time the sessions are saved. Ticking **Make a new link when I save** replaces it, and the old link stops working. The server refuses a booking for the workshop without the link.
- People who open a private link see a note saying which workshop they have been invited to book. The workshop shows on the page with a "By invitation" tag, and appears among the choices for its round.
- **Rational Training** (oven training) is in the workshop booklet as invitation only, for selected members of the catering team. It runs in Round 3 (12:10, primary staff) and Round 4 (12:55, secondary and central staff), with an oven icon as its picture (`public/assets/speakers/rational-oven.svg`).

## Version 5.13: printable caterer's order

### New
- **Print caterer's order** in admin, under EduHub 2027, then Catering summary. It prints a branded A4 document for the caterer, counting confirmed places only:
  - **Food order:** the number of each food choice, grouped into hot meals and grab bags, with the allergens in each and a total.
  - **Dietary requirements and allergies:** everyone who told us about one, with their school or team, food choice and details, marked confidential.
  - **Collection list** (on a new page): everyone by food choice and then surname, with a tick box, and a note beside anyone on the dietary list.
- The printout shows when it was printed, so it is clear which bookings it includes.

## Version 5.12: printable bookings

### Changed
- **Print my booking.** The confirmation screen now prints as a single A4 page: the Trust and EduHub logos at the top, the booking details (reference, name, email, date and time, workshops and food choice) and a large QR code ticket. Buttons, headings, the awards box and the rest of the page are left off the printout. The button is now called **Print my booking**.
- **Ticket page.** The ticket link in the confirmation email prints the same way, with both logos at the top.
- Printing works from any browser's own Print command too, and **Save as PDF** gives a tidy file to keep on a phone.

## Version 5.11: start with where you work

### New
- **"Start with where you work" lightbox.** The first time someone reaches the booking form on a visit, a lightbox explains that their school or team decides which workshop rounds they attend, so they should choose it first. Its button takes them straight to the question. Governors see "Start with the school you govern". Trustees, who do not choose a school, never see it.

### Changed
- **Where do you work?** now comes straight after "I am booking as", in a highlighted box, instead of after the name and email boxes.
- **Event time** now shows "08:00 to 15:00" when no time has been entered in admin, instead of "To be confirmed". A time entered under Event details still takes priority.
- The small timeline under **Your day** uses the same coloured bars as the main timeline.

## Version 5.10: larger logos and link previews

### Changed
- **Larger logos.** The EduHub and Trust logo files have wide empty margins, which made the artwork look small. The pages now trim those margins automatically when they load (`public/assets/logo-trim.js`), so any replacement logo is trimmed too. The EduHub logo panel is larger, and on phones it sits above the title.
- **Link previews.** The EduHub page now has Open Graph tags, so a link shared in Teams, Outlook, WhatsApp or social media shows the EduHub logo, title and a one-line description.

## Version 5.9.1: the Without Limits Lab

### New
- **The Without Limits Lab: design your year ahead**, with Charles Dall’Omo and Rachel Hunnybun of Train Together, is now in the workshop booklet, open to all. If the live site already has its workshops saved, **Fill in from the workshop booklet** adds only this one and leaves everything else as it is. Its photo is uploaded in admin.

## Version 5.9: design pass on the EduHub page

### Changed
- **Page banner.** The date, time, venue and booking status now sit in a white bar along the bottom of the banner, replacing the separate "Event information" and "Bookings" panels lower down. The **Book your place** button is Trust yellow, with a "See the day" link beside it. The logo panel is smaller.
- **Structure of the day** is the main feature of the page. The heading and "Showing the day for" sit on the left and stay in view while the timeline scrolls. Times are set larger, and each line has a coloured bar for its type (keynote teal, workshops purple, breaks and lunch yellow, awards gold). Workshop rounds have a light purple background, because they are the part people need to act on.
- Small labels across the site are now in sentence case rather than spaced capitals.
- The email address rules for staff, governors and trustees now sit under **Book your place**.
- The "LwLAT staff only" tags now say the event is for staff, governors and trustees.
- Larger tick boxes and radio buttons on the booking form.

## Version 5.8: more staff email addresses

### New
- **Staff email addresses** under EduHub 2027 → Event details. Members of staff can book with any listed email ending. @lwlat.org.uk is always accepted, and @wykencroft.coventry.school.uk is included from the start. The form's guidance and error messages list the accepted endings.

## Version 5.7: "Who are you?" and the Recognition Awards lightbox

### New
- **Who are you?** On a first visit, a lightbox asks people to choose: primary school staff, secondary school staff, central Trust staff, governor of a primary school, governor of a secondary school, or trustee. The structure of the day then shows their version, under "Showing the day for…" with a **Change** button. The choice also sets "I am booking as" on the form, and the browser remembers it.
- **LwLAT Better Together Recognition Awards 2027** lightbox in gold, with confetti and sparklers. It opens after booking (and in preview), and from a "Nominate a colleague" button on the awards line of the timeline. People who ask their device to reduce motion see it without animation.
- The awards lightbox uses `public/assets/awards-backdrop.jpg` as its backdrop when that file is uploaded, and a matching gold background until then.
- The awards are called "LwLAT Better Together Recognition Awards 2027" on the confirmation screen, in the email and in the structure of the day. The nomination box on the confirmation screen and in the email uses the same dark bronze and gold as the awards lightbox.

## Version 5.6: workshops chosen one round at a time

### Changed
- Workshop choice is now a step-by-step picker. Only the first round is shown, as a grid of compact tiles. Choosing a workshop collapses that round into a summary with a **Change** button and opens the next round. Workshops already chosen are greyed out, and later rounds wait their turn, so nobody can pick two in one round by mistake.
- The structure of the day appears straight after the page banner, so people see how the day works before booking. Until an administrator saves their own, the structure from the "Structure of the day" document is shown automatically. Admin has a tick box to hide it.
- Workshop lines in the timeline link to the round that starts at the same time, so each person's "Your day" shows their chosen workshop and room.
- In preview mode, completing the form shows the real confirmation screen, including the recognition award reminder, marked as a preview. Nothing is saved, and "Back to the form" returns to the form.

## Version 5.5: speaker lunches, governors and trustees

### New
- **Speaker lunch form** at `/eduhub/speakers/`, opened through a private link from admin (EduHub 2027 → Speaker lunch bookings). Speakers can use any email address and choose the session they are leading, their lunch, dietary and accessibility needs. They get a confirmation, a QR ticket and an email. Speaker bookings do not use up staff places, are marked as speakers in admin, and appear in the catering summary and the caterer's list. The form has its own open or closed switch, and the link can be replaced at any time.
- **Governors and trustees** can book EduHub. The form asks "I am booking as" (member of staff, governor or trustee). Governors and trustees can use any email address. Governors choose the school they govern, which decides their workshop rounds. Trustees choose no school and follow the central Trust rounds. A switch in admin turns this on or off.
- Bookings, exports and workshop registers show whether each person is staff, a governor, a trustee or a speaker.

## Version 5.4: a more visual EduHub page

### New
- **Structure of the day** timeline on the EduHub page, with tabs for primary, secondary and central Trust staff. Editable in admin under EduHub sessions, and filled in from the structure-of-the-day document by the booklet button.
- **Your day** beside the booking form. It switches to the person's group when they choose their school, and fills in each workshop and room as they choose them.
- Workshop **tiles** showing only the speaker photo, title, speaker name and recommended audience. Selecting a tile opens a **lightbox** with the description, speaker biography, room and round times.
- The booking form uses the same compact tiles, with a "More about this workshop" link to the lightbox.
- Keynote banner with an "About Graham" lightbox.
- A **warning** field for each workshop (warnings from the workshop booklet always apply, including on workshops saved before warnings existed), shown in strong Trust red: a band across the tile photo with the full wording beneath, a red box in the lightbox, and a red strip on the booking form. "10 Things I Love About Food" carries a warning that the tasting food may contain a variety of allergens, including nuts.

## Version 5.3: workshop rounds, keynote and the workshop booklet

### Changed
- EduHub sessions are now **workshops** that run in **rounds**. Each workshop is entered once and runs in every round, or only the rounds ticked. Places are per round.
- Each round lists which groups attend (primary, secondary, central Trust). The phase of the school someone chooses decides their rounds. Staff choose one workshop in each of their rounds and cannot choose the same workshop twice.
- The recommended audience (open to all, all educators, anyone who leads a team) is shown as a guide. It does not limit booking.
- Sessions saved in version 5.1 or 5.2 are converted into rounds and workshops automatically.

### New
- A keynote section, shown on the EduHub page with photo, timing and biography. Not bookable.
- **Fill in from the workshop booklet**: loads the keynote, the four rounds with their times (10:30, 11:20, 12:10 and 12:55) and twelve workshops with speaker photos from the supplied booklet. Nothing is saved until an administrator presses Save.
- Workshops have an "About the speaker" section and private admin notes. Descriptions support bullet points.
- The EduHub page shows the full programme: keynote, rounds and every workshop.
- Workshop registers now include dietary needs, for workshops such as the food tasting.

## Version 5.2: confirmation emails and QR check-in

### New
- Booking confirmation emails sent from a Trust mailbox through Microsoft 365. They include the booking details, sessions, food choice and a QR code ticket. Waiting-list bookings get a waiting-list email, and receive their ticket when an administrator gives them a place.
- Each booking has its own ticket page at `/ticket/`, reached through the QR code or a link. Links are signed, so they cannot be guessed.
- Scanning in: door staff sign in to admin on their phone and scan tickets with the phone camera. A green, amber or red screen shows the result. Check-ins can be undone.
- The confirmation screen shows the QR code straight away, even before email is set up.
- Admin shows email status and check-in status for every booking, with Check in, Resend email and View ticket buttons, and a test email button on the Overview page.
- Exports include check-in times and email status. Session registers mark who checked in.
- Set-up instructions for IT in `docs/EMAIL-SETUP-FOR-IT.md`.
- A reminder to nominate a colleague for a recognition award, with a button to the Microsoft Form, on the EduHub confirmation screen and in the confirmation email. The link is set under **EduHub 2027 → Event details** and can be changed or removed.

## Version 5.1: EduHub sessions

### New
- **EduHub sessions** screen in admin. Each session has a title, start and finish time, room or area, speaker name and role, speaker photo, brief description, optional number of places, and who it is aimed at (primary, secondary and/or central Trust staff).
- **Schools and teams** list in admin, each marked primary, secondary or central. Names can be pasted in several at a time.
- On the booking form, staff choose their school from a list. They are then offered only the sessions aimed at their phase, grouped by time slot, and choose one in each slot. Full sessions are shown as full.
- The server checks every session choice, so nobody can book a session outside their phase or over its limit by tampering with the form.
- A public programme of all sessions, with speaker photos, appears on the EduHub page.
- Session numbers in admin, with a printable register (CSV) for each session.
- Administrators can change a person's school or sessions, including placing them in a full session or one outside their phase.
- Photos are shrunk in the browser before upload, so pages stay quick.

## Version 5.0: EduHub staff booking

### Fixed
- **EduHub bookings could be made while the site said "Bookings Open Soon".** The server accepted bookings whenever a hidden setting was "Open", and that was the default. There is now one booking status (Coming soon, Open or Closed) which the server enforces. Settings saved by version 4.9 are treated as Coming soon until an administrator chooses Open.
- **EduHub food choices were never part of a real booking.** The live form had no food question. Food choice is now required, checked on the server and saved with each booking.
- **Admin sessions could be faked if `SESSION_SECRET` was missing.** The code fell back to a known value. Sign-in now refuses to work without a proper secret.
- **Two bookings made at the same moment could overwrite each other**, losing one of them and allowing overbooking. Saves now check that nothing has changed since they read the data, and retry if it has.
- **Bookings could carry any extra data a sender added**, including marking themselves as not on the waiting list. Only the expected fields are now kept, with length limits.
- **Course booking deadlines were shown but not enforced.** They now are, and courses that have started stop taking bookings.
- **CSV exports could run formulas in Excel** if someone typed one into the form. Such cells are now kept as plain text.
- The same email address could book the same event more than once.
- Admin sign-in did not limit repeated wrong guesses. After 8 failures it now waits 15 minutes.
- The site published its server code and notes. Only the `public` folder is now published.

### New
- A full EduHub page at `/eduhub/`, with the working booking form when bookings are open.
- Food choices with headings, descriptions, the 14 allergens, cereal and tree nut types, and "suitable for" labels. Each option shows its allergens on the form, with the allergen matrix linked directly beneath.
- **Fill in from the allergen matrix** button and a "checked with the caterer" tick for each item.
- Confirmation screen with a booking reference, an "Add to my calendar" file and a print option.
- Capacity with an automatic waiting list, places-left display and a booking deadline.
- Admin booking tools: filter by event and status, edit, cancel, reinstate, give a waiting-list place, permanently delete, and private admin notes.
- Catering summary with totals per food choice and a caterer's list download.
- Organiser contact email, privacy notice link and consent box.
- Old `/eduhub-preview.html` links now open the new preview.
- Automated tests for the server and for the full journey in a browser.

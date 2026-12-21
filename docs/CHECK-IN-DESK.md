# EduHub 2027 registration: check-in desk and name badges

## Before the day

1. **Email everyone their ticket.** In admin, go to Overview, then **Email everyone their ticket**, and press **Email all tickets**. Keep the page open until it finishes (about 25 emails a minute). Any that could not be sent are listed.
2. **Print the welcome poster.** In admin, go to Overview, then **Print the welcome poster**. Print it on A4, in colour if possible, and put copies at the entrance and along the way to registration. Its QR code opens the sign-in page (`/eduhub/find/`), where people enter their surname and booking email address.

## Equipment for each desk

- A laptop with Google Chrome.
- A **label printer**, for example a Brother QL-800 or QL-820NWB, with 62 mm continuous labels. Any printer works, but a label printer is fastest.
- A **USB or Bluetooth QR scanner** that can read phone screens (a "2D" or "CMOS" scanner). It acts like a keyboard: it types the ticket link and presses Enter.

## Printing badges without a print window (kiosk printing)

Chrome normally shows a print window. To print straight to the default printer:

1. Set the label printer as the laptop's **default printer**, with the label size chosen in its printer settings.
2. Close Chrome completely.
3. Make a desktop shortcut to Chrome and add ` --kiosk-printing` to the end of its **Target** (Windows: right-click the shortcut, Properties). For example:
   `"C:\Program Files\Google\Chrome\Application\chrome.exe" --kiosk-printing`
4. Open Chrome from that shortcut, sign in to the Learning Hub admin, and open **Check-in desk** (`/admin/desk/`).
5. Under **Badge settings**, choose the badge size that matches your labels.

Badges show the coloured area (blue, green upstairs, green downstairs or orange). Speakers get the area of the session they chose when booking lunch. Delegates get a small tag beside each workshop they booked.

Do a test the day before: scan a ticket, check the badge prints, then use **Undo check-in** from the ticket's admin view if needed.

## On the day

- **Arriving now:** as soon as someone scans the welcome poster and signs in on their phone, their name appears at the top of the check-in desk screen, usually within five seconds. Click their name to check them in and print their badge. "Not here" removes a name without checking them in. Names drop off after four hours.
- **Scan a ticket:** click in the "Scan a ticket" box, then scan the QR code on the person's phone or printout. The screen goes green and the badge prints.
  - Amber means they were already checked in. Press **Print badge again** if they need a new badge.
  - Red means the booking was cancelled.
  - Amber with **Check in anyway** means they are on the waiting list.
- **No ticket?** Type the first letters of their surname under "No ticket? Search by surname", then press **Check in and print**.
- **Phones as a back-up:** any phone signed in to admin can scan a ticket with its camera and check the person in. Badges then need printing from the desk.

## What a badge shows

Name, school or role (governor, trustee or speaker), and their workshops with times and rooms. It never shows dietary, allergy or accessibility details.

## Data protection

The desk shows names and schools of everyone booked, and must only be used on a Trust device signed in to admin. **Find my booking** only shows a ticket when both the surname and the booking email address match, and it never says which one was wrong. Please record your Data Protection Officer's approval before the day.

## Fire register

Open **Fire register** from admin (Overview, Registration on the day) or from the check-in desk, on any phone, tablet or laptop signed in to admin. It is at `/admin/fire/`.

- It lists everyone checked in at registration, including speakers, sorted by surname. **Group by school** groups them instead.
- At the assembly point, tick each person as they are found. The counts show how many are on site, accounted for, and still to find. **Hide people accounted for** leaves only those still missing.
- It refreshes every 30 seconds while there is a connection. If the connection drops, it keeps showing the last list, and ticks still work. Ticks are kept on that device, so a page reload does not lose them.
- **Before an alarm:** open the fire register on each fire marshal's phone once registration has closed, so it is already loaded. You can also press **Print** for a paper copy.
- It does not include anyone who arrived without checking in, caterers, venue staff or other visitors. Use the venue's own signing-in book for those.

### Getting to the fire register quickly

- **Short address:** eduhub27.netlify.app/fire. It works on any phone; whoever opens it signs in with the admin password on that page, and stays signed in for 12 hours.
- **QR code:** `docs/print/fire-register-qr.png` opens the same address. Put it on the fire marshals' lanyards or the back of their badges. Keep it off public notices, although the page still asks for the password.
- **Home-screen icon:** open the fire register on the marshal's phone, then on iPhone tap Share, then **Add to Home Screen**; on Android tap the menu, then **Add to Home screen**. A red "Fire register" icon appears.
- The red **Fire register** link is also at the top of the admin menu and on the check-in desk.

## Live session bookings

eduhub27.netlify.app/live (admin password) shows confirmed bookings for every workshop in every round, with each session's limit, a bar, and whether it is open, nearly full, full or closed. It refreshes every 20 seconds and shows +1, +2 and so on for bookings made since the page was opened. Sort by most booked, speaker name or workshop title.


## Tested set-up (December 2026): Brother QL-800 and Microsoft Edge

This combination was tested and prints badges automatically.

**Printer**
- Roll: **DK-22205**, 62 mm continuous paper.
- **Editor Lite** off (hold its button until the green light goes out).
- Windows: QL-800 set as the default printer, with "Let Windows manage my default printer" turned off.
- Printing preferences: Paper Size **62mm** (the continuous option, not a size with two measurements such as 62mm x 100mm), Length **85 mm**, Landscape. Choosing a die-cut size on a continuous roll puts the printer into "Error state".
- Check-in desk, Badge settings: **85 × 62 mm**, and "Print a badge automatically" ticked.

**Edge**
1. Edge Settings, System and performance: turn off **Startup boost** and **Continue running background extensions and apps when Microsoft Edge is closed**.
2. Do one normal print to the QL-800 with the 62mm size, so Edge remembers the printer.
3. Desktop shortcut, Target: `"C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe" --kiosk-printing https://eduhub27.netlify.app/admin/desk/`
4. Close Edge completely (Task Manager, End task on every Microsoft Edge entry), then open it only from the shortcut.
5. Check: edge://version, Command line, must include `--kiosk-printing`. If it shows `--no-startup-window` instead, Edge was already running: end it in Task Manager and use the shortcut again.

**On the day:** start the laptop, open the desk from the shortcut before anything else, and use that window for everything. A 62 mm × 30.48 m DK-22205 roll gives about 350 badges at 85 mm; keep spares at each desk.

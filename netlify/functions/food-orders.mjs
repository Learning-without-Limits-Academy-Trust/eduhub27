// Live food orders for the caterer: meal counts, allergens and the dietary
// list. Open with the caterer's private link (?code=), or to a signed-in admin.
// Only what the caterer needs is sent: no email addresses or booking ids.
import crypto from "node:crypto";
import { json, readJSON, requireAdmin, normaliseEduhub, EDUHUB_ID, bookingStatusOf } from "./_utils.mjs";
import { allergenSummary } from "../../public/assets/allergens.js";

const sameCode = (a, b) => typeof a === "string" && typeof b === "string" && a.length === b.length && a.length > 0 && crypto.timingSafeEqual(Buffer.from(a), Buffer.from(b));

export default async request => {
  const code = new URL(request.url).searchParams.get("code") || "";
  const allowed = requireAdmin(request) || sameCode(code, (await readJSON("catering", {})).code || "");
  if(!allowed) return json({ error: code ? "This link is not valid any more. Please ask the event organiser for the new one." : "Please use the link you were sent." }, 403);
  const [raw, bookings] = await Promise.all([readJSON("eduhub", null), readJSON("bookings", [])]);
  const e = normaliseEduhub(raw);
  const people = bookings.filter(b => b.itemId === EDUHUB_ID && bookingStatusOf(b) === "booked");
  const counts = {};
  for(const b of people){ const k = b.foodChoice || "No food choice recorded"; counts[k] = (counts[k] || 0) + 1; }
  return json({
    title: e.title, date: e.date,
    choices: e.foodChoices.map(c => ({ name: c.name, group: c.group || "Other", contains: allergenSummary(c) || "None of the 14 main allergens" })),
    counts,
    total: people.length,
    speakers: people.filter(b => b.role === "speaker").length,
    ownFood: people.filter(b => b.foodChoiceId === "no-food").length,
    dietary: people.filter(b => String(b.dietary || "").trim())
      .map(b => ({ name: `${b.firstName} ${b.lastName}`, lastName: b.lastName, where: b.organisation || b.roleName || "", speaker: b.role === "speaker", foodChoice: b.foodChoice || "", dietary: b.dietary }))
      .sort((a, b) => a.lastName.localeCompare(b.lastName)).map(({ lastName, ...d }) => d)
  });
};

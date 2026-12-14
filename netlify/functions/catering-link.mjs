// The caterer's private link to the live food orders page. Admin only.
// The code is kept on its own, away from the event record, so it can never
// appear in the public event data.
import { json, readJSON, updateJSON, requireAdmin, newSpeakerCode } from "./_utils.mjs";

export default async request => {
  if(!requireAdmin(request)) return json({ error: "Not signed in" }, 401);
  if(request.method === "POST"){
    const body = await request.json().catch(() => ({}));
    const code = await updateJSON("catering", {}, c => {
      if(c.code && body.replace !== true) return { result: c.code };
      const next = { code: newSpeakerCode() + newSpeakerCode(), createdAt: new Date().toISOString() };
      return { value: next, result: next.code };
    });
    return json({ code });
  }
  return json({ code: (await readJSON("catering", {})).code || "" });
};

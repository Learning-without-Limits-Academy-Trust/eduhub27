// Check-in desk: scan a ticket (or search by surname), check the person in
// and print their name badge. Needs an administrator signed in on the device.
import './logo-trim.js';
const $ = s => document.querySelector(s);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#039;'}[c]));
const EDUHUB_ID = 'eduhub-2027';
let bookings = [];

// Remember the chosen badge size on this device.
const sizeSel = $('#badge-size'), autoPrint = $('#auto-print');
try{ sizeSel.value = localStorage.getItem('desk-badge-size') || sizeSel.value; autoPrint.checked = localStorage.getItem('desk-auto-print') !== 'no'; }catch{}
const applySize = () => { $('#badge-page-size').textContent = `@page{size:${sizeSel.value};margin:0}`; document.body.dataset.badge = sizeSel.value.replace(/\s/g, ''); };
applySize();
sizeSel.addEventListener('change', () => { applySize(); try{ localStorage.setItem('desk-badge-size', sizeSel.value); }catch{} });
autoPrint.addEventListener('change', () => { try{ localStorage.setItem('desk-auto-print', autoPrint.checked ? 'yes' : 'no'); }catch{} });

async function loadBookings(){
  const res = await fetch('/api/admin-data', { cache: 'no-store' });
  if(res.status === 401){ $('#desk-signin').classList.remove('hidden'); $('#desk-main').classList.add('hidden'); return; }
  const data = await res.json();
  bookings = (data.bookings || []).filter(b => b.itemId === EDUHUB_ID && !b.cancelled);
  const confirmed = bookings.filter(b => !b.waitingList);
  $('#desk-count').textContent = `${confirmed.filter(b => b.checkedInAt).length} of ${confirmed.length} checked in`;
}

// The scanner types the ticket link, so pull the booking id and signature out of it.
function parseTicket(text){
  try{
    const u = new URL(text.trim(), location.origin);
    const b = u.searchParams.get('b'), s = u.searchParams.get('s');
    if(b && s) return { b, s };
  }catch{}
  return null;
}

const show = (kind, html) => { $('#desk-result').innerHTML = `<div class="desk-result ${kind}">${html}</div>`; };

// Second line of the badge: school and job title, or governor, trustee or speaker.
function whereFrom(t){
  if(t.role === 'speaker') return 'Speaker';
  if(t.role === 'trustee') return 'Trustee';
  if(t.role === 'governor') return t.organisation ? `Governor, ${t.organisation}` : 'Governor';
  return t.organisation || '';
}
// Which coloured area each workshop is in. Speakers get it from the session they lead
// (co-presenters choose the same one); delegates get it beside each workshop they booked.
const SPEAKER_AREAS = [
  // [session title, colour, room, floor]. Rooms from the EduHub 27 operational plan (Kati Taunt confirmed as Blue 6 and 7).
  [/Effective Communication/i, 'Blue', 'Blue 6 and 7', 'first floor'],
  [/Give Yourself a Break/i, 'Blue', 'Blue 1', 'first floor'],
  [/Positive Psychology/i, 'Blue', 'Blue 2', 'first floor'],
  [/Hollie/i, 'Blue', 'Blue 3', 'first floor'],
  [/Inclusive Leadership/i, 'Blue', 'Blue 9', ''],
  [/Without Limits Lab/i, 'Green', 'Green open area', 'upstairs'],
  [/Essential Motivation/i, 'Green', 'Green 14', 'ground floor'],
  [/Developing Curious/i, 'Green', 'Green 9', 'ground floor'],
  [/Botheredness/i, 'Green', 'Green 10', 'ground floor'],
  [/Under Pressure/i, 'Orange', 'Orange 3 and 4', ''],
  [/Sleep Better/i, 'Orange', 'Orange 1', 'ground floor'],
  [/Breathe Better/i, 'Orange', 'Orange 2', 'ground floor'],
  [/Things I Love About Food/i, 'Orange', 'Orange open area', '']
];
function areaFor(text){
  const hit = SPEAKER_AREAS.find(([re]) => re.test(text || ''));
  return hit ? { colour: hit[1], room: hit[2], floor: hit[3] || '' } : null;
}
const speakerArea = t => t.role === 'speaker' ? areaFor(t.leading) : null;
// A small black tag for each workshop on a delegate's badge, e.g. "GREEN 9".
const areaTag = a => a ? `<span class="badge-sess-area badge-area-${a.colour.toLowerCase()}">${esc(a.room)}</span> ` : '';
const positionOf = t => t.role === 'speaker' ? (t.leading || '') : t.role === 'staff' ? (t.jobTitle || '') : '';

function badgeHtml(t){
  const sessions = (t.sessions || []).filter(x => x.title);
  // Times only, as the round names differ between primary and secondary.
  const time = x => (String(x.time).match(/\d\d:\d\d/) || [''])[0];
  const position = positionOf(t);
  const area = speakerArea(t);
  return `<div class="badge">
    <img class="badge-logo" src="${document.querySelector('.desk-logo').src}" alt="">
    <div class="badge-name">${esc(t.firstName)} ${esc(t.lastName)}</div>
    <div class="badge-where">${esc(whereFrom(t))}</div>
    ${position ? `<div class="badge-position">${esc(position)}</div>` : ''}
    ${area ? `<div class="badge-area badge-area-${area.colour.toLowerCase()}">${esc(area.room)}${area.floor ? `<span>${esc(area.floor)}</span>` : ''}</div>` : ''}
    ${t.foodChoice ? `<div class="badge-food"><span>Lunch:</span> ${esc(t.foodChoice)}</div>` : ''}
    ${sessions.length ? `<ul class="badge-sessions">${sessions.map(x => `<li><strong>${esc(time(x))}</strong> ${areaTag(areaFor(x.title))}${esc(x.title)}${x.room ? `, ${esc(x.room)}` : ''}</li>`).join('')}</ul>` : ''}
  </div>`;
}

function printBadge(t){
  $('#badge').innerHTML = badgeHtml(t);
  const img = $('#badge img');
  const go = () => { window.print(); $('#scan').focus(); };
  if(img && !img.complete) img.addEventListener('load', go, { once: true }); else go();
}

async function checkIn(b, s, force = false){
  const res = await fetch('/api/ticket', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ b, s, force }) });
  const data = await res.json().catch(() => ({}));
  const detail = await fetch(`/api/ticket?b=${encodeURIComponent(b)}&s=${encodeURIComponent(s)}`, { cache: 'no-store' }).then(r => r.json()).catch(() => null);
  const name = detail ? `${esc(detail.firstName)} ${esc(detail.lastName || '')}` : 'This person';
  const reprint = '<button type="button" class="button secondary small-button" data-reprint>Print badge again</button>';
  if(!res.ok){
    if(data.canForce){
      show('warn', `<p class="desk-name">${name}</p><p>${esc(data.error)}</p><button type="button" class="button" data-force>Check in anyway</button>`);
      $('[data-force]').onclick = () => checkIn(b, s, true);
    }else show('error', `<p class="desk-name">${name}</p><p>${esc(data.error || 'This ticket could not be checked in.')}</p>`);
    return;
  }
  show(data.already ? 'warn' : 'ok', `<p class="desk-name">${name}</p><p>${data.already ? 'Already checked in earlier.' : 'Checked in. Welcome!'}</p>${detail ? reprint : ''}`);
  if(detail){
    $('[data-reprint]').onclick = () => printBadge(detail);
    if(autoPrint.checked && !data.already) printBadge(detail);
  }
  loadBookings();
}

$('#scan-form').addEventListener('submit', e => {
  e.preventDefault();
  const t = parseTicket($('#scan').value);
  $('#scan').value = '';
  if(!t){ show('error', '<p>That does not look like an EduHub ticket. Please scan the QR code again, or search by surname.</p>'); return; }
  checkIn(t.b, t.s);
});

$('#search').addEventListener('input', () => {
  const q = $('#search').value.trim().toLowerCase();
  if(q.length < 2){ $('#search-results').innerHTML = ''; return; }
  const found = bookings.filter(b => String(b.lastName).toLowerCase().startsWith(q)).sort((a, b) => a.lastName.localeCompare(b.lastName) || a.firstName.localeCompare(b.firstName)).slice(0, 12);
  $('#search-results').innerHTML = found.length ? `<ul class="desk-list">${found.map(b => `<li>
      <span><strong>${esc(b.firstName)} ${esc(b.lastName)}</strong><br><span class="muted">${esc(b.organisation || b.roleName || '')}${b.waitingList ? ', waiting list' : ''}${b.checkedInAt ? ', already checked in' : ''}</span></span>
      <button type="button" class="button small-button" data-id="${esc(b.id)}">${b.checkedInAt ? 'Print badge' : 'Check in and print'}</button></li>`).join('')}</ul>`
    : '<p class="muted">Nobody found with that surname. Check the spelling, or look in admin under Bookings.</p>';
});
$('#search-results').addEventListener('click', e => {
  const btn = e.target.closest('[data-id]'); if(!btn) return;
  const b = bookings.find(x => x.id === btn.dataset.id); if(!b) return;
  $('#search').value = ''; $('#search-results').innerHTML = '';
  if(b.checkedInAt) fetch(`/api/ticket?b=${encodeURIComponent(b.id)}&s=${encodeURIComponent(b.ticketSig)}`).then(r => r.json()).then(printBadge);
  else checkIn(b.id, b.ticketSig);
});

// "Arriving now": people who signed in with the welcome QR code. Checked every
// few seconds, so names appear before the person reaches the desk.
async function loadArrivals(){
  const res = await fetch('/api/arrivals', { cache: 'no-store' }).catch(() => null);
  if(!res || !res.ok) return;
  const { people = [] } = await res.json();
  $('#arrivals-count').textContent = people.length ? `(${people.length})` : '';
  const ago = t => { const m = Math.round((Date.now() - new Date(t)) / 60000); return m < 1 ? 'just now' : `${m} min ago`; };
  $('#arrivals').innerHTML = people.length ? `<ul class="arrivals-list">${people.map(p => `<li>
      <button type="button" class="arrival" data-arrival="${esc(p.id)}" data-sig="${esc(p.sig)}">
        <span class="arrival-name">${esc(p.firstName)} ${esc(p.lastName)}</span>
        <span class="arrival-where">${esc(p.organisation || p.roleName)}</span>
        <span class="arrival-when">${ago(p.arrivedAt)}</span>
        <span class="arrival-go">Check in and print</span>
      </button>
      <button type="button" class="link-button arrival-dismiss" data-dismiss="${esc(p.id)}">Not here</button></li>`).join('')}</ul>`
    : '<p class="muted">Nobody waiting yet.</p>';
}
$('#arrivals').addEventListener('click', async e => {
  const go = e.target.closest('[data-arrival]'), dismiss = e.target.closest('[data-dismiss]');
  if(go){ go.disabled = true; await checkIn(go.dataset.arrival, go.dataset.sig); loadArrivals(); }
  if(dismiss){ await fetch('/api/arrivals', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ id: dismiss.dataset.dismiss }) }); loadArrivals(); }
});

loadBookings();
loadArrivals();
setInterval(loadBookings, 60000);
setInterval(loadArrivals, 4000);

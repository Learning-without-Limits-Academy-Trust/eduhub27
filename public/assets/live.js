// Live session bookings: confirmed bookings for every workshop in every round,
// with each session's limit and whether it is full or closed. Admin only.
import './logo-trim.js';
const $ = s => document.querySelector(s);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#039;'}[c]));
const EDUHUB_ID = 'eduhub-2027';
const PHASE = { primary: 'Primary', secondary: 'Secondary', central: 'Central' };
let first = null, last = null;
try{ $('#live-sort').value = localStorage.getItem('live-sort') || 'booked'; }catch{}

const confirmed = b => b.itemId === EDUHUB_ID && !b.cancelled && !b.waitingList;

async function refresh(){
  const res = await fetch('/api/admin-data', { cache: 'no-store' }).catch(() => null);
  if(res && res.status === 401){ $('#live-signin').classList.remove('hidden'); $('#live-main').classList.add('hidden'); $('#live-updated').textContent = ''; return; }
  if(!res || !res.ok){ $('#live-updated').textContent = 'No connection. Showing the last figures.'; return; }
  last = await res.json();
  const counts = {};
  for(const b of last.bookings.filter(confirmed)) for(const id of b.sessionIds || []) counts[id] = (counts[id] || 0) + 1;
  last.counts = counts;
  if(!first) first = { ...counts };
  $('#live-main').classList.remove('hidden');
  $('#live-updated').textContent = `Updated ${new Date().toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit', second: '2-digit' })}`;
  render();
}

function render(){
  if(!last) return;
  const e = last.eduhub, counts = last.counts;
  const rounds = (e.rounds || []).slice().sort((a, b) => String(a.startTime).localeCompare(String(b.startTime)));
  const sessions = e.sessions || [];
  const workshops = (e.workshops || []).map(w => {
    const cells = rounds.map(r => sessions.find(s => s.workshopId === w.id && s.roundId === r.id) || null);
    return { w, cells, total: cells.reduce((t, s) => t + (s ? counts[s.id] || 0 : 0), 0) };
  });
  const sort = $('#live-sort').value;
  workshops.sort((a, b) => sort === 'speaker' ? String(a.w.speakerName || 'zz').localeCompare(String(b.w.speakerName || 'zz'))
    : sort === 'title' ? a.w.title.localeCompare(b.w.title) : b.total - a.total);
  const people = last.bookings.filter(confirmed);
  const totalSeats = Object.values(counts).reduce((t, n) => t + n, 0);
  const openSessions = sessions.filter(s => !s.closed && !(s.capacity > 0 && (counts[s.id] || 0) >= s.capacity)).length;
  $('#live-totals').innerHTML = `
    <div><strong>${people.length}</strong><span>people booked</span></div>
    <div><strong>${totalSeats}</strong><span>workshop places taken</span></div>
    <div><strong>${openSessions}</strong><span>of ${sessions.length} sessions still open</span></div>`;
  $('#live-thead').innerHTML = `<tr><th>Workshop and speaker</th>${rounds.map(r => `<th>${esc(r.label)}<br><span class="muted">${esc(r.startTime)} to ${esc(r.endTime)}</span><br><span class="muted">${(r.phases || []).map(p => PHASE[p] || p).join(', ')}</span></th>`).join('')}<th>Total</th></tr>`;
  $('#live-body').innerHTML = workshops.map(({ w, cells, total }) => `<tr>
      <td><strong>${esc(w.title)}</strong>${w.speakerName ? `<br><span class="muted">${esc(w.speakerName)}</span>` : ''}${w.inviteOnly ? ' <span class="tag invite-tag">By invitation</span>' : ''}</td>
      ${cells.map(s => {
        if(!s) return '<td class="live-none">Not running</td>';
        const n = counts[s.id] || 0, cap = s.capacity || 0, gain = n - (first[s.id] || 0);
        const state = s.closed ? 'closed' : cap && n >= cap ? 'full' : cap && n >= cap * 0.8 ? 'nearly' : 'open';
        const label = { closed: 'Closed', full: 'Full', nearly: 'Nearly full', open: 'Open' }[state];
        return `<td class="live-cell is-${state}"><span class="live-n">${n}${cap ? `<small> of ${cap}</small>` : ''}</span>${gain > 0 ? `<span class="live-gain">+${gain}</span>` : ''}
          ${cap ? `<span class="live-bar"><i style="width:${Math.min(100, Math.round(n / cap * 100))}%"></i></span>` : ''}<span class="live-state">${label}</span></td>`;
      }).join('')}
      <td class="live-total">${total}</td></tr>`).join('');
}

$('#live-print').addEventListener('click', () => window.print());
// The printout says exactly when the figures were taken.
window.addEventListener('beforeprint', () => {
  $('#live-printed').textContent = `EduHub 2027 workshop bookings, printed ${new Intl.DateTimeFormat('en-GB', { dateStyle: 'full', timeStyle: 'short' }).format(new Date())}. Confirmed bookings only.`;
});
$('#live-sort').addEventListener('change', () => { try{ localStorage.setItem('live-sort', $('#live-sort').value); }catch{} render(); });
$('#live-signin').addEventListener('submit', async e => {
  e.preventDefault();
  const res = await fetch('/api/login', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ password: $('#live-password').value }) }).catch(() => null);
  if(res && res.ok){ $('#live-password').value = ''; $('#live-signin').classList.add('hidden'); refresh(); }
  else $('#live-signin-msg').textContent = res ? ((await res.json().catch(() => ({}))).error || 'That password is not right.') : 'No connection. Please try again.';
});

refresh();
setInterval(refresh, 20000);

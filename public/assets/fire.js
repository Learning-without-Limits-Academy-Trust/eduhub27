// Fire register: everyone checked in to EduHub, for the roll call at the
// assembly point. Needs an administrator signed in. The list refreshes every
// 30 seconds while there is a connection, and keeps working without one. Ticks
// are saved on this device, so a page reload does not lose them.
const $ = s => document.querySelector(s);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#039;'}[c]));
const EDUHUB_ID = 'eduhub-2027';
const DAY = new Date().toISOString().slice(0, 10);
const TICKS = `fire-ticks-${DAY}`, CACHE = 'fire-register-cache';
let people = [], updatedAt = null, grouped = false;

const load = (k, d) => { try{ return JSON.parse(localStorage.getItem(k)) ?? d; }catch{ return d; } };
const save = (k, v) => { try{ localStorage.setItem(k, JSON.stringify(v)); }catch{} };
let ticks = load(TICKS, {});
try{ grouped = localStorage.getItem('fire-grouped') === 'yes'; }catch{}

const where = b => b.role === 'speaker' ? 'Speaker' : b.role === 'trustee' ? 'Trustee' : (b.organisation || b.roleName || '');
const fmt = t => t ? new Date(t).toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' }) : '';

async function refresh(){
  try{
    const res = await fetch('/api/admin-data', { cache: 'no-store' });
    if(res.status === 401){ $('#fire-signin').classList.remove('hidden'); $('#fire-main').classList.add('hidden'); $('#fire-updated').textContent = ''; $('#fire-password').focus(); return; }
    if(!res.ok) throw new Error();
    const data = await res.json();
    people = (data.bookings || [])
      .filter(b => b.itemId === EDUHUB_ID && b.checkedInAt && !b.cancelled)
      .map(b => ({ id: b.id, first: b.firstName, last: b.lastName, where: where(b), in: b.checkedInAt, role: b.role || 'staff' }));
    updatedAt = new Date().toISOString();
    save(CACHE, { people, updatedAt });
    $('#fire-offline').classList.add('hidden');
  }catch{
    const cached = load(CACHE, null);
    if(cached){ people = cached.people; updatedAt = cached.updatedAt; }
    $('#fire-offline').classList.remove('hidden');
  }
  $('#fire-main').classList.remove('hidden');
  render();
}

function row(p){
  const done = Boolean(ticks[p.id]);
  return `<li class="fire-row${done ? ' is-done' : ''}">
    <label><input type="checkbox" data-tick="${esc(p.id)}" ${done ? 'checked' : ''}>
      <span class="fire-name">${esc(p.last)}, ${esc(p.first)}</span>
      <span class="fire-where">${esc(p.where)}</span>
      <span class="fire-in">in ${esc(fmt(p.in))}</span></label></li>`;
}

function render(){
  const q = $('#fire-search').value.trim().toLowerCase(), hide = $('#fire-hide-done').checked;
  const accounted = people.filter(p => ticks[p.id]).length;
  $('#fire-onsite').textContent = people.length;
  $('#fire-accounted').textContent = accounted;
  $('#fire-left').textContent = people.length - accounted;
  $('#fire-updated').textContent = updatedAt ? `Updated ${fmt(updatedAt)}. Refreshes every 30 seconds.` : '';
  $('#fire-group').textContent = grouped ? 'Sort by surname' : 'Group by school';
  const shown = people
    .filter(p => !q || `${p.first} ${p.last} ${p.where}`.toLowerCase().includes(q))
    .filter(p => !hide || !ticks[p.id])
    .sort((a, b) => a.last.localeCompare(b.last) || a.first.localeCompare(b.first));
  if(!people.length){ $('#fire-list').innerHTML = '<p class="muted">Nobody has been checked in yet.</p>'; return; }
  if(!grouped){ $('#fire-list').innerHTML = `<ul class="fire-rows">${shown.map(row).join('')}</ul>`; return; }
  const groups = [...new Set(shown.map(p => p.where || 'Other'))].sort((a, b) => a.localeCompare(b));
  $('#fire-list').innerHTML = groups.map(g => {
    const list = shown.filter(p => (p.where || 'Other') === g);
    const left = list.filter(p => !ticks[p.id]).length;
    return `<h2 class="fire-group">${esc(g)} <span>${left ? `${left} still to find` : 'all accounted for'}</span></h2><ul class="fire-rows">${list.map(row).join('')}</ul>`;
  }).join('');
}

$('#fire-list').addEventListener('change', e => {
  const box = e.target.closest('[data-tick]'); if(!box) return;
  if(box.checked) ticks[box.dataset.tick] = new Date().toISOString(); else delete ticks[box.dataset.tick];
  save(TICKS, ticks); render();
});
$('#fire-search').addEventListener('input', render);
$('#fire-hide-done').addEventListener('change', render);
$('#fire-group').addEventListener('click', () => { grouped = !grouped; try{ localStorage.setItem('fire-grouped', grouped ? 'yes' : 'no'); }catch{} render(); });
$('#fire-print').addEventListener('click', () => window.print());
$('#fire-signin').addEventListener('submit', async e => {
  e.preventDefault();
  const res = await fetch('/api/login', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ password: $('#fire-password').value }) }).catch(() => null);
  if(res && res.ok){ $('#fire-password').value = ''; $('#fire-signin').classList.add('hidden'); refresh(); }
  else $('#fire-signin-msg').textContent = res ? ((await res.json().catch(() => ({}))).error || 'That password is not right.') : 'No connection. Please try again.';
});
$('#fire-reset').addEventListener('click', () => { if(confirm('Clear every tick on this device?')){ ticks = {}; save(TICKS, ticks); render(); } });

refresh();
setInterval(refresh, 30000);

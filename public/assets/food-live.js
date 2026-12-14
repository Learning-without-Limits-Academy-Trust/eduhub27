// Live food orders: how many of each meal confirmed bookings have chosen, with
// the allergens in each and everyone who told us about dietary needs. Opens
// with the caterer's private link (?code=) or for a signed-in administrator.
import './logo-trim.js';
const $ = s => document.querySelector(s);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#039;'}[c]));
const code = (new URLSearchParams(location.search).get('code') || '').replace(/[^A-Za-z0-9]/g, '').slice(0, 80);
const NONE = 'No food choice recorded';
let first = null, last = null;

async function refresh(){
  const res = await fetch(`/api/food-orders${code ? `?code=${encodeURIComponent(code)}` : ''}`, { cache: 'no-store' }).catch(() => null);
  if(res && res.status === 403){
    const data = await res.json().catch(() => ({}));
    $('#food-denied-text').innerHTML = `<strong>${esc(data.error || 'Please use the link you were sent.')}</strong>`;
    $('#food-denied').classList.remove('hidden'); $('#food-main').classList.add('hidden'); $('#food-updated').textContent = ''; return;
  }
  if(!res || !res.ok){ $('#food-updated').textContent = 'No connection. Showing the last figures.'; return; }
  last = await res.json();
  $('#food-denied').classList.add('hidden');
  if(!first) first = { ...last.counts };
  $('#food-main').classList.remove('hidden');
  $('#food-updated').textContent = `Updated ${new Date().toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit', second: '2-digit' })}`;
  render();
}

function render(){
  const { counts, total } = last;
  const choices = last.choices || [];
  const gain = name => (counts[name] || 0) - (first[name] || 0);
  const row = (name, contains) => {
    const n = counts[name] || 0, g = gain(name), pct = total ? Math.round(n / total * 100) : 0;
    return `<tr><td><strong>${esc(name)}</strong></td><td class="muted">${esc(contains)}</td>
      <td class="num"><span class="live-n">${n}</span>${g > 0 ? `<span class="live-gain">+${g}</span>` : ''}</td>
      <td><span class="live-bar"><i style="width:${pct}%"></i></span><span class="muted small">${pct}%</span></td></tr>`;
  };
  // Menu order, grouped (hot meals, grab bags), then anything not on the menu now.
  const groups = [...new Set(choices.map(c => c.group || 'Other'))];
  const known = new Set(choices.map(c => c.name));
  const extras = Object.keys(counts).filter(k => !known.has(k)).sort((a, b) => a === NONE ? 1 : b === NONE ? -1 : a.localeCompare(b));
  $('#food-body').innerHTML = groups.map(g => {
    const list = choices.filter(c => (c.group || 'Other') === g);
    const sub = list.reduce((t, c) => t + (counts[c.name] || 0), 0);
    return `<tr class="food-group-row"><th colspan="2">${esc(g)}</th><th class="num">${sub}</th><th></th></tr>${list.map(c => row(c.name, c.contains)).join('')}`;
  }).join('') + (extras.length ? `<tr class="food-group-row"><th colspan="4">Other</th></tr>${extras.map(k => row(k, '')).join('')}` : '');
  $('#food-foot').innerHTML = `<tr><th colspan="2">Total meals and choices</th><th class="num">${total}</th><th></th></tr>`;

  const speakers = last.speakers, own = last.ownFood, dietary = last.dietary || [];
  $('#food-totals').innerHTML = `
    <div><strong>${total - own}</strong><span>meals to prepare${speakers ? ` (including ${speakers} for speakers)` : ''}</span></div>
    <div><strong>${own}</strong><span>bringing their own food</span></div>
    <div><strong>${dietary.length}</strong><span>with dietary needs or allergies</span></div>`;
  $('#food-diet').innerHTML = dietary.length ? `<div class="table-wrap"><table class="live-table food-diet-table"><thead><tr><th>Name</th><th>School or team</th><th>Food choice</th><th>Details</th></tr></thead><tbody>${dietary
    .map(b => `<tr><td><strong>${esc(b.name)}</strong>${b.speaker ? ' <span class="muted">(speaker)</span>' : ''}</td><td>${esc(b.where)}</td><td>${esc(b.foodChoice)}</td><td>${esc(b.dietary)}</td></tr>`).join('')}</tbody></table></div>`
    : '<p class="muted">Nobody has told us about dietary requirements or allergies.</p>';
}

$('#food-print').addEventListener('click', () => window.print());
window.addEventListener('beforeprint', () => {
  $('#food-printed').textContent = `EduHub 2027 food orders, printed ${new Intl.DateTimeFormat('en-GB', { dateStyle: 'full', timeStyle: 'short' }).format(new Date())}. Confirmed bookings only.`;
});
$('#food-signin').addEventListener('submit', async e => {
  e.preventDefault();
  const res = await fetch('/api/login', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ password: $('#food-password').value }) }).catch(() => null);
  if(res && res.ok){ $('#food-password').value = ''; refresh(); }
  else $('#food-signin-msg').textContent = res ? ((await res.json().catch(() => ({}))).error || 'That password is not right.') : 'No connection. Please try again.';
});

refresh();
setInterval(refresh, 20000);

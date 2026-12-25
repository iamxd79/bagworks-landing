// Same table, same fields and same rules as the old page. What is new: it says when something goes wrong.
const URL_ = 'https://nxzmtvvquchixrmotzjy.supabase.co/rest/v1/waitlist';
const KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im54em10dnZxdWNoaXhybW90emp5Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzQ3NjE2MjQsImV4cCI6MjA5MDMzNzYyNH0.bt7Ar2WoZMMxDdBUpvl5vxExv12PAUNMyNxenWbeB2E';
const mem = { get: () => { try { return localStorage.getItem('bagworks_submitted'); } catch { return null; } }, set: () => { try { localStorage.setItem('bagworks_submitted', 'true'); } catch {} } };
export function waitlist(form, onDone) {
  const say = form.querySelector('[role=status]'), btn = form.querySelector('button[type=submit]'), word = btn.textContent;
  const bad = (name, text) => { const f = form.elements[name]; f.setAttribute('aria-invalid', 'true'); f.focus(); say.textContent = text; };
  form.addEventListener('input', (e) => { e.target.removeAttribute('aria-invalid'); say.textContent = ''; });
  if (mem.get()) onDone(true);
  form.addEventListener('submit', async (e) => {
    e.preventDefault(); if (mem.get()) return onDone(true);
    const v = (n) => form.elements[n].value.trim();
    if (!/^\S+@\S+\.\S+$/.test(v('email'))) return bad('email', 'Check your email, something is missing.');
    if (!v('twitter').replace('@', '')) return bad('twitter', 'Add your X handle.');
    btn.disabled = true; btn.textContent = 'Saving your spot'; say.textContent = '';
    const stop = AbortSignal.timeout ? AbortSignal.timeout(12000) : undefined;
    try {
      const r = await fetch(URL_, { method: 'POST', signal: stop, headers: { apikey: KEY, Authorization: `Bearer ${KEY}`, 'Content-Type': 'application/json', Prefer: 'return=minimal' }, body: JSON.stringify({ email: v('email'), twitter: v('twitter').replace('@', ''), wallet: v('wallet') || null }) });
      if (r.ok) { mem.set(); onDone(false); return; }
      const err = await r.json().catch(() => ({})); if (err.code === '23505') { mem.set(); onDone(true); return; }
      throw 0;
    } catch { say.textContent = 'We could not save your spot. Try again later, or follow @bagworksfun on X.'; }
    btn.disabled = false; btn.textContent = word;
  });
}

/* The call that was in index.html:
waitlist($('form'), (again) => { const d = document.createElement('div'); d.className = 'done'; d.tabIndex = -1; d.innerHTML = `<h3>${again ? 'You are already on the list.' : 'You are on the list.'}</h3><p>${again ? 'We have your spot. See you at launch.' : 'Spot secured. We will write to you at launch.'}</p><a class="btn" target="_blank" rel="noopener" href="https://x.com/intent/follow?screen_name=bagworksfun">Follow on X</a>`; $('form').replaceWith(d); });
*/

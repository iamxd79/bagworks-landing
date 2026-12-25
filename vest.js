// 50,000 BONK, with the usual delay of 28 days: a quarter first, the rest in one go.
export function vest(box, out) {
  box.innerHTML = '<div class="vb"><div class="on">First<b>12,500</b></div><div>Day 28<b>37,500</b></div></div><input type="range" min="0" max="28" value="0" aria-label="Days since your work was paid">';
  const r = box.querySelector('input'), last = box.querySelectorAll('.vb div')[1];
  const show = () => { const d = +r.value; last.classList.toggle('on', d === 28); r.setAttribute('aria-valuetext', 'Day ' + d); out.textContent = d === 28 ? 'Day 28. All 50,000 BONK are in your wallet.' : `Day ${d}. 12,500 BONK in your wallet, 37,500 land in ${28 - d} ${d === 27 ? 'day' : 'days'}.`; };
  r.oninput = show; show();
}

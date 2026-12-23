// A one-off puzzle. sudoku.html only loads this file while ready.json says so.
const CLUES = '708300100100600000000051690090014007800000004300570060023190000000003002006000901';
const ANSWER = '768349125159682743234751698695214387872936514341578269423195876917863452586427931';
const GLOW = [14, 46, 73, 77];
const KEY = 'sudoku.star', still = matchMedia('(prefers-reduced-motion: reduce)').matches;
let g; try { g = JSON.parse(localStorage.getItem(KEY)); } catch {}
if (!g || g.v?.length !== 81) g = {v:[...CLUES].map(Number), m:Array(81).fill(0), done:false};
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(g)); } catch {} };
const el = (t, x, c) => { const e = document.createElement(t); if (x != null) e.textContent = x; if (c) e.className = c; return e; };
document.head.append(Object.assign(el('link'), {rel:'stylesheet', href:'https://fonts.googleapis.com/css2?family=Delius&family=Gabarito:wght@400;500;600&display=swap'}));
document.head.append(el('style', `
#star-in{display:block;width:100%;text-align:left;border:0;border-radius:18px;padding:1.2rem 1.3rem;margin:1rem 0 1.4rem;color:#FFE3ED;cursor:pointer;font:400 1.35rem/1.25 Delius,cursive;
 background:radial-gradient(1.5px 1.5px at 22px 20px,#fff,#0000),radial-gradient(1px 1px at 100px 52px,#fff,#0000),radial-gradient(1.5px 1.5px at 170px 14px,#FFB3CF,#0000),radial-gradient(1px 1px at 215px 60px,#fffc,#0000),linear-gradient(100deg,#12123A,#40305F);background-size:240px 76px,240px 76px,240px 76px,240px 76px,auto}
#star{border:0;padding:0;margin:0;width:100vw;height:100dvh;max-width:none;max-height:none;overflow:auto;color:#FFE3ED;background:linear-gradient(#12123A,#1B1A4C 55%,#40305F);font:400 1.1rem/1.5 Gabarito,system-ui,sans-serif}
#star canvas{position:fixed;inset:0;width:100%;height:100%;pointer-events:none}
#star .in{position:relative;max-width:27rem;margin:0 auto;padding:1.4rem 1rem 2.5rem;min-height:100%;display:flex;flex-direction:column;justify-content:center}
#star h2{font:400 1.9rem/1.2 Delius,cursive;margin:0 0 .9rem;color:inherit;text-align:center}
#star .b{display:grid;grid-template-columns:repeat(9,1fr);border:2px solid #FFB3CF;border-radius:10px;overflow:hidden;background:#1A1848}
#star .b button{aspect-ratio:1;min-width:0;min-height:0;border:0;border-radius:0;border-right:1px solid #4A4488;border-bottom:1px solid #4A4488;margin:0;padding:0;background:none;color:#FFB3CF;font:500 clamp(1.1rem,5.4vw,1.55rem)/1 Gabarito,sans-serif;cursor:pointer;touch-action:manipulation}
#star .b button:nth-child(3n):not(:nth-child(9n)){border-right:2px solid #FFB3CF99}
#star .b button:nth-child(9n){border-right:0}#star .b button:nth-child(n+73){border-bottom:0}
#star .b button:nth-child(n+19):nth-child(-n+27),#star .b button:nth-child(n+46):nth-child(-n+54){border-bottom:2px solid #FFB3CF99}
#star .b .g{color:#fff}#star .b .s{background:#FFB3CF30}
#star .b .same{background:#3A3580}#star .b .on{box-shadow:inset 0 0 0 3px #FFF1D2}
#star .b .no{color:#FFE1A6;text-decoration:underline wavy 1px}
#star .b .p{display:grid;grid-template:repeat(3,1fr)/repeat(3,1fr);padding:2px;font-size:clamp(.55rem,2.3vw,.7rem);color:#D9CFF5;place-items:center}
#star .k{display:grid;grid-template-columns:repeat(9,1fr);gap:4px;margin:.9rem 0 .7rem}
#star .k button,#star .t button{min-width:0;min-height:46px;border:1.5px solid #4A4488;border-radius:12px;background:#26235A;color:inherit;font:500 1.3rem/1 Gabarito,sans-serif;padding:0;cursor:pointer}
#star .t{display:flex;gap:.5rem}#star .t button{flex:1;font-size:1rem}
#star .t [aria-pressed=true]{background:#FFB3CF;border-color:#FFB3CF;color:#241B4B}
#star :focus-visible{outline:3px solid #FFF1D2;outline-offset:2px}
#star .say{min-height:1.6em;margin:.8rem 0 0;text-align:center}
#star .x{align-self:center;border:0;background:none;color:#CFC6EE;text-decoration:underline;text-underline-offset:4px;min-height:44px;font:inherit;cursor:pointer}
#star .up{display:flex;justify-content:center;gap:1.1rem;height:5rem;margin:0 0 1rem}
#star .up span{width:3.1rem;height:4rem;display:grid;place-items:center;font:400 3rem/1 Delius,cursive;color:#FFF1D2;text-shadow:0 0 22px #FFB3CF,0 0 6px #FFB3CF;transition:transform 1.6s cubic-bezier(.3,0,.2,1),opacity .5s}
#star.won .b button{color:#8D84C4;border-color:#35306E;transition:color 1s}
#star.won .b .s{color:#FFF1D2;background:#FFB3CF66;box-shadow:inset 0 0 18px #FFB3CF;animation:star-glow 2.6s ease-in-out infinite}
#star.won .k,#star.won .t{display:none}
#star.won .say{font:400 1.5rem/1.35 Delius,cursive;margin-top:1.3rem}
@keyframes star-glow{50%{box-shadow:inset 0 0 30px #FFD9E7}}
@media (prefers-reduced-motion:reduce){#star *{animation:none!important;transition:none!important}}`));

const open = el('button', g.done ? 'Four numbers, still waiting' : "There's a special one tonight"); open.id = 'star-in'; open.type = 'button';
document.querySelector('.title-row').before(open);
const d = el('dialog'); d.id = 'star'; d.setAttribute('aria-label', 'Special puzzle');
const sky = el('canvas'), box = el('div', null, 'in'), title = el('h2', 'One for tonight'), up = el('div', null, 'up'), b = el('div', null, 'b'), pad = el('div', null, 'k'), tools = el('div', null, 't'), say = el('p', '', 'say'), shut = el('button', 'Save and close', 'x');
up.hidden = true; up.style.display = 'none'; say.setAttribute('role', 'status'); b.setAttribute('role', 'group'); b.setAttribute('aria-label', 'Puzzle board');
box.append(title, up, b, pad, tools, say, shut); d.append(sky, box); document.body.append(d);
let at = CLUES.indexOf('0'), pencil = false, bad = [];
const cell = [...CLUES].map((c, i) => { const x = el('button'); x.type = 'button'; x.onclick = () => { at = i; draw(); }; b.append(x); return x; });
for (let n = 1; n < 10; n++) { const x = el('button', n); x.type = 'button'; x.onclick = () => enter(n); pad.append(x); }
const pen = el('button', 'Pencil'), rub = el('button', 'Erase'); pen.type = rub.type = shut.type = 'button'; tools.append(pen, rub);
pen.onclick = () => { pencil = !pencil; draw(); }; rub.onclick = () => enter(0); shut.onclick = () => d.close();
const peer = (i, j) => i !== j && ((i / 9 | 0) === (j / 9 | 0) || i % 9 === j % 9 || ((i / 27 | 0) === (j / 27 | 0) && (i % 9 / 3 | 0) === (j % 9 / 3 | 0)));
function draw(){
  cell.forEach((x, i) => {
    const v = g.v[i], m = g.m[i]; x.replaceChildren();
    x.className = [CLUES[i] !== '0' && 'g', GLOW.includes(i) && 's', !g.done && v && v === g.v[at] && 'same', !g.done && i === at && 'on', bad.includes(i) && 'no', !v && m && 'p'].filter(Boolean).join(' ');
    if (v) x.textContent = v; else if (m) for (let n = 1; n < 10; n++) x.append(el('span', m >> n & 1 ? n : ''));
    x.setAttribute('aria-label', `Row ${(i / 9 | 0) + 1}, column ${i % 9 + 1}, ${v || 'empty'}`); x.disabled = g.done;
  });
  pen.setAttribute('aria-pressed', pencil);
}
function enter(n){
  if (g.done || CLUES[at] !== '0') return; bad = []; say.textContent = '';
  if (pencil && n) { if (!g.v[at]) g.m[at] ^= 1 << n; }
  else { g.v[at] = g.v[at] === n ? 0 : n; if (!n) g.m[at] = 0; if (g.v[at]) g.m.forEach((m, j) => { if (peer(at, j)) g.m[j] = m & ~(1 << n); }); }
  if (g.v.every(Boolean)) {
    if (g.v.join('') === ANSWER) { g.done = true; save(); draw(); return win(true); }
    bad = g.v.flatMap((v, i) => v === +ANSWER[i] ? [] : [i]); say.textContent = bad.length === 1 ? 'So close. One square is off.' : `Almost. ${bad.length} squares are off.`;
  }
  save(); draw();
}
function win(fresh){
  d.classList.add('won'); title.textContent = 'You got it'; up.style.display = ''; up.hidden = false; say.textContent = ''; shut.textContent = 'Close'; open.textContent = 'Four numbers, still waiting';
  const slow = fresh && !still, line = () => { say.textContent = "Four numbers... somewhere in your sky there's a lock waiting for these."; };
  up.replaceChildren(...GLOW.map(i => el('span', g.v[i]))); d.scrollTop = 0;
  if (!slow) return line();
  [...up.children].forEach((s, k) => {
    const a = cell[GLOW[k]].getBoundingClientRect(), z = s.getBoundingClientRect();
    s.style.transition = 'none'; s.style.opacity = 0; s.style.transform = `translate(${a.x + a.width / 2 - z.x - z.width / 2}px,${a.y + a.height / 2 - z.y - z.height / 2}px) scale(.5)`;
    setTimeout(() => { s.style.transition = ''; s.style.opacity = 1; s.style.transform = ''; }, 1400 + k * 1300);
  });
  setTimeout(line, 1400 + 4 * 1300 + 900);
}
d.onkeydown = e => {
  if (g.done || e.ctrlKey || e.metaKey) return;
  const step = {ArrowLeft:-1, ArrowRight:1, ArrowUp:-9, ArrowDown:9}[e.key];
  if (step) { e.preventDefault(); at = (at + step + 81) % 81; draw(); cell[at].focus(); }
  else if (/^[1-9]$/.test(e.key)) enter(+e.key); else if (e.key === 'Backspace' || e.key === 'Delete') enter(0); else if (e.key === 'p') { pencil = !pencil; draw(); }
  e.stopPropagation();
};
async function stars(){
  const s = await (await fetch('assets/stars.json')).json(), k = Math.min(devicePixelRatio || 1, 2), W = innerWidth, H = innerHeight, R = Math.max(W, H) * .62; sky.width = W * k; sky.height = H * k;
  const c = sky.getContext('2d'); c.scale(k, k); c.translate(W / 2, H / 2);
  for (const [x, y, m] of s.stars) { c.fillStyle = `rgba(255,236,246,${m > 4.500 ? .3 : .7})`; c.beginPath(); c.arc(x * R, y * R, Math.max(.5, 2.3 - m * .38), 0, 7); c.fill(); }
}
open.onclick = () => { d.showModal(); draw(); stars().catch(() => {}); if (g.done) win(false); else cell[at].focus({preventScroll:true}); };

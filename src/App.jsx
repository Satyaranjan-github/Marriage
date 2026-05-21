import { useEffect, useRef, useState } from "react";

const WEDDING = new Date("2026-11-15T11:00:00");
const ENGAGEMENT = new Date("2026-11-14T18:00:00");

const CSS = `
  @keyframes petalFall {
    0%   { transform: translate(0,-60px) rotate(0deg); opacity:0; }
    6%   { opacity:.75; }
    94%  { opacity:.3; }
    100% { transform: translate(var(--dx),108vh) rotate(var(--dr)); opacity:0; }
  }
  @keyframes shimmerGold {
    0%   { background-position:-300% center; }
    100% { background-position:300% center; }
  }
  @keyframes floatUp {
    0%,100% { transform:translateY(0); }
    50%     { transform:translateY(-18px); }
  }
  @keyframes goldGlow {
    0%,100% { text-shadow:0 0 8px rgba(201,168,76,.2); }
    50%     { text-shadow:0 0 45px rgba(201,168,76,.95),0 0 90px rgba(201,168,76,.4); }
  }
  @keyframes twinkle {
    0%,100% { opacity:0; transform:scale(0) rotate(0); }
    50%     { opacity:1; transform:scale(1) rotate(180deg); }
  }
  @keyframes borderPulse {
    0%,100% { border-color:rgba(201,168,76,.3); box-shadow:0 0 0 0 rgba(201,168,76,0); }
    50%     { border-color:rgba(201,168,76,.85); box-shadow:0 0 28px 4px rgba(201,168,76,.15); }
  }
  @keyframes loadBar { from{transform:scaleX(0)} to{transform:scaleX(1)} }
  @keyframes fadeUp  { from{opacity:0;transform:translateY(32px)} to{opacity:1;transform:translateY(0)} }
  @keyframes zoomIn  { from{opacity:0;transform:scale(.84)} to{opacity:1;transform:scale(1)} }
  @keyframes heartbeat {
    0%,100%{transform:scale(1)} 15%{transform:scale(1.32)} 30%{transform:scale(1)} 45%{transform:scale(1.16)} 60%{transform:scale(1)}
  }
  @keyframes rotateFloral { from{transform:rotate(0deg)} to{transform:rotate(360deg)} }

  .sg { background:linear-gradient(90deg,#8B6914,#C9A84C,#F7E7B4,#D4AF37,#C9A84C,#8B6914);
        background-size:300% auto;-webkit-background-clip:text;-webkit-text-fill-color:transparent;
        background-clip:text;animation:shimmerGold 5s linear infinite; }
  .fa  { animation:floatUp 4.2s ease-in-out infinite; }
  .gg  { animation:goldGlow 3.2s ease-in-out infinite; }
  .hb  { animation:heartbeat 1.6s ease-in-out infinite; }
  .rv  { opacity:0;transform:translateY(40px);transition:opacity .88s ease,transform .88s ease; }
  .rvl { opacity:0;transform:translateX(-52px);transition:opacity .88s ease,transform .88s ease; }
  .rvr { opacity:0;transform:translateX(52px);transition:opacity .88s ease,transform .88s ease; }
  .rv.in,.rvl.in,.rvr.in { opacity:1;transform:translate(0,0); }

  .ecard { background:rgba(58,8,18,.58);border:1px solid rgba(201,168,76,.22);border-radius:14px;
           padding:32px 26px;backdrop-filter:blur(14px);
           transition:transform .35s,box-shadow .35s,border-color .35s; }
  .ecard:hover { transform:translateY(-12px);box-shadow:0 28px 65px rgba(201,168,76,.22);border-color:rgba(201,168,76,.72); }

  .fcard { background:rgba(44,7,16,.58);border:1px solid rgba(201,168,76,.18);border-radius:14px;
           padding:26px 18px;text-align:center;backdrop-filter:blur(10px);
           transition:transform .35s,box-shadow .35s,border-color .35s; }
  .fcard:hover { transform:translateY(-8px);box-shadow:0 20px 52px rgba(201,168,76,.2);border-color:rgba(201,168,76,.62); }

  .gitem { overflow:hidden;border-radius:10px;cursor:pointer;position:relative;
           border:1px solid rgba(201,168,76,.12);break-inside:avoid;margin-bottom:14px;
           transition:transform .4s,border-color .4s,box-shadow .4s; }
  .gitem:hover { transform:scale(1.038);border-color:rgba(201,168,76,.72);box-shadow:0 14px 46px rgba(201,168,76,.3); }
  .gover { position:absolute;inset:0;background:rgba(38,6,14,.62);opacity:0;transition:opacity .3s;
           display:flex;align-items:center;justify-content:center;font-size:30px;color:#C9A84C; }
  .gitem:hover .gover { opacity:1; }

  input.rf,textarea.rf,select.rf {
    background:rgba(255,255,255,.035);border:1px solid rgba(201,168,76,.28);color:#F7E7B4;
    padding:13px 15px;border-radius:8px;width:100%;
    font-family:'Cormorant Garamond',Georgia,serif;font-size:16px;outline:none;
    transition:border-color .3s,box-shadow .3s;
  }
  input.rf:focus,textarea.rf:focus,select.rf:focus {
    border-color:rgba(201,168,76,.82);box-shadow:0 0 22px rgba(201,168,76,.14);
  }
  input.rf::placeholder,textarea.rf::placeholder { color:rgba(247,231,180,.3); }
  select.rf option { background:#3D0A14;color:#F7E7B4; }

  .sbtn {
    background:linear-gradient(135deg,#9B6F0A,#C9A84C,#E8D5A3,#C9A84C,#9B6F0A);
    background-size:200%;animation:shimmerGold 3.6s linear infinite;
    color:#1A0208;font-weight:700;letter-spacing:3px;padding:15px 50px;
    border:none;border-radius:6px;cursor:pointer;font-size:13px;text-transform:uppercase;
    transition:transform .3s,box-shadow .3s;font-family:'Cinzel','Palatino',serif;
  }
  .sbtn:hover { transform:translateY(-4px);box-shadow:0 20px 52px rgba(201,168,76,.52); }

  .oline { display:flex;align-items:center;gap:12px;margin:18px 0; }
  .oline::before,.oline::after { content:'';flex:1;height:1px;background:linear-gradient(90deg,transparent,rgba(201,168,76,.5),transparent); }

  ::-webkit-scrollbar { width:5px; }
  ::-webkit-scrollbar-track { background:#050104; }
  ::-webkit-scrollbar-thumb { background:rgba(201,168,76,.45);border-radius:3px; }
`;

// ─── FLOATING PETALS ───
function Petals() {
  const items = useRef(Array.from({ length: 20 }, (_, i) => ({
    id: i, left: `${Math.random() * 100}%`,
    delay: `${Math.random() * 16}s`, dur: `${10 + Math.random() * 15}s`,
    dx: `${(Math.random() - .5) * 180}px`, dr: `${(Math.random() - .5) * 560}deg`,
    size: 11 + Math.random() * 13, gold: Math.random() > .45,
  }))).current;
  return (
    <div style={{ position: 'fixed', inset: 0, pointerEvents: 'none', zIndex: 50, overflow: 'hidden' }}>
      {items.map(p => (
        <div key={p.id} style={{
          position: 'absolute', left: p.left, top: 0, width: p.size, height: p.size * 1.62,
          '--dx': p.dx, '--dr': p.dr,
          animation: `petalFall ${p.dur} linear ${p.delay} infinite`,
          color: p.gold ? '#C9A84C' : '#E8D5A3', opacity: .68,
        }}>
          <svg viewBox="0 0 20 32" fill="currentColor">
            <ellipse cx="10" cy="16" rx="7.5" ry="14" />
            <ellipse cx="10" cy="16" rx="3.5" ry="14" fill="rgba(255,255,255,.18)" />
          </svg>
        </div>
      ))}
    </div>
  );
}

// ─── SPARKLES ───
function Stars({ n = 14 }) {
  const s = useRef(Array.from({ length: n }, (_, i) => ({
    id: i, l: `${Math.random() * 100}%`, t: `${Math.random() * 100}%`,
    delay: `${Math.random() * 5}s`, dur: `${1.6 + Math.random() * 2.5}s`, size: 5 + Math.random() * 8,
  }))).current;
  return s.map(x => (
    <div key={x.id} style={{
      position: 'absolute', left: x.l, top: x.t, width: x.size, height: x.size,
      pointerEvents: 'none', animation: `twinkle ${x.dur} ease-in-out ${x.delay} infinite`,
    }}>
      <svg viewBox="0 0 24 24" fill="#C9A84C">
        <path d="M12 0L13.8 10.2L24 12L13.8 13.8L12 24L10.2 13.8L0 12L10.2 10.2Z" />
      </svg>
    </div>
  ));
}

// ─── GOLD DIVIDER ───
function Divider({ text }) {
  return (
    <div className="oline" style={{ margin: '20px auto', maxWidth: 520 }}>
      <span style={{ color: '#C9A84C', fontSize: 16 }}>✦</span>
      {text && <span style={{ color: 'rgba(201,168,76,.75)', fontSize: 10, letterSpacing: 5, fontFamily: "'Cinzel','Palatino',serif", whiteSpace: 'nowrap' }}>{text}</span>}
      <span style={{ color: '#C9A84C', fontSize: 16 }}>✦</span>
    </div>
  );
}

// ─── COUNTDOWN UNIT ───
function CUnit({ val, lbl }) {
  return (
    <div style={{ textAlign: 'center', flex: 1 }}>
      <div style={{
        background: 'rgba(52,8,18,.78)', border: '1px solid rgba(201,168,76,.38)', borderRadius: 12,
        padding: '18px 10px', backdropFilter: 'blur(16px)',
        boxShadow: 'inset 0 1px 0 rgba(201,168,76,.1),0 8px 30px rgba(0,0,0,.4)',
        animation: 'borderPulse 4.2s ease-in-out infinite', position: 'relative', overflow: 'hidden',
      }}>
        <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(ellipse at 50% 0%,rgba(201,168,76,.09) 0%,transparent 65%)', pointerEvents: 'none' }} />
        <div className="sg" style={{ fontSize: 'clamp(34px,7vw,62px)', fontWeight: 600, fontFamily: "'Cormorant Garamond',Georgia,serif", lineHeight: 1 }}>
          {String(val).padStart(2, '0')}
        </div>
        <div style={{ fontSize: 9, letterSpacing: 4, color: 'rgba(201,168,76,.65)', marginTop: 8, fontFamily: "'Cinzel','Palatino',serif", textTransform: 'uppercase' }}>{lbl}</div>
      </div>
    </div>
  );
}

function CountdownBlock({ target, title, date }) {
  const [t, setT] = useState({ d: 0, h: 0, m: 0, s: 0 });
  useEffect(() => {
    const tick = () => {
      const diff = target - new Date();
      setT(diff > 0 ? {
        d: Math.floor(diff / 86400000),
        h: Math.floor((diff % 86400000) / 3600000),
        m: Math.floor((diff % 3600000) / 60000),
        s: Math.floor((diff % 60000) / 1000),
      } : { d: 0, h: 0, m: 0, s: 0 });
    };
    tick(); const id = setInterval(tick, 1000); return () => clearInterval(id);
  }, [target]);
  return (
    <div style={{
      background: 'rgba(20,2,10,.68)', border: '1px solid rgba(201,168,76,.2)',
      borderRadius: 16, padding: '28px 24px', backdropFilter: 'blur(16px)', maxWidth: 440, width: '100%',
    }}>
      <p style={{ textAlign: 'center', fontSize: 10, letterSpacing: 5, color: 'rgba(201,168,76,.78)', fontFamily: "'Cinzel','Palatino',serif", marginBottom: 6, textTransform: 'uppercase' }}>{title}</p>
      <p style={{ textAlign: 'center', fontSize: 13, color: 'rgba(247,231,180,.42)', fontStyle: 'italic', fontFamily: "'Cormorant Garamond',Georgia,serif", marginBottom: 22 }}>{date}</p>
      <div style={{ display: 'flex', gap: 10 }}>
        <CUnit val={t.d} lbl="Days" />
        <CUnit val={t.h} lbl="Hours" />
        <CUnit val={t.m} lbl="Mins" />
        <CUnit val={t.s} lbl="Secs" />
      </div>
    </div>
  );
}

// ─── LOADING SCREEN ───
function Loading() {
  return (
    <div style={{
      position: 'fixed', inset: 0, zIndex: 99999,
      background: 'radial-gradient(ellipse at 50% 40%,#4A0D1C 0%,#1A0208 55%,#050104 100%)',
      display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
      fontFamily: "'Cormorant Garamond',Georgia,serif",
    }}>
      <p style={{ fontSize: 11, letterSpacing: 8, color: 'rgba(201,168,76,.68)', marginBottom: 36, fontFamily: "'Cinzel','Palatino',serif" }}>✦ SHUBH VIVAH ✦</p>
      <div className="sg" style={{ fontSize: 'clamp(60px,12vw,100px)', fontWeight: 300, lineHeight: 1.08, fontStyle: 'italic' }}>Arjun</div>
      <div style={{ color: '#C9A84C', fontSize: 'clamp(22px,4.5vw,38px)', margin: '14px 0', letterSpacing: 7, fontFamily: "'Cinzel','Palatino',serif" }}>❦ & ❦</div>
      <div className="sg" style={{ fontSize: 'clamp(60px,12vw,100px)', fontWeight: 300, lineHeight: 1.08, fontStyle: 'italic' }}>Priya</div>
      <div style={{ marginTop: 52, width: 'clamp(220px,55vw,340px)' }}>
        <p style={{ fontSize: 9, letterSpacing: 5, color: 'rgba(201,168,76,.4)', marginBottom: 10, fontFamily: "'Cinzel','Palatino',serif", textAlign: 'center' }}>PREPARING YOUR INVITATION</p>
        <div style={{ height: 2, background: 'rgba(201,168,76,.12)', borderRadius: 1, overflow: 'hidden' }}>
          <div style={{ height: '100%', background: 'linear-gradient(90deg,#8B6914,#C9A84C,#F7E7B4,#C9A84C)', borderRadius: 1, transformOrigin: 'left', animation: 'loadBar 2.9s cubic-bezier(.4,0,.2,1) forwards' }} />
        </div>
      </div>
    </div>
  );
}

// Gallery data — rich gradient placeholders
const GALLERY = [
  { id: 0, h: 200, bg: 'linear-gradient(135deg,#4A0D1C,#7B2D3E,#9B4050)', lbl: 'Pre-Wedding' },
  { id: 1, h: 268, bg: 'linear-gradient(135deg,#2D0A0E,#5C1820,#8B3040)', lbl: 'Engagement' },
  { id: 2, h: 208, bg: 'linear-gradient(135deg,#1A0830,#3A1870,#6830A8)', lbl: 'Mehndi Night' },
  { id: 3, h: 248, bg: 'linear-gradient(135deg,#3D2A08,#7B5818,#C9A84C)', lbl: 'Haldi Ceremony' },
  { id: 4, h: 204, bg: 'linear-gradient(135deg,#3D0A1C,#8B1A40,#C4306A)', lbl: 'Couple Portrait' },
  { id: 5, h: 258, bg: 'linear-gradient(135deg,#0A2030,#1A5060,#30A880)', lbl: 'Reception' },
  { id: 6, h: 202, bg: 'linear-gradient(135deg,#3D1008,#7B2818,#B84030)', lbl: 'Baraat' },
  { id: 7, h: 242, bg: 'linear-gradient(135deg,#1A0A30,#3C1860,#7050D0)', lbl: 'Sangeet Night' },
  { id: 8, h: 202, bg: 'linear-gradient(135deg,#2A1A08,#604020,#B88040)', lbl: 'Family Moments' },
];

// ═══════════════════════════════════════
export default function WeddingInvitation() {
  const [ready, setReady] = useState(false);
  const [music, setMusic] = useState(false);
  const [lbx, setLbx] = useState(null);
  const [rsvp, setRsvp] = useState({ name: '', phone: '', guests: '1', msg: '', att: 'yes' });
  const [done, setDone] = useState(false);

  useEffect(() => {
    // Load premium fonts via Fontsource on jsdelivr
    ['cormorant-garamond', 'eb-garamond', 'cinzel'].forEach(f => {
      const l = document.createElement('link');
      l.rel = 'stylesheet';
      l.href = `https://cdn.jsdelivr.net/npm/@fontsource/${f}/index.css`;
      document.head.appendChild(l);
    });
    const s = document.createElement('style');
    s.textContent = CSS;
    document.head.appendChild(s);
    const t = setTimeout(() => setReady(true), 3200);
    return () => { clearTimeout(t); try { document.head.removeChild(s); } catch (_) { } };
  }, []);

  useEffect(() => {
    if (!ready) return;
    const ob = new IntersectionObserver(entries => {
      entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('in'); });
    }, { threshold: .12 });
    setTimeout(() => {
      document.querySelectorAll('.rv,.rvl,.rvr').forEach((el, i) => {
        el.style.transitionDelay = `${(i % 4) * .13}s`;
        ob.observe(el);
      });
    }, 80);
    return () => ob.disconnect();
  }, [ready]);

  const S = (bg) => ({ position: 'relative', padding: '88px 20px', background: bg, overflow: 'hidden' });
  const TL = (extra = {}) => ({
    fontSize: 10, letterSpacing: 7, color: 'rgba(201,168,76,.72)',
    marginBottom: 10, fontFamily: "'Cinzel','Palatino',serif", textTransform: 'uppercase', ...extra
  });
  const H2 = { fontFamily: "'Cormorant Garamond',Georgia,serif", fontSize: 'clamp(34px,6vw,58px)', fontWeight: 300, fontStyle: 'italic' };

  if (!ready) return <><style>{CSS}</style><Loading /></>;

  return (
    <div style={{ background: '#050104', minHeight: '100vh', fontFamily: "'Cormorant Garamond',Georgia,serif", overflowX: 'hidden', color: '#F7E7B4' }}>
      <Petals />

      {/* ══ HERO ══ */}
      <section style={{
        ...S('radial-gradient(ellipse at 50% 35%,#4A0D1C 0%,#28060C 45%,#050104 100%)'),
        minHeight: '100vh', display: 'flex', flexDirection: 'column',
        alignItems: 'center', justifyContent: 'center', textAlign: 'center',
      }}>
        {/* BG glow orbs */}
        <div style={{ position: 'absolute', inset: 0, overflow: 'hidden', pointerEvents: 'none' }}>
          {[{ s: 320, l: '-5%', t: '5%', o: .045 }, { s: 380, l: '65%', t: '55%', o: .05 }, { s: 200, l: '40%', t: '75%', o: .04 }].map((b, i) => (
            <div key={i} style={{ position: 'absolute', left: b.l, top: b.t, width: b.s, height: b.s, borderRadius: '50%', background: 'radial-gradient(circle,#C9A84C,transparent)', filter: 'blur(45px)', opacity: b.o }} />
          ))}
          <Stars n={24} />
          {/* Mandala SVG */}
          <svg style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%,-50%)', width: 'min(700px,90vw)', height: 'min(700px,90vw)', opacity: .035 }} viewBox="0 0 500 500">
            {[220, 185, 148, 110, 72].map(r => <circle key={r} cx="250" cy="250" r={r} stroke="#C9A84C" strokeWidth=".6" fill="none" />)}
            {Array.from({ length: 24 }, (_, i) => {
              const a = i * 15 * Math.PI / 180;
              return <line key={i} x1="250" y1="250" x2={250 + 220 * Math.cos(a)} y2={250 + 220 * Math.sin(a)} stroke="#C9A84C" strokeWidth=".3" />;
            })}
            {Array.from({ length: 8 }, (_, i) => {
              const a = i * 45 * Math.PI / 180;
              return <ellipse key={i} cx={250 + 155 * Math.cos(a)} cy={250 + 155 * Math.sin(a)} rx="18" ry="36" transform={`rotate(${i * 45 + 90},${250 + 155 * Math.cos(a)},${250 + 155 * Math.sin(a)})`} stroke="#C9A84C" strokeWidth=".6" fill="none" />;
            })}
          </svg>
        </div>

        {/* Music toggle */}
        <button onClick={() => setMusic(v => !v)} style={{
          position: 'fixed', top: 20, right: 20, zIndex: 1000,
          background: 'rgba(52,8,18,.72)', border: '1px solid rgba(201,168,76,.4)',
          borderRadius: '50%', width: 48, height: 48, cursor: 'pointer',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          backdropFilter: 'blur(8px)', fontSize: 18,
          color: music ? '#C9A84C' : 'rgba(201,168,76,.42)', transition: 'all .3s',
          animation: 'borderPulse 4s ease-in-out infinite',
        }}>
          {music ? '🎵' : '🔇'}
        </button>

        <div style={{ position: 'relative', zIndex: 2, padding: '0 20px' }}>
          <p style={{ ...TL({ marginBottom: 48, animation: 'fadeUp .9s ease both' }) }}>✦ WE ARE GETTING MARRIED ✦</p>
          <div className="fa">
            <h1 className="sg gg" style={{ fontFamily: "'Cormorant Garamond',Georgia,serif", fontSize: 'clamp(68px,16vw,142px)', fontWeight: 300, lineHeight: 1, fontStyle: 'italic', animation: 'fadeUp 1s ease .2s both, shimmerGold 5s linear infinite, goldGlow 3.2s ease-in-out infinite' }}>Arjun</h1>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 22, justifyContent: 'center', margin: '22px 0', animation: 'fadeUp 1s ease .4s both' }}>
            <div style={{ height: 1, width: 72, background: 'linear-gradient(90deg,transparent,rgba(201,168,76,.62))' }} />
            <span style={{ color: '#C9A84C', fontSize: 'clamp(22px,5vw,40px)', fontFamily: "'Cinzel','Palatino',serif", letterSpacing: 10 }}>&</span>
            <div style={{ height: 1, width: 72, background: 'linear-gradient(90deg,rgba(201,168,76,.62),transparent)' }} />
          </div>
          <div className="fa" style={{ animationDelay: '.6s' }}>
            <h1 className="sg gg" style={{ fontFamily: "'Cormorant Garamond',Georgia,serif", fontSize: 'clamp(68px,16vw,142px)', fontWeight: 300, lineHeight: 1, fontStyle: 'italic', animation: 'fadeUp 1s ease .6s both, shimmerGold 5s linear infinite, goldGlow 3.2s ease-in-out 1.6s infinite' }}>Priya</h1>
          </div>
          <Divider />
          <p style={{ fontSize: 'clamp(16px,2.9vw,22px)', color: 'rgba(247,231,180,.78)', fontStyle: 'italic', maxWidth: 580, margin: '0 auto 20px', lineHeight: 1.95, animation: 'fadeUp 1s ease .8s both' }}>
            Together with their families, joyfully invite you<br />to celebrate their sacred wedding
          </p>
          <p style={{ fontSize: 'clamp(18px,3.2vw,26px)', color: '#C9A84C', fontStyle: 'italic', animation: 'fadeUp 1s ease 1s both' }}>
            15th November 2026 · The Leela Palace, New Delhi
          </p>
          <div style={{ marginTop: 56, animation: 'fadeUp 1s ease 1.2s both' }}>
            <a href="#countdown" onClick={e => { e.preventDefault(); document.getElementById('countdown')?.scrollIntoView({ behavior: 'smooth' }); }} style={{
              display: 'inline-flex', alignItems: 'center', gap: 10,
              color: 'rgba(201,168,76,.75)', fontSize: 11, letterSpacing: 4,
              fontFamily: "'Cinzel','Palatino',serif", textDecoration: 'none', textTransform: 'uppercase',
              border: '1px solid rgba(201,168,76,.28)', padding: '13px 30px', borderRadius: 5,
              transition: 'all .3s', cursor: 'pointer',
            }}
              onMouseEnter={e => { e.currentTarget.style.background = 'rgba(201,168,76,.1)'; e.currentTarget.style.borderColor = 'rgba(201,168,76,.72)'; }}
              onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.borderColor = 'rgba(201,168,76,.28)'; }}>
              ↓ Explore Invitation
            </a>
          </div>
        </div>
      </section>

      {/* ══ COUNTDOWN ══ */}
      <section id="countdown" style={S('linear-gradient(180deg,#050104,#0D0308,#050104)')}>
        <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none', overflow: 'hidden' }}><Stars n={12} /></div>
        <div style={{ maxWidth: 980, margin: '0 auto', textAlign: 'center', position: 'relative', zIndex: 1 }}>
          <p className="rv" style={TL({ marginBottom: 10 })}>Counting Down To</p>
          <h2 className="rv sg" style={{ ...H2, marginBottom: 54 }}>The Celebrations Begin</h2>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 34, justifyContent: 'center' }}>
            <div className="rv" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 16 }}>
              <p style={{ ...TL(), letterSpacing: 4 }}>♦ Ring Ceremony</p>
              <CountdownBlock target={ENGAGEMENT} title="Engagement Ceremony" date="14 November 2026 · 6:00 PM" />
            </div>
            <div className="rv" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 16 }}>
              <p style={{ ...TL(), letterSpacing: 4 }}>♦ Wedding Ceremony</p>
              <CountdownBlock target={WEDDING} title="Sacred Union — Vivah" date="15 November 2026 · 11:00 AM" />
            </div>
          </div>
        </div>
      </section>

      {/* ══ EVENTS ══ */}
      <section style={S('radial-gradient(ellipse at center,#150408,#050104)')}>
        <div style={{ maxWidth: 1100, margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: 60 }}>
            <p className="rv" style={TL({ marginBottom: 10 })}>Mark Your Calendar</p>
            <h2 className="rv sg" style={H2}>The Celebrations</h2>
            <Divider />
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 24, justifyContent: 'center' }}>
            {[
              { icon: '💍', title: 'Ring Ceremony', sub: 'Engagement', date: '14th November 2026', time: '6:00 PM — 9:00 PM', venue: 'The Leela Palace, New Delhi' },
              { icon: '🪷', title: 'Vivah', sub: 'Wedding Ceremony', date: '15th November 2026', time: '11:00 AM — 3:00 PM', venue: 'The Leela Palace, New Delhi' },
              { icon: '🥂', title: 'Reception', sub: 'Celebration Dinner', date: '15th November 2026', time: '7:00 PM — 11:00 PM', venue: 'Grand Ballroom, The Leela Palace' },
            ].map((ev, i) => (
              <div key={i} className="ecard rv" style={{ flex: 1, minWidth: 230, maxWidth: 340, textAlign: 'center' }}>
                <div style={{ width: 70, height: 70, borderRadius: '50%', background: 'rgba(201,168,76,.09)', border: '1px solid rgba(201,168,76,.42)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 20px', fontSize: 28, boxShadow: '0 0 24px rgba(201,168,76,.15)' }}>{ev.icon}</div>
                <h3 style={{ fontFamily: "'Cinzel','Palatino',serif", fontSize: 12, letterSpacing: 3, color: '#C9A84C', marginBottom: 5, textTransform: 'uppercase' }}>{ev.title}</h3>
                <p style={{ fontSize: 11, color: 'rgba(247,231,180,.42)', letterSpacing: 2, marginBottom: 20 }}>{ev.sub}</p>
                <div style={{ height: 1, background: 'linear-gradient(90deg,transparent,rgba(201,168,76,.35),transparent)', marginBottom: 20 }} />
                {[['📅', ev.date], ['🕐', ev.time], ['📍', ev.venue]].map(([ic, tx]) => (
                  <div key={ic} style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'center', gap: 10, marginBottom: 13 }}>
                    <span style={{ fontSize: 15 }}>{ic}</span>
                    <span style={{ color: '#F7E7B4', fontSize: 15, fontStyle: 'italic', textAlign: 'center', lineHeight: 1.5 }}>{tx}</span>
                  </div>
                ))}
                <div style={{ height: 1, background: 'linear-gradient(90deg,transparent,rgba(201,168,76,.35),transparent)', margin: '20px 0' }} />
                <a href={`https://maps.google.com/?q=${encodeURIComponent(ev.venue)}`} target="_blank" rel="noopener noreferrer"
                  style={{ color: '#C9A84C', fontSize: 10, letterSpacing: 3, fontFamily: "'Cinzel','Palatino',serif", textDecoration: 'none', textTransform: 'uppercase', borderBottom: '1px solid rgba(201,168,76,.3)', paddingBottom: 2, transition: 'all .3s' }}
                  onMouseEnter={e => e.currentTarget.style.color = '#F7E7B4'}
                  onMouseLeave={e => e.currentTarget.style.color = '#C9A84C'}>
                  📍 View on Maps
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══ INVITATION ══ */}
      <section style={S('linear-gradient(180deg,#050104,#0F0306,#050104)')}>
        <div style={{ maxWidth: 780, margin: '0 auto', textAlign: 'center' }}>
          <p className="rv" style={TL({ marginBottom: 10 })}>A Heartfelt Message</p>
          <h2 className="rv sg" style={{ ...H2, marginBottom: 46 }}>Our Invitation</h2>
          <div className="rv" style={{
            border: '1px solid rgba(201,168,76,.32)', borderRadius: 16,
            padding: 'clamp(30px,5vw,54px) clamp(26px,5vw,50px)',
            background: 'rgba(52,8,18,.44)', backdropFilter: 'blur(18px)',
            animation: 'borderPulse 4.2s ease-in-out infinite', position: 'relative',
          }}>
            {/* Corner brackets */}
            {[{ t: -2, l: -2, bT: 1, bL: 1 }, { t: -2, r: -2, bT: 1, bR: 1 }, { b: -2, l: -2, bB: 1, bL: 1 }, { b: -2, r: -2, bB: 1, bR: 1 }].map((c, i) => (
              <div key={i} style={{
                position: 'absolute', width: 38, height: 38,
                top: c.t != null ? c.t : 'auto', bottom: c.b != null ? c.b : 'auto',
                left: c.l != null ? c.l : 'auto', right: c.r != null ? c.r : 'auto',
                borderTop: c.bT ? '2px solid rgba(201,168,76,.68)' : 'none',
                borderBottom: c.bB ? '2px solid rgba(201,168,76,.68)' : 'none',
                borderLeft: c.bL ? '2px solid rgba(201,168,76,.68)' : 'none',
                borderRight: c.bR ? '2px solid rgba(201,168,76,.68)' : 'none',
              }} />
            ))}
            <p style={{ color: 'rgba(201,168,76,.55)', fontSize: 13, letterSpacing: 7, marginBottom: 30, fontFamily: "'Cinzel','Palatino',serif" }}>ॐ श्री गणेशाय नमः</p>
            <p style={{ fontSize: 'clamp(17px,2.8vw,23px)', color: 'rgba(247,231,180,.86)', lineHeight: 2.05, fontStyle: 'italic', marginBottom: 30 }}>
              With immense joy and the blessings of the Almighty, we joyfully announce the sacred union of our beloved children. We humbly request the honour of your presence to witness and bless this auspicious occasion.
            </p>
            <p style={{ fontSize: 'clamp(20px,3.4vw,28px)', color: '#C9A84C', fontStyle: 'italic', marginBottom: 28, lineHeight: 1.7 }}>
              "Your presence will make our celebration more special."
            </p>
            <Divider />
            <p style={{ fontSize: 'clamp(15px,2.4vw,19px)', color: 'rgba(247,231,180,.58)', fontStyle: 'italic' }}>— The Sharma &amp; Patel Families</p>
          </div>
        </div>
      </section>

      {/* ══ FAMILY ══ */}
      <section style={S('radial-gradient(ellipse at center,#150408,#050104)')}>
        <div style={{ maxWidth: 1100, margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: 58 }}>
            <p className="rv" style={TL({ marginBottom: 10 })}>With Love &amp; Blessings</p>
            <h2 className="rv sg" style={H2}>Our Families</h2>
            <Divider />
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 50, justifyContent: 'center', alignItems: 'flex-start' }}>
            {[
              { side: "Groom's Family", color: '#C9A84C', members: [['Rajesh Sharma', 'Father', 'RS'], ['Sunita Sharma', 'Mother', 'SS'], ['Vikram Sharma', 'Elder Brother', 'VS'], ['Neha Sharma', 'Sister', 'NS']], cls: 'rvl' },
              { side: "Bride's Family", color: '#E8D5A3', members: [['Suresh Patel', 'Father', 'SP'], ['Meena Patel', 'Mother', 'MP'], ['Rahul Patel', 'Elder Brother', 'RP'], ['Anjali Patel', 'Sister', 'AP']], cls: 'rvr' },
            ].map((fam, fi) => (
              <div key={fi} className={fam.cls} style={{ flex: 1, minWidth: 260 }}>
                <h3 style={{ textAlign: 'center', marginBottom: 28, fontFamily: "'Cormorant Garamond',Georgia,serif", fontSize: 'clamp(22px,3.5vw,30px)', fontStyle: 'italic', color: fam.color }}>
                  {fam.side}
                </h3>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(140px,1fr))', gap: 14 }}>
                  {fam.members.map(([name, rel, init], mi) => (
                    <div key={mi} className="fcard" style={{ transitionDelay: `${mi * .1}s` }}>
                      <div style={{ width: 58, height: 58, borderRadius: '50%', background: 'linear-gradient(135deg,#5C1020,#3D0A14)', border: '2px solid rgba(201,168,76,.48)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 14px', fontSize: 14, fontWeight: 600, color: '#C9A84C', boxShadow: '0 0 20px rgba(201,168,76,.18)', fontFamily: "'Cinzel','Palatino',serif" }}>{init}</div>
                      <p style={{ color: '#F7E7B4', fontSize: 16, fontStyle: 'italic', marginBottom: 6 }}>{name}</p>
                      <p style={{ color: 'rgba(201,168,76,.62)', fontSize: 9, letterSpacing: 3, fontFamily: "'Cinzel','Palatino',serif", textTransform: 'uppercase' }}>{rel}</p>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
          <div style={{ textAlign: 'center', marginTop: 52 }}>
            <span className="fa hb" style={{ fontSize: 42, color: '#C9A84C', display: 'inline-block', fontStyle: 'italic' }}>❦</span>
          </div>
        </div>
      </section>

      {/* ══ GALLERY ══ */}
      <section style={S('linear-gradient(180deg,#050104,#0D0308,#050104)')}>
        <div style={{ maxWidth: 1100, margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: 58 }}>
            <p className="rv" style={TL({ marginBottom: 10 })}>Cherished Moments</p>
            <h2 className="rv sg" style={H2}>Our Story in Frames</h2>
            <Divider />
          </div>
          <div style={{ columns: 'clamp(190px,28vw,260px)', columnGap: 14 }}>
            {GALLERY.map(it => (
              <div key={it.id} className="gitem rv" onClick={() => setLbx(it)} style={{ height: it.h }}>
                <div style={{ width: '100%', height: '100%', background: it.bg, display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative' }}>
                  <span style={{ fontSize: 10, letterSpacing: 3, color: 'rgba(247,231,180,.38)', fontFamily: "'Cinzel','Palatino',serif", textTransform: 'uppercase' }}>{it.lbl}</span>
                  <div className="gover">✦</div>
                </div>
              </div>
            ))}
          </div>
        </div>
        {/* Lightbox */}
        {lbx && (
          <div onClick={() => setLbx(null)} style={{ position: 'fixed', inset: 0, zIndex: 9990, background: 'rgba(3,1,2,.94)', backdropFilter: 'blur(18px)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <div onClick={e => e.stopPropagation()} style={{
              width: 'min(80vw,620px)', height: 'min(65vh,490px)', background: lbx.bg, borderRadius: 14,
              border: '1px solid rgba(201,168,76,.52)', boxShadow: '0 40px 100px rgba(201,168,76,.22)',
              display: 'flex', alignItems: 'center', justifyContent: 'center', animation: 'zoomIn .32s ease',
              flexDirection: 'column', gap: 16,
            }}>
              <span style={{ fontSize: 36, color: '#C9A84C' }}>✦</span>
              <span style={{ fontSize: 'clamp(14px,2.5vw,20px)', letterSpacing: 5, color: 'rgba(247,231,180,.55)', fontFamily: "'Cinzel','Palatino',serif", textTransform: 'uppercase' }}>{lbx.lbl}</span>
            </div>
            <button onClick={() => setLbx(null)} style={{ position: 'fixed', top: 20, right: 20, background: 'rgba(52,8,18,.88)', border: '1px solid rgba(201,168,76,.42)', color: '#C9A84C', fontSize: 20, width: 44, height: 44, borderRadius: '50%', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>✕</button>
          </div>
        )}
      </section>

      {/* ══ RSVP ══ */}
      <section style={S('radial-gradient(ellipse at center,#180410,#050104)')}>
        <div style={{ maxWidth: 680, margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: 50 }}>
            <p className="rv" style={TL({ marginBottom: 10 })}>Join the Celebration</p>
            <h2 className="rv sg" style={H2}>RSVP</h2>
            <Divider text="Please respond by 1st November 2026" />
          </div>
          {done ? (
            <div className="rv" style={{ textAlign: 'center', padding: '60px 20px' }}>
              <div className="hb" style={{ fontSize: 72, marginBottom: 24, display: 'inline-block' }}>💖</div>
              <h3 style={{ fontFamily: "'Cormorant Garamond',Georgia,serif", fontSize: 'clamp(26px,5vw,40px)', color: '#C9A84C', fontStyle: 'italic', marginBottom: 18 }}>Thank You, {rsvp.name || 'Dear Guest'}!</h3>
              <p style={{ fontSize: 'clamp(16px,2.5vw,20px)', color: 'rgba(247,231,180,.74)', fontStyle: 'italic', lineHeight: 1.95 }}>We are overjoyed you'll be joining us on this special day.<br />Your presence is the greatest gift to us both.</p>
            </div>
          ) : (
            <form className="rv" onSubmit={e => { e.preventDefault(); setDone(true); }} style={{ background: 'rgba(52,8,18,.4)', border: '1px solid rgba(201,168,76,.22)', borderRadius: 16, padding: 'clamp(28px,5vw,46px) clamp(22px,4vw,42px)', backdropFilter: 'blur(16px)' }}>
              <div style={{ display: 'grid', gap: 20 }}>
                {[['Your Name', 'text', 'Enter your full name', 'name', true], ['Phone / WhatsApp', 'tel', '+91 00000 00000', 'phone', false]].map(([lbl, type, ph, key, req]) => (
                  <div key={key}>
                    <label style={{ display: 'block', ...TL({ marginBottom: 8 }) }}>{lbl}</label>
                    <input className="rf" type={type} placeholder={ph} required={req} value={rsvp[key] || ''} onChange={e => setRsvp(v => ({ ...v, [key]: e.target.value }))} />
                  </div>
                ))}
                <div>
                  <label style={{ display: 'block', ...TL({ marginBottom: 8 }) }}>Number of Guests</label>
                  <select className="rf" value={rsvp.guests} onChange={e => setRsvp(v => ({ ...v, guests: e.target.value }))}>
                    {[1, 2, 3, 4, 5].map(n => <option key={n} value={n}>{n} {n === 1 ? 'Guest' : 'Guests'}</option>)}
                  </select>
                </div>
                <div>
                  <label style={{ display: 'block', ...TL({ marginBottom: 8 }) }}>Attendance</label>
                  <div style={{ display: 'flex', gap: 14 }}>
                    {[['yes', '✓ Joyfully Accept'], ['no', 'Regretfully Decline']].map(([v, lbl]) => (
                      <button key={v} type="button" onClick={() => setRsvp(r => ({ ...r, att: v }))} style={{
                        flex: 1, padding: '12px 14px',
                        background: rsvp.att === v ? 'rgba(201,168,76,.18)' : 'transparent',
                        border: `1px solid ${rsvp.att === v ? 'rgba(201,168,76,.82)' : 'rgba(201,168,76,.2)'}`,
                        color: rsvp.att === v ? '#C9A84C' : 'rgba(201,168,76,.42)',
                        borderRadius: 8, cursor: 'pointer', fontFamily: "'Cinzel','Palatino',serif",
                        fontSize: 10, letterSpacing: 1, transition: 'all .3s',
                      }}>{lbl}</button>
                    ))}
                  </div>
                </div>
                <div>
                  <label style={{ display: 'block', ...TL({ marginBottom: 8 }) }}>Your Message or Blessing</label>
                  <textarea className="rf" placeholder="Leave us a warm message..." rows={4} value={rsvp.msg} onChange={e => setRsvp(v => ({ ...v, msg: e.target.value }))} style={{ resize: 'vertical' }} />
                </div>
                <div style={{ textAlign: 'center', marginTop: 8 }}>
                  <button type="submit" className="sbtn">Send My RSVP ✦</button>
                </div>
              </div>
            </form>
          )}
        </div>
      </section>

      {/* ══ FOOTER ══ */}
      <footer style={{ ...S('linear-gradient(0deg,#050104,#0E0305)'), textAlign: 'center', borderTop: '1px solid rgba(201,168,76,.08)' }}>
        <div style={{ position: 'absolute', inset: 0, overflow: 'hidden', pointerEvents: 'none' }}><Stars n={16} /></div>
        <div style={{ position: 'relative', zIndex: 1, maxWidth: 600, margin: '0 auto' }}>
          <div className="fa" style={{ fontSize: 'clamp(36px,7vw,62px)', color: '#C9A84C', marginBottom: 26, fontStyle: 'italic' }}>❧</div>
          <div className="rv sg" style={{ fontFamily: "'Cormorant Garamond',Georgia,serif", fontSize: 'clamp(30px,5.5vw,54px)', fontWeight: 300, fontStyle: 'italic', marginBottom: 18 }}>Arjun &amp; Priya</div>
          <p className="rv" style={{ fontSize: 'clamp(15px,2.4vw,20px)', color: 'rgba(247,231,180,.64)', fontStyle: 'italic', lineHeight: 1.95, marginBottom: 34 }}>
            Thank you for being a part of our love story.<br />We can't wait to celebrate with you!
          </p>
          <Divider text="15 · 11 · 2026 · New Delhi" />
          <div style={{ display: 'flex', justifyContent: 'center', gap: 14, marginTop: 32, flexWrap: 'wrap' }}>
            {['📸 Instagram', '🎵 Playlist', '💌 WhatsApp'].map(s => (
              <button key={s} style={{ background: 'rgba(52,8,18,.58)', border: '1px solid rgba(201,168,76,.2)', color: 'rgba(201,168,76,.62)', padding: '10px 20px', borderRadius: 6, cursor: 'pointer', fontFamily: "'Cinzel','Palatino',serif", fontSize: 10, letterSpacing: 2, transition: 'all .3s', backdropFilter: 'blur(8px)' }}
                onMouseEnter={e => { e.currentTarget.style.background = 'rgba(201,168,76,.14)'; e.currentTarget.style.color = '#C9A84C'; }}
                onMouseLeave={e => { e.currentTarget.style.background = 'rgba(52,8,18,.58)'; e.currentTarget.style.color = 'rgba(201,168,76,.62)'; }}>
                {s}
              </button>
            ))}
          </div>
          <div style={{ display: 'flex', justifyContent: 'center', gap: 14, marginTop: 46 }}>
            {[0, .24, .48, .72, .96].map(d => (
              <div key={d} className="hb" style={{ fontSize: 20, color: '#C9A84C', animationDelay: `${d}s` }}>♥</div>
            ))}
          </div>
          <p style={{ marginTop: 38, fontSize: 9, color: 'rgba(201,168,76,.26)', letterSpacing: 4, fontFamily: "'Cinzel','Palatino',serif", textTransform: 'uppercase' }}>© 2026 Arjun &amp; Priya · With Love &amp; Gratitude</p>
        </div>
      </footer>
    </div>
  );
}
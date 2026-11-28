// Recall — ORYZO-style landing (served at /new). Photoreal desk hero, the real
// 3D book carousel, live animated feature demos that show how Recall differs from
// a plain audiobook, and a live cypress closing. No baked page comps. Verified
// with Playwright at desktop, tablet and phone widths.
import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import * as Dialog from '@radix-ui/react-dialog';
import BookRowCanvas from '@/components/landing/hero/BookRowCanvas';
import CypressDunes from '@/components/landing/story/CypressDunes';

const NAV = [['The Library', '#library'], ['Read Along', '#readalong'], ['Unpack', '#unpack'], ['Recall', '#recall']];

function Mark({ size }) {
  return (
    <svg viewBox="0 0 256 256" width={size} height={size} style={{ display: 'block' }} aria-hidden="true">
      <g transform="translate(14,0)">
        <path fill="#56702f" d="M128,28 A100,100 0 0 0 128,228 A50,50 0 0 0 128,128 A50,50 0 0 1 128,28 Z" />
        <path fill="#ffd75e" d="M128,56 A72,72 0 0 1 198.2,144 A78,78 0 0 0 128,100 A22,22 0 0 1 106,78 A22,22 0 0 1 128,56 Z" />
      </g>
    </svg>
  );
}

const MEDIA = 'https://media.base44.com/images/public/6af76dfc7c404ff2c100c477';
const HERO = `${MEDIA}/24f2b686e7a90bc4294e37a77aca7857_neo-hero-plate.jpg`;

const fade = {
  initial: { opacity: 0, y: 26 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-12%' },
  transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
};

// small looping state machine for the auto-playing demos
function useLoop(steps, interval) {
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setI((x) => (x + 1) % steps), interval);
    return () => clearInterval(t);
  }, [steps, interval]);
  return i;
}

function Counter({ to, dur = 1200 }) {
  const [n, setN] = useState(0);
  const ref = useRef(null);
  const started = useRef(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    const io = new IntersectionObserver((e) => {
      if (e[0].isIntersecting && !started.current) {
        started.current = true;
        const t0 = performance.now();
        const tick = (t) => {
          const p = Math.min(1, (t - t0) / dur);
          setN(Math.round(p * p * (3 - 2 * p) * to));
          if (p < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
      }
    }, { threshold: 0.4 });
    io.observe(el);
    return () => io.disconnect();
  }, [to, dur]);
  return <span ref={ref}>{n}</span>;
}

function Vs({ no, yes }) {
  return (
    <div className="vs">
      <div className="vs-row vs-no"><span className="vs-ic no">✕</span><span><b>Audiobook</b> · {no}</span></div>
      <div className="vs-row vs-yes"><span className="vs-ic yes">✓</span><span><b>Recall</b> · {yes}</span></div>
    </div>
  );
}

const RL_WORDS = 'For we are made for cooperation, like feet, like hands, like eyelids, like the rows of the upper and lower teeth.'.split(' ');
function ReadAlongDemo() {
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setI((x) => (x >= RL_WORDS.length - 1 ? 0 : x + 1)), 240);
    return () => clearInterval(t);
  }, []);
  return (
    <div className="demo rich">
      <div className="rl-chip"><span className="rl-dot" /> Reading aloud · Meditations</div>
      <p className="page-line rl-text">
        {RL_WORDS.map((w, k) => (
          <span key={k} className={`rl-w${k < i ? ' said' : ''}${k === i ? ' now' : ''}`}>{w} </span>
        ))}
      </p>
      <div className="rl-bar">
        <span className="rl-play">▶</span>
        <div className="rl-wave">{Array.from({ length: 30 }).map((_, k) => <i key={k} style={{ animationDelay: `${(k % 10) * 0.08}s` }} />)}</div>
        <span className="rl-time">02:14</span>
      </div>
      <Vs no="audio only, eyes closed" yes="the page lights up word by word" />
    </div>
  );
}

function UnpackDemo() {
  const step = useLoop(3, 1700);
  return (
    <div className="demo rich">
      <p className="page-line">He who has a why to live can bear{' '}
        <span className={`up-phrase${step >= 1 ? ' on' : ''}`}>almost any how</span>.
      </p>
      <motion.div className="up-card" animate={{ opacity: step >= 2 ? 1 : 0, y: step >= 2 ? 0 : 16 }} transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}>
        <span className="pill">◆ In plain English</span>
        <p style={{ margin: '10px 0 0', fontSize: 15, lineHeight: 1.5, color: 'rgba(255,237,215,.9)' }}>If your life has a strong purpose, you can put up with almost any hardship to reach it.</p>
      </motion.div>
      <Vs no="a hard line stays a hard line" yes="tap it, get it in plain English" />
    </div>
  );
}

const RC_OPTS = ['We should avoid other people', 'We are built to work together', 'Virtue is a private matter'];
function RecallDemo() {
  const step = useLoop(4, 1500);
  return (
    <div className="demo rich">
      <div className="rc-q">What is Marcus’s point about cooperation?</div>
      <div className="optrow">
        {RC_OPTS.map((t, k) => (
          <div key={k} className={`opt${step >= 2 && k === 1 ? ' on' : ''}${step === 1 && k === 1 ? ' hov' : ''}`}>
            {t}{step >= 2 && k === 1 && <span className="opt-check">✓</span>}
          </div>
        ))}
      </div>
      <motion.div className="note" animate={{ opacity: step >= 3 ? 1 : 0, y: step >= 3 ? 0 : 8 }} transition={{ duration: 0.4 }}>
        Right — he ties human purpose to working as one body.
      </motion.div>
      <Vs no="you listen once and forget" yes="a question after each part makes it stick" />
    </div>
  );
}

const NB_QUOTES = [
  ['The happiness of your life depends upon the quality of your thoughts.', 'Meditations'],
  ['He who has a why to live can bear almost any how.', 'Beyond Good and Evil'],
  ['The unexamined life is not worth living.', 'Apology'],
];
function NotebookDemo() {
  const step = useLoop(NB_QUOTES.length + 2, 1150);
  return (
    <div className="demo rich">
      <div className="nb-count"><Counter to={127} /> lines kept · 9 day streak</div>
      <div className="nb-stack">
        {NB_QUOTES.map((q, k) => (
          <motion.div key={k} className="save" animate={k < step ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0, y: 20, scale: 0.96 }} transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}>
            <div className="q">“{q[0]}”</div><div className="s">{q[1]}</div>
          </motion.div>
        ))}
      </div>
      <Vs no="nothing to keep when it ends" yes="every highlight in one notebook" />
    </div>
  );
}

function Head({ n, kicker, title, body, align }) {
  return (
    <motion.div className={`colhead${align === 'r' ? ' r' : ''}`} {...fade}>
      <span className="mono">{n} / 06 &nbsp;·&nbsp; {kicker}</span>
      <h2 className="disp">{title}</h2>
      <p className="body">{body}</p>
    </motion.div>
  );
}

export default function NeoLanding() {
  useEffect(() => {
    const id = 'neo-fonts';
    if (!document.getElementById(id)) {
      const l = document.createElement('link');
      l.id = id;
      l.rel = 'stylesheet';
      l.href = 'https://fonts.googleapis.com/css2?family=Archivo:wght@500;600;700;800;900&family=Instrument+Serif:ital@0;1&family=JetBrains+Mono:wght@400;500&display=swap';
      document.head.appendChild(l);
    }
  }, []);

  return (
    <div className="nl">
      <style>{CSS}</style>

      <header className="nav">
        <Link className="brand" to="/welcome">
          <Mark size={30} />
          <span>Recall</span><span className="dot">.</span>
        </Link>
        <nav className="nav-links">
          {NAV.map(([label, href]) => <a key={href} href={href}>{label}</a>)}
        </nav>
        <div className="nav-right">
          <Link className="nav-cta" to="/welcome">Listen free</Link>
          <Dialog.Root>
            <Dialog.Trigger asChild>
              <button className="burger" aria-label="Open menu"><span /><span /></button>
            </Dialog.Trigger>
            <Dialog.Portal>
              <Dialog.Overlay className="menu-overlay" />
              <Dialog.Content className="menu-panel" aria-describedby={undefined}>
                <Dialog.Title className="sr-only">Menu</Dialog.Title>
                <div className="menu-head">
                  <span className="brand" style={{ fontSize: 18 }}><Mark size={24} /> Recall<span className="dot">.</span></span>
                  <Dialog.Close asChild><button className="menu-close" aria-label="Close menu">✕</button></Dialog.Close>
                </div>
                <nav className="menu-links">
                  {NAV.map(([label, href]) => (
                    <Dialog.Close asChild key={href}><a href={href}>{label}</a></Dialog.Close>
                  ))}
                </nav>
                <Dialog.Close asChild><Link className="btn-gold" to="/welcome" style={{ marginTop: 'auto' }}>Listen free</Link></Dialog.Close>
              </Dialog.Content>
            </Dialog.Portal>
          </Dialog.Root>
        </div>
      </header>

      <section className="hero">
        <div className="hero-plate" style={{ backgroundImage: `url(${HERO})` }} />
        <div className="hero-scrim" />
        <div className="hero-in">
          <motion.span className="mono" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1, duration: 0.6 }}>
            01 / 06 &nbsp;·&nbsp; PUBLIC-DOMAIN CLASSICS, READ ALOUD
          </motion.span>
          <motion.h1 className="wordmark" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.22, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}>
            <span className="wm-mark"><Mark size="0.8em" /></span>Recall<span className="dot">.</span>
          </motion.h1>
          <motion.p className="hero-tag" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5, duration: 0.7 }}>
            Every great book, read aloud and explained line by line. Sit with Marcus
            Aurelius, Plato and Nietzsche the way you would with a patient teacher.
          </motion.p>
          <motion.div className="hero-cta" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.62, duration: 0.7 }}>
            <Link className="btn-gold" to="/welcome">Start listening</Link>
            <a className="btn-ghost" href="#library">Browse the library</a>
          </motion.div>
          <motion.div className="glass" initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.74, duration: 0.7 }}>
            <b>Free to listen. Every page explained.</b>
            <span>No sign-up wall · 11 classics and growing</span>
          </motion.div>
        </div>
        <div className="tab">LISTEN FREE ◆</div>
      </section>

      <section className="carousel-sec" id="library">
        <BookRowCanvas />
        <div className="carousel-scrim" />
        <div className="carousel-wrap">
          <motion.div className="colhead" {...fade}>
            <span className="mono">02 / 06 &nbsp;·&nbsp; THE LIBRARY</span>
            <h2 className="disp">Eleven classics,<br />one shelf.</h2>
            <p className="body">Stoics, Greeks, the Enlightenment and the Tao. Marcus Aurelius, Plato, Seneca, Mill, Nietzsche, Laozi and more — each read aloud, with the original text beside it.</p>
            <div className="feat">
              <div className="k">Stoicism · Gentle</div>
              <div className="t">Meditations</div>
              <div className="m">Marcus Aurelius · 12 parts · 4h 48m</div>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="sec ink" id="readalong"><div className="wrap"><div className="split r">
        <Head n="03" kicker="READ ALONG" title={<>You read along,<br />not just listen.</>} align="r" body="A normal audiobook leaves you staring at nothing. In Recall the exact words light up as they are spoken, so you follow every line and never lose your place." />
        <motion.div {...fade}><ReadAlongDemo /></motion.div>
      </div></div></section>

      <section className="sec felt" id="unpack"><div className="wrap"><div className="split">
        <Head n="04" kicker="UNPACK" title={<>The hard lines<br />open up.</>} body="Old books are full of dense, knotted sentences. Tap any line and Recall rewrites it in plain English, right where you are reading — no notes, no second tab, no giving up." />
        <motion.div {...fade}><UnpackDemo /></motion.div>
      </div></div></section>

      <section className="sec ink" id="recall"><div className="wrap"><div className="split r">
        <Head n="05" kicker="RECALL QUESTIONS" title={<>It actually<br />sticks.</>} align="r" body="Most audiobooks go in one ear and out the other. After each part Recall asks you a couple of questions, with a coach that nudges instead of grading, so the ideas stay with you." />
        <motion.div {...fade}><RecallDemo /></motion.div>
      </div></div></section>

      <section className="sec felt" id="notebook"><div className="wrap"><div className="split">
        <Head n="06" kicker="YOUR NOTEBOOK" title={<>Keep every<br />line you love.</>} body="When an audiobook ends you are left with nothing. Every line you highlight in Recall gathers in one notebook, next to a streak that keeps you coming back." />
        <motion.div {...fade}><NotebookDemo /></motion.div>
      </div></div></section>

      <section className="closing">
        <CypressDunes className="closing-dunes" />
        <motion.div className="closing-in" {...fade}>
          <span className="mono">START TONIGHT</span>
          <h2 className="disp" style={{ fontSize: 'clamp(42px,8vw,104px)', lineHeight: 0.95 }}>Read something<br />that lasts.</h2>
          <p className="body" style={{ maxWidth: 500 }}>Free to start, nothing to install. Open a classic and let it read to you.</p>
          <Link className="btn-gold" to="/welcome" style={{ padding: '16px 34px', fontSize: 17, marginTop: 4 }}>Open Recall free</Link>
        </motion.div>
      </section>

      <footer className="footer">
        <div className="brand" style={{ fontSize: 18 }}>
          <Mark size={22} />
          <span>Recall</span>
        </div>
        <span className="mono">PUBLIC-DOMAIN CLASSICS · READ ALOUD · FREE</span>
      </footer>
    </div>
  );
}

const CSS = `
.nl{--cream:#ffedd7;--ink:#100904;--gold:#ffd75e;--green:#56702f;--nb-yellow:255 215 94;background:var(--ink);color:var(--cream);font-family:'Archivo',system-ui,sans-serif;overflow-x:hidden;}
.nl *{box-sizing:border-box;}
.nl .disp{font-family:'Archivo',sans-serif;font-weight:800;font-stretch:125%;letter-spacing:-0.02em;line-height:0.98;margin:0;font-size:clamp(34px,5.5vw,74px);color:var(--cream);}
.nl .mono{font-family:'JetBrains Mono',monospace;font-size:11px;letter-spacing:0.22em;text-transform:uppercase;color:rgba(255,237,215,0.6);}
.nl .body{font-weight:500;font-size:clamp(15px,1.4vw,18px);line-height:1.55;color:rgba(255,237,215,0.84);margin:0;}
.nl .btn-gold{background:var(--gold);color:var(--ink);font-weight:700;font-size:15px;padding:13px 26px;border-radius:999px;text-decoration:none;display:inline-block;transition:transform .2s;}
.nl .btn-gold:hover{transform:translateY(-2px);}
.nl .btn-ghost{border:1px solid rgba(255,237,215,0.4);color:var(--cream);font-weight:600;font-size:15px;padding:13px 24px;border-radius:999px;text-decoration:none;display:inline-block;transition:border-color .2s,background .2s;}
.nl .btn-ghost:hover{border-color:var(--cream);background:rgba(255,237,215,0.08);}
.nl .nav{position:fixed;top:0;left:0;right:0;z-index:50;display:flex;align-items:center;justify-content:space-between;padding:16px clamp(18px,4vw,52px);}
.nl .brand{display:flex;align-items:center;gap:9px;font-weight:700;font-size:20px;color:var(--cream);text-decoration:none;}
.nl .brand .dot{color:var(--gold);margin-left:-4px;font-size:22px;}
.nl .nav-links{display:flex;gap:26px;}
.nl .nav-links a{font-size:13px;font-weight:600;color:rgba(255,237,215,0.8);text-decoration:none;transition:color .2s;}
.nl .nav-links a:hover{color:var(--cream);}
.nl .nav-cta{font-size:13px;font-weight:700;color:var(--ink);background:var(--gold);padding:9px 18px;border-radius:999px;text-decoration:none;}
.nl .nav-right{display:flex;align-items:center;gap:12px;}
.nl .burger{display:none;flex-direction:column;justify-content:center;gap:5px;width:40px;height:40px;border:1px solid rgba(255,237,215,.25);border-radius:10px;background:rgba(16,9,4,.3);cursor:pointer;padding:0 9px;}
.nl .burger span{display:block;height:2px;width:100%;background:var(--cream);border-radius:2px;}
@media(max-width:860px){.nl .nav-links{display:none;}.nl .burger{display:flex;}}
.menu-overlay{position:fixed;inset:0;background:rgba(10,6,3,.6);backdrop-filter:blur(2px);z-index:100;animation:nl-fade .2s ease;}
.menu-panel{position:fixed;top:0;right:0;bottom:0;width:min(82vw,340px);z-index:101;background:#141b10;border-left:1px solid rgba(255,237,215,.12);padding:20px 22px calc(22px + env(safe-area-inset-bottom));display:flex;flex-direction:column;gap:8px;animation:nl-slide .26s cubic-bezier(.22,1,.36,1);font-family:'Archivo',sans-serif;color:#ffedd7;}
.menu-head{display:flex;align-items:center;justify-content:space-between;margin-bottom:14px;}
.menu-head .brand{display:flex;align-items:center;gap:8px;font-weight:700;color:#ffedd7;}
.menu-head .dot{color:#ffd75e;margin-left:-3px;}
.menu-close{width:38px;height:38px;border-radius:10px;border:1px solid rgba(255,237,215,.2);background:transparent;color:#ffedd7;font-size:15px;cursor:pointer;}
.menu-links{display:flex;flex-direction:column;}
.menu-links a{font-size:20px;font-weight:700;color:#ffedd7;text-decoration:none;padding:14px 2px;border-bottom:1px solid rgba(255,237,215,.08);}
.menu-panel .btn-gold{text-align:center;background:#ffd75e;color:#100904;font-weight:700;padding:14px;border-radius:999px;text-decoration:none;}
.sr-only{position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap;border:0;}
@keyframes nl-fade{from{opacity:0}to{opacity:1}}
@keyframes nl-slide{from{transform:translateX(100%)}to{transform:translateX(0)}}
.nl .hero{position:relative;min-height:100svh;display:flex;flex-direction:column;justify-content:flex-end;padding:96px clamp(18px,4vw,56px) clamp(32px,5vh,64px);overflow:hidden;}
.nl .hero-plate{position:absolute;inset:0;background-size:cover;background-position:center;z-index:0;}
.nl .hero-scrim{position:absolute;inset:0;z-index:1;background:linear-gradient(90deg,rgba(16,9,4,0.78) 0%,rgba(16,9,4,0.4) 36%,rgba(16,9,4,0.05) 64%,rgba(16,9,4,0.25) 100%),linear-gradient(0deg,rgba(16,9,4,0.86) 0%,rgba(16,9,4,0.45) 26%,rgba(16,9,4,0) 55%);}
.nl .hero-in{position:relative;z-index:2;max-width:min(640px,100%);display:flex;flex-direction:column;gap:14px;}
.nl .wordmark{display:flex;align-items:center;gap:0.14em;flex-wrap:nowrap;font-weight:900;font-stretch:125%;font-size:clamp(52px,12.5vw,168px);letter-spacing:-0.03em;line-height:0.82;margin:2px 0 0;color:var(--cream);}
.nl .wordmark .dot{color:var(--gold);}
.nl .wm-mark{flex:0 0 auto;display:inline-flex;}
.nl .hero-tag{font-weight:500;font-size:clamp(15px,1.7vw,19px);line-height:1.5;color:rgba(255,237,215,0.92);max-width:470px;margin:2px 0 0;}
.nl .hero-cta{display:flex;gap:12px;margin-top:6px;flex-wrap:wrap;}
.nl .glass{margin-top:14px;padding:15px 20px;border-radius:16px;background:rgba(16,9,4,0.4);backdrop-filter:blur(10px);border:1px solid rgba(255,237,215,0.14);max-width:360px;}
.nl .glass b{display:block;font-weight:700;font-size:16px;}
.nl .glass span{font-size:13px;color:rgba(255,237,215,0.66);}
.nl .tab{position:absolute;right:14px;top:50%;transform:translateY(-50%) rotate(180deg);writing-mode:vertical-rl;font-family:'JetBrains Mono',monospace;font-size:10px;letter-spacing:0.3em;color:rgba(255,237,215,0.55);z-index:3;}
@media(max-width:640px){.nl .tab,.nl .glass{display:none;}}
.nl .carousel-sec{position:relative;min-height:100svh;overflow:hidden;background:radial-gradient(120% 90% at 72% 18%,#243318 0%,#141c0e 60%,#0d130a 100%);display:flex;align-items:center;}
.nl .carousel-scrim{position:absolute;inset:0;z-index:3;pointer-events:none;background:linear-gradient(90deg,rgba(13,19,10,0.94) 0%,rgba(13,19,10,0.62) 36%,rgba(13,19,10,0.05) 64%,rgba(13,19,10,0) 100%),linear-gradient(0deg,rgba(13,19,10,0.6) 0%,rgba(13,19,10,0) 30%);}
.nl .carousel-wrap{position:relative;z-index:4;width:100%;max-width:1180px;margin:0 auto;padding:clamp(90px,13vh,150px) clamp(18px,5vw,64px);}
.nl .carousel-wrap .colhead{max-width:520px;}
.nl .sec{position:relative;min-height:100svh;display:flex;align-items:center;padding:clamp(80px,12vh,140px) clamp(18px,5vw,64px);}
.nl .sec.felt{background:radial-gradient(120% 90% at 20% 10%,#33451f 0%,#1c2714 55%,#121a0e 100%);}
.nl .sec.ink{background:radial-gradient(120% 90% at 80% 20%,#1c1510 0%,#140d07 60%,var(--ink) 100%);}
.nl .wrap{width:100%;max-width:1180px;margin:0 auto;}
.nl .colhead{display:flex;flex-direction:column;gap:14px;max-width:560px;}
.nl .feat{margin-top:4px;background:rgba(16,9,4,0.58);backdrop-filter:blur(4px);border:1px solid rgba(255,237,215,0.14);border-radius:14px;padding:16px 18px;max-width:380px;}
.nl .feat .k{font-family:'JetBrains Mono',monospace;font-size:10px;letter-spacing:.18em;color:var(--gold);text-transform:uppercase;}
.nl .feat .t{font-family:'Instrument Serif',serif;font-size:26px;margin:4px 0 2px;}
.nl .feat .m{font-size:13px;color:rgba(255,237,215,.7);}
.nl .split{display:grid;grid-template-columns:1fr 1fr;gap:48px;align-items:center;}
.nl .split.r .colhead{order:2;}
.nl .colhead.r{align-items:flex-start;}
@media(max-width:900px){.nl .split{grid-template-columns:1fr;gap:34px;}.nl .split.r .colhead{order:0;}}
/* demo card */
.nl .demo{background:rgba(16,9,4,0.5);border:1px solid rgba(255,237,215,0.14);border-radius:18px;padding:22px 24px;max-width:470px;box-shadow:0 34px 70px -34px rgba(0,0,0,.85);}
.nl .demo.rich{display:flex;flex-direction:column;gap:14px;}
.nl .page-line{font-family:'Instrument Serif',serif;font-size:19px;line-height:1.75;color:rgba(255,237,215,.9);margin:0;}
/* read along */
.nl .rl-chip{display:inline-flex;align-items:center;gap:8px;align-self:flex-start;font-family:'JetBrains Mono',monospace;font-size:10px;letter-spacing:.14em;text-transform:uppercase;color:var(--gold);border:1px solid rgba(255,215,94,.35);border-radius:999px;padding:5px 11px;}
.nl .rl-dot{width:7px;height:7px;border-radius:50%;background:var(--gold);animation:rl-pulse 1.4s ease-in-out infinite;}
@keyframes rl-pulse{0%,100%{opacity:1;transform:scale(1)}50%{opacity:.4;transform:scale(.7)}}
.nl .rl-w{transition:color .15s;color:rgba(255,237,215,.5);}
.nl .rl-w.said{color:rgba(255,237,215,.92);}
.nl .rl-w.now{background:rgba(255,215,94,.92);color:#231a06;border-radius:4px;box-shadow:0 0 0 3px rgba(255,215,94,.92);}
.nl .rl-bar{display:flex;align-items:center;gap:12px;margin-top:2px;}
.nl .rl-play{width:30px;height:30px;flex:0 0 auto;display:flex;align-items:center;justify-content:center;border-radius:50%;background:var(--gold);color:#231a06;font-size:11px;}
.nl .rl-wave{flex:1;display:flex;align-items:center;gap:3px;height:22px;overflow:hidden;}
.nl .rl-wave i{display:block;width:3px;border-radius:2px;background:rgba(255,215,94,.8);animation:rl-wave 1s ease-in-out infinite;}
@keyframes rl-wave{0%,100%{height:5px}50%{height:20px}}
.nl .rl-time{font-family:'JetBrains Mono',monospace;font-size:11px;color:rgba(255,237,215,.6);}
/* unpack */
.nl .up-phrase{border-radius:4px;padding:0 3px;transition:background .3s,color .3s;}
.nl .up-phrase.on{background:rgba(255,215,94,.9);color:#231a06;}
.nl .up-card{background:rgba(188,211,142,.1);border:1px solid rgba(188,211,142,.32);border-radius:12px;padding:12px 14px;}
.nl .pill{display:inline-flex;gap:8px;align-items:center;font-family:'JetBrains Mono',monospace;font-size:11px;letter-spacing:.1em;text-transform:uppercase;color:var(--gold);border:1px solid rgba(255,215,94,.4);border-radius:999px;padding:6px 12px;}
/* recall */
.nl .rc-q{font-weight:700;font-size:16px;color:var(--cream);}
.nl .optrow{display:flex;flex-direction:column;gap:8px;}
.nl .opt{position:relative;border:1px solid rgba(255,237,215,.18);border-radius:10px;padding:11px 14px;font-size:14px;color:rgba(255,237,215,.85);transition:border-color .25s,background .25s,transform .25s;}
.nl .opt.hov{border-color:rgba(255,237,215,.4);transform:translateX(3px);}
.nl .opt.on{border-color:var(--gold);background:rgba(255,215,94,.12);color:var(--cream);}
.nl .opt-check{position:absolute;right:12px;top:50%;transform:translateY(-50%);width:18px;height:18px;display:flex;align-items:center;justify-content:center;border-radius:50%;background:var(--gold);color:#231a06;font-size:11px;}
.nl .note{background:rgba(188,211,142,.1);border:1px solid rgba(188,211,142,.3);border-radius:10px;padding:10px 13px;font-size:13px;color:#cfe3b0;}
/* notebook */
.nl .nb-count{font-family:'JetBrains Mono',monospace;font-size:12px;letter-spacing:.08em;color:var(--gold);text-transform:uppercase;}
.nl .nb-stack{display:flex;flex-direction:column;gap:10px;min-height:188px;}
.nl .save{background:rgba(16,9,4,.46);border:1px solid rgba(255,237,215,.14);border-radius:12px;padding:13px 15px;}
.nl .save .q{font-family:'Instrument Serif',serif;font-size:16px;color:var(--cream);line-height:1.4;}
.nl .save .s{font-size:12px;color:rgba(255,237,215,.6);margin-top:3px;}
/* vs strip */
.nl .vs{display:flex;flex-direction:column;gap:6px;margin-top:4px;padding-top:14px;border-top:1px dashed rgba(255,237,215,.16);}
.nl .vs-row{display:flex;align-items:flex-start;gap:9px;font-size:13.5px;line-height:1.4;}
.nl .vs-row b{font-weight:700;}
.nl .vs-no{color:rgba(255,237,215,.5);}
.nl .vs-no b{color:rgba(255,237,215,.7);}
.nl .vs-yes{color:rgba(255,237,215,.92);}
.nl .vs-yes b{color:var(--gold);}
.nl .vs-ic{flex:0 0 auto;width:18px;height:18px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:10px;margin-top:1px;}
.nl .vs-ic.no{background:rgba(255,237,215,.12);color:rgba(255,237,215,.6);}
.nl .vs-ic.yes{background:var(--gold);color:#231a06;}
.nl .closing{position:relative;min-height:100svh;display:flex;align-items:center;justify-content:center;text-align:center;padding:clamp(80px,12vh,140px) 24px;overflow:hidden;background:radial-gradient(90% 80% at 50% 16%,#1b2512 0%,#111a0d 55%,#0c130a 100%);}
.nl .closing-dunes{position:absolute;left:0;right:0;bottom:0;height:54%;z-index:1;}
.nl .closing-in{position:relative;z-index:3;max-width:760px;display:flex;flex-direction:column;align-items:center;gap:18px;}
.nl .footer{display:flex;align-items:center;justify-content:space-between;gap:16px;padding:26px clamp(18px,4vw,52px);background:var(--ink);flex-wrap:wrap;}
`;

// Recall — ORYZO-style landing (served at /new). Fully live and responsive:
// a photoreal desk hero with animated type, then live story sections (real book
// cascade, read-along, unpack, recall, notebook) and a closing CTA. No baked
// page comps are used as backgrounds, so nothing overlaps. Verified with
// Playwright at desktop, tablet and phone widths.
import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import * as Dialog from '@radix-ui/react-dialog';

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
const CLOSING = `${MEDIA}/9bccc0593dc5a42f8a84489d9628c97b_neo-closing.jpg`;
const COVERS = [
  ['on-liberty', 'f8e77d12cae7b35e47e1f49e4a958764', -8],
  ['tao-te-ching', '660739a507a648589e4a089a8f6d096a', -6],
  ['beyond-good-and-evil', '5261ce76ee2eee5c7e8cefef7e7a8c8c', -4],
  ['discourse', '27e2bd428de5e1a993c62cd020194217', -2],
  ['the-republic', 'f710e758736d5b614660151ef8ed1fbe', 0],
  ['symposium', '826e120810695c4269c464bb3d2dd882', 2],
  ['moral-letters', '9b5d7bff6cb590a213b7bffb2da40598', 4],
  ['enchiridion', '176059504f12ec28e889ca68610632f3', 6],
  ['meditations', '8c1d7672e74775c44c72461f56021e44', 8],
  ['apology', '6cacd44d9fff8ee73ac7a156e612fb57', 10],
  ['utilitarianism', '20d3b3365b3199bf08648fc0c81b66c7', 12],
].map(([slug, hash, r]) => ({ src: `${MEDIA}/${hash}_cover-${slug === 'moral-letters' ? 'moral-letters' : slug}.jpg`, r }));

const fade = {
  initial: { opacity: 0, y: 26 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-12%' },
  transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
};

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

      <section className="sec felt" id="library"><div className="wrap"><div className="lib-grid">
        <motion.div className="colhead" {...fade}>
          <span className="mono">02 / 06 &nbsp;·&nbsp; THE LIBRARY</span>
          <h2 className="disp">Eleven classics,<br />one shelf.</h2>
          <p className="body">Stoics, Greeks, the Enlightenment and the Tao. Every book is read aloud, with the original text beside it, and more arrive every week.</p>
          <div className="feat">
            <div className="k">Stoicism · Gentle</div>
            <div className="t">Meditations</div>
            <div className="m">Marcus Aurelius · 12 parts · 4h 48m</div>
          </div>
        </motion.div>
        <motion.div className="fan" {...fade}>
          <div className="fan-row">
            {COVERS.map((c, i) => (
              <img key={i} src={c.src} alt="" style={{ '--r': `${c.r}deg` }} loading="lazy" />
            ))}
          </div>
        </motion.div>
      </div></div></section>

      <section className="sec ink" id="readalong"><div className="wrap"><div className="split r">
        <Head n="03" kicker="READ ALONG" title={<>Not just an<br />audiobook.</>} align="r" body="The words light up as they are read. Follow every line, tap any sentence, and never lose your place in the page." />
        <motion.div className="demo" {...fade}>
          <p className="page-line">For we are made for cooperation, <span className="hl">like feet, like hands, like eyelids,</span> like the rows of the upper and lower teeth.</p>
        </motion.div>
      </div></div></section>

      <section className="sec felt" id="unpack"><div className="wrap"><div className="split">
        <Head n="04" kicker="UNPACK" title={<>Every line,<br />explained.</>} body="Stuck on a dense passage? Recall unpacks it in plain language, right where you are reading, so the hard parts finally open up." />
        <motion.div className="demo" {...fade}>
          <span className="pill">◆ In plain English</span>
          <p className="page-line" style={{ marginTop: 12, fontSize: 16 }}>He means the parts of a person are built to work together, the way your hands or eyelids do. Turning on each other breaks what we are for.</p>
        </motion.div>
      </div></div></section>

      <section className="sec ink" id="recall"><div className="wrap"><div className="split r">
        <Head n="05" kicker="RECALL QUESTIONS" title={<>Make it<br />stick.</>} align="r" body="After each part, a few questions check what you actually took in, with a coach that nudges rather than grades." />
        <motion.div className="demo" {...fade}>
          <div style={{ fontWeight: 700, fontSize: 16, marginBottom: 4 }}>What is Marcus's point about cooperation?</div>
          <div className="optrow">
            <div className="opt">We should avoid other people</div>
            <div className="opt on">We are built to work together</div>
            <div className="opt">Virtue is private</div>
          </div>
          <div className="note">Right. He ties human purpose to working as one body.</div>
        </motion.div>
      </div></div></section>

      <section className="sec felt" id="notebook"><div className="wrap"><div className="split">
        <Head n="06" kicker="YOUR NOTEBOOK" title={<>Keep every<br />line you love.</>} body="Highlights and notes gather in one quiet notebook you can return to, share, or carry into the next book." />
        <motion.div style={{ maxWidth: 440 }} {...fade}>
          <div className="save"><div className="q">"The happiness of your life depends upon the quality of your thoughts."</div><div className="s">Meditations · saved 2d ago</div></div>
          <div className="save"><div className="q">"He who has a why to live can bear almost any how."</div><div className="s">Beyond Good and Evil · saved 5d ago</div></div>
        </motion.div>
      </div></div></section>

      <section className="closing">
        <div className="closing-bg" style={{ backgroundImage: `url(${CLOSING})` }} />
        <div className="closing-scrim" />
        <motion.div className="closing-in" {...fade}>
          <span className="mono">START TONIGHT</span>
          <h2 className="disp" style={{ fontSize: 'clamp(42px,8vw,104px)', lineHeight: 0.95 }}>Read something<br />that lasts.</h2>
          <p className="body" style={{ maxWidth: 500 }}>Free to start, nothing to install. Open a classic and let it read to you.</p>
          <Link className="btn-gold" to="/welcome" style={{ padding: '16px 34px', fontSize: 17, marginTop: 4 }}>Open Recall free</Link>
        </motion.div>
      </section>

      <footer className="footer">
        <div className="brand" style={{ fontSize: 18 }}>
          <svg viewBox="0 0 256 256" width="22" height="22"><g transform="translate(14,0)"><path fill="#56702f" d="M128,28 A100,100 0 0 0 128,228 A50,50 0 0 0 128,128 A50,50 0 0 1 128,28 Z" /><path fill="#ffd75e" d="M128,56 A72,72 0 0 1 198.2,144 A78,78 0 0 0 128,100 A22,22 0 0 1 106,78 A22,22 0 0 1 128,56 Z" /></g></svg>
          <span>Recall</span>
        </div>
        <span className="mono">PUBLIC-DOMAIN CLASSICS · READ ALOUD · FREE</span>
      </footer>
    </div>
  );
}

const CSS = `
.nl{--cream:#ffedd7;--ink:#100904;--gold:#ffd75e;--green:#56702f;background:var(--ink);color:var(--cream);font-family:'Archivo',system-ui,sans-serif;overflow-x:hidden;}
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
.menu-panel{position:fixed;top:0;right:0;bottom:0;width:min(82vw,340px);z-index:101;background:#141b10;border-left:1px solid rgba(255,237,215,.12);padding:20px 22px calc(22px + env(safe-area-inset-bottom));display:flex;flex-direction:column;gap:8px;animation:nl-slide .26s cubic-bezier(.22,1,.36,1);font-family:'Archivo',sans-serif;color:var(--cream,#ffedd7);}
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
.nl .sec{position:relative;min-height:100svh;display:flex;align-items:center;padding:clamp(80px,12vh,140px) clamp(18px,5vw,64px);}
.nl .sec.felt{background:radial-gradient(120% 90% at 20% 10%,#33451f 0%,#1c2714 55%,#121a0e 100%);}
.nl .sec.ink{background:radial-gradient(120% 90% at 80% 20%,#1c1510 0%,#140d07 60%,var(--ink) 100%);}
.nl .wrap{width:100%;max-width:1180px;margin:0 auto;}
.nl .colhead{display:flex;flex-direction:column;gap:14px;max-width:560px;}
.nl .lib-grid{display:grid;grid-template-columns:1.05fr 1fr;gap:48px;align-items:center;}
@media(max-width:900px){.nl .lib-grid{grid-template-columns:1fr;gap:34px;}}
.nl .fan{display:flex;justify-content:center;padding:10px 0;}
.nl .fan-row{display:flex;}
.nl .fan img{width:118px;height:180px;object-fit:cover;border-radius:4px;box-shadow:0 18px 30px -14px rgba(0,0,0,.7);margin-left:-54px;transform:rotate(var(--r));transition:transform .3s,margin .3s;border:1px solid rgba(0,0,0,.3);}
.nl .fan img:first-child{margin-left:0;}
.nl .fan img:hover{transform:translateY(-14px) rotate(0deg);}
@media(max-width:560px){.nl .fan{overflow-x:auto;justify-content:flex-start;}.nl .fan img{width:96px;height:146px;margin-left:-40px;}}
.nl .feat{margin-top:4px;background:rgba(16,9,4,0.5);border:1px solid rgba(255,237,215,0.14);border-radius:14px;padding:16px 18px;max-width:380px;}
.nl .feat .k{font-family:'JetBrains Mono',monospace;font-size:10px;letter-spacing:.18em;color:var(--gold);text-transform:uppercase;}
.nl .feat .t{font-family:'Instrument Serif',serif;font-size:26px;margin:4px 0 2px;}
.nl .feat .m{font-size:13px;color:rgba(255,237,215,.7);}
.nl .demo{background:rgba(16,9,4,0.46);border:1px solid rgba(255,237,215,0.14);border-radius:18px;padding:22px 24px;max-width:460px;box-shadow:0 30px 60px -30px rgba(0,0,0,.8);}
.nl .demo .page-line{font-family:'Instrument Serif',serif;font-size:19px;line-height:1.7;color:rgba(255,237,215,.9);}
.nl .hl{background:rgba(255,215,94,.9);color:#231a06;border-radius:3px;padding:0 3px;}
.nl .pill{display:inline-flex;gap:8px;align-items:center;font-family:'JetBrains Mono',monospace;font-size:11px;letter-spacing:.1em;text-transform:uppercase;color:var(--gold);border:1px solid rgba(255,215,94,.4);border-radius:999px;padding:6px 12px;}
.nl .split{display:grid;grid-template-columns:1fr 1fr;gap:48px;align-items:center;}
.nl .split.r .colhead{order:2;}
.nl .colhead.r{align-items:flex-start;}
@media(max-width:900px){.nl .split{grid-template-columns:1fr;gap:30px;}.nl .split.r .colhead{order:0;}}
.nl .optrow{display:flex;flex-direction:column;gap:8px;margin-top:6px;}
.nl .opt{border:1px solid rgba(255,237,215,.18);border-radius:10px;padding:11px 14px;font-size:14px;color:rgba(255,237,215,.85);}
.nl .opt.on{border-color:var(--gold);background:rgba(255,215,94,.1);color:var(--cream);}
.nl .note{margin-top:12px;background:rgba(188,211,142,.1);border:1px solid rgba(188,211,142,.3);border-radius:10px;padding:10px 13px;font-size:13px;color:#cfe3b0;}
.nl .save{background:rgba(16,9,4,.46);border:1px solid rgba(255,237,215,.14);border-radius:12px;padding:14px 16px;margin-bottom:10px;}
.nl .save .q{font-family:'Instrument Serif',serif;font-size:17px;color:var(--cream);}
.nl .save .s{font-size:12px;color:rgba(255,237,215,.6);margin-top:3px;}
.nl .closing{min-height:100svh;position:relative;display:flex;align-items:center;justify-content:center;text-align:center;padding:clamp(80px,12vh,140px) 24px;overflow:hidden;}
.nl .closing-bg{position:absolute;inset:0;background-size:cover;background-position:center;z-index:0;}
.nl .closing-scrim{position:absolute;inset:0;z-index:1;background:radial-gradient(circle at 50% 46%,rgba(16,9,4,.35),rgba(16,9,4,.8));}
.nl .closing-in{position:relative;z-index:2;max-width:760px;display:flex;flex-direction:column;align-items:center;gap:18px;}
.nl .footer{display:flex;align-items:center;justify-content:space-between;gap:16px;padding:26px clamp(18px,4vw,52px);background:var(--ink);flex-wrap:wrap;}
`;

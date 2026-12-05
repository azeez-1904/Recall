// Recall landing, served at /design. A fresh take, distinct from /welcome,
// grounded in the real app: the 11 works in the library, their traditions and
// authors, the four features, and the real funnel to /register. Design system
// per DESIGN.md. Self contained.
import { useEffect, useState } from 'react';

const LINES = [
  'For we are made for cooperation,',
  'like feet, like hands, like eyelids,',
  'like the rows of the upper and lower teeth.',
];

// The real library, grouped the way the Work entity groups it by tradition.
const SHELF = [
  ['Meditations', 'Marcus Aurelius', 'Stoicism'],
  ['The Enchiridion', 'Epictetus', 'Stoicism'],
  ['Moral Letters', 'Seneca', 'Stoicism'],
  ['The Republic', 'Plato', 'Ancient Greek'],
  ['Apology', 'Plato', 'Ancient Greek'],
  ['Symposium', 'Plato', 'Ancient Greek'],
  ['Beyond Good and Evil', 'Nietzsche', 'Existentialism'],
  ['Discourse on the Method', 'Descartes', 'Rationalism'],
  ['On Liberty', 'John Stuart Mill', 'Political'],
  ['Utilitarianism', 'John Stuart Mill', 'Ethics'],
  ['Tao Te Ching', 'Laozi', 'Eastern'],
];

const STEPS = [
  ['Read along', 'The words light up as they are spoken, so you follow every line and never lose your place.'],
  ['Unpack', 'Tap any dense sentence. Recall rewrites it in plain English, right where you are reading.'],
  ['Recall', 'After each part, a couple of questions with a coach that nudges, so the ideas actually stay.'],
];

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

export default function DesignGuide() {
  useEffect(() => {
    const id = 'neo-fonts';
    if (!document.getElementById(id)) {
      const l = document.createElement('link');
      l.id = id;
      l.rel = 'stylesheet';
      l.href = 'https://fonts.googleapis.com/css2?family=Archivo:wght@500;600;700;800;900&family=Instrument+Serif:ital@0;1&display=swap';
      document.head.appendChild(l);
    }
  }, []);

  const [live, setLive] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setLive((x) => (x + 1) % LINES.length), 1700);
    return () => clearInterval(t);
  }, []);

  return (
    <div className="rl">
      <style>{CSS}</style>

      <header className="nav">
        <a className="brand" href="#top"><Mark size={28} /> Recall<i>.</i></a>
        <nav className="nav-links"><a href="#library">Library</a><a href="#how">How it works</a><a href="#keep">Notebook</a></nav>
        <a className="nav-cta" href="/register">Listen free</a>
      </header>

      <section className="hero" id="top">
        <div className="hero-copy">
          <h1 className="h1">The classics,<br />read aloud<br />and made clear.</h1>
          <p className="sub">
            Sit with Marcus Aurelius, Plato, and Nietzsche the way you would with a patient teacher.
            Every line read to you, every hard passage unpacked, every idea worth keeping saved.
          </p>
          <div className="cta">
            <a className="btn-gold" href="/register">Start listening</a>
            <a className="btn-ghost" href="#library">See the library</a>
          </div>
          <p className="fine">Free to start · 11 classics and growing</p>
        </div>

        <div className="hero-read">
          <div className="hr-head">Meditations · Book II</div>
          <div className="hr-lines">
            {LINES.map((line, i) => (
              <span key={i} className={`hl${i === live ? ' on' : ''}${i < live ? ' past' : ''}`}>{line} </span>
            ))}
          </div>
          <div className="hr-explain"><i>In plain English</i> We are made to work together, the way parts of one body do.</div>
          <div className="hr-bar"><span className="hr-play" /><span className="hr-prog"><span style={{ width: `${(live + 1) / LINES.length * 100}%` }} /></span></div>
        </div>
      </section>

      <section className="library" id="library">
        <div className="sec-head">
          <span className="kick">The library</span>
          <h2 className="h2">Eleven classics, eight traditions, one shelf.</h2>
          <p className="lead">Stoics, Greeks, the Enlightenment, and the Tao. Each read aloud with the original text beside it.</p>
        </div>
        <div className="shelf">
          {SHELF.map(([title, author, trad]) => (
            <article className="book" key={title}>
              <div className="book-spine" />
              <div className="book-body">
                <div className="book-trad">{trad}</div>
                <div className="book-title">{title}</div>
                <div className="book-author">{author}</div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="how" id="how">
        <div className="sec-head">
          <span className="kick">How it works</span>
          <h2 className="h2">Listen, understand, remember.</h2>
        </div>
        <div className="steps">
          {STEPS.map(([t, d], i) => (
            <div className="step" key={t}>
              <div className="step-n">{i + 1}</div>
              <div className="step-t">{t}</div>
              <p className="step-d">{d}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="keep" id="keep">
        <div className="keep-copy">
          <span className="kick">Your notebook</span>
          <h2 className="h2">Keep every line you love.</h2>
          <p className="lead">
            When an audiobook ends you are left with nothing. Every line you highlight gathers in one
            notebook, next to a streak that keeps you coming back.
          </p>
        </div>
        <div className="keep-card">
          <div className="kc-count"><b>127 lines kept</b> over a 9 day streak</div>
          <div className="kc-note"><div className="kcn-q">For we are made for cooperation, like feet, like hands</div><div className="kcn-s">Meditations, II</div></div>
          <div className="kc-note"><div className="kcn-q">He who has a why to live can bear almost any how</div><div className="kcn-s">Beyond Good and Evil</div></div>
          <div className="kc-note"><div className="kcn-q">The unexamined life is not worth living</div><div className="kcn-s">Apology</div></div>
        </div>
      </section>

      <section className="close">
        <span className="kick">Start tonight</span>
        <h2 className="close-h">Read something<br />that lasts.</h2>
        <p className="lead" style={{ maxWidth: '26ch', margin: '0 auto' }}>Free to start, nothing to install. Open a classic and let it read to you.</p>
        <a className="btn-gold big" href="/register">Open Recall free</a>
      </section>

      <footer className="foot">
        <span className="brand small"><Mark size={20} /> Recall</span>
        <span className="foot-fine">Public domain classics, read aloud, free.</span>
      </footer>
    </div>
  );
}

const CSS = `
.rl{--cream:#ffedd7;--ink:#100904;--gold:#ffd75e;--green:#56702f;background:var(--ink);color:var(--cream);font-family:'Archivo',system-ui,sans-serif;overflow-x:hidden;}
.rl *{box-sizing:border-box;}
.rl a{text-decoration:none;color:inherit;}
.rl .kick{font-family:'Instrument Serif',serif;font-style:italic;font-size:clamp(18px,1.8vw,22px);color:var(--gold);}
.rl .h2{font-weight:800;font-stretch:120%;letter-spacing:-0.02em;line-height:1.02;font-size:clamp(28px,4.4vw,52px);margin:10px 0 0;}
.rl .lead{font-weight:500;font-size:clamp(15px,1.4vw,18px);line-height:1.55;color:rgba(255,237,215,.78);margin:14px 0 0;max-width:56ch;}
.rl .btn-gold{background:var(--gold);color:#231a06;font-weight:700;font-size:15px;padding:13px 26px;border-radius:999px;display:inline-block;transition:transform .2s;}
.rl .btn-gold:hover{transform:translateY(-2px);}
.rl .btn-gold.big{padding:16px 34px;font-size:17px;margin-top:8px;}
.rl .btn-ghost{border:1px solid rgba(255,237,215,.4);color:var(--cream);font-weight:600;font-size:15px;padding:12px 24px;border-radius:999px;display:inline-block;}

.rl .nav{position:sticky;top:0;z-index:30;display:flex;align-items:center;justify-content:space-between;gap:18px;padding:14px clamp(16px,4vw,48px);background:rgba(13,15,10,.72);backdrop-filter:blur(8px);border-bottom:1px solid rgba(255,237,215,.1);}
.rl .brand{display:flex;align-items:center;gap:8px;font-weight:700;font-size:20px;}
.rl .brand i{color:var(--gold);font-style:normal;margin-left:-3px;font-size:22px;}
.rl .nav-links{display:flex;gap:24px;font-size:13px;font-weight:600;color:rgba(255,237,215,.72);}
.rl .nav-links a:hover{color:var(--cream);}
@media(max-width:720px){.rl .nav-links{display:none;}}
.rl .nav-cta{font-size:13px;font-weight:700;color:var(--ink);background:var(--gold);padding:9px 18px;border-radius:999px;}

.rl .hero{max-width:1160px;margin:0 auto;padding:clamp(40px,8vh,96px) clamp(16px,4vw,48px) clamp(48px,9vh,110px);display:grid;grid-template-columns:1.1fr .9fr;gap:clamp(32px,5vw,72px);align-items:center;}
@media(max-width:860px){.rl .hero{grid-template-columns:1fr;gap:40px;}}
.rl .h1{font-weight:900;font-stretch:125%;letter-spacing:-0.03em;line-height:.92;font-size:clamp(44px,8vw,92px);margin:0;}
.rl .sub{font-weight:500;font-size:clamp(15px,1.5vw,18px);line-height:1.55;color:rgba(255,237,215,.82);max-width:46ch;margin:24px 0 0;}
.rl .cta{display:flex;gap:12px;flex-wrap:wrap;margin-top:28px;}
.rl .fine{font-size:13px;color:rgba(255,237,215,.55);margin:16px 0 0;}

.rl .hero-read{background:rgba(16,9,4,.5);border:1px solid rgba(255,237,215,.14);border-radius:20px;padding:26px;box-shadow:0 40px 80px -40px rgba(0,0,0,.9);}
.rl .hr-head{font-size:13px;color:rgba(255,237,215,.55);margin-bottom:16px;}
.rl .hr-lines{font-family:'Instrument Serif',serif;font-size:clamp(20px,2.4vw,27px);line-height:1.7;color:rgba(255,237,215,.42);}
.rl .hl{transition:color .4s;}
.rl .hl.past{color:rgba(255,237,215,.8);}
.rl .hl.on{color:#231a06;background:rgba(255,215,94,.92);border-radius:4px;padding:1px 5px;box-decoration-break:clone;-webkit-box-decoration-break:clone;}
.rl .hr-explain{font-size:14px;line-height:1.5;color:rgba(255,237,215,.88);border-left:2px solid rgba(188,211,142,.6);padding-left:12px;margin:20px 0 0;}
.rl .hr-explain i{display:block;font-family:'Instrument Serif',serif;font-style:italic;color:#cfe3b0;margin-bottom:4px;}
.rl .hr-bar{display:flex;align-items:center;gap:12px;margin-top:22px;}
.rl .hr-play{width:30px;height:30px;flex:0 0 auto;border-radius:50%;background:var(--gold);position:relative;}
.rl .hr-play:after{content:"";position:absolute;top:9px;left:11px;border-left:9px solid #231a06;border-top:6px solid transparent;border-bottom:6px solid transparent;}
.rl .hr-prog{flex:1;height:4px;border-radius:2px;background:rgba(255,237,215,.18);overflow:hidden;}
.rl .hr-prog span{display:block;height:100%;background:var(--gold);transition:width .5s;}

.rl .library,.rl .how,.rl .keep,.rl .close{max-width:1160px;margin:0 auto;padding:clamp(56px,10vh,120px) clamp(16px,4vw,48px);}
.rl .library{background:radial-gradient(120% 90% at 78% 12%,#243318 0%,#141c0e 55%,#0d130a 100%);max-width:none;}
.rl .library>*{max-width:1160px;margin-left:auto;margin-right:auto;}
.rl .sec-head{max-width:620px;margin-bottom:40px;}
.rl .shelf{display:grid;grid-template-columns:repeat(auto-fill,minmax(210px,1fr));gap:16px;}
.rl .book{display:flex;gap:14px;align-items:stretch;background:rgba(16,9,4,.42);border:1px solid rgba(255,237,215,.1);border-radius:14px;padding:16px;}
.rl .book-spine{flex:0 0 6px;border-radius:3px;background:linear-gradient(180deg,var(--gold),var(--green));}
.rl .book-trad{font-family:'Instrument Serif',serif;font-style:italic;font-size:13px;color:var(--gold);}
.rl .book-title{font-family:'Instrument Serif',serif;font-size:21px;line-height:1.15;margin-top:4px;}
.rl .book-author{font-size:13px;color:rgba(255,237,215,.6);margin-top:6px;}

.rl .steps{display:grid;grid-template-columns:repeat(3,1fr);gap:24px;}
@media(max-width:760px){.rl .steps{grid-template-columns:1fr;gap:28px;}}
.rl .step{border-top:2px solid rgba(255,215,94,.5);padding-top:18px;}
.rl .step-n{font-family:'Instrument Serif',serif;font-style:italic;font-size:22px;color:var(--gold);}
.rl .step-t{font-weight:800;font-stretch:115%;font-size:22px;margin-top:6px;}
.rl .step-d{font-size:15px;line-height:1.55;color:rgba(255,237,215,.74);margin:10px 0 0;}

.rl .keep{display:grid;grid-template-columns:1fr 1fr;gap:clamp(32px,5vw,64px);align-items:center;background:radial-gradient(120% 90% at 20% 10%,#33451f 0%,#1c2714 55%,#121a0e 100%);max-width:none;}
.rl .keep>*{max-width:560px;}
@media(max-width:820px){.rl .keep{grid-template-columns:1fr;}}
.rl .keep-card{background:rgba(16,9,4,.5);border:1px solid rgba(255,237,215,.14);border-radius:18px;padding:22px;box-shadow:0 34px 70px -40px rgba(0,0,0,.85);justify-self:end;width:100%;}
.rl .kc-count{font-size:14px;color:rgba(255,237,215,.66);margin-bottom:14px;}
.rl .kc-count b{color:var(--cream);}
.rl .kc-note{padding:12px 0;border-top:1px solid rgba(255,237,215,.08);}
.rl .kc-note:first-of-type{border-top:none;}
.rl .kcn-q{font-family:'Instrument Serif',serif;font-size:16px;line-height:1.4;}
.rl .kcn-s{font-size:12px;color:rgba(255,237,215,.5);margin-top:3px;}

.rl .close{text-align:center;max-width:none;background:radial-gradient(90% 80% at 50% 16%,#1b2512 0%,#111a0d 55%,#0c130a 100%);}
.rl .close>*{margin-left:auto;margin-right:auto;}
.rl .close-h{font-weight:800;font-stretch:125%;letter-spacing:-0.02em;line-height:.95;font-size:clamp(42px,8vw,96px);margin:10px 0 18px;}

.rl .foot{display:flex;align-items:center;justify-content:space-between;gap:16px;flex-wrap:wrap;padding:26px clamp(16px,4vw,48px);background:var(--ink);}
.rl .brand.small{font-size:18px;}
.rl .foot-fine{font-size:13px;color:rgba(255,237,215,.5);}
`;

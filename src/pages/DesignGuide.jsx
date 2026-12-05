// Recall design system, served at /design. Built as a nocturnal type specimen
// and colophon, the way the front matter of a classic edition reads. On brand,
// and a living sample of the tokens it documents. Mirrors DESIGN.md.
import { useEffect } from 'react';

const NAV = [
  ['Palette', '#palette'],
  ['Type', '#type'],
  ['Components', '#components'],
  ['Motion', '#motion'],
  ['Rules', '#rules'],
];

const PALETTE = [
  ['Ink', '#100904', 'The canvas. Warm near black, never pure black.', '#ffedd7'],
  ['Cream', '#ffedd7', 'Text and the wordmark.', '#100904'],
  ['Gold', '#ffd75e', 'The single accent. Actions, highlights, the dot.', '#231a06'],
  ['Green', '#56702f', 'The brand mark. A quiet structural olive.', '#ffedd7'],
  ['Olive', '#243318', 'Section grounds, built into gradients.', '#ffedd7'],
  ['Sage', '#cfe3b0', 'The coach voice and plain English notes.', '#1c2714'],
];

const SCALE = [
  ['Display', 'Archivo 800, expanded, tight', 'Read something that lasts', 'disp'],
  ['Kicker', 'Instrument Serif italic, gold', 'Start tonight', 'kick'],
  ['Reading', 'Instrument Serif, 1.75 line height', 'For we are made for cooperation.', 'reading'],
  ['Body', 'Archivo 500, cream at 84 percent', 'Follow every line, never lose your place.', 'bodyspec'],
];

const DOS = [
  'Gold is the only accent. Emphasize with weight or the serif, not a new hue.',
  'Instrument Serif italic carries the quiet, human, literary moments.',
  'Backgrounds are warm ink and olive gradients, not flat fills.',
  'Sections breathe. Full height, roomy, left aligned.',
  'Thin warm borders and long soft shadows for depth.',
];

const DONTS = [
  'No mono counters or stat chips as decoration.',
  'No chip or badge pills for labels.',
  'No decorative sparkles or emoji in labels.',
  'No em dashes in copy.',
  'No checkmarks or crosses in comparisons.',
  'No liquid glass, backdrop blur, or frosted nav.',
  'No purple, no blue gradient, no neon, no pure black.',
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

  return (
    <div className="rds">
      <style>{CSS}</style>

      <header className="hero">
        <div className="hero-mark"><Mark size={34} /><span>Recall<i>.</i></span></div>
        <blockquote className="hero-quote">
          Waste no more time arguing about what a good man should be. Be one.
        </blockquote>
        <div className="hero-attr">Marcus Aurelius, read aloud in Recall</div>
        <p className="hero-role">
          The design system. How Recall looks and feels, so anyone building a screen stays on brand.
          The full written spec lives in DESIGN.md. This page is a living sample.
        </p>
      </header>

      <div className="shell">
        <nav className="rail" aria-label="Sections">
          {NAV.map(([label, href]) => <a key={href} href={href}>{label}</a>)}
          <span className="rail-note">Drawn from the landing. The signed in product still needs its own pass.</span>
        </nav>

        <main className="main">
          <section id="palette" className="block">
            <h2 className="h2">Palette</h2>
            <p className="lead">Warm ink, cream, one gold, and olive greens from a cypress and a reading lamp.</p>
            <div className="chips">
              {PALETTE.map(([name, hex, role, fg]) => (
                <article className="chip" key={hex}>
                  <div className="chip-fill" style={{ background: hex, color: fg }}>
                    <span className="chip-name">{name}</span>
                    <span className="chip-hex">{hex}</span>
                  </div>
                  <p className="chip-role">{role}</p>
                </article>
              ))}
            </div>
          </section>

          <section id="type" className="block">
            <h2 className="h2">Type</h2>
            <p className="lead">Archivo for structure, heavy and expanded. Instrument Serif italic for the quiet voice.</p>
            <div className="specimen">
              <div className="specimen-big">Rg</div>
              <div className="specimen-set">
                <div className="specimen-face">Archivo</div>
                <div className="specimen-weights">Aa 500 · 700 · 800 · 900</div>
                <div className="specimen-face serif">Instrument Serif</div>
                <div className="specimen-weights serif">Regular and italic</div>
              </div>
            </div>
            <ul className="scale">
              {SCALE.map(([role, spec, sample, cls]) => (
                <li className="scale-row" key={role}>
                  <div className="scale-meta"><span className="scale-role">{role}</span><span className="scale-spec">{spec}</span></div>
                  <div className={`scale-sample ${cls}`}>{sample}</div>
                </li>
              ))}
            </ul>
          </section>

          <section id="components" className="block">
            <h2 className="h2">Components</h2>
            <p className="lead">A solid pill nav, gold and ghost actions, dark reading cards with long soft shadows.</p>

            <div className="nav-demo">
              <span className="nd-brand"><Mark size={22} /> Recall<i>.</i></span>
              <span className="nd-links"><span>The Library</span><span>Read Along</span><span>Recall</span></span>
              <span className="nd-cta">Listen free</span>
            </div>

            <div className="btn-row">
              <span className="btn-gold">Start listening</span>
              <span className="btn-ghost">Browse the library</span>
            </div>

            <div className="card">
              <div className="card-q">What is Marcus{"’"}s point about cooperation?</div>
              <div className="vs">
                <div className="vs-no"><b>A plain audiobook:</b> you listen once and forget</div>
                <div className="vs-yes"><b>Recall:</b> a question after each part makes it stick</div>
              </div>
            </div>
          </section>

          <section id="motion" className="block">
            <h2 className="h2">Motion</h2>
            <p className="lead">
              One quiet moment, never scattered effects. A single reveal on load, gentle easing,
              and nothing that moves on its own after. Motion answers an action; it does not decorate.
              Reduced motion is always respected.
            </p>
          </section>

          <section id="rules" className="block">
            <h2 className="h2">Rules</h2>
            <p className="lead">The Recall grain. Follow the dont list; it is what keeps the app from looking generated.</p>
            <div className="rules">
              <div>
                <div className="rule-h do">Do</div>
                {DOS.map((d) => <p className="rule" key={d}>{d}</p>)}
              </div>
              <div>
                <div className="rule-h dont">Don{"’"}t</div>
                {DONTS.map((d) => <p className="rule dont-rule" key={d}>{d}</p>)}
              </div>
            </div>
          </section>

          <footer className="colophon">
            <span className="col-mark"><Mark size={20} /> Recall design system</span>
            <span className="col-ref">Reference implementation: src/pages/NeoLanding.jsx</span>
          </footer>
        </main>
      </div>
    </div>
  );
}

const CSS = `
.rds{--cream:#ffedd7;--ink:#100904;--gold:#ffd75e;--green:#56702f;background:radial-gradient(130% 80% at 80% -10%,#1b1409 0%,#140d07 46%,#0c0703 100%);color:var(--cream);font-family:'Archivo',system-ui,sans-serif;min-height:100vh;}
.rds *{box-sizing:border-box;}

.rds .hero{max-width:1160px;margin:0 auto;padding:clamp(56px,12vh,120px) clamp(20px,5vw,72px) clamp(32px,6vh,56px);}
.rds .hero-mark{display:flex;align-items:center;gap:10px;font-weight:700;font-size:20px;color:var(--cream);}
.rds .hero-mark i{color:var(--gold);font-style:normal;margin-left:-3px;font-size:22px;}
.rds .hero-quote{font-family:'Instrument Serif',serif;font-weight:400;font-size:clamp(34px,6vw,76px);line-height:1.08;letter-spacing:-0.01em;color:var(--cream);margin:clamp(28px,6vh,56px) 0 0;max-width:16ch;animation:rds-rise .9s cubic-bezier(.22,1,.36,1) both;}
.rds .hero-attr{font-family:'Instrument Serif',serif;font-style:italic;font-size:clamp(16px,1.8vw,20px);color:var(--gold);margin-top:22px;}
.rds .hero-role{font-weight:500;font-size:clamp(15px,1.4vw,17px);line-height:1.6;color:rgba(255,237,215,.72);max-width:58ch;margin:26px 0 0;}
@keyframes rds-rise{from{opacity:0;transform:translateY(16px)}to{opacity:1;transform:none}}
@media(prefers-reduced-motion:reduce){.rds .hero-quote{animation:none;}}

.rds .shell{max-width:1160px;margin:0 auto;padding:0 clamp(20px,5vw,72px) 80px;display:grid;grid-template-columns:180px 1fr;gap:clamp(32px,5vw,72px);align-items:start;}
@media(max-width:820px){.rds .shell{grid-template-columns:1fr;gap:0;}}
.rds .rail{position:sticky;top:40px;display:flex;flex-direction:column;gap:14px;padding-top:40px;border-top:1px solid rgba(255,237,215,.14);}
@media(max-width:820px){.rds .rail{position:static;flex-flow:row wrap;gap:18px;align-items:center;}.rds .rail-note{display:none;}}
.rds .rail a{font-family:'Instrument Serif',serif;font-style:italic;font-size:19px;color:rgba(255,237,215,.62);text-decoration:none;transition:color .2s;width:fit-content;}
.rds .rail a:hover{color:var(--gold);}
.rds .rail-note{font-size:12px;line-height:1.5;color:rgba(255,237,215,.4);margin-top:18px;}

.rds .main{min-width:0;}
.rds .block{padding:clamp(40px,7vh,72px) 0;border-top:1px solid rgba(255,237,215,.1);}
.rds .main .block:first-child{border-top:none;padding-top:40px;}
.rds .h2{font-weight:800;font-stretch:120%;letter-spacing:-0.02em;font-size:clamp(26px,4vw,40px);margin:0;color:var(--cream);}
.rds .lead{font-size:16px;line-height:1.6;color:rgba(255,237,215,.7);margin:12px 0 30px;max-width:60ch;}

.rds .chips{display:grid;grid-template-columns:repeat(auto-fill,minmax(168px,1fr));gap:16px;}
.rds .chip-fill{border-radius:14px 14px 4px 4px;height:132px;padding:16px;display:flex;flex-direction:column;justify-content:flex-end;gap:2px;border:1px solid rgba(255,237,215,.1);}
.rds .chip-name{font-family:'Instrument Serif',serif;font-style:italic;font-size:22px;line-height:1;}
.rds .chip-hex{font-size:12px;letter-spacing:.04em;opacity:.8;}
.rds .chip-role{font-size:13px;line-height:1.5;color:rgba(255,237,215,.62);margin:12px 2px 0;}

.rds .specimen{display:flex;align-items:center;gap:clamp(20px,4vw,48px);padding-bottom:12px;flex-wrap:wrap;}
.rds .specimen-big{font-family:'Instrument Serif',serif;font-size:clamp(100px,18vw,190px);line-height:.8;color:var(--gold);}
.rds .specimen-set{display:flex;flex-direction:column;gap:4px;}
.rds .specimen-face{font-weight:800;font-stretch:120%;font-size:clamp(26px,4vw,38px);}
.rds .specimen-face.serif{font-family:'Instrument Serif',serif;font-weight:400;font-style:italic;margin-top:16px;}
.rds .specimen-weights{font-size:14px;color:rgba(255,237,215,.6);}
.rds .specimen-weights.serif{font-family:'Instrument Serif',serif;font-style:italic;}

.rds .scale{list-style:none;margin:30px 0 0;padding:0;display:flex;flex-direction:column;}
.rds .scale-row{display:grid;grid-template-columns:200px 1fr;gap:24px;align-items:baseline;padding:18px 0;border-top:1px solid rgba(255,237,215,.08);}
@media(max-width:620px){.rds .scale-row{grid-template-columns:1fr;gap:8px;}}
.rds .scale-role{display:block;font-weight:700;font-size:14px;}
.rds .scale-spec{display:block;font-size:12px;color:rgba(255,237,215,.5);margin-top:3px;line-height:1.4;}
.rds .scale-sample.disp{font-weight:800;font-stretch:120%;letter-spacing:-0.02em;font-size:clamp(24px,4vw,40px);line-height:1;}
.rds .scale-sample.kick{font-family:'Instrument Serif',serif;font-style:italic;color:var(--gold);font-size:26px;}
.rds .scale-sample.reading{font-family:'Instrument Serif',serif;font-size:22px;line-height:1.5;color:rgba(255,237,215,.92);}
.rds .scale-sample.bodyspec{font-weight:500;font-size:17px;color:rgba(255,237,215,.82);}

.rds .nav-demo{display:flex;align-items:center;justify-content:space-between;gap:18px;padding:11px 12px 11px 20px;border-radius:999px;background:rgba(13,15,10,.82);border:1px solid rgba(255,237,215,.14);box-shadow:0 24px 50px -26px rgba(0,0,0,.6);max-width:620px;}
.rds .nd-brand{display:flex;align-items:center;gap:8px;font-weight:700;font-size:18px;}
.rds .nd-brand i{color:var(--gold);font-style:normal;margin-left:-3px;}
.rds .nd-links{display:flex;gap:18px;font-size:13px;font-weight:600;color:rgba(255,237,215,.8);}
@media(max-width:560px){.rds .nd-links{display:none;}}
.rds .nd-cta{font-size:13px;font-weight:700;color:var(--ink);background:var(--gold);padding:9px 18px;border-radius:999px;}
.rds .btn-row{display:flex;gap:12px;flex-wrap:wrap;align-items:center;margin-top:24px;}
.rds .btn-gold{background:var(--gold);color:#231a06;font-weight:700;font-size:15px;padding:13px 26px;border-radius:999px;}
.rds .btn-ghost{border:1px solid rgba(255,237,215,.4);color:var(--cream);font-weight:600;font-size:15px;padding:12px 24px;border-radius:999px;}
.rds .card{margin-top:24px;background:rgba(16,9,4,.5);border:1px solid rgba(255,237,215,.14);border-radius:18px;padding:22px 24px;max-width:460px;box-shadow:0 34px 70px -34px rgba(0,0,0,.85);}
.rds .card-q{font-weight:700;font-size:16px;}
.rds .vs{margin-top:14px;padding-top:15px;border-top:1px solid rgba(255,237,215,.1);display:flex;flex-direction:column;gap:7px;font-size:14px;line-height:1.5;}
.rds .vs-no{color:rgba(255,237,215,.55);}
.rds .vs-no b{color:rgba(255,237,215,.78);}
.rds .vs-yes b{color:var(--gold);}

.rds .rules{display:grid;grid-template-columns:1fr 1fr;gap:28px;}
@media(max-width:620px){.rds .rules{grid-template-columns:1fr;gap:28px;}}
.rds .rule-h{font-family:'Instrument Serif',serif;font-style:italic;font-size:24px;margin-bottom:14px;}
.rds .rule-h.do{color:#bcd38e;}
.rds .rule-h.dont{color:var(--gold);}
.rds .rule{font-size:14px;line-height:1.55;color:rgba(255,237,215,.82);padding:8px 0 8px 16px;border-left:2px solid rgba(188,211,142,.45);margin:0 0 8px;}
.rds .rule.dont-rule{border-left-color:rgba(255,215,94,.45);}

.rds .colophon{display:flex;align-items:center;justify-content:space-between;gap:16px;flex-wrap:wrap;padding-top:40px;margin-top:40px;border-top:1px solid rgba(255,237,215,.12);font-size:13px;color:rgba(255,237,215,.5);}
.rds .col-mark{display:flex;align-items:center;gap:8px;}
`;

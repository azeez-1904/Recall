// Recall design system preview, served at /design. Self contained, on brand,
// and a live demonstration of the tokens it documents. Mirrors DESIGN.md.
import { useEffect } from 'react';

const SWATCHES = [
  ['--ink', '#100904', 'Background', '#ffedd7'],
  ['--cream', '#ffedd7', 'Text', '#100904'],
  ['--gold', '#ffd75e', 'Accent', '#231a06'],
  ['--green', '#56702f', 'Brand mark', '#ffedd7'],
  ['olive', '#243318', 'Section dark', '#ffedd7'],
  ['sage', '#cfe3b0', 'Coach / plain', '#1c2714'],
];

const DOS = [
  'Keep gold as the single accent',
  'Use Instrument Serif italic for quiet, human, literary moments',
  'Build backgrounds from warm ink and olive gradients',
  'Let sections be full height and calm',
  'Use thin warm borders and long soft shadows',
];

const DONTS = [
  'No mono counters or stat chips as decoration',
  'No chip or badge pills for labels',
  'No decorative diamonds, sparkles, or emoji in labels',
  'No em dashes in copy',
  'No checkmarks or crosses in comparisons',
  'No liquid glass, backdrop blur, or frosted nav',
  'No purple, blue gradient, neon, or pure black',
];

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
    <div className="rdg">
      <style>{CSS}</style>

      <header className="rdg-head">
        <span className="kick">The design system</span>
        <h1 className="disp">Recall<span className="dot">.</span></h1>
        <p className="body">
          How Recall looks and feels, so any agent or person building a screen stays on brand.
          This page is also a live sample of the tokens it documents. The full spec lives in DESIGN.md.
        </p>
        <p className="note">Drawn from the landing page tokens. The signed in product still needs its own pass.</p>
      </header>

      <section className="block">
        <h2 className="h2">Color</h2>
        <p className="lead">Warm ink background, cream text, one gold accent, olive green structure.</p>
        <div className="swatches">
          {SWATCHES.map(([name, hex, role, fg]) => (
            <div className="sw" key={hex} style={{ background: hex, color: fg }}>
              <span className="sw-role">{role}</span>
              <span className="sw-hex">{hex}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="block">
        <h2 className="h2">Type</h2>
        <p className="lead">Archivo for structure, heavy and expanded. Instrument Serif italic for the quiet voice.</p>
        <div className="type-stack">
          <div className="disp" style={{ fontSize: 'clamp(40px,8vw,72px)' }}>Read something that lasts</div>
          <div className="kick">A serif italic kicker in gold</div>
          <p className="page-line">A reading line, set in Instrument Serif, the way a passage appears in the book.</p>
          <p className="body">Body copy in Archivo medium, cream at reduced opacity, easy and roomy to read.</p>
        </div>
      </section>

      <section className="block">
        <h2 className="h2">Buttons</h2>
        <p className="lead">Gold pill for the primary action, ghost for the secondary.</p>
        <div className="row">
          <span className="btn-gold">Start listening</span>
          <span className="btn-ghost">Browse the library</span>
        </div>
      </section>

      <section className="block">
        <h2 className="h2">Card and comparison</h2>
        <p className="lead">Dark translucent panels, long soft shadows, thin warm borders. Comparisons are plain lines.</p>
        <div className="demo">
          <div className="rc-q">What is Marcus{"’"}s point about cooperation?</div>
          <div className="vs">
            <div className="vs-row vs-no"><span className="vs-lead">A plain audiobook:</span> you listen once and forget</div>
            <div className="vs-row vs-yes"><span className="vs-lead">Recall:</span> a question after each part makes it stick</div>
          </div>
        </div>
      </section>

      <section className="block">
        <h2 className="h2">Rules</h2>
        <div className="rules">
          <div className="rule-col">
            <div className="rule-h do">Do</div>
            {DOS.map((d) => <div className="rule" key={d}>{d}</div>)}
          </div>
          <div className="rule-col">
            <div className="rule-h dont">Don{"’"}t</div>
            {DONTS.map((d) => <div className="rule" key={d}>{d}</div>)}
          </div>
        </div>
      </section>

      <footer className="rdg-foot">
        <span>Recall design system</span>
        <span className="note">Reference: src/pages/NeoLanding.jsx</span>
      </footer>
    </div>
  );
}

const CSS = `
.rdg{--cream:#ffedd7;--ink:#100904;--gold:#ffd75e;--green:#56702f;background:var(--ink);color:var(--cream);font-family:'Archivo',system-ui,sans-serif;min-height:100vh;padding:clamp(28px,6vw,80px) clamp(18px,5vw,64px);max-width:1080px;margin:0 auto;}
.rdg *{box-sizing:border-box;}
.rdg .kick{font-family:'Instrument Serif',serif;font-style:italic;font-size:clamp(18px,1.8vw,22px);color:var(--gold);line-height:1;}
.rdg .disp{font-family:'Archivo',sans-serif;font-weight:800;font-stretch:125%;letter-spacing:-0.02em;line-height:0.98;margin:8px 0 0;font-size:clamp(44px,9vw,96px);color:var(--cream);}
.rdg .disp .dot{color:var(--gold);}
.rdg .body{font-weight:500;font-size:clamp(15px,1.4vw,18px);line-height:1.55;color:rgba(255,237,215,0.84);margin:14px 0 0;max-width:620px;}
.rdg .note{font-size:13px;color:rgba(255,237,215,0.55);margin:10px 0 0;}
.rdg-head{padding-bottom:40px;border-bottom:1px solid rgba(255,237,215,.12);}
.rdg .block{padding:40px 0;border-bottom:1px solid rgba(255,237,215,.1);}
.rdg .h2{font-family:'Archivo',sans-serif;font-weight:800;font-stretch:110%;font-size:clamp(22px,3vw,30px);margin:0;color:var(--cream);}
.rdg .lead{font-size:15px;color:rgba(255,237,215,.7);margin:8px 0 22px;max-width:620px;}
.rdg .swatches{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:12px;}
.rdg .sw{border-radius:14px;padding:18px 16px;min-height:96px;display:flex;flex-direction:column;justify-content:space-between;border:1px solid rgba(255,237,215,.14);}
.rdg .sw-role{font-weight:700;font-size:14px;}
.rdg .sw-hex{font-size:12px;opacity:.75;letter-spacing:.02em;}
.rdg .type-stack{display:flex;flex-direction:column;gap:14px;}
.rdg .page-line{font-family:'Instrument Serif',serif;font-size:20px;line-height:1.7;color:rgba(255,237,215,.92);margin:0;}
.rdg .row{display:flex;gap:12px;flex-wrap:wrap;align-items:center;}
.rdg .btn-gold{background:var(--gold);color:#231a06;font-weight:700;font-size:15px;padding:13px 26px;border-radius:999px;}
.rdg .btn-ghost{border:1px solid rgba(255,237,215,0.4);color:var(--cream);font-weight:600;font-size:15px;padding:12px 24px;border-radius:999px;}
.rdg .demo{background:rgba(16,9,4,0.5);border:1px solid rgba(255,237,215,0.14);border-radius:18px;padding:22px 24px;max-width:460px;box-shadow:0 34px 70px -34px rgba(0,0,0,.85);}
.rdg .rc-q{font-weight:700;font-size:16px;color:var(--cream);}
.rdg .vs{display:flex;flex-direction:column;gap:7px;margin-top:14px;padding-top:15px;border-top:1px solid rgba(255,237,215,.1);}
.rdg .vs-row{font-size:14px;line-height:1.5;}
.rdg .vs-lead{font-weight:700;margin-right:2px;}
.rdg .vs-no{color:rgba(255,237,215,.55);}
.rdg .vs-no .vs-lead{color:rgba(255,237,215,.78);}
.rdg .vs-yes{color:var(--cream);}
.rdg .vs-yes .vs-lead{color:var(--gold);}
.rdg .rules{display:grid;grid-template-columns:1fr 1fr;gap:22px;}
@media(max-width:620px){.rdg .rules{grid-template-columns:1fr;}}
.rdg .rule-h{font-family:'Instrument Serif',serif;font-style:italic;font-size:20px;margin-bottom:10px;}
.rdg .rule-h.do{color:#bcd38e;}
.rdg .rule-h.dont{color:var(--gold);}
.rdg .rule{font-size:14px;line-height:1.5;color:rgba(255,237,215,.82);padding:7px 0 7px 14px;border-left:2px solid rgba(255,237,215,.14);margin-bottom:6px;}
.rdg-foot{display:flex;align-items:center;justify-content:space-between;gap:16px;padding-top:30px;flex-wrap:wrap;font-size:13px;color:rgba(255,237,215,.55);}
`;

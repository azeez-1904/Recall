// Recall product UI preview, served at /design. A high fidelity mockup of the
// core reading experience, built with the Recall design system. Static, no live
// audio or data; it shows how a real screen looks and feels.
import { useEffect, useState } from 'react';

const LINES = [
  'Begin the morning by saying to thyself, I shall meet with the busybody,',
  'the ungrateful, arrogant, deceitful, envious, unsocial.',
  'All these things happen to them by reason of their ignorance of what is good and evil.',
  'For we are made for cooperation, like feet, like hands, like eyelids,',
  'like the rows of the upper and lower teeth.',
  'To act against one another then is contrary to nature.',
];

const OPTS = [
  'We should keep to ourselves',
  'We are built to work together',
  'Virtue is a private matter',
];

const NOTES = [
  ['For we are made for cooperation, like feet, like hands', 'Meditations, II'],
  ['He who has a why to live can bear almost any how', 'Beyond Good and Evil'],
  ['The unexamined life is not worth living', 'Apology'],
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

  const [live, setLive] = useState(3);
  const [playing, setPlaying] = useState(true);

  useEffect(() => {
    if (!playing) return undefined;
    const t = setInterval(() => setLive((x) => (x + 1) % LINES.length), 2600);
    return () => clearInterval(t);
  }, [playing]);

  return (
    <div className="rap">
      <style>{CSS}</style>

      <header className="bar">
        <span className="brand"><Mark size={24} /> Recall<i>.</i></span>
        <nav className="bar-nav"><span>Today</span><span className="on">Listen</span><span>Library</span><span>Notebook</span></nav>
        <span className="streak">9 day streak</span>
      </header>

      <main className="stage">
        <section className="reader">
          <div className="reader-head">
            <div className="rh-title">Meditations</div>
            <div className="rh-meta">Marcus Aurelius · Book II · Part 3 of 12</div>
          </div>

          <div className="passage">
            {LINES.map((line, i) => (
              <span key={i}>
                <span className={`pl${i === live ? ' live' : ''}${i < live ? ' said' : ''}`}>{line} </span>
                {i === live && (
                  <span className="explain">
                    <span className="explain-tag">In plain English</span>
                    We are made to work together, the way parts of one body do. Turning on each other goes against our nature.
                  </span>
                )}
              </span>
            ))}
          </div>
        </section>

        <aside className="rail">
          <div className="panel">
            <div className="panel-k">After this part</div>
            <div className="q">What is Marcus{"’"}s point about cooperation?</div>
            <div className="opts">
              {OPTS.map((t, i) => (
                <div key={t} className={`opt${i === 1 ? ' pick' : ''}`}>{t}</div>
              ))}
            </div>
            <div className="coach">Exactly. He ties human purpose to working as one body.</div>
          </div>

          <div className="panel">
            <div className="panel-k">Your notebook</div>
            {NOTES.map(([q, s]) => (
              <div className="note" key={q}>
                <div className="note-q">{q}</div>
                <div className="note-s">{s}</div>
              </div>
            ))}
          </div>
        </aside>
      </main>

      <footer className="player">
        <button className={`play${playing ? ' on' : ''}`} onClick={() => setPlaying((p) => !p)} aria-label={playing ? 'Pause' : 'Play'}>
          {playing ? <span className="pause"><i /><i /></span> : <span className="tri" />}
        </button>
        <div className="p-mid">
          <div className="p-title">Meditations, Book II <span>· Marcus Aurelius</span></div>
          <div className="wave">{Array.from({ length: 48 }).map((_, k) => (
            <i key={k} className={k < (live + 1) * 8 ? 'done' : ''} style={{ height: `${6 + ((k * 7) % 16)}px` }} />
          ))}</div>
        </div>
        <div className="p-right"><span className="speed">1.0x</span><span className="time">12:04</span></div>
      </footer>
    </div>
  );
}

const CSS = `
.rap{--cream:#ffedd7;--ink:#100904;--gold:#ffd75e;--green:#56702f;background:radial-gradient(130% 80% at 78% -8%,#1c1409 0%,#140d07 48%,#0b0603 100%);color:var(--cream);font-family:'Archivo',system-ui,sans-serif;min-height:100vh;display:flex;flex-direction:column;}
.rap *{box-sizing:border-box;}

.rap .bar{position:sticky;top:0;z-index:20;display:flex;align-items:center;justify-content:space-between;gap:18px;padding:14px clamp(16px,4vw,40px);background:rgba(13,15,10,.72);backdrop-filter:blur(8px);border-bottom:1px solid rgba(255,237,215,.1);}
.rap .brand{display:flex;align-items:center;gap:8px;font-weight:700;font-size:19px;}
.rap .brand i{color:var(--gold);font-style:normal;margin-left:-3px;font-size:21px;}
.rap .bar-nav{display:flex;gap:22px;font-size:14px;font-weight:600;color:rgba(255,237,215,.6);}
.rap .bar-nav .on{color:var(--cream);}
.rap .bar-nav span{cursor:default;}
@media(max-width:700px){.rap .bar-nav{display:none;}}
.rap .streak{font-family:'Instrument Serif',serif;font-style:italic;font-size:16px;color:var(--gold);}

.rap .stage{flex:1;width:100%;max-width:1160px;margin:0 auto;padding:clamp(28px,5vw,56px) clamp(16px,4vw,40px) 140px;display:grid;grid-template-columns:1fr 340px;gap:clamp(28px,4vw,56px);align-items:start;}
@media(max-width:900px){.rap .stage{grid-template-columns:1fr;}}

.rap .reader-head{margin-bottom:26px;}
.rap .rh-title{font-family:'Instrument Serif',serif;font-size:clamp(30px,5vw,46px);line-height:1;}
.rap .rh-meta{font-size:13px;color:rgba(255,237,215,.55);margin-top:8px;}
.rap .passage{font-family:'Instrument Serif',serif;font-size:clamp(22px,2.6vw,30px);line-height:1.85;color:rgba(255,237,215,.46);max-width:34ch;}
.rap .pl{transition:color .4s;border-radius:4px;}
.rap .pl.said{color:rgba(255,237,215,.8);}
.rap .pl.live{color:#231a06;background:rgba(255,215,94,.92);padding:2px 6px;box-decoration-break:clone;-webkit-box-decoration-break:clone;}
.rap .explain{display:block;font-family:'Archivo',sans-serif;font-size:15px;line-height:1.55;color:rgba(255,237,215,.9);background:rgba(16,9,4,.6);border:1px solid rgba(255,237,215,.14);border-left:2px solid rgba(188,211,142,.6);border-radius:12px;padding:14px 16px;margin:16px 0;max-width:460px;box-shadow:0 24px 50px -30px rgba(0,0,0,.8);}
.rap .explain-tag{display:block;font-family:'Instrument Serif',serif;font-style:italic;font-size:14px;color:#cfe3b0;margin-bottom:6px;}

.rap .rail{display:flex;flex-direction:column;gap:18px;position:sticky;top:88px;}
@media(max-width:900px){.rap .rail{position:static;}}
.rap .panel{background:rgba(16,9,4,.5);border:1px solid rgba(255,237,215,.12);border-radius:18px;padding:20px;box-shadow:0 30px 60px -36px rgba(0,0,0,.8);}
.rap .panel-k{font-family:'Instrument Serif',serif;font-style:italic;font-size:17px;color:var(--gold);margin-bottom:12px;}
.rap .q{font-weight:700;font-size:15px;line-height:1.4;margin-bottom:12px;}
.rap .opts{display:flex;flex-direction:column;gap:8px;}
.rap .opt{border:1px solid rgba(255,237,215,.16);border-radius:10px;padding:10px 13px;font-size:14px;color:rgba(255,237,215,.82);}
.rap .opt.pick{border-color:var(--gold);background:rgba(255,215,94,.12);color:var(--cream);}
.rap .coach{font-family:'Instrument Serif',serif;font-size:15px;line-height:1.5;color:#cfe3b0;border-left:2px solid rgba(188,211,142,.5);padding-left:12px;margin-top:14px;}
.rap .note{padding:11px 0;border-top:1px solid rgba(255,237,215,.08);}
.rap .note:first-of-type{border-top:none;padding-top:2px;}
.rap .note-q{font-family:'Instrument Serif',serif;font-size:15px;line-height:1.4;color:var(--cream);}
.rap .note-s{font-size:12px;color:rgba(255,237,215,.5);margin-top:3px;}

.rap .player{position:fixed;left:0;right:0;bottom:0;z-index:30;display:flex;align-items:center;gap:clamp(14px,3vw,26px);padding:14px clamp(16px,4vw,40px);background:rgba(11,8,4,.86);backdrop-filter:blur(12px);border-top:1px solid rgba(255,237,215,.12);}
.rap .play{flex:0 0 auto;width:48px;height:48px;border-radius:50%;background:var(--gold);border:none;cursor:pointer;display:flex;align-items:center;justify-content:center;}
.rap .tri{width:0;height:0;border-left:14px solid #231a06;border-top:9px solid transparent;border-bottom:9px solid transparent;margin-left:3px;}
.rap .pause{display:flex;gap:4px;}
.rap .pause i{width:4px;height:16px;background:#231a06;border-radius:1px;display:block;}
.rap .p-mid{flex:1;min-width:0;}
.rap .p-title{font-size:13px;font-weight:600;color:rgba(255,237,215,.9);margin-bottom:7px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;}
.rap .p-title span{color:rgba(255,237,215,.5);font-weight:500;}
.rap .wave{display:flex;align-items:center;gap:2px;height:24px;overflow:hidden;}
.rap .wave i{flex:0 0 auto;width:3px;border-radius:2px;background:rgba(255,237,215,.22);}
.rap .wave i.done{background:rgba(255,215,94,.85);}
.rap .p-right{flex:0 0 auto;display:flex;align-items:center;gap:14px;}
.rap .speed{font-size:13px;font-weight:700;color:rgba(255,237,215,.7);}
.rap .time{font-size:13px;color:rgba(255,237,215,.5);}
@media(max-width:560px){.rap .p-right .speed{display:none;}}
`;

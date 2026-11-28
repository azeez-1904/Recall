// Recall — ORYZO-style landing (new design, served at /new).
// Self-contained: photoreal desk plate hero with live animated type, then
// scroll-revealed story panels. Fonts and colors are scoped to this page so it
// never touches the existing app theme.
import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, useScroll, useTransform } from 'framer-motion';

const MEDIA = 'https://media.base44.com/images/public/6af76dfc7c404ff2c100c477';
const IMG = {
  heroPlate: `${MEDIA}/24f2b686e7a90bc4294e37a77aca7857_neo-hero-plate.jpg`,
  library: `${MEDIA}/ada41f180b8ae00cb9a2e1f400523406_neo-library.jpg`,
  readalong: `${MEDIA}/aa8a6db825d74d36ba6f3765aa99cec5_neo-readalong.jpg`,
  unpack: `${MEDIA}/2da8f51ac65464e4ab6973134373f5ed_neo-unpack.jpg`,
  recall: `${MEDIA}/3223cb2f9cad6be1c676ff8016b57e28_neo-recall.jpg`,
  notebook: `${MEDIA}/440f36f47ee4f8371a5a5f8c9648428f_neo-notebook.jpg`,
  focus: `${MEDIA}/116d0e4044d7dbea43ca4bd1653c18b9_neo-focus.jpg`,
  closing: `${MEDIA}/9bccc0593dc5a42f8a84489d9628c97b_neo-closing.jpg`,
};

const CREAM = '#ffedd7';
const INK = '#100904';
const GOLD = '#ffd75e';
const GREEN = '#56702f';

function RecallMark({ size = 30 }) {
  return (
    <svg viewBox="0 0 256 256" width={size} height={size} role="img" aria-label="Recall">
      <g transform="translate(14,0)">
        <path fill={GREEN} d="M128,28 A100,100 0 0 0 128,228 A50,50 0 0 0 128,128 A50,50 0 0 1 128,28 Z" />
        <path fill={GOLD} d="M128,56 A72,72 0 0 1 198.2,144 A78,78 0 0 0 128,100 A22,22 0 0 1 106,78 A22,22 0 0 1 128,56 Z" />
      </g>
    </svg>
  );
}

const NAV = [
  ['The Library', '#library'],
  ['Read Along', '#readalong'],
  ['Thinkers', '#recall'],
  ['The Practice', '#focus'],
];

// one scroll-revealed story panel built from a baked render
function Panel({ img, index, label, kicker, title, body, align = 'left' }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], ['-6%', '6%']);
  const textAlign = align === 'right' ? 'items-end text-right' : 'items-start text-left';
  return (
    <section
      ref={ref}
      id={label.toLowerCase().replace(/[^a-z]+/g, '')}
      className="neo-panel"
    >
      <motion.div className="neo-panel-bg" style={{ y, backgroundImage: `url(${img})` }} />
      <div className="neo-panel-scrim" />
      <div className={`neo-panel-inner ${textAlign}`}>
        <motion.div
          initial={{ opacity: 0, y: 26 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-15%' }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className={`flex flex-col gap-4 max-w-[560px] ${align === 'right' ? 'items-end' : 'items-start'}`}
        >
          <span className="neo-mono">{`0${index} / 06`} &nbsp;·&nbsp; {kicker}</span>
          <h2 className="neo-display" style={{ fontSize: 'clamp(38px,6vw,78px)', lineHeight: 0.98 }}>
            {title}
          </h2>
          <p className="neo-body">{body}</p>
        </motion.div>
      </div>
      <span className="neo-page-num">{`P. 0${index}0`}</span>
    </section>
  );
}

export default function NeoLanding() {
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ['start start', 'end start'] });
  const plateY = useTransform(scrollYProgress, [0, 1], ['0%', '14%']);
  const plateScale = useTransform(scrollYProgress, [0, 1], [1.02, 1.12]);
  const heroFade = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  // load display fonts once
  useEffect(() => {
    const id = 'neo-fonts';
    if (document.getElementById(id)) return;
    const l = document.createElement('link');
    l.id = id;
    l.rel = 'stylesheet';
    l.href =
      'https://fonts.googleapis.com/css2?family=Archivo:wght@500;600;700;800;900&family=Instrument+Serif:ital@0;1&family=JetBrains+Mono:wght@400;500&display=swap';
    document.head.appendChild(l);
  }, []);

  // subtle mouse parallax on the hero plate
  const parallaxRef = useRef(null);
  useEffect(() => {
    const el = parallaxRef.current;
    if (!el) return;
    const onMove = (e) => {
      const dx = (e.clientX / window.innerWidth - 0.5) * 14;
      const dy = (e.clientY / window.innerHeight - 0.5) * 14;
      el.style.transform = `translate3d(${-dx}px, ${-dy}px, 0)`;
    };
    if (window.matchMedia('(pointer:fine)').matches) window.addEventListener('mousemove', onMove);
    return () => window.removeEventListener('mousemove', onMove);
  }, []);

  const rise = {
    initial: { opacity: 0, y: '110%' },
    animate: { opacity: 1, y: '0%' },
  };

  return (
    <div className="neo-root">
      <style>{neoCss}</style>

      {/* top nav */}
      <header className="neo-nav">
        <Link to="/welcome" className="neo-brand">
          <RecallMark size={30} />
          <span>Recall</span>
          <span className="neo-brand-dot">.</span>
        </Link>
        <nav className="neo-nav-links">
          {NAV.map(([label, href]) => (
            <a key={label} href={href}>{label}</a>
          ))}
        </nav>
        <Link to="/welcome" className="neo-nav-cta">Listen free</Link>
      </header>

      {/* hero */}
      <section ref={heroRef} className="neo-hero">
        <motion.div className="neo-hero-plateWrap" style={{ y: plateY, scale: plateScale }}>
          <div ref={parallaxRef} className="neo-hero-plate" style={{ backgroundImage: `url(${IMG.heroPlate})` }} />
        </motion.div>
        <div className="neo-hero-scrim" />

        <motion.div className="neo-hero-content" style={{ opacity: heroFade }}>
          <motion.span
            className="neo-mono neo-hero-eyebrow"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15, duration: 0.6 }}
          >
            01 / 06 &nbsp;·&nbsp; PUBLIC-DOMAIN CLASSICS, READ ALOUD
          </motion.span>

          <h1 className="neo-wordmark" aria-label="Recall">
            {'Recall'.split('').map((ch, i) => (
              <span key={i} className="neo-wordmark-mask">
                <motion.span
                  className="neo-wordmark-ch"
                  initial={rise.initial}
                  animate={rise.animate}
                  transition={{ delay: 0.3 + i * 0.06, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                >
                  {ch}
                </motion.span>
              </span>
            ))}
            <motion.span
              className="neo-wordmark-dot"
              initial={{ opacity: 0, scale: 0.4 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.8, duration: 0.5 }}
            >
              .
            </motion.span>
          </h1>

          <motion.p
            className="neo-hero-tag"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9, duration: 0.7 }}
          >
            Every great book, read aloud and explained line by line. Sit with Marcus
            Aurelius, Plato and Nietzsche the way you would with a patient teacher.
          </motion.p>

          <motion.div
            className="neo-hero-cta"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.05, duration: 0.7 }}
          >
            <Link to="/welcome" className="neo-btn-gold">Start listening</Link>
            <a href="#library" className="neo-btn-ghost">Browse the library</a>
          </motion.div>

          <motion.div
            className="neo-glass"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.2, duration: 0.7 }}
          >
            <div className="neo-glass-big">Free to listen. Every page explained.</div>
            <div className="neo-glass-sub">No sign-up wall · 11 classics and growing</div>
          </motion.div>
        </motion.div>

        {/* vertical tab */}
        <div className="neo-tab">LISTEN FREE ◆</div>

        {/* scroll cue */}
        <motion.div
          className="neo-scroll-cue"
          animate={{ y: [0, 8, 0], opacity: [0.5, 1, 0.5] }}
          transition={{ repeat: Infinity, duration: 2 }}
        >
          <span className="neo-mono">SCROLL</span>
          <span className="neo-scroll-line" />
        </motion.div>

        <span className="neo-page-num neo-page-num--hero">P. 001</span>
      </section>

      {/* story panels */}
      <Panel
        img={IMG.library} index={2} label="library" kicker="THE LIBRARY"
        title={<>A shelf of<br />the greats.</>}
        body="Eleven public-domain classics to start, each one scanned, narrated and ready. Marcus Aurelius, Plato, Seneca, Mill, more arriving every week."
      />
      <Panel
        img={IMG.readalong} index={3} label="readalong" kicker="READ ALONG" align="right"
        title={<>Not just an<br />audiobook.</>}
        body="The words light up as they are read. Follow every line, tap any sentence, and never lose your place in the page."
      />
      <Panel
        img={IMG.unpack} index={4} label="unpack" kicker="UNPACK"
        title={<>Every line,<br />explained.</>}
        body="Stuck on a dense passage? Recall unpacks it in plain language, right where you are reading, so the hard parts finally open up."
      />
      <Panel
        img={IMG.recall} index={5} label="recall" kicker="RECALL QUESTIONS" align="right"
        title={<>Make it<br />stick.</>}
        body="After each part, a few questions check what you actually took in, with a coach that nudges rather than grades."
      />
      <Panel
        img={IMG.notebook} index={6} label="notebook" kicker="YOUR NOTEBOOK"
        title={<>Keep every<br />line you love.</>}
        body="Highlights and notes gather in one quiet notebook you can return to, share, or carry into the next book."
      />

      {/* closing */}
      <ClosingPanel />

      <footer className="neo-footer">
        <div className="neo-footer-brand"><RecallMark size={22} /> <span>Recall</span></div>
        <span className="neo-mono">PUBLIC-DOMAIN CLASSICS · READ ALOUD · FREE</span>
      </footer>
    </div>
  );
}

function ClosingPanel() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], ['-8%', '8%']);
  return (
    <section ref={ref} id="focus" className="neo-panel neo-closing">
      <motion.div className="neo-panel-bg" style={{ y, backgroundImage: `url(${IMG.closing})` }} />
      <div className="neo-panel-scrim neo-closing-scrim" />
      <motion.div
        className="neo-closing-inner"
        initial={{ opacity: 0, y: 26 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-15%' }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      >
        <span className="neo-mono">06 / 06 &nbsp;·&nbsp; START TONIGHT</span>
        <h2 className="neo-display" style={{ fontSize: 'clamp(44px,8vw,110px)', lineHeight: 0.95 }}>
          Read something<br />that lasts.
        </h2>
        <p className="neo-body" style={{ maxWidth: 520, margin: '0 auto' }}>
          Free to start, nothing to install. Open a classic and let it read to you.
        </p>
        <Link to="/welcome" className="neo-btn-gold neo-btn-lg">Open Recall free</Link>
      </motion.div>
    </section>
  );
}

const neoCss = `
.neo-root{background:${INK};color:${CREAM};font-family:'Archivo',system-ui,sans-serif;overflow-x:hidden;position:relative;}
.neo-root *{box-sizing:border-box;}
.neo-display{font-family:'Archivo',sans-serif;font-weight:800;font-stretch:125%;letter-spacing:-0.02em;color:${CREAM};margin:0;}
.neo-mono{font-family:'JetBrains Mono',monospace;font-size:11px;letter-spacing:0.22em;text-transform:uppercase;color:rgba(255,237,215,0.62);}
.neo-body{font-family:'Archivo',sans-serif;font-weight:500;font-size:clamp(15px,1.5vw,18px);line-height:1.55;color:rgba(255,237,215,0.86);margin:0;}

/* nav */
.neo-nav{position:fixed;top:0;left:0;right:0;z-index:50;display:flex;align-items:center;justify-content:space-between;padding:18px clamp(20px,4vw,52px);mix-blend-mode:normal;}
.neo-brand{display:flex;align-items:center;gap:9px;font-weight:700;font-size:20px;color:${CREAM};text-decoration:none;}
.neo-brand-dot{color:${GOLD};margin-left:-4px;font-size:22px;}
.neo-nav-links{display:flex;gap:26px;}
.neo-nav-links a{font-size:13px;font-weight:600;color:rgba(255,237,215,0.8);text-decoration:none;transition:color .2s;}
.neo-nav-links a:hover{color:${CREAM};}
.neo-nav-cta{font-size:13px;font-weight:700;color:${INK};background:${GOLD};padding:9px 18px;border-radius:999px;text-decoration:none;transition:transform .2s;}
.neo-nav-cta:hover{transform:translateY(-1px);}
@media(max-width:820px){.neo-nav-links{display:none;}}

/* hero */
.neo-hero{position:relative;height:100vh;min-height:620px;overflow:hidden;}
.neo-hero-plateWrap{position:absolute;inset:-4% -4% -4% -4%;will-change:transform;}
.neo-hero-plate{position:absolute;inset:-14px;background-size:cover;background-position:center;will-change:transform;transition:transform .12s ease-out;}
.neo-hero-scrim{position:absolute;inset:0;background:linear-gradient(90deg,rgba(16,9,4,0.72) 0%,rgba(16,9,4,0.34) 34%,rgba(16,9,4,0.05) 60%,rgba(16,9,4,0.28) 100%),linear-gradient(0deg,rgba(16,9,4,0.6) 0%,rgba(16,9,4,0) 40%);}
.neo-hero-content{position:absolute;left:clamp(20px,4vw,56px);bottom:clamp(40px,7vh,74px);max-width:min(640px,86vw);display:flex;flex-direction:column;gap:14px;z-index:10;}
.neo-hero-eyebrow{color:rgba(255,237,215,0.8);}
.neo-wordmark{display:flex;align-items:flex-end;margin:2px 0 0;line-height:0.8;}
.neo-wordmark-mask{display:inline-block;overflow:hidden;}
.neo-wordmark-ch{display:inline-block;font-family:'Archivo',sans-serif;font-weight:900;font-stretch:125%;font-size:clamp(66px,13vw,168px);letter-spacing:-0.03em;color:${CREAM};}
.neo-wordmark-dot{font-family:'Archivo',sans-serif;font-weight:900;font-size:clamp(66px,13vw,168px);color:${GOLD};display:inline-block;}
.neo-hero-tag{font-family:'Archivo',sans-serif;font-weight:500;font-size:clamp(15px,1.7vw,19px);line-height:1.5;color:rgba(255,237,215,0.9);max-width:480px;margin:4px 0 0;}
.neo-hero-cta{display:flex;gap:12px;margin-top:8px;flex-wrap:wrap;}
.neo-btn-gold{background:${GOLD};color:${INK};font-weight:700;font-size:15px;padding:13px 26px;border-radius:999px;text-decoration:none;transition:transform .2s,box-shadow .2s;box-shadow:0 10px 30px -12px rgba(255,215,94,0.6);}
.neo-btn-gold:hover{transform:translateY(-2px);box-shadow:0 16px 36px -12px rgba(255,215,94,0.7);}
.neo-btn-lg{padding:16px 34px;font-size:17px;margin-top:6px;display:inline-block;}
.neo-btn-ghost{border:1px solid rgba(255,237,215,0.4);color:${CREAM};font-weight:600;font-size:15px;padding:13px 24px;border-radius:999px;text-decoration:none;transition:border-color .2s,background .2s;}
.neo-btn-ghost:hover{border-color:${CREAM};background:rgba(255,237,215,0.08);}
.neo-glass{margin-top:18px;padding:16px 20px;border-radius:16px;background:rgba(16,9,4,0.34);backdrop-filter:blur(10px);border:1px solid rgba(255,237,215,0.14);max-width:360px;}
.neo-glass-big{font-weight:700;font-size:16px;color:${CREAM};}
.neo-glass-sub{font-size:13px;color:rgba(255,237,215,0.66);margin-top:3px;}
.neo-tab{position:absolute;right:16px;top:50%;transform:translateY(-50%) rotate(180deg);writing-mode:vertical-rl;font-family:'JetBrains Mono',monospace;font-size:11px;letter-spacing:0.3em;color:rgba(255,237,215,0.6);z-index:10;}
.neo-scroll-cue{position:absolute;left:50%;bottom:26px;transform:translateX(-50%);display:flex;flex-direction:column;align-items:center;gap:8px;z-index:10;}
.neo-scroll-line{width:1px;height:34px;background:linear-gradient(${CREAM},transparent);}
.neo-page-num{position:absolute;right:clamp(16px,3vw,40px);bottom:20px;font-family:'JetBrains Mono',monospace;font-size:11px;letter-spacing:0.2em;color:rgba(255,237,215,0.5);z-index:10;}
.neo-page-num--hero{bottom:20px;}

/* panels */
.neo-panel{position:relative;height:100vh;min-height:600px;overflow:hidden;display:flex;align-items:center;}
.neo-panel-bg{position:absolute;inset:-7% 0;background-size:cover;background-position:center;will-change:transform;}
.neo-panel-scrim{position:absolute;inset:0;background:linear-gradient(90deg,rgba(16,9,4,0.6) 0%,rgba(16,9,4,0.15) 45%,rgba(16,9,4,0) 70%);}
.neo-panel-inner{position:relative;z-index:5;width:100%;max-width:1280px;margin:0 auto;padding:0 clamp(20px,5vw,64px);display:flex;flex-direction:column;}
.neo-panel-inner.items-end{align-items:flex-end;}
.neo-page-num{pointer-events:none;}

/* closing */
.neo-closing{text-align:center;}
.neo-closing-scrim{background:radial-gradient(circle at 50% 46%,rgba(16,9,4,0.25),rgba(16,9,4,0.72));}
.neo-closing-inner{position:relative;z-index:5;width:100%;max-width:820px;margin:0 auto;padding:0 24px;display:flex;flex-direction:column;align-items:center;gap:18px;}

/* footer */
.neo-footer{display:flex;align-items:center;justify-content:space-between;gap:16px;padding:26px clamp(20px,4vw,52px);background:${INK};flex-wrap:wrap;}
.neo-footer-brand{display:flex;align-items:center;gap:8px;font-weight:700;}
`;

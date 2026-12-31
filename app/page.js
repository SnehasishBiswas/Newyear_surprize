"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Gift, Heart, Mail, Music2, Music4, Sparkles, Stars, ChevronDown } from "lucide-react";

// PERSONALIZE THESE VALUES
const sender = "Snehasish Biswas";
const recipient = "Diptisha(my dudu)";
const letter = `As another beautiful year begins, I want you to know something.\n\nYou are one of the most precious parts of my life. Thank you for every smile, every conversation and every memory.\n\nMay 2027 bring you happiness that never ends, success beyond your imagination, good health and beautiful surprises.\n\nNo matter how many days pass, I hope we keep creating memories that make our hearts smile.\n\nYou deserve the very best this world has to offer.\n\nHappy New Year 2027. ❤️`;

const wishes = [
  { icon: "🌸", title: "Beautiful moments", text: "May ordinary days turn into extraordinary memories." },
  { icon: "🌟", title: "Dreams come true", text: "May courage and opportunity take you everywhere you dream of." },
  { icon: "💖", title: "Endless love", text: "May you always feel valued, supported and deeply loved." },
];

export default function Home() {
  const [entered, setEntered] = useState(false);
  const [giftOpen, setGiftOpen] = useState(false);
  const [letterOpen, setLetterOpen] = useState(false);
  const [typed, setTyped] = useState("");
  const [musicOn, setMusicOn] = useState(false);
  const [time, setTime] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0, arrived: false });
  const audioRef = useRef(null);

  useEffect(() => {
    const tick = () => {
      const target = new Date("2027-01-01T00:00:00+05:30").getTime();
      const remaining = Math.max(0, target - Date.now());
      setTime({
        days: Math.floor(remaining / 86400000),
        hours: Math.floor(remaining / 3600000) % 24,
        minutes: Math.floor(remaining / 60000) % 60,
        seconds: Math.floor(remaining / 1000) % 60,
        arrived: remaining === 0,
      });
    };
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    if (!letterOpen) return;
    let i = 0;
    const id = setInterval(() => {
      i += 1;
      setTyped(letter.slice(0, i));
      if (i >= letter.length) clearInterval(id);
    }, 22);
    return () => clearInterval(id);
  }, [letterOpen]);

  async function toggleMusic() {
    if (!audioRef.current) return;
    if (musicOn) {
      audioRef.current.pause();
      setMusicOn(false);
    } else {
      try {
        await audioRef.current.play();
        setMusicOn(true);
      } catch {
        alert("Add your music file as public/music.mp3, then try again.");
      }
    }
  }

  const particles = Array.from({ length: 55 }, (_, i) => ({
    id: i,
    left: `${(i * 37) % 100}%`,
    delay: `${(i % 13) * -0.8}s`,
    duration: `${8 + (i % 8)}s`,
    symbol: i % 3 === 0 ? "✦" : i % 3 === 1 ? "♡" : "·",
  }));

  return (
    <main className="universe">
      <audio ref={audioRef} src="/music.mp3" loop preload="none" />
      <div className="ambient ambientOne" /><div className="ambient ambientTwo" />
      <div className="particles" aria-hidden="true">
        {particles.map(p => <span key={p.id} style={{ left: p.left, animationDelay: p.delay, animationDuration: p.duration }}>{p.symbol}</span>)}
      </div>
      <header className="topbar">
        <div className="brand"><Stars size={17} /> OUR LITTLE UNIVERSE</div>
        <button className="musicButton" onClick={toggleMusic} aria-label="Toggle background music">
          {musicOn ? <Music4 size={17} /> : <Music2 size={17} />}{musicOn ? " MUSIC ON" : " PLAY MUSIC"}
        </button>
      </header>

      <AnimatePresence mode="wait">
        {!entered ? (
          <motion.section className="intro" key="intro" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0, scale: 1.08, filter: "blur(12px)" }} transition={{ duration: 0.9 }}>
            <motion.div className="orbit" animate={{ rotate: 360 }} transition={{ duration: 45, repeat: Infinity, ease: "linear" }}>✧</motion.div>
            <motion.div className="introIcon" animate={{ scale: [1, 1.13, 1], rotate: [0, -5, 5, 0] }} transition={{ duration: 2.5, repeat: Infinity }}>💝</motion.div>
            <p className="eyebrow">A SPECIAL MOMENT IS WAITING</p>
            <motion.h1 initial={{ y: 25, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.35 }}>Something magical<br /><em>is coming...</em></motion.h1>
            <p className="muted introText">I created a little universe just for you.</p>
            <motion.button className="goldButton" whileHover={{ scale: 1.06, y: -3 }} whileTap={{ scale: .96 }} onClick={() => setEntered(true)}>ENTER YOUR SURPRISE <Sparkles size={17} /></motion.button>
            <span className="introFoot">MADE WITH LOVE · 2027</span>
          </motion.section>
        ) : (
          <motion.div key="experience" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1 }}>
            <section className="hero">
              <motion.div className="pill" initial={{ y: 15, opacity: 0 }} animate={{ y: 0, opacity: 1 }}>✧ A NEW CHAPTER BEGINS ✧</motion.div>
              <p className="toLabel">To my wonderful</p>
              <motion.h1 className="recipient" initial={{ opacity: 0, scale: .8 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: .9 }}>{recipient} <motion.span animate={{ scale: [1, 1.25, 1] }} transition={{ duration: 1.5, repeat: Infinity }}>♥</motion.span></motion.h1>
              <p className="heroText">A year of new dreams, endless happiness and beautiful memories is waiting for you.</p>
              <motion.div className="year" initial={{ opacity: 0, y: 35 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .3 }}><span>20</span><em>27</em></motion.div>
              <p className="yearCaption">A YEAR FULL OF POSSIBILITIES</p>
              <p className="countLabel">{time.arrived ? "THE NEW YEAR IS HERE!" : "COUNTING DOWN TO MAGIC"}</p>
              <div className="countdown">
                {[["DAYS", time.days], ["HOURS", time.hours], ["MINUTES", time.minutes], ["SECONDS", time.seconds]].map(([label, value]) => (
                  <motion.div className="countBox" key={label} whileHover={{ y: -5, scale: 1.05 }}><AnimatePresence mode="popLayout"><motion.strong key={value} initial={{ y: -12, opacity: 0, rotateX: -70 }} animate={{ y: 0, opacity: 1, rotateX: 0 }} exit={{ y: 12, opacity: 0 }} transition={{ duration: .2 }}>{String(value).padStart(2, "0")}</motion.strong></AnimatePresence><small>{label}</small></motion.div>
                ))}
              </div>
              <motion.button className="goldButton unlock" whileHover={{ scale: 1.06 }} whileTap={{ scale: .95 }} onClick={() => setGiftOpen(true)}><Gift size={18} /> UNLOCK YOUR GIFT</motion.button>
              <motion.div className="scrollHint" animate={{ y: [0, 7, 0] }} transition={{ duration: 1.5, repeat: Infinity }}>SCROLL TO EXPLORE <ChevronDown size={15} /></motion.div>
            </section>

            <section className="giftSection">
              <p className="eyebrow">A LITTLE SOMETHING FOR YOU</p><h2>Open your magical gift</h2><p className="muted">There is a little happiness waiting inside.</p>
              <motion.button className={`gift ${giftOpen ? "giftOpened" : ""}`} onClick={() => setGiftOpen(v => !v)} whileHover={{ scale: 1.06 }} whileTap={{ scale: .95 }} aria-label="Open or close the gift">
                <motion.div className="giftLid" animate={giftOpen ? { y: -75, x: -27, rotate: -28 } : { y: 0, x: 0, rotate: 0 }} transition={{ type: "spring", stiffness: 130 }} />
                <div className="giftBody"><i /><span>🎁</span></div>
                <motion.span className="giftSparkle" animate={giftOpen ? { opacity: [0, 1, 0], scale: [0.5, 1.8, .7], rotate: 90 } : { opacity: 0 }} transition={{ duration: 1.3, repeat: giftOpen ? Infinity : 0 }}>✨</motion.span>
              </motion.button>
              <AnimatePresence>{giftOpen && <motion.div className="giftMessage" initial={{ opacity: 0, y: 25, scale: .85 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, scale: .9 }}><div className="bigHeart">💖</div><h3>You are my favourite blessing!</h3><p>May 2027 give you a thousand reasons to smile. You deserve every bit of happiness.</p></motion.div>}</AnimatePresence>
            </section>

            <section className="wishesSection">
              <p className="eyebrow">MY WISHES FOR YOU</p><h2>Four wishes. Infinite love.</h2>
              <div className="wishGrid">{wishes.map((w, i) => <motion.article className="wishCard" key={w.title} initial={{ opacity: 0, y: 45 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .25 }} transition={{ delay: i * .15, duration: .65 }} whileHover={{ y: -9, rotate: .5 }}><div>{w.icon}</div><h3>{w.title}</h3><p>{w.text}</p></motion.article>)}</div>
            </section>

            <section className="letterSection"><motion.div className="letterCard" initial={{ opacity: 0, y: 45 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: .8 }}>
              <div className="letterIcon">💌</div><p className="eyebrow">WORDS FROM MY HEART</p><h2>A letter just for you</h2><p className="muted">Some feelings deserve more than an ordinary greeting.</p>
              {!letterOpen ? <button className="goldButton letterButton" onClick={() => setLetterOpen(true)}><Mail size={17} /> OPEN MY LETTER</button> : <div className="typedLetter">{typed}{typed.length < letter.length && <span className="cursor">|</span>}{typed.length === letter.length && <p className="signature">Forever with love,<br /><strong>{sender} ❤️</strong></p>}</div>}
            </motion.div></section>

            <section className="finalSection"><motion.div className="finalIcon" animate={{ rotate: [0, 8, -8, 0], scale: [1, 1.12, 1] }} transition={{ duration: 2.5, repeat: Infinity }}>🎆</motion.div><p className="eyebrow">ONE LAST THING</p><h2>May your 2027 be as wonderful as you are.</h2><div className="finalWishes">{["May your smile never fade.", "May your dreams become reality.", "May happiness find you everywhere.", "May love surround you every day."].map((w, i) => <motion.p key={w} initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: i * .2 }}>✦ {w}</motion.p>)}</div><div className="finalYear">HAPPY NEW YEAR 2027</div><p className="finalLove">You are loved. Always. ❤️</p></section>
          </motion.div>
        )}
      </AnimatePresence>
      <footer className="footer"><Heart size={14} fill="currentColor" /> MADE WITH LOVE BY {sender}<span>✦ 2027 ✦</span></footer>
    </main>
  );
}

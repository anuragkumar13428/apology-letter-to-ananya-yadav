"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowDown, ArrowRight, Flower2, Heart, Mail, Music2, Pause, Smile, Sparkles, X, BookHeart } from "lucide-react";
import { Bouquet, FloatingHearts, LetterArt } from "./illustrations";

function Reveal({ children, className = "" }: { children: ReactNode; className?: string }) {
  const reduced = useReducedMotion();
  return <motion.div className={className} initial={reduced ? false : { opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .15 }} transition={{ duration: .65, ease: "easeOut" }}>{children}</motion.div>;
}

function SectionLabel({ children }: { children: ReactNode }) {
  return <div className="section-label"><span/> {children} <span/></div>;
}

function PortraitFrame({ variant }: { variant: "hero" | "memory" }) {
  return <figure className={`portrait-frame portrait-frame--${variant}`}>
    <div className="portrait-image">
      <Image src="/ananya-portrait.webp" alt="Ananya in a white dress in front of an ornate tiled doorway" fill
        sizes={variant === "hero" ? "(max-width: 620px) 205px, 270px" : "(max-width: 620px) 220px, 280px"}
        priority={variant === "hero"}/>
    </div>
    <figcaption>{variant === "hero" ? "For Ananya" : "A little keepsake"}</figcaption>
  </figure>;
}

function useGentleMusic() {
  const [playing, setPlaying] = useState(false);
  const audio = useRef<AudioContext | null>(null);
  const timer = useRef<ReturnType<typeof setInterval> | null>(null);
  const master = useRef<GainNode | null>(null);
  const step = useRef(0);
  function stop() {
    if (timer.current) clearInterval(timer.current);
    timer.current = null;
    if (audio.current) void audio.current.close();
    audio.current = null;
    master.current = null;
    setPlaying(false);
  }
  async function toggle() {
    if (audio.current) { stop(); return; }
    try {
      const ctx = new AudioContext();
      audio.current = ctx;
      await ctx.resume();
      const gain = ctx.createGain();
      gain.gain.value = .12;
      gain.connect(ctx.destination);
      master.current = gain;
      const notes = [261.63, 329.63, 392, 329.63, 220, 261.63, 329.63, 392, 293.66, 349.23, 440, 349.23, 196, 246.94, 293.66, 392];
      const play = () => {
        if (ctx.state === "closed") return;
        const t = ctx.currentTime;
        const osc = ctx.createOscillator();
        const env = ctx.createGain();
        osc.type = "sine";
        osc.frequency.value = notes[step.current++ % notes.length];
        env.gain.setValueAtTime(.001, t);
        env.gain.exponentialRampToValueAtTime(.65, t + .08);
        env.gain.exponentialRampToValueAtTime(.001, t + 1.7);
        osc.connect(env); env.connect(gain);
        osc.start(t); osc.stop(t + 1.75);
        osc.onended = () => { osc.disconnect(); env.disconnect(); };
      };
      play();
      timer.current = setInterval(play, 850);
      setPlaying(true);
    } catch { stop(); }
  }
  useEffect(() => () => {
    if (timer.current) clearInterval(timer.current);
    if (audio.current) void audio.current.close();
  }, []);
  return { playing, toggle };
}

function HeroSection() {
  const reduced = useReducedMotion();
  return <section className="hero" aria-labelledby="hero-title">
    <div className="hero-inner">
      <motion.div className="hero-copy" initial={reduced ? false : { opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .75 }}>
        <div className="eyebrow"><span className="eyebrow-dot"/> A NOTE FOR ANANYA</div>
        <h1 id="hero-title">Hey Ananya<span className="ellipsis">...</span> <span className="hero-heart" aria-hidden="true">♥</span></h1>
        <h2>I have something important to tell you.</h2>
        <p>Sometimes, a few careless words can hurt someone who never deserved them. This little corner of the internet is just for you.</p>
        <a className="primary-button" href="#letter"><Mail size={19} strokeWidth={1.8}/> Open My Little Message <ArrowDown size={17}/></a>
      </motion.div>
      <div className="hero-visual">
        <div className="art-halo"/>
        <PortraitFrame variant="hero"/>
        <Bouquet className="hero-bouquet"/>
        <LetterArt className="hero-mini-letter"/>
        <span className="art-caption">A little letter, just for you</span>
      </div>
    </div>
    <a href="#letter" className="scroll-cue"><span>↓</span> SCROLL TO READ</a>
  </section>;
}

function ApologyLetter() {
  const reduced = useReducedMotion();
  return <section id="letter" className="section letter-section">
    <Reveal><SectionLabel>01 · THE LETTER</SectionLabel><h2>First of all, I&apos;m Sorry.</h2></Reveal>
    <Reveal className="letter-card">
      <div className="letter-stamp" aria-hidden="true"><Heart size={21} fill="currentColor"/></div>
      <motion.p className="salutation" initial={false} whileInView={reduced ? {} : { clipPath: ["inset(0 100% 0 0)", "inset(0 0% 0 0)"] }} viewport={{ once: true }} transition={{ duration: .9, ease: "linear" }}>Dear Ananya,</motion.p>
      <p>I know that calling you heartless was wrong, and honestly, I regret saying it.</p>
      <p>You are one of my good friends, and the last thing I ever wanted was to make you feel hurt or unappreciated.</p>
      <p>I might not always choose the right words, and sometimes emotions get the better of me. But that doesn&apos;t justify what I said.</p>
      <p>I am not here to make excuses or defend my words. I just want to acknowledge my mistake and sincerely apologize.</p>
      <p>You deserve kindness, respect, and understanding.</p>
      <p className="letter-sign">I&apos;m genuinely sorry, Ananya. ❤️</p>
    </Reveal>
  </section>;
}

const cards = [
  { title: "Your Friendship", text: "A good friendship deserves respect, understanding, and honesty.", Icon: Heart },
  { title: "Your Smile", text: "I hope this little website brings a smile to your face.", Icon: Smile },
  { title: "The Memories", text: "The good moments and memories of friendship deserve to be appreciated.", Icon: BookHeart },
];

function FriendshipCards() {
  return <section className="section friendship-section">
    <Reveal><SectionLabel>02 · WHAT MATTERS</SectionLabel><h2>You&apos;re More Important Than Those Words.</h2></Reveal>
    <div className="cards">{cards.map(({ title, text, Icon }) => <Reveal key={title} className="friend-card">
      <div className="card-icon"><Icon size={29} strokeWidth={1.5}/><span>✦</span></div>
      <h3>{title}</h3><p>{text}</p>
    </Reveal>)}</div>
    <Reveal className="keepsake">
      <PortraitFrame variant="memory"/>
      <div className="keepsake-copy">
        <div className="eyebrow"><span className="eyebrow-dot"/> A MEMORY FOR YOU</div>
        <h3>For the moments we share.</h3>
        <p>Here&apos;s to appreciating the good moments of our friendship.</p>
      </div>
    </Reveal>
  </section>;
}

function ConfessionSection() {
  const reduced = useReducedMotion();
  return <section className="section confession-section"><Reveal className="confession-card">
    <Sparkles className="confession-icon" size={27}/>
    <SectionLabel>03 · A LITTLE CONFESSION</SectionLabel>
    <motion.h2 initial={false} whileInView={reduced ? {} : { clipPath: ["inset(0 100% 0 0)", "inset(0 0% 0 0)"] }} viewport={{ once: true }} transition={{ duration: 1.2, ease: "linear" }}>Something I Want You to Know...</motion.h2>
    <p>I don&apos;t expect everything to become perfect instantly. I just wanted to take responsibility for my words and let you know that I truly value our friendship.</p>
    <p>You don&apos;t have to reply immediately. Take your time. I respect your feelings.</p>
  </Reveal></section>;
}

function InteractiveHeart() {
  const [count, setCount] = useState(0);
  const reduced = useReducedMotion();
  return <section className="section heart-section">
    <Reveal><SectionLabel>04 · A LITTLE HEART</SectionLabel><h2>Can You Give This Little Heart a Click? 💖</h2></Reveal>
    <div className="heart-interaction">
      <motion.button key={count} className="big-heart" aria-label="Click the little heart" onClick={() => setCount(c => c + 1)} whileTap={{ scale: .9 }} animate={reduced ? {} : { scale: count ? [1, 1.2, .94, 1] : 1 }} transition={{ duration: .45 }}><Heart fill="currentColor" strokeWidth={1} size={90}/></motion.button>
      {count > 0 && !reduced && <div className="heart-burst" key={count} aria-hidden="true">{Array.from({ length: 8 }, (_, i) => <motion.span key={i} initial={{ opacity: 1, x: 0, y: 0 }} animate={{ opacity: 0, x: Math.cos(i * Math.PI / 4) * 105, y: Math.sin(i * Math.PI / 4) * 90 }} transition={{ duration: .85 }}>♥</motion.span>)}</div>}
    </div>
    <p className="heart-message" aria-live="polite">{count ? "Sending you a little happiness and a sincere apology, Ananya! ❤️" : "A little heart for you"}</p>
  </section>;
}

function SmileSection() {
  return <section className="section smile-section"><Reveal>
    <Bouquet className="bouquet"/>
    <SectionLabel>05 · A LITTLE SMILE</SectionLabel>
    <h2>One Small Request...</h2>
    <p>If this website made you smile even a little, then my little effort was worth it.</p>
  </Reveal></section>;
}

function ThankYouPopup({ close }: { close: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const reduced = useReducedMotion();
  useEffect(() => {
    const el = dialog.current;
    el?.showModal();
    return () => { el?.close(); };
  }, []);
  return <dialog ref={dialog} className="thank-dialog" onCancel={close} onClick={e => { if (e.target === e.currentTarget) close(); }}>
    <div className="dialog-content">
      {!reduced && <div className="confetti" aria-hidden="true">{Array.from({ length: 28 }, (_, i) => <i key={i} style={{ left: `${(i * 37) % 100}%`, animationDelay: `${(i % 7) * .11}s`, background: ["#FA699E", "#FF9FC7", "#b89cdb", "#4ADD82"][i % 4] }}/>)}</div>}
      <button className="close-button" onClick={close} aria-label="Close message"><X size={20}/></button>
      <div className="dialog-heart"><Heart fill="currentColor" size={36}/></div>
      <h2>Thank you, Ananya.</h2>
      <p>Thank you for taking a moment to read this, Ananya. No pressure, no expectations. Just a genuine apology and lots of good wishes for you. 💗</p>
      <button className="primary-button" onClick={close}>Close <X size={16}/></button>
    </div>
  </dialog>;
}

function FinalApology() {
  const [open, setOpen] = useState(false);
  const trigger = useRef<HTMLButtonElement>(null);
  function close() { setOpen(false); requestAnimationFrame(() => trigger.current?.focus()); }
  return <section className="final-section">
    <FloatingHearts/>
    <Reveal className="final-content">
      <LetterArt className="final-envelope"/>
      <SectionLabel>06 · FROM THE HEART</SectionLabel>
      <h2>Once Again, I&apos;m Truly Sorry, Ananya. ❤️</h2>
      <p>I can&apos;t change what I said, but I can acknowledge it, learn from it, and try to do better.</p>
      <p>Your friendship means something to me, and I hope that someday we can leave this unpleasant moment behind.</p>
      <p className="signature">With a sincere apology,<br/>Your Friend ❤️</p>
      <button ref={trigger} className="primary-button" onClick={() => setOpen(true)}>Send a Little Smile 😊 <ArrowRight size={17}/></button>
    </Reveal>
    {open && <ThankYouPopup close={close}/>}
  </section>;
}

export function ApologyExperience() {
  const { playing, toggle } = useGentleMusic();
  const cursor = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  useEffect(() => {
    if (reduced || !window.matchMedia("(pointer: fine)").matches) return;
    let timeout: ReturnType<typeof setTimeout>;
    const move = (e: PointerEvent) => {
      if (!cursor.current) return;
      cursor.current.style.transform = `translate(${e.clientX + 13}px,${e.clientY + 12}px)`;
      cursor.current.classList.add("visible");
      clearTimeout(timeout);
      timeout = setTimeout(() => cursor.current?.classList.remove("visible"), 650);
    };
    window.addEventListener("pointermove", move);
    return () => { window.removeEventListener("pointermove", move); clearTimeout(timeout); };
  }, [reduced]);
  return <>
    <header className="site-header"><div className="header-inner">
      <a href="#" className="brand" aria-label="A little apology, back to top"><span className="brand-mark"><Heart size={20} fill="currentColor"/></span><span>A little apology</span></a>
      <div className="header-actions"><a className="letter-link" href="#letter">The letter</a>
        <button className="music-toggle" onClick={() => void toggle()} aria-pressed={playing} aria-label={playing ? "Pause background music" : "Enable background music"}>{playing ? <Pause size={16}/> : <Music2 size={16}/>} <span>Music {playing ? "on" : "off"}</span></button>
      </div>
    </div></header>
    <main><HeroSection/><ApologyLetter/><FriendshipCards/><ConfessionSection/><InteractiveHeart/><SmileSection/><FinalApology/></main>
    <footer><Flower2 size={16}/> A little apology, made with care.</footer>
    <div className="heart-cursor" ref={cursor} aria-hidden="true">♥</div>
  </>;
}

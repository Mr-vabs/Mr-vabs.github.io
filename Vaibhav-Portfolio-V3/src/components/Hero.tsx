import { useEffect, useState } from "react";
import { motion, type Variants } from "framer-motion";
import { profile, fill, stats } from "../lib/data";
import { Doodle } from "./Doodles";
import { CountUp } from "./CountUp";
import { GithubIcon, LinkedinIcon, MailIcon } from "./Icons";
import { ResumeButton } from "./ResumeButton";

function useTypewriter(words: string[]) {
  const [i, setI] = useState(0);
  const [txt, setTxt] = useState("");
  const [del, setDel] = useState(false);
  useEffect(() => {
    const w = words[i % words.length];
    let t: number | undefined;
    if (!del && txt === w) t = window.setTimeout(() => setDel(true), 1500);
    else if (del && txt === "") { setDel(false); setI((n) => n + 1); }
    else t = window.setTimeout(() => setTxt(del ? w.slice(0, txt.length - 1) : w.slice(0, txt.length + 1)), del ? 35 : 75);
    return () => window.clearTimeout(t);
  }, [txt, del, i, words]);
  return txt;
}

const container: Variants = { hide: {}, show: { transition: { staggerChildren: 0.1, delayChildren: 0.1 } } };
const item: Variants = { hide: { opacity: 0, y: 26 }, show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } } };

export function Hero({ ready }: { ready: boolean }) {
  const role = useTypewriter(profile.roles);
  const otw = profile.openToWork;
  const badgeText = `${otw.badge} • ${otw.badge} • `;
  const statList = [
    { value: `${stats.years}${stats.yearsPlus ? "+" : ""}`, label: "years in IT" },
    { value: String(stats.projects), label: "projects built" },
    { value: String(stats.companies), label: "teams served" },
  ];

  return (
    <section id="top" data-chapter className="relative flex min-h-[100svh] items-center overflow-hidden pb-20 pt-24">
      <div className="mx-auto grid w-full max-w-6xl items-center gap-12 px-5 lg:grid-cols-[1.25fr_.75fr]">
        <motion.div variants={container} initial="hide" animate={ready ? "show" : "hide"}>
          <motion.div variants={item} className="flex items-end gap-1">
            <span className="hand text-3xl text-coral sm:text-4xl">hey, I'm</span>
            <Doodle name="arrow" width={64} color="text-coral" delay={0.9} className="mb-1" />
          </motion.div>

          <motion.h1 variants={item} className="mt-1 font-display text-5xl font-extrabold leading-[.95] tracking-tight sm:text-7xl lg:text-[5.5rem]">
            <span className="marker">{profile.firstName}</span>
            <br />
            {profile.lastName}
          </motion.h1>

          <motion.p variants={item} className="mt-5 min-h-[2rem] font-mono text-lg text-blue sm:text-xl">
            <span className="text-muted">&gt; </span>
            {role}
            <span className="ml-0.5 inline-block h-5 w-[3px] translate-y-1 animate-blink bg-coral" />
          </motion.p>

          <motion.p variants={item} className="mt-4 max-w-xl font-display text-xl font-bold leading-snug sm:text-2xl">
            {fill(profile.tagline)}
          </motion.p>
          <motion.p variants={item} className="mt-3 max-w-xl text-[15px] leading-relaxed text-muted sm:text-base">
            {fill(profile.bio)}
          </motion.p>

          <motion.div variants={item} className="mt-7 flex flex-wrap items-center gap-3">
            <ResumeButton />
            <a href="#builds" className="btn btn-ghost">See my builds</a>
            <div className="ml-1 flex items-center gap-2">
              {profile.social.github && (
                <a href={profile.social.github} target="_blank" rel="noreferrer" aria-label="GitHub" className="sticker grid h-10 w-10 place-items-center !rounded-full !shadow-none hover:bg-sun hover:text-[#1f2430]">
                  <GithubIcon />
                </a>
              )}
              {profile.social.linkedin && (
                <a href={profile.social.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" className="sticker grid h-10 w-10 place-items-center !rounded-full !shadow-none hover:bg-sun hover:text-[#1f2430]">
                  <LinkedinIcon />
                </a>
              )}
              {profile.contact.showEmailOnSite && profile.contact.email && (
                <a href={`mailto:${profile.contact.email}`} aria-label="Email" className="sticker grid h-10 w-10 place-items-center !rounded-full !shadow-none hover:bg-sun hover:text-[#1f2430]">
                  <MailIcon />
                </a>
              )}
            </div>
          </motion.div>

          {otw.enabled && otw.note && (
            <motion.p variants={item} className="mt-5 inline-flex items-center gap-2 rounded-full border-2 border-ink/70 bg-card px-3 py-1 text-xs font-medium sm:text-sm">
              <span className="relative flex h-2.5 w-2.5">
                <span className="absolute inline-flex h-full w-full animate-ping2 rounded-full bg-teal" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-teal" />
              </span>
              {otw.note}
            </motion.p>
          )}

          <motion.div variants={item} className="mt-8 grid max-w-md grid-cols-3 gap-3">
            {statList.map((s) => (
              <div key={s.label} className="sticker px-3 py-3 text-center">
                <div className="font-display text-3xl font-extrabold text-coral sm:text-4xl">
                  <CountUp value={s.value} />
                </div>
                <div className="text-[11px] font-medium leading-tight text-muted sm:text-xs">{s.label}</div>
              </div>
            ))}
          </motion.div>
        </motion.div>

        {/* avatar + floating doodles */}
        <motion.div
          className="relative mx-auto w-64 sm:w-80 lg:w-full lg:max-w-sm"
          initial={{ opacity: 0, scale: 0.85, rotate: -6 }}
          animate={ready ? { opacity: 1, scale: 1, rotate: 0 } : {}}
          transition={{ type: "spring", stiffness: 90, damping: 14, delay: 0.25 }}
        >
          <div className="absolute inset-0 translate-x-3 translate-y-3 bg-coral" style={{ borderRadius: "58% 42% 55% 45% / 48% 58% 42% 52%" }} />
          <img
            src={profile.avatar}
            alt={profile.name}
            className="relative aspect-square w-full border-[3px] border-ink object-cover"
            style={{ borderRadius: "58% 42% 55% 45% / 48% 58% 42% 52%" }}
          />
          {otw.enabled && (
            <div className="absolute -bottom-6 -left-4 h-24 w-24 sm:h-28 sm:w-28">
              <svg viewBox="0 0 120 120" className="h-full w-full animate-spin-slow" aria-hidden>
                <defs><path id="circ" d="M60,60 m-44,0 a44,44 0 1,1 88,0 a44,44 0 1,1 -88,0" /></defs>
                <circle cx="60" cy="60" r="56" className="fill-sun stroke-ink" strokeWidth="3" />
                <text className="fill-[#1f2430] font-mono" fontSize="10.5" fontWeight="700" textLength="270" lengthAdjust="spacing">
                  <textPath href="#circ" textLength="270" lengthAdjust="spacing">{badgeText}</textPath>
                </text>
              </svg>
              <span className="absolute inset-0 grid place-items-center text-2xl">👋</span>
            </div>
          )}
          <Doodle name="laptop" width={70} color="text-blue" float rotate={-8} className="absolute -left-10 -top-6" delay={0.8} />
          <Doodle name="cloud" width={80} color="text-teal" float rotate={5} className="absolute -right-8 top-2" delay={1} />
          <Doodle name="gear" width={54} color="text-lilac" float rotate={0} className="absolute -right-6 bottom-14" delay={1.2} />
          <Doodle name="sparkle" width={38} color="text-sun" float rotate={0} className="absolute right-6 -bottom-4" delay={1.4} />
          <Doodle name="code" width={46} color="text-coral" float rotate={-6} className="absolute -left-8 top-1/2" delay={1.1} />
        </motion.div>
      </div>

      <a href="#toolbox" className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center text-muted lg:flex" aria-label="Start the story">
        <span className="hand text-xl">scroll to start the story</span>
        <span className="animate-nudge text-2xl leading-none">↓</span>
      </a>
    </section>
  );
}

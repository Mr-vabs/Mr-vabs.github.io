import { useEffect, useState } from "react";
import { MotionConfig } from "framer-motion";
import { profile } from "./lib/data";
import { useTheme } from "./hooks/useTheme";
import { useActiveChapter } from "./hooks/useActiveChapter";
import { Hero } from "./components/Hero";
import { Skills } from "./components/Skills";
import { Journey } from "./components/Journey";
import { Projects } from "./components/Projects";
import { Proof } from "./components/Proof";
import { Outro } from "./components/Outro";
import { Rail } from "./components/Rail";
import { Intro } from "./components/Intro";
import { Particles } from "./components/Particles";
import { MoonIcon, SunIcon } from "./components/Icons";

const CHAPTERS = [
  { id: "top", label: profile.chapters.prologue.title },
  { id: "toolbox", label: profile.chapters.toolbox.title },
  { id: "journey", label: profile.chapters.journey.title },
  { id: "builds", label: profile.chapters.builds.title },
  { id: "proof", label: profile.chapters.proof.title },
  { id: "next", label: "Epilogue" },
];

const shouldShowIntro = () => {
  if (!profile.settings.showIntro || !profile.intro?.length) return false;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return false;
  try { return !sessionStorage.getItem("intro-seen"); } catch { return true; }
};

export default function App() {
  const { dark, toggle } = useTheme();
  const [intro, setIntro] = useState(shouldShowIntro);
  const active = useActiveChapter(CHAPTERS.map((c) => c.id));

  useEffect(() => {
    document.body.style.overflow = intro ? "hidden" : "";
  }, [intro]);

  const done = () => {
    try { sessionStorage.setItem("intro-seen", "1"); } catch { /* ignore */ }
    setIntro(false);
  };

  return (
    <MotionConfig reducedMotion="user">
      {intro && <Intro lines={profile.intro} onDone={done} />}
      <Particles />
      <Rail items={CHAPTERS} active={active} />

      <button
        onClick={toggle}
        aria-label="Toggle theme"
        className="sticker fixed right-4 top-4 z-50 grid h-11 w-11 place-items-center !rounded-full !shadow-none hover:rotate-12 active:scale-90"
      >
        {dark ? <SunIcon /> : <MoonIcon />}
      </button>

      <main className="relative z-10">
        <Hero ready={!intro} />
        <Skills />
        <Journey />
        <Projects />
        <Proof />
        <Outro />
      </main>
    </MotionConfig>
  );
}

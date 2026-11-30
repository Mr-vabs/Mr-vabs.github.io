import { useEffect, useState } from "react";
import { FaMoon, FaSun } from "react-icons/fa";
import { profile } from "./data/profile";
import { Hero } from "./components/Hero";
import { Experience } from "./components/Experience";
import { Skills } from "./components/Skills";
import { Projects } from "./components/Projects";
import { MoreAbout } from "./components/MoreAbout";
import { Footer } from "./components/Footer";
import { Resume } from "./components/Resume";

export default function App() {
 const [dark, setDark] = useState(() => localStorage.getItem("theme") === "dark" || (!localStorage.getItem("theme") && window.matchMedia("(prefers-color-scheme: dark)").matches));
 const [resumeOpen, setResumeOpen] = useState(false);
 useEffect(() => { document.documentElement.dataset.theme = dark ? "dark" : "light"; localStorage.setItem("theme", dark ? "dark" : "light"); }, [dark]);
 useEffect(() => { document.title = `${profile.name} | Portfolio`; }, []);
 return <div className="app-shell">
  <header className="topbar"><a href="#home" className="brand-mark">VK<span>.</span></a><nav><a href="#experience">Experience</a><a href="#skills">Skills</a><a href="#projects">Projects</a><a href="#about">About</a></nav><button className="icon-button theme-toggle" onClick={() => setDark(!dark)} aria-label="Toggle colour theme">{dark ? <FaSun/> : <FaMoon/>}</button></header>
  <main><Hero onResume={() => setResumeOpen(true)}/><div className="story-divider"><span>01 — THE STORY</span><i>✳</i></div><Experience/><div className="story-divider"><span>02 — THE TOOLKIT</span><i>〰</i></div><Skills/><div className="story-divider"><span>03 — THE BUILDS</span><i>✦</i></div><Projects/><div className="story-divider"><span>04 — BEYOND THE SCREEN</span><i>↗</i></div><MoreAbout/><section className="contact-band section-wrap"><div><span className="eyebrow">HAVE A GOOD PROBLEM?</span><h2>Let's make something<br/><em>work better.</em></h2></div><a className="button button-primary" href={`mailto:${profile.email}`}>Get in touch ↗</a></section></main>
  <Footer/>{resumeOpen && <Resume onClose={() => setResumeOpen(false)}/>}
 </div>;
}

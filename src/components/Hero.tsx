import { FaArrowDown, FaGithub, FaLinkedin, FaRegFilePdf } from "react-icons/fa";
import { profile } from "../data/profile";
import { getTotalExperience } from "../lib/experience";

export function Hero({ onResume }: { onResume: () => void }) {
  const experience = getTotalExperience();
  return <section className="hero section-wrap" id="home">
    <div className="hero-doodle doodle-star">✳</div><div className="hero-doodle doodle-squiggle">〰</div>
    <div className="hero-copy">
      <span className="eyebrow"><span className="status-dot" /> OPEN TO THE NEXT CHALLENGE</span>
      <h1>Hey, I'm <span>Vaibhav.</span><br /><em>I make IT work better.</em></h1>
      <p className="hero-lead">{profile.summary}</p>
      <div className="hero-actions">
        <a className="button button-primary" href="#projects">Explore my work <FaArrowDown /></a>
        <button className="button button-quiet" onClick={onResume}><FaRegFilePdf /> View / save resume</button>
        <button type="button" className="button inline-flex items-center gap-2 border-2 border-[#f26b4e] bg-[#f26b4e]/15 text-white font-semibold shadow-md transition-all hover:bg-[#f26b4e] hover:text-black focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f26b4e] focus-visible:ring-offset-2 focus-visible:ring-offset-[#141414]" onClick={onResume}>
          <FaRegFilePdf /> View / save resume
        </button>
      </div>
      <div className="social-row">
        <a href={profile.socials.github} target="_blank" rel="noreferrer"><FaGithub /> GitHub</a>
        <a href={profile.socials.linkedin} target="_blank" rel="noreferrer"><FaLinkedin /> LinkedIn</a>
        <span>⌖ {profile.location}</span>
      </div>
    </div>
    <div className="hero-aside">
      <div className="avatar-frame"><img src={profile.profileImage} alt={`${profile.name} profile`} /><span className="orbit orbit-one" /><span className="orbit orbit-two" /></div>
      <div className="floating-note note-top">Curious by default ✦</div>
      <div className="experience-stamp"><strong>{experience.label}</strong><span>professional experience*</span></div>
      /* <small className="experience-footnote">*Calculated from the dated roles in profile.ts.</small> */
    </div>
    <a className="scroll-cue" href="#story">SCROLL TO EXPLORE <span>↓</span></a>
  </section>;
}

import { profile } from "../data/profile";
export function Footer() { return <footer className="site-footer"><div className="section-wrap footer-inner"><span>Made with curiosity & a little bit of caffeine ☕</span><span>© {new Date().getFullYear()} {profile.name}</span><a href="#home">Back to top ↑</a></div></footer>; }

import { motion } from "framer-motion";
import { profile } from "../lib/data";
import { Chapter } from "./Chapter";
import { Doodle } from "./Doodles";
import { GithubIcon, LinkedinIcon, MailIcon } from "./Icons";

export function Outro() {
  const { email, phone, showEmailOnSite, showPhoneOnSite } = profile.contact;
  const built = new Date(__BUILD_DATE__).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });
  return (
    <>
      <Chapter id="next" k="next" doodle="rocket" doodleColor="text-coral">
        <div className="mt-12 flex flex-wrap items-center justify-center gap-4">
          {showEmailOnSite && email && (
            <a href={`mailto:${email}`} className="btn btn-primary"><MailIcon width={18} height={18} />{email}</a>
          )}
          {showPhoneOnSite && phone && <a href={`tel:${phone}`} className="btn btn-ghost">📞 {phone}</a>}
          {profile.social.linkedin && <a href={profile.social.linkedin} target="_blank" rel="noreferrer" className="btn btn-ghost"><LinkedinIcon width={18} height={18} />LinkedIn</a>}
          {profile.social.github && <a href={profile.social.github} target="_blank" rel="noreferrer" className="btn btn-ghost"><GithubIcon width={18} height={18} />GitHub</a>}
        </div>
        <motion.div className="mt-16 flex justify-center gap-6" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}>
          <Doodle name="planet" width={60} color="text-lilac" float rotate={-6} />
          <Doodle name="coffee" width={56} color="text-coral" float rotate={4} delay={0.3} />
          <Doodle name="sparkle" width={44} color="text-sun" float delay={0.6} />
        </motion.div>
      </Chapter>
      <footer className="pb-24 text-center text-xs text-muted sm:pb-10">
        <Doodle name="wave" width={220} color="text-ink/30" className="mx-auto mb-3" />
        <p>Built with React · Tailwind · Framer Motion — hosted on GitHub Pages</p>
        <p className="mt-1">Last updated {built}</p>
      </footer>
    </>
  );
}

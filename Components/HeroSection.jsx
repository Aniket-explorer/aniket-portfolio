import { motion, useReducedMotion } from "framer-motion";
import { FiMapPin } from "react-icons/fi";
import portfolioData from "../data/portfolio-data";
import DynamicThreeBackground from "./DynamicThreeBackground";
import ProfilePortrait from "./ProfilePortrait";
import SocialLinks from "./SocialLinks";
import TechIcon from "./TechIcon";

export default function HeroSection() {
  const { profile, hero } = portfolioData;
  const currentRole = portfolioData.experience.find(
    (role) => role.enabled !== false && /present/i.test(role.period || "")
  );
  const reduce = useReducedMotion();
  const item = {
    hidden: reduce ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 },
    show: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
    },
  };

  return (
    <section id="hero" className="relative overflow-hidden">
      <DynamicThreeBackground />
      <div className="bg-grid pointer-events-none absolute inset-0" />
      <div className="pointer-events-none absolute -left-24 top-16 h-72 w-72 rounded-full bg-cyan-400/10 blur-3xl" />
      <div className="pointer-events-none absolute right-0 top-32 h-80 w-80 rounded-full bg-indigo-500/10 blur-3xl" />

      <div className="section-shell relative grid items-center gap-8 py-14 sm:py-16 lg:min-h-[calc(100svh-4.25rem)] lg:grid-cols-[1.12fr_0.88fr] lg:gap-x-14 lg:gap-y-8 lg:py-20">
        <motion.div
          className="order-1"
          initial="hidden"
          animate="show"
          variants={{ show: { transition: { staggerChildren: 0.07 } } }}
        >
          <motion.p
            variants={item}
            className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1.5 font-mono text-xs text-cyan-100"
          >
            <span className="dot-live h-1.5 w-1.5 rounded-full bg-cyan-300" />
            {hero.eyebrow}
          </motion.p>
          <motion.h1
            variants={item}
            className="mt-5 text-4xl font-semibold tracking-tight text-white sm:text-6xl lg:text-[4.25rem] lg:leading-[1.05]"
          >
            {profile.name}
          </motion.h1>
          <motion.p
            variants={item}
            className="mt-4 max-w-xl text-lg font-medium leading-snug text-gradient sm:text-2xl"
          >
            {profile.title}
          </motion.p>
        </motion.div>

        <motion.div
          className="order-3 lg:col-start-1"
          initial="hidden"
          animate="show"
          variants={{ show: { transition: { staggerChildren: 0.07, delayChildren: 0.12 } } }}
        >
          <motion.p
            variants={item}
            className="max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg"
          >
            {hero.introduction}
          </motion.p>
          <motion.p
            variants={item}
            className="mt-4 inline-flex items-center gap-2 text-sm text-slate-300"
          >
            <FiMapPin className="h-4 w-4 text-cyan-200" aria-hidden="true" />
            {profile.location}
          </motion.p>

          <motion.div variants={item} className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <a href={hero.primaryCta.href} className="btn-solid w-full sm:w-auto">
              {hero.primaryCta.label}
            </a>
            <a href={hero.secondaryCta.href} className="btn-ghost w-full sm:w-auto">
              {hero.secondaryCta.label}
            </a>
            {profile.resume ? (
              <a
                href={profile.resume}
                download={profile.resume.split("/").pop()}
                aria-label="Download resume PDF"
                className="btn-ghost w-full sm:w-auto"
              >
                {profile.resumeLabel || "Resume"}
              </a>
            ) : null}
          </motion.div>

          <motion.div variants={item} className="mt-8 border-t border-white/10 pt-6">
            <SocialLinks />
          </motion.div>
        </motion.div>

        <motion.aside
          initial={reduce ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.12 }}
          className="surface-card relative order-2 overflow-hidden p-6 sm:p-8 lg:col-start-2 lg:row-span-2 lg:row-start-1"
          aria-label="Current role"
        >
          <div className="pointer-events-none absolute -right-16 -top-16 h-40 w-40 rounded-full bg-cyan-300/10 blur-3xl" />
          <div className="pointer-events-none absolute -left-10 bottom-0 h-32 w-32 rounded-full bg-indigo-400/10 blur-3xl" />
          <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-cyan-300/80 to-transparent" />

          <ProfilePortrait />

          <div className="mt-6 text-center">
            <p className="font-mono text-xs uppercase tracking-[0.22em] text-cyan-200">Now</p>
            <p className="mt-3 text-2xl font-semibold tracking-tight text-white">
              {profile.designation}
            </p>
            <p className="mt-1 text-base text-cyan-100">
              {profile.role} at {profile.company}
            </p>
            {currentRole ? (
              <p className="mt-2 font-mono text-xs text-slate-400">{currentRole.period}</p>
            ) : null}
          </div>

          <dl className="mt-6 grid gap-4 border-t border-white/10 pt-6 sm:grid-cols-2">
            <div>
              <dt className="text-xs uppercase tracking-[0.16em] text-slate-400">Role</dt>
              <dd className="mt-1.5 text-sm text-slate-100">{profile.role}</dd>
            </div>
            <div>
              <dt className="text-xs uppercase tracking-[0.16em] text-slate-400">Location</dt>
              <dd className="mt-1.5 text-sm text-slate-100">{profile.location}</dd>
            </div>
          </dl>

          <div className="mt-6">
            <p className="text-xs uppercase tracking-[0.16em] text-slate-400">Focus</p>
            <ul className="mt-3 flex flex-wrap gap-2">
              {hero.focus.map((itemName) => (
                <li
                  key={itemName}
                  className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 text-sm text-slate-200"
                >
                  {itemName}
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-6">
            <p className="text-xs uppercase tracking-[0.16em] text-slate-400">Stack</p>
            <ul className="mt-3 flex flex-wrap gap-2">
              {hero.stack.map((tech) => (
                <li
                  key={tech}
                  className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-black/20 px-3 py-1.5 text-xs text-slate-200"
                >
                  <TechIcon name={tech} className="h-3.5 w-3.5 shrink-0 text-cyan-200" />
                  {tech}
                </li>
              ))}
            </ul>
          </div>
        </motion.aside>
      </div>
    </section>
  );
}

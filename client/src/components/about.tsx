import { useRef } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useSpring,
  useMotionValue,
} from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import profileImg from "/images/Aditya.webp";
import { MapPin, Heart, Coffee, Code2, Zap } from "lucide-react";
import heroBg from "/images/background.webp";
import CarHero from "@/components/CarHero";

const experiences = [
  {
    period: "2024 — Present",
    role: "Software Developer",
    company: "HashStudioz Technologies Pvt. Ltd.",
    location: "Noida",
    description:
      "Contributing to the design and development of scalable enterprise SaaS solutions. Responsible for building reusable UI components, optimizing frontend performance, and collaborating with cross-functional teams to deliver high-quality product features. Improved code quality and maintainability through best practices, structured reviews, and modular architecture.",
    technologies: [
      "React",
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "REST APIs",
      "Git",
    ],
    highlight: true,
  },
  {
    period: "2023 — 2024",
    role: "Full Stack Developer (Freelance)",
    company: "MCS Publisher",
    location: "Himachal Pradesh, India",
    description:
      "Developed and maintained end-to-end web applications for publishing and business workflows. Implemented secure authentication, admin dashboards, and backend APIs while ensuring responsive UI and smooth deployment. Worked closely with clients to gather requirements, deliver iterative releases, and provide long-term technical support.",
    technologies: [
      "React",
      "Node.js",
      "Express",
      "MongoDB",
      "JavaScript",
      "AWS / VPS Deployment",
    ],
    highlight: false,
  },
  {
    period: "2020 — 2023",
    role: "IT Assistant",
    company: "ACS Print Pvt. Ltd.",
    location: "Delhi (DCM Building)",
    description:
      "Provided technical support and system maintenance across office and production environments. Assisted in managing hardware, networking, and software tools while supporting digital workflows and internal applications. Improved operational efficiency by troubleshooting issues, coordinating vendor support, and maintaining system documentation.",
    technologies: [
      "Windows Administration",
      "Networking Basics",
      "MS Office",
      "Hardware & System Support",
    ],
    highlight: false,
  },
  {
    period: "2019 — 2020",
    role: "UI/UX Designer & Frontend Developer (Freelance)",
    company: "Huawei Technologies",
    location: "Delhi, India",
    description:
      "Designed and customized EMUI themes including icons, typography, layouts, and UI components to enhance visual consistency and user experience. Delivered pixel-perfect interface assets, collaborated with design teams, and ensured compatibility across devices and Android versions.",
    technologies: [
      "Figma",
      "Adobe XD",
      "Illustrator",
      "Android Theme Engine",
      "Frontend Styling",
    ],
    highlight: false,
  },
];

const education = [
  {
    period: "2019-2021",
    degree: "Master of Computer Applications (MCA)",
    school: "Indira Gandhi National Open University (IGNOU)",
    honors: "Magna Cum Laude",
  },
  {
    period: "2019",
    degree: "Bachelor of Computer Applications (BCA)",
    school: "Indira Gandhi National Open University (IGNOU)",
    honors: "With Distinction",
  },
];

const skills = [
  { name: "React / Next.js", level: 95 },
  { name: "TypeScript", level: 92 },
  { name: "Node.js / Express", level: 85 },
  { name: "UI/UX Design", level: 90 },
  { name: "Figma / Design Tools", level: 93 },
];

const funFacts = [
  { icon: Coffee, value: "3,000+", label: "Cups of Coffee" },
  { icon: Code2, value: "500K+", label: "Lines of Code" },
  { icon: Zap, value: "100+", label: "All-Nighters" },
  { icon: Heart, value: "∞", label: "Passion for Craft" },
];

const interests = [
  "Generative Art",
  "Typography",
  "3D Graphics",
  "Music Production",
  "Photography",
  "Architecture",
  "Philosophy",
  "Minimalism",
];

export default function Experience() {
  const sectionRef = useRef<HTMLElement>(null);
  const imageRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const imageY = useTransform(scrollYProgress, [0, 1], [100, -100]);
  const imageScale = useTransform(scrollYProgress, [0, 0.5], [0.8, 1]);
  const decorY = useTransform(scrollYProgress, [0, 1], [50, -50]);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const y1 = useTransform(scrollYProgress, [0, 1], [0, 150]);
  const springX = useSpring(mouseX, { stiffness: 50, damping: 20 });
  const springY = useSpring(mouseY, { stiffness: 50, damping: 20 });
  const y = useTransform(scrollYProgress, [0, 1], [100, 0]);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [0, 1]);

  return (
    <>
      <section className="py-32 bg-background relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/2 h-1/2 bg-linear-to-bl from-primary/5 to-transparent pointer-events-none" />

        <div className="container mx-auto px-6 relative z-10">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="flex items-center gap-4 mb-8"
          >
            <div className="w-16 h-px bg-primary" />
            <h2 className="text-xs font-mono text-primary tracking-widest uppercase">
              Experience & Education
            </h2>
          </motion.div>

          <motion.h3
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-4xl md:text-5xl lg:text-6xl font-display font-bold text-white mb-20"
          >
            My journey in
            <br />
            <span className="text-muted-foreground">
              <motion.span
                className="text-primary inline-block"
                whileHover={{ scale: 1.1, rotate: -2 }}
              >
                design
              </motion.span>{" "}
              &
              <motion.span
                className="text-primary inline-block"
                whileHover={{ scale: 1.1, rotate: 2 }}
              >
                development
              </motion.span>
            </span>
          </motion.h3>

          <div className="grid lg:grid-cols-3 gap-16">
            <div className="lg:col-span-2">
              <h4 className="text-xs font-mono text-muted-foreground uppercase tracking-widest mb-8 pb-4 border-b border-border">
                Work Experience
              </h4>

              <div className="space-y-0">
                {experiences.map((exp, index) => (
                  <motion.div
                    key={exp.role}
                    initial={{ opacity: 0, x: -30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    className={`group relative border-l-2 pl-8 pb-12 last:pb-0 transition-colors duration-300 ${
                      exp.highlight
                        ? "border-primary"
                        : "border-border hover:border-primary/50"
                    }`}
                  >
                    <motion.div
                      className={`absolute -left-[9px] top-0 w-4 h-4 rounded-full border-2 transition-all duration-300 ${
                        exp.highlight
                          ? "bg-primary border-primary"
                          : "bg-background border-border group-hover:border-primary group-hover:bg-primary/20"
                      }`}
                      whileHover={{ scale: 1.3 }}
                    />

                    <span className="text-xs font-mono text-primary mb-2 block">
                      {exp.period}
                    </span>

                    <div className="flex flex-col md:flex-row md:items-baseline justify-between gap-2 mb-3">
                      <h5 className="text-2xl font-bold text-white group-hover:text-primary transition-colors">
                        {exp.role}
                      </h5>
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <span className="font-medium">{exp.company}</span>
                        <span>•</span>
                        <span>{exp.location}</span>
                      </div>
                    </div>

                    <p className="text-muted-foreground leading-relaxed mb-4">
                      {exp.description}
                    </p>

                    <div className="flex flex-wrap gap-2">
                      {exp.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="text-[10px] font-mono uppercase tracking-wider px-3 py-1 border border-border text-muted-foreground hover:border-primary hover:text-primary transition-colors"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            <div>
              <h4 className="text-xs font-mono text-muted-foreground uppercase tracking-widest mb-8 pb-4 border-b border-border">
                Education
              </h4>

              <div className="space-y-8 mb-16">
                {education.map((edu, index) => (
                  <motion.div
                    key={edu.degree}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    className="group"
                  >
                    <span className="text-xs font-mono text-primary mb-1 block">
                      {edu.period}
                    </span>
                    <h5 className="text-lg font-bold text-white mb-1">
                      {edu.degree}
                    </h5>
                    <p className="text-muted-foreground text-sm">
                      {edu.school}
                    </p>
                    <span className="text-xs text-primary/70 mt-1 block">
                      {edu.honors}
                    </span>
                  </motion.div>
                ))}
              </div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.3 }}
                className="p-6 border border-border bg-card hover:border-primary transition-colors group"
              >
                <h5 className="text-sm font-bold text-white mb-2">
                  Want to know more?
                </h5>
                <p className="text-xs text-muted-foreground mb-4">
                  Download my complete resume for a detailed look at my
                  experience and skills.
                </p>
                <motion.a
                  href="/doc/resume.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="inline-flex items-center gap-2 text-primary text-sm font-bold"
                >
                  Download Resume
                  <ArrowUpRight className="w-4 h-4" />
                </motion.a>
              </motion.div>

              <h4 className="text-xs font-mono text-muted-foreground uppercase tracking-widest mt-12 mb-6 pb-4 border-b border-border">
                Recognition
              </h4>

              <div className="space-y-4">
                {[
                  "Awwwards SOTD 2023",
                  "CSS Design Awards 2023",
                  "FWA of the Day 2022",
                  "Webby Honoree 2022",
                ].map((award, i) => (
                  <motion.div
                    key={award}
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                    className="flex items-center gap-3 text-sm text-muted-foreground hover:text-white transition-colors"
                  >
                    <span className="w-1.5 h-1.5 bg-primary" />
                    {award}
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section
        id="about"
        ref={sectionRef}
        className="py-32 bg-secondary overflow-hidden relative"
      >
        <div
          className="absolute inset-0 opacity-[0.02]"
          style={{
            backgroundImage: `radial-gradient(circle at 2px 2px, rgba(255,255,255,0.3) 1px, transparent 0)`,
            backgroundSize: "32px 32px",
          }}
        />
        <motion.div
          className="absolute inset-0 opacity-[0.02]"
          style={{ y: decorY }}
        >
          <div
            className="w-full h-full"
            style={{
              backgroundImage: `radial-gradient(circle at 1px 1px, rgba(209, 246, 8, 0.5) 1px, transparent 0)`,
              backgroundSize: "40px 40px",
            }}
          />
        </motion.div>

        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none select-none">
          <span className="text-[20vw] font-display font-bold text-white/2 whitespace-nowrap">
            ABOUT ME
          </span>
        </div>

        <div className="container mx-auto px-6 relative z-10">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="flex items-center gap-4 mb-8"
          >
            <div className="w-16 h-px bg-primary" />
            <h2 className="text-xs font-mono text-primary tracking-widest uppercase">
              About Me
            </h2>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-20 items-start">
            <motion.div
              ref={imageRef}
              className="relative"
              style={{ y: imageY, scale: imageScale }}
            >
              <motion.div
                className="aspect-3/4 relative z-10 overflow-hidden"
                whileHover={{ scale: 1.02 }}
                transition={{ duration: 0.5 }}
              >
                <motion.div
                  className="w-full h-full relative"
                  initial={{ filter: "grayscale(100%)" }}
                  whileHover={{ filter: "grayscale(0%)" }}
                  transition={{ duration: 0.7 }}
                >
                  <img
                    src={profileImg}
                    alt="Profile"
                    className="w-full h-full object-cover"
                  />
                  <motion.div
                    className="absolute inset-0 bg-linear-to-t from-background via-transparent to-transparent"
                    initial={{ opacity: 0.5 }}
                    whileHover={{ opacity: 0.2 }}
                  />
                  <motion.div
                    className="absolute inset-0 border-2 border-primary opacity-0"
                    whileHover={{ opacity: 1 }}
                    transition={{ duration: 0.3 }}
                  />
                </motion.div>
              </motion.div>

              <motion.div
                className="absolute -top-8 -left-8 w-40 h-40 border-t-2 border-l-2 border-primary z-0"
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 0.5, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 }}
              />
              <motion.div
                className="absolute -bottom-8 -right-8 w-40 h-40 border-b-2 border-r-2 border-white/20 z-0"
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.5 }}
              />

              <motion.div
                className="absolute -right-4 lg:-right-16 top-1/4 bg-primary text-black px-4 py-2 font-mono text-xs uppercase tracking-widest z-20"
                initial={{ x: 50, opacity: 0 }}
                whileHover={{ scale: 1.1, rotate: 4 }}
                whileInView={{ x: 0, opacity: 1 }}
                viewport={{ once: true }}
              >
                Available for Work
              </motion.div>

              <motion.div
                className="absolute -left-4 lg:-left-5 bottom-2/4 sm:bottom-1/4 bg-card border border-border px-4 py-2 z-20"
                initial={{ x: -50, opacity: 0 }}
                whileHover={{ scale: 1.1, rotate: -4 }}
                whileInView={{ x: 0, opacity: 1 }}
                viewport={{ once: true }}
              >
                <div className="flex items-center gap-2 text-xs text-muted-foreground">
                  <MapPin className="w-3 h-3 text-primary" />
                  <span>Delhi, India</span>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.5 }}
                className="grid grid-cols-2 gap-4 mt-8"
              >
                {funFacts.map((fact, index) => (
                  <motion.div
                    key={fact.label}
                    whileHover={{ y: -5 }}
                    className="p-4 bg-card border border-border hover:border-primary/50 transition-colors"
                  >
                    <fact.icon className="w-5 h-5 text-primary mb-2" />
                    <span className="block text-2xl font-bold text-white">
                      {fact.value}
                    </span>
                    <span className="text-xs text-muted-foreground">
                      {fact.label}
                    </span>
                  </motion.div>
                ))}
              </motion.div>
            </motion.div>

            <div>
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
              >
                <h3 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold leading-tight mb-8 text-white">
                  I bridge the gap between{" "}
                  <motion.span
                    className="text-primary inline-block"
                    whileHover={{ scale: 1.1, rotate: -2 }}
                  >
                    design
                  </motion.span>{" "}
                  and{" "}
                  <motion.span
                    className="text-primary inline-block"
                    whileHover={{ scale: 1.1, rotate: 2 }}
                  >
                    engineering
                  </motion.span>
                  .
                </h3>

                <div className="space-y-6 mb-10">
                  <p className="text-muted-foreground text-lg leading-relaxed">
                    Hello! I'm a design engineer based in New Delhi with over 2
                    years of experience creating digital products that people
                    love. I believe that great design is invisible — it just
                    works.
                  </p>

                  <p className="text-muted-foreground leading-relaxed">
                    My journey started with a fascination for how things work. I
                    took apart computers, designed posters for local bands, and
                    taught myself to code at 14. This curiosity evolved into a
                    career where I get to solve complex problems through the
                    lens of both design and engineering.
                  </p>

                  <p className="text-muted-foreground leading-relaxed">
                    When I'm not pushing pixels or writing code, you'll find me
                    exploring new coffee shops, experimenting with generative
                    art, or contributing to open-source projects. I'm always
                    looking for the next challenge that will push my creative
                    boundaries.
                  </p>
                </div>

                <div className="mb-10">
                  <h4 className="text-xs font-mono text-muted-foreground mb-6 uppercase tracking-widest border-b border-border pb-2">
                    Technical Proficiency
                  </h4>
                  <div className="grid gap-4">
                    {skills.map((skill, index) => (
                      <motion.div
                        key={skill.name}
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 * index }}
                      >
                        <div className="flex justify-between text-sm mb-2">
                          <span className="text-white font-medium">
                            {skill.name}
                          </span>
                          <span className="text-primary font-mono">
                            {skill.level}%
                          </span>
                        </div>
                        <div className="h-1.5 bg-muted overflow-hidden">
                          <motion.div
                            className="h-full bg-linear-to-r from-primary to-primary/50"
                            initial={{ width: 0 }}
                            whileInView={{ width: `${skill.level}%` }}
                            viewport={{ once: true }}
                            transition={{
                              duration: 1,
                              delay: 0.2 + index * 0.1,
                              ease: "easeOut",
                            }}
                          />
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </div>

                <div>
                  <h4 className="text-xs font-mono text-muted-foreground mb-4 uppercase tracking-widest border-b border-border pb-2">
                    Interests & Passions
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {interests.map((interest, index) => (
                      <motion.span
                        key={interest}
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.05 * index }}
                        whileHover={{
                          scale: 1.05,
                          backgroundColor: "rgba(209, 246, 8, 0.1)",
                          borderColor: "#D1F608",
                        }}
                        className="px-4 py-2 border border-border text-sm text-muted-foreground hover:text-white transition-all cursor-default"
                      >
                        {interest}
                      </motion.span>
                    ))}
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      <section
        className="relative overflow-hidden bg-background"
        style={{
          backgroundImage: `linear-gradient(rgba(0, 0, 0, 90%), rgba(0, 0, 0, 40%)), url(${heroBg})`,
          backgroundPosition: "center center",
          backgroundSize: "cover",
          backgroundRepeat: "no-repeat",
        }}
      >
        <div className="mt-10">
          <CarHero />
        </div>
      </section>
    </>
  );
}

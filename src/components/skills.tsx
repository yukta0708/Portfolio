import { motion } from "framer-motion";
import { Tilt } from "react-tilt";

import { SectionWrapper } from "../hoc";
import { styles } from "../styles";
import { fadeIn, textVariant } from "../utils/motion";

const skillGroups = [
  {
    title: "Programming",
    items: ["Java", "C++", "C", "Python"],
  },
  {
    title: "Backend",
    items: ["Spring Boot", "Servlet", "Hibernate", "REST APIs", "MVC"],
  },
  {
    title: "Frontend",
    items: ["HTML", "CSS", "JavaScript", "React", "Tailwind CSS", "PHP"],
  },
  {
    title: "Database & Tools",
    items: ["MySQL", "Eclipse", "VS Code", "MySQL Workbench", "IntelliJ IDEA"],
  },
  {
    title: "Soft Skills",
    items: ["Teamwork", "Problem Solving", "Communication"],
  },
] as const;

const highlightSkills = ["Java", "Spring Boot", "MySQL", "REST APIs", "React", "Tailwind CSS"] as const;

// Skills
export const Skills = () => {
  return (
    <SectionWrapper>
      <div className="mt-12 rounded-[28px] border border-white/10 bg-black-100 shadow-2xl shadow-black/40 overflow-hidden">
        <div className="relative bg-tertiary">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_rgba(145,94,255,0.28),_transparent_35%),radial-gradient(circle_at_bottom_left,_rgba(16,185,129,0.16),_transparent_30%)]" />
          <div className="relative grid gap-10 lg:grid-cols-[1.1fr_0.9fr] items-center px-6 sm:px-16 py-12 sm:py-16">
            <motion.div variants={textVariant()}>
              <p className={styles.sectionSubText}>Skills from resume</p>
              <h2 className={styles.sectionHeadText}>Skills.</h2>

              <motion.p
                variants={fadeIn("", "", 0.1, 1)}
                className="mt-4 text-secondary text-[17px] max-w-2xl leading-[30px]"
              >
                A focused set of technical and professional skills built through
                coursework, internship experience, and project work.
              </motion.p>

              <div className="mt-8 flex flex-wrap gap-3 max-w-2xl">
                {highlightSkills.map((skill, index) => (
                  <motion.span
                    key={skill}
                    variants={fadeIn("up", "spring", 0.1 * index, 0.5)}
                    className="rounded-full border border-white/10 bg-black-200/70 px-4 py-2 text-sm text-white shadow-lg shadow-black/20"
                  >
                    {skill}
                  </motion.span>
                ))}
              </div>
            </motion.div>

            <motion.div
              variants={fadeIn("left", "spring", 0.15, 0.75)}
              className="relative mx-auto w-full max-w-[520px]"
            >
              <div className="absolute inset-0 translate-x-4 translate-y-4 rounded-[32px] bg-black/30 blur-2xl" />
              <div className="relative overflow-hidden rounded-[32px] border border-white/10 bg-black-200 p-6 shadow-[0_30px_80px_rgba(0,0,0,0.35)]">
                <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(145,94,255,0.18),transparent_45%,rgba(16,185,129,0.12))]" />
                <div className="relative flex items-center justify-between">
                  <div>
                    <p className="text-secondary text-sm uppercase tracking-[0.3em]">3D Skill Stack</p>
                    <h3 className="mt-2 text-white text-2xl font-bold">Resume snapshot</h3>
                  </div>
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-primary border border-white/10">
                    <span className="text-[#915eff] text-2xl font-black">3D</span>
                  </div>
                </div>

                <div className="relative mt-8 grid gap-4 sm:grid-cols-2">
                  {skillGroups.map((group, index) => (
                    <Tilt
                      key={group.title}
                      options={{ max: 20, scale: 1.03, speed: 500 }}
                      className="rounded-2xl"
                    >
                      <motion.div
                        variants={fadeIn("up", "spring", index * 0.12, 0.55)}
                        className="h-full rounded-2xl border border-white/10 bg-black/40 p-4 shadow-lg shadow-black/25"
                      >
                        <div className="flex items-center justify-between gap-3">
                          <h3 className="text-white text-[18px] font-bold">
                            {group.title}
                          </h3>
                          <div className="h-3 w-3 rounded-full bg-[#915eff] shadow-[0_0_18px_rgba(145,94,255,0.8)]" />
                        </div>
                        <div className="mt-4 flex flex-wrap gap-2">
                          {group.items.map((item) => (
                            <span
                              key={item}
                              className="rounded-full bg-primary px-3 py-1.5 text-xs text-secondary border border-white/10"
                            >
                              {item}
                            </span>
                          ))}
                        </div>
                      </motion.div>
                    </Tilt>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
};
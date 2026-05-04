/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { ChevronRight } from "lucide-react";
import { PageTransition } from "../components/PageTransition";
import { EXPERIENCES, PRINCIPLES } from "../data/constants";
import { motion } from "motion/react";

export const Experience = () => (
  <PageTransition>
    <div className="mb-20">
      <h2 className="text-headline-lg text-primary mb-2">Experience</h2>
      <p className="text-technical-sm text-neutral-500">My professional journey</p>
    </div>

    <div className="space-y-16 mb-32">
      {EXPERIENCES.map((exp, i) => (
        <div key={i} className="relative pl-12 border-l border-neutral-800">
          <div className="absolute -left-1.5 top-0 w-3 h-3 bg-accent rounded-full shadow-[0_0_10px_rgba(197,255,65,0.5)]"></div>
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
            <div>
              <h3 className="text-headline-md text-primary mb-1 uppercase tracking-tight">{exp.company}</h3>
              <p className="text-accent font-mono text-technical-sm">{exp.role}</p>
            </div>
            <div className="text-right">
              <p className="text-primary text-technical-sm">{exp.period}</p>
              <p className="text-neutral-500 text-[12px]">{exp.location}</p>
            </div>
          </div>
          <ul className="space-y-4 max-w-4xl">
            {exp.points.map((p, idx) => (
              <li key={idx} className="flex items-start gap-4 text-on-surface-variant leading-relaxed text-body-md">
                <ChevronRight className="w-5 h-5 text-accent mt-0.5 flex-shrink-0" />
                {p}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>

    <div className="mb-20">
      <h2 className="text-headline-lg text-primary mb-2">Technical Foundations</h2>
      <p className="text-technical-sm text-neutral-500 uppercase">Core principles I follow</p>
    </div>

    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
      {PRINCIPLES.map((item, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: i * 0.1 }}
          className="p-12 technical-border flex flex-col justify-between aspect-square glass-panel group hover:border-accent/30 transition-all hover:-translate-y-1"
        >
          <div className="text-accent transition-transform duration-300 group-hover:scale-110">
            {item.icon}
          </div>
          <div>
            <h4 className="text-headline-md text-primary mb-4">{item.title}</h4>
            <p className="text-technical-sm text-neutral-400 leading-relaxed">
              {item.desc}
            </p>
          </div>
        </motion.div>
      ))}
    </div>
  </PageTransition>
);

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { ArrowUpRight } from "lucide-react";
import { PageTransition } from "../components/PageTransition";
import { PROJECTS } from "../data/constants";
import { motion } from "motion/react";

export const Work = () => (
  <PageTransition>
    <div className="flex justify-between items-end mb-20 border-l-2 border-accent pl-8">
      <div>
        <h2 className="text-headline-lg text-primary mb-2">Projects</h2>
        <p className="text-technical-sm text-neutral-500">Selected engineering work — Lab to Production</p>
      </div>
      <div className="hidden md:block font-mono text-[12px] text-neutral-500">
        [TOTAL_ITEMS: {PROJECTS.length.toString().padStart(2, '0')}]
      </div>
    </div>

    <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-neutral-800/50 technical-border">
      {PROJECTS.map((project, i) => (
        <motion.div 
          key={project.id}
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ delay: i * 0.05 }}
          className="bg-surface group overflow-hidden p-8 md:p-12 transition-colors hover:bg-neutral-900/50"
        >
          <div className="flex justify-between items-start mb-12">
            <span className="font-mono text-technical-xs text-accent">{project.id}/{project.tag}</span>
            <a 
              href={project.link} 
              target="_blank" 
              rel="noopener noreferrer"
              className="p-2 technical-border hover:border-accent transition-colors"
            >
              <ArrowUpRight className="w-5 h-5 text-neutral-500 group-hover:text-accent" />
            </a>
          </div>
          
          <div className="aspect-video mb-10 overflow-hidden technical-border bg-neutral-900">
            <img 
              src={project.image} 
              alt={project.title} 
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 grayscale group-hover:grayscale-0 opacity-70 group-hover:opacity-100" 
            />
          </div>

          <h3 className="text-headline-md text-primary mb-6 group-hover:text-accent transition-colors">{project.title}</h3>
          <p className="text-body-md text-neutral-400 mb-8 leading-relaxed line-clamp-3">{project.description}</p>

          <div className="flex flex-wrap gap-3">
            {project.tech.map(t => (
              <span key={t} className="px-3 py-1 technical-border text-[10px] font-mono text-neutral-500 uppercase tracking-widest">
                {t}
              </span>
            ))}
          </div>
        </motion.div>
      ))}
    </div>
  </PageTransition>
);

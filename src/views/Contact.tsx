/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Github, Linkedin, ArrowUpRight } from "lucide-react";
import { PageTransition } from "../components/PageTransition";

/** Vite resolves this to a served URL (filesystem paths are invalid in `img src`). */
const CONTACT_PHOTO_SRC = new URL("../data/IMG_3913.jpg", import.meta.url).href;

export const Contact = () => {
  const stack = ["JAVA", "PYTHON", "C++", "TYPESCRIPT", "NEXT.JS", "AWS"];

  const contactExperience = [
    {
      period: "JULY 2025 — DEC 2025",
      role: "Software Development Engineer Intern",
      company: "AMAZON",
      desc: "Built scalable data processing pipelines using Python/AWS and redesigned high-traffic job schedulers to reduce stale data accumulation by 87%."
    }
  ];

  return (
    <PageTransition className="py-20 px-6 md:px-24 max-w-[1440px] mx-auto">
      {/* Top Section: Photo + Bio */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-24 mb-32">
        <div className="lg:col-span-5">
          <div className="inline-flex items-center gap-2 mb-8">
            <span className="w-2 h-2 rounded-full bg-accent animate-pulse"></span>
            <span className="text-technical-xs text-accent uppercase tracking-widest">Available for selective collaborations</span>
          </div>
          
          <div className="technical-border aspect-[4/5] overflow-hidden hover:grayscale transition-all duration-700 bg-neutral-900 group">
            <img
              src={CONTACT_PHOTO_SRC}
              alt="Saransh Mehra"
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
          </div>
        </div>

        <div className="lg:col-span-7 flex flex-col justify-center pt-8 lg:pt-0">
          <h2 className="text-headline-md text-primary mb-12 uppercase tracking-tight font-bold">Code as Craft.</h2>
          
          <div className="space-y-8 max-w-2xl">
            <p className="text-body-lg text-neutral-300 leading-relaxed">
              I am a systems engineer and full-stack developer dedicated to the pursuit of digital precision. 
              My philosophy is rooted in the belief that software should be as resilient as it is beautiful. 
              I don't just write code; I engineer digital experiences that stand at the intersection of 
              technical brutality and user-centric elegance.
            </p>
            <p className="text-body-lg text-neutral-400 leading-relaxed font-light">
              Currently a B.Tech candidate at IIIT Pune and a former SDE Intern at Amazon, 
              I focus on building scalable systems and high-performance interfaces that empower 
              users through clarity and speed.
            </p>
          </div>

          <div className="mt-16">
            <h3 className="text-technical-xs text-accent uppercase tracking-[0.2em] mb-8">Stack & Technologies</h3>
            <div className="flex flex-wrap gap-2">
              {stack.map(item => (
                <span key={item} className="px-4 py-2 technical-border text-[10px] font-mono text-neutral-400 hover:text-accent hover:border-accent transition-all uppercase tracking-widest cursor-default">
                  {item}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Experience Section in Contact */}
      <div className="border-t border-neutral-800/50 pt-32 mb-48">
        <div className="flex justify-between items-end mb-16 px-2">
          <h3 className="text-headline-md text-primary uppercase font-bold">Experience</h3>
          <span className="text-technical-xs text-neutral-500 uppercase">Chronological / Technical</span>
        </div>

        <div className="space-y-1">
          {contactExperience.map((exp, idx) => (
            <div key={idx} className="grid grid-cols-1 md:grid-cols-12 gap-8 py-12 px-2 border-b border-neutral-800/30 group hover:bg-white/2 transition-colors">
              <div className="md:col-span-3">
                <span className="text-body-md text-neutral-500 font-mono">{exp.period}</span>
              </div>
              <div className="md:col-span-4 translate-y-[-1px]">
                <h4 className="text-headline-md text-primary mb-1">{exp.role}</h4>
                <p className="text-accent text-technical-sm inline-block border-b border-accent/30">{exp.company}</p>
              </div>
              <div className="md:col-span-5">
                <p className="text-body-md text-neutral-400 leading-relaxed font-light">{exp.desc}</p>
              </div>
            </div>
          ))}
          {/* Placeholder for more if any */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 py-12 px-2 border-b border-neutral-800/30 opacity-40">
             <div className="md:col-span-3">
                <span className="text-body-md text-neutral-600 font-mono">2022 — 2026</span>
              </div>
              <div className="md:col-span-4">
                <h4 className="text-headline-md text-neutral-500 mb-1">B.Tech in CSE</h4>
                <p className="text-neutral-600 text-technical-sm">IIIT PUNE</p>
              </div>
              <div className="md:col-span-5">
                <p className="text-body-md text-neutral-600 leading-relaxed font-light italic">Currently pursuing bachelor's degree with a focus on core computer science foundations and scalable engineering.</p>
              </div>
          </div>
        </div>
      </div>

      {/* Project Inquiry Section */}
      <div className="bg-neutral-900/40 technical-border p-16 md:p-32 text-center relative overflow-hidden group">
        <div className="absolute inset-0 grid-overlay opacity-50 z-0"></div>
        <div className="relative z-10">
          <span className="text-technical-xs text-neutral-500 uppercase tracking-[0.4em] mb-12 block">Project Inquiry</span>
          <a 
            href="mailto:mehrasaransh2004@gmail.com" 
            className="text-headline-lg md:text-headline-xl text-accent hover:text-white transition-colors duration-500 block mb-16 tracking-tighter"
          >
            MEHRASARANSH2004@GMAIL.COM
          </a>
          <div className="flex justify-center gap-12">
            <a href="https://github.com/ChadRabbit" className="flex items-center gap-2 text-technical-sm text-neutral-400 hover:text-white transition-all uppercase group/link">
              <Github className="w-4 h-4 group-hover/link:text-accent" />
              <span>Github</span>
              <ArrowUpRight className="w-3 h-3 text-neutral-600 opacity-0 group-hover/link:opacity-100 transition-all font-bold" />
            </a>
            <a href="https://www.linkedin.com/in/saransh-mehra-3722b1250/" className="flex items-center gap-2 text-technical-sm text-neutral-400 hover:text-white transition-all uppercase group/link">
              <Linkedin className="w-4 h-4 group-hover/link:text-accent" />
              <span>Linkedin</span>
              <ArrowUpRight className="w-3 h-3 text-neutral-600 opacity-0 group-hover/link:opacity-100 transition-all font-bold" />
            </a>
          </div>
        </div>
      </div>
    </PageTransition>
  );
};

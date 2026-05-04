/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Link } from "react-router-dom";
import { PageTransition } from "../components/PageTransition";

export const Home = () => (
  <PageTransition>
    <div className="max-w-6xl">
      <div className="inline-block py-1 px-4 mb-8 technical-border rounded-full bg-white/5">
        <span className="text-technical-xs text-accent-bright">SDE Intern @ Amazon | B.Tech CSE | IIIT Pune</span>
      </div>
      
      <h1 className="text-headline-xl text-primary mb-8 max-w-4xl tracking-tight">
        Saransh <span className="text-accent">Mehra</span>
      </h1>
      
      <p className="font-mono text-technical-sm text-on-surface-variant max-w-2xl leading-relaxed opacity-80 mb-12">
        // FULL-STACK ENGINEER SPECIALIZING IN DISTRIBUTED SYSTEMS, 
        CLOUD INFRASTRUCTURE, AND DATA QUALITY PIPELINES.
        TRANSFORMING ARCHITECTURAL CHALLENGES INTO CLOUD-NATIVE SOLUTIONS.
      </p>

      <div className="flex flex-wrap gap-4">
        <Link to="/work" className="px-8 py-4 bg-accent text-background text-technical-sm font-bold transition-all hover:scale-[1.02] active:scale-95 shadow-[0_0_20px_rgba(197,255,65,0.2)]">
          View Projects
        </Link>
        <Link to="/experience" className="px-8 py-4 bg-accent text-background text-technical-sm font-bold transition-all hover:scale-[1.02] active:scale-95 shadow-[0_0_20px_rgba(197,255,65,0.2)]">
          Experience
        </Link>
      </div>

      <div className="mt-24 grid grid-cols-1 md:grid-cols-2 gap-12 border-t border-neutral-800/50 pt-12">
        <div className="space-y-4">
          <h3 className="text-technical-sm text-accent">Education</h3>
          <p className="text-on-surface-variant leading-relaxed text-technical-sm">Indian Institute of Information Technology Pune</p>
          <p className="text-technical-xs text-neutral-500">Bachelor of Technology (CSE) | CGPA: 8.0</p>
          <p className="text-technical-xs text-neutral-500">Nov 2022 — May 2026</p>
        </div>
        <div className="space-y-4">
          <h3 className="text-technical-sm text-accent">Current Focus</h3>
          <p className="text-on-surface-variant leading-relaxed text-technical-sm">
            Optimizing large-scale data pipelines and building intelligent systems. Automating processes and improving efficiency.
          </p>
        </div>
      </div>
    </div>
  </PageTransition>
);

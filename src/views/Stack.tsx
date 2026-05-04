/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Terminal, Box, Cloud, Database } from "lucide-react";
import { PageTransition } from "../components/PageTransition";
import { TECH_STACK_DATA } from "../data/constants";

export const Stack = () => (
  <PageTransition>
    <div className="mb-20">
      <h2 className="text-headline-lg text-primary mb-2">Tech Stack</h2>
      <p className="text-technical-sm text-neutral-500 uppercase tracking-[0.2em]">The tools I use to build systems</p>
    </div>

    <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
      <div className="space-y-8">
        <h3 className="text-headline-md text-primary flex items-center gap-3">
          <Terminal className="text-accent" /> Languages
        </h3>
        <div className="grid grid-cols-1 gap-4">
          {TECH_STACK_DATA.languages.map(lang => (
            <div key={lang.name} className="flex items-center gap-4 p-4 technical-border glass-panel hover:border-accent/40 transition-colors">
              <span className="text-accent">{lang.icon}</span>
              <span className="text-technical-sm text-primary">{lang.name}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="space-y-8">
        <h3 className="text-headline-md text-primary flex items-center gap-3">
          <Box className="text-accent" /> Frameworks
        </h3>
        <div className="grid grid-cols-1 gap-4">
          {TECH_STACK_DATA.frameworks.map(fw => (
            <div key={fw.name} className="flex items-center gap-4 p-4 technical-border glass-panel hover:border-accent/40 transition-colors">
              <span className="text-accent">{fw.icon}</span>
              <span className="text-technical-sm text-primary">{fw.name}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="space-y-8">
        <h3 className="text-headline-md text-primary flex items-center gap-3">
          <Cloud className="text-accent" /> Cloud & DB
        </h3>
        <div className="grid grid-cols-1 gap-4">
          {TECH_STACK_DATA.cloud.map(cl => (
            <div key={cl.name} className="flex items-center gap-4 p-4 technical-border glass-panel hover:border-accent/40 transition-colors">
              <span className="text-accent">{cl.icon}</span>
              <span className="text-technical-sm text-primary">{cl.name}</span>
            </div>
          ))}
        </div>
      </div>
    </div>

    <div className="mt-24 p-12 technical-border glass-panel">
        <h3 className="text-headline-md text-primary mb-8 uppercase tracking-tight">Core Concepts</h3>
        <div className="flex flex-wrap gap-4">
            {["Object-Oriented Programming", "Data Structures & Algorithms", "REST APIs", "SDLC", "Debugging", "Event-Driven Architecture", "Scalable Systems"].map(concept => (
                <span key={concept} className="px-4 py-2 technical-border font-mono text-[12px] text-accent uppercase tracking-widest">
                    {concept}
                </span>
            ))}
        </div>
    </div>
  </PageTransition>
);

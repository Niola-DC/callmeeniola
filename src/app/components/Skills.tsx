import React from 'react';
import { ThemeProps } from '../types';

const skillsData: string[] = [
  "Next.js", "React", "TypeScript", "JavaScript", "Tailwind CSS", 
  "HTML", "CSS", "Git", 
  "Responsive Design", "UI/UX", "FireBase"
];

export default function Skills({ isDarkMode }: ThemeProps) {
  return (
    <section className={`py-20 px-6 ${isDarkMode ? 'bg-black/20' : 'bg-white/40'}`}>
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold mb-12 text-center">Skills</h2>
        <div className="flex flex-wrap justify-center gap-4">
          {skillsData.map((skill, idx) => (
            <div 
              key={idx} 
              className={`px-6 py-3 rounded-full hover:scale-110 transition-transform ${
                isDarkMode
                  ? 'bg-gradient-to-r from-amber-600/20 to-blue-900/20 border border-amber-400/30'
                  : 'bg-gradient-to-r from-amber-200 to-blue-200 border border-amber-400'
              }`}
            >
              {skill}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
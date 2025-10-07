'use client';

import React, { useState } from 'react';
import { AboutQuestion, ThemeProps } from '../types';

const aboutQuestionsData: AboutQuestion[] = [
  { 
    q: "Who am I?", 
    a: "I'm Eniola Fanegan — a passionate software engineer who loves building functional and user-friendly solutions that make life easier." 
  },
  { 
    q: "How long have I been in tech?", 
    a: "I've been in tech for about 2 years, growing from a foundation in Java into frontend and full-stack development." 
  },
  { 
    q: "What do I do?", 
    a: "I design and develop web applications using React on the frontend and Spring Boot on the backend. I enjoy creating clean interfaces and ensuring smooth communication between systems." 
  },
  { 
    q: "What inspires me?", 
    a: "I'm inspired by innovation and impact — the idea that a few lines of code can solve real-world problems and empower people globally keeps me motivated." 
  },
  { 
    q: "What am I learning?", 
    a: "I'm currently improving my full-stack development skills, diving deeper into API integration, React performance optimization, and backend scalability with Spring Boot." 
  },
  { 
    q: "What's my goal?", 
    a: "My goal is to become a highly skilled full-stack engineer, build impactful products, and eventually mentor other aspiring developers starting their own tech journeys." 
  },
  { 
    q: "What's my personality outside tech?", 
    a: "Outside tech, I’m creative, curious, and people-oriented — I love storytelling, teaching, exploring new ideas, and enjoying calm moments with good music or books." 
  }
];

export default function About({ isDarkMode }: ThemeProps) {
  const [activeQuestion, setActiveQuestion] = useState<number | null>(null);

  const toggleQuestion = (index: number): void => {
    setActiveQuestion(activeQuestion === index ? null : index);
  };

  return (
    <section id='about' className="py-20 px-6">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold mb-12 text-center">About me</h2>
        <div className="space-y-4">
          {aboutQuestionsData.map((item, idx) => (
            <div 
              key={idx} 
              className={`backdrop-blur-lg rounded-lg overflow-hidden ${
                isDarkMode
                  ? 'bg-white/5 border border-white/10'
                  : 'bg-white/80 border border-amber-200 shadow-lg'
              }`}
            >
              <button
                onClick={() => toggleQuestion(idx)}
                className={`w-full p-6 text-left transition flex justify-between items-center ${
                  isDarkMode ? 'hover:bg-white/5' : 'hover:bg-amber-50'
                }`}
              >
                <span className="font-semibold text-lg">{item.q}</span>
                <span className="text-2xl">{activeQuestion === idx ? '−' : '+'}</span>
              </button>
              {activeQuestion === idx && (
                <div className={`px-6 pb-6 pt-2 ${
                  isDarkMode ? 'text-gray-400' : 'text-gray-600'
                }`}>
                  {item.a}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
// app/page.tsx
'use client';

import React, { useState } from 'react';
import ThemeToggle from './components/ThemeToogle';
import Hero from './components/Hero';
import Projects from './components/Projects';
import Skills from './components/Skills';
import About from './components/About';
import Contact from './components/Contact';
import Header from './components/Header';



export default function Portfolio() {
  const [isDarkMode, setIsDarkMode] = useState<boolean>(true);

  const toggleTheme = (): void => {
    setIsDarkMode(!isDarkMode);
  };

  return (
    <div className={`min-h-screen transition-colors duration-300 ${
      isDarkMode 
        ? 'bg-gradient-to-br from-amber-950 via-blue-950 to-amber-900 text-white' 
        : 'bg-gradient-to-br from-amber-50 via-blue-50 to-amber-100 text-gray-900'
    }`}>
      <Header isDarkMode={isDarkMode}/>
      <ThemeToggle isDarkMode={isDarkMode} toggleTheme={toggleTheme} />
      <Hero isDarkMode={isDarkMode} />
      <Projects isDarkMode={isDarkMode} />
      <Skills isDarkMode={isDarkMode} />
      <About isDarkMode={isDarkMode} />
      <Contact isDarkMode={isDarkMode} />
      {/* <Footer isDarkMode={isDarkMode} /> */}
      <footer className="row-start-3 flex gap-[24px] flex-wrap items-center justify-center">
        {/* THE FOOTER */}
         <p>© 2025 Fanegan Eniola. Built with Next.js & Tailwind CSS</p>
      </footer>
    </div>
  );
}
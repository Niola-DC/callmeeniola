'use client';

import React, { useState } from 'react';
import { Github, Linkedin, Mail } from 'lucide-react';
import { ThemeProps } from '../types';
import ContactView from './ContactView';

export default function Contact({ isDarkMode }: ThemeProps) {
  const [isContactModalOpen, setIsContactModalOpen] = useState(false);

  return (
    <>
      <section id="contact" className={`py-20 px-6 ${isDarkMode ? 'bg-black/20' : 'bg-white/40'}`}>
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">Contact Me</h2>
          <p className={`text-xl mb-8 ${
            isDarkMode ? 'text-gray-300' : 'text-gray-700'
          }`}>
            Have a project in mind? Let&apos;s collaborate and bring your ideas to life.
          </p>
          <div className="flex gap-6 justify-center mb-8">
            <a 
              href="https://github.com/Niola-DC" 
              target="_blank" 
              rel="noopener noreferrer"
              className={`p-4 rounded-lg transition ${
                isDarkMode
                  ? 'bg-white/5 hover:bg-white/10'
                  : 'bg-white hover:bg-amber-50 shadow-lg'
              }`}
              aria-label="GitHub"
            >
              <Github size={32} />
            </a>
            <a 
              href="https://www.linkedin.com/in/eniola-c-fanegan-a50996234/" 
              target="_blank" 
              rel="noopener noreferrer"
              className={`p-4 rounded-lg transition ${
                isDarkMode
                  ? 'bg-white/5 hover:bg-white/10'
                  : 'bg-white hover:bg-amber-50 shadow-lg'
              }`}
              aria-label="LinkedIn"
            >
              <Linkedin size={32} />
            </a>
            <a 
              href="mailto:callmeeniola@gmail.com"
              className={`p-4 rounded-lg transition ${
                isDarkMode
                  ? 'bg-white/5 hover:bg-white/10'
                  : 'bg-white hover:bg-amber-50 shadow-lg'
              }`}
              aria-label="Email"
            >
              <Mail size={32} />
            </a>
          </div>
          <button 
            onClick={() => setIsContactModalOpen(true)}
            className={`px-8 py-4 rounded-lg text-lg font-semibold transition ${
              isDarkMode
                ? 'bg-gradient-to-r from-amber-600 to-yellow-600 hover:from-amber-700 hover:to-yellow-700'
                : 'bg-gradient-to-r from-amber-600 to-yellow-600 hover:from-amber-700 hover:to-yellow-700 text-white shadow-lg'
            }`}
          >
            Get In Touch
          </button>
        </div>
      </section>

      {/* Contact Modal */}
      <ContactView 
        isOpen={isContactModalOpen} 
        onClose={() => setIsContactModalOpen(false)}
        isDarkMode={isDarkMode}
      />
    </>
  );
}
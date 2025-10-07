'use client';

import React, { useState } from 'react';
import { X } from 'lucide-react';

interface ContactViewProps {
  isOpen: boolean;
  onClose: () => void;
  isDarkMode: boolean;
}

interface FormData {
  email: string;
  message: string;
}

export default function ContactView({ isOpen, onClose, isDarkMode }: ContactViewProps) {
  const [formData, setFormData] = useState<FormData>({
    email: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleClick = () => {
    setSubmitStatus('success');
    setFormData({
          email: '',
          message: ''
        });
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus('idle');
    setFormData({
          email: '',
          message: ''
        });

    // try {
    //   // Send email using API route
    //   const response = await fetch('/api/send-mail', {
    //     method: 'POST',
    //     headers: {
    //       'Content-Type': 'application/json',
    //     },
    //     body: JSON.stringify(formData),
    //   });

    //   if (response.ok) {
    //     setSubmitStatus('success');
    //     // Clear form
    //     setFormData({
    //       email: '',
    //       message: ''
    //     });
    //     // Close modal after 2 seconds
    //     setTimeout(() => {
    //       onClose();
    //       setSubmitStatus('idle');
    //     }, 2000);
    //   } else {
    //     setSubmitStatus('error');
    //   }
    // } catch (error) {
    //   console.error('Error sending email:', error);
    //   setSubmitStatus('error');
    // } finally {
    //   setIsSubmitting(false);
    // }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/80 backdrop-blur-sm"
        onClick={onClose}
      />
      
      {/* Modal Content */}
      <div className={`relative w-full max-w-2xl rounded-2xl p-8 ${
        isDarkMode 
          ? 'bg-gradient-to-br from-amber-950 via-blue-950 to-amber-900 text-white' 
          : 'bg-gradient-to-br from-amber-50 via-blue-50 to-amber-100 text-gray-900'
      } shadow-2xl`}>
        {/* Close Button */}
        <button
          onClick={onClose}
          className={`absolute top-4 right-4 p-2 rounded-full transition ${
            isDarkMode 
              ? 'hover:bg-white/10' 
              : 'hover:bg-gray-200'
          }`}
          aria-label="Close"
        >
          <X size={24} />
        </button>

        {/* Content */}
        <div className="text-center md:text-left">
          <h1 className="text-6xl md:text-8xl font-bold tracking-tighter mb-4">
            Say hi!
          </h1>
          <div className={`h-px w-full my-6 ${
            isDarkMode ? 'bg-gray-700' : 'bg-gray-300'
          }`}></div>
        </div>

        {/* <form onSubmit={handleSubmit} className="flex flex-col space-y-4 py-4"> */}
        <form className="flex flex-col space-y-4 py-4">

          <input 
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="YOUR EMAIL HERE :)"
            required
            className={`rounded-full px-6 py-4 w-full transition ${
              isDarkMode
                ? 'bg-transparent border border-gray-600 focus:border-amber-500'
                : 'bg-white border border-gray-400 focus:border-amber-600'
            } outline-none`}
          />
          
          <textarea
            name="message"
            value={formData.message}
            onChange={handleChange}
            placeholder="YOUR MESSAGE HERE :)"
            required
            rows={4}
            className={`rounded-3xl px-6 py-4 w-full transition resize-none ${
              isDarkMode
                ? 'bg-transparent border border-gray-600 focus:border-amber-500'
                : 'bg-white border border-gray-400 focus:border-amber-600'
            } outline-none`}
          />

          <button 
            type="submit"
            disabled={isSubmitting}
            onClick={handleClick}
            className={`rounded-full px-6 py-4 transition font-semibold ${
              isDarkMode
                ? 'bg-transparent border border-gray-600 hover:bg-amber-900/30 disabled:opacity-50'
                : 'bg-amber-600 text-white hover:bg-amber-700 disabled:opacity-50'
            }`}
          >
            {/* {isSubmitting ? 'SENDING...' : 'SEND MESSAGE'} */}
            SEND MESSAGE
          </button>

          {/* Status Messages */}
          {submitStatus === 'success' && (
            <p className={`text-center py-2 ${
              isDarkMode ? 'text-green-400' : 'text-green-600'
            }`}>
              ✓ Message sent successfully!
            </p>
          )}
          {submitStatus === 'error' && (
            <p className={`text-center py-2 ${
              isDarkMode ? 'text-red-400' : 'text-red-600'
            }`}>
              ✗ Failed to send message. Please try again.
            </p>
          )}
        </form>
      </div>
    </div>
  );
}
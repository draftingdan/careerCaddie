import { useState } from 'react';

interface CalendarModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function CalendarModal({ isOpen, onClose }: CalendarModalProps) {
  if (!isOpen) return null;

  const handleOpenCalendar = () => {
    window.open('https://calendar.app.google/jcPU54j3fF8865ch7', '_blank');
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-xl shadow-2xl max-w-md w-full">
        <div className="bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between">
          <h2 className="text-2xl font-bold text-gray-900">Schedule a Demo</h2>
          <button
            onClick={onClose}
            className="text-gray-500 hover:text-gray-700 transition text-2xl"
          >
            ×
          </button>
        </div>

        <div className="p-6 text-center">
          <p className="text-gray-600 mb-8">
            Book a time that works best for you. Our team will walk you through CareerCaddie and answer all your questions.
          </p>

          <button
            onClick={handleOpenCalendar}
            className="w-full py-3 bg-primary hover:bg-primary-dark text-white font-bold rounded-lg transition-all text-lg mb-4"
          >
            Open Google Calendar
          </button>

          <p className="text-sm text-gray-500 mb-4">Or reach out directly:</p>
          <a 
            href="mailto:hello@careercaddie.tech" 
            className="inline-block px-4 py-2 border border-primary text-primary hover:bg-primary hover:text-white rounded-lg transition-all font-medium"
          >
            hello@careercaddie.tech
          </a>
        </div>
      </div>
    </div>
  );
}

'use client';

import { useState } from 'react';
import CalendarModal from '@/components/CalendarModal';
import PilotApplicationModal from '@/components/PilotApplicationModal';
import EarlyAccessModal from '@/components/EarlyAccessModal';

export default function Home() {
  const [showCalendarModal, setShowCalendarModal] = useState(false);
  const [showPilotModal, setShowPilotModal] = useState(false);
  const [showEarlyAccessModal, setShowEarlyAccessModal] = useState(false);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="fixed top-0 w-full bg-white/95 backdrop-blur-sm border-b border-gray-100 z-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center text-white font-bold">
              C
            </div>
            <span className="font-bold text-lg">CareerCaddie</span>
          </div>
          <nav className="hidden md:flex items-center gap-8">
            <button
              onClick={() => scrollToSection('problem')}
              className="text-gray-600 hover:text-primary transition"
            >
              How it works
            </button>
            <button
              onClick={() => scrollToSection('solution')}
              className="text-gray-600 hover:text-primary transition"
            >
              Features
            </button>
            <button
              onClick={() => scrollToSection('pilot')}
              className="text-gray-600 hover:text-primary transition"
            >
              Pilot Program
            </button>
            <button
              onClick={() => setShowCalendarModal(true)}
              className="px-6 py-2 bg-primary text-white rounded-lg font-semibold hover:bg-primary-dark transition"
            >
              Request Demo
            </button>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-white to-gray-50">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-block mb-6 text-5xl">🏌️‍♂️</div>
          <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6 leading-tight">
            Land Your Next Role Like a Pro
          </h1>
          <p className="text-xl text-gray-600 mb-10 leading-relaxed max-w-3xl mx-auto">
            CareerCaddie brings structure, clarity, and momentum to the job search, helping individuals stay organized
            and giving organizations visibility into real outcomes.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
            <button 
              onClick={() => setShowCalendarModal(true)}
              className="px-8 py-4 bg-primary hover:bg-primary-dark text-white font-bold rounded-lg transition-all text-lg"
            >
              Request a Demo
            </button>
            <button 
              onClick={() => setShowPilotModal(true)}
              className="px-8 py-4 border-2 border-primary text-primary hover:bg-primary hover:text-white font-bold rounded-lg transition-all text-lg"
            >
              Join the Pilot Program
            </button>
          </div>
        </div>
      </section>

      {/* Problem Section */}
      <section id="problem" className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">The Problem</h2>
          <p className="text-xl text-primary font-semibold mb-12">Job searching is chaotic—and it shows in the results.</p>

          <div className="grid md:grid-cols-2 gap-12">
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-6">For job seekers</h3>
              <ul className="space-y-4 text-gray-600">
                <li className="flex gap-3">
                  <span className="text-primary font-bold">•</span>
                  <span>Applications scattered across spreadsheets, emails, and notes</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-primary font-bold">•</span>
                  <span>Missed follow-ups and lost opportunities</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-primary font-bold">•</span>
                  <span>No clear system or momentum</span>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-6">For organizations</h3>
              <ul className="space-y-4 text-gray-600">
                <li className="flex gap-3">
                  <span className="text-primary font-bold">•</span>
                  <span>No visibility into candidate activity</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-primary font-bold">•</span>
                  <span>Low engagement after workshops or coaching</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-primary font-bold">•</span>
                  <span>Difficult to measure placement success</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Solution Section */}
      <section id="solution" className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">The Solution</h2>
          <p className="text-xl text-gray-600 mb-12">A system built for how job searches actually work.</p>

          <div className="bg-white rounded-xl p-12 shadow-sm border border-gray-100 mb-12">
            <p className="text-gray-600 mb-8 leading-relaxed">
              CareerCaddie gives job seekers a structured, repeatable process while giving organizations the insight
              they need to improve outcomes.
            </p>

            <h3 className="text-2xl font-bold text-gray-900 mb-8">With CareerCaddie, users can:</h3>
            <div className="grid md:grid-cols-2 gap-8 mb-12">
              <div className="flex gap-4">
                <span className="text-3xl">📄</span>
                <div>
                  <h4 className="font-bold text-gray-900 mb-2">Manage resumes and cover letters</h4>
                  <p className="text-gray-600">Keep all application materials organized in one place.</p>
                </div>
              </div>

              <div className="flex gap-4">
                <span className="text-3xl">📊</span>
                <div>
                  <h4 className="font-bold text-gray-900 mb-2">Track applications like a pipeline</h4>
                  <p className="text-gray-600">See where every opportunity stands at a glance.</p>
                </div>
              </div>

              <div className="flex gap-4">
                <span className="text-3xl">👥</span>
                <div>
                  <h4 className="font-bold text-gray-900 mb-2">Organize contacts and networking</h4>
                  <p className="text-gray-600">Never lose a valuable connection or opportunity.</p>
                </div>
              </div>

              <div className="flex gap-4">
                <span className="text-3xl">📅</span>
                <div>
                  <h4 className="font-bold text-gray-900 mb-2">Schedule interviews and follow-ups</h4>
                  <p className="text-gray-600">Stay on top of every deadline and commitment.</p>
                </div>
              </div>

              <div className="md:col-span-2 flex gap-4">
                <span className="text-3xl">📝</span>
                <div>
                  <h4 className="font-bold text-gray-900 mb-2">Capture notes and next steps</h4>
                  <p className="text-gray-600">Document every interaction and decision point.</p>
                </div>
              </div>
            </div>

            <div className="bg-primary/5 border-l-4 border-primary p-6 rounded">
              <p className="text-gray-900 font-semibold">
                <span className="text-primary font-bold">Result:</span> Nothing falls through the cracks&mdash;and progress
                becomes measurable.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Golf Metaphor Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl font-bold text-gray-900 mb-4 text-center">
            A Smarter Way to Navigate the Job Search
          </h2>
          <p className="text-xl text-gray-600 text-center mb-12">
            Inspired by the discipline of golf, CareerCaddie helps users focus on the next best move&mdash;one step at a time.
          </p>

          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-gradient-to-br from-primary/10 to-primary/5 p-8 rounded-lg border border-primary/20">
              <p className="text-lg text-gray-600 mb-4">
                <span className="font-bold text-gray-900">Opportunities</span> become your &ldquo;course&rdquo;
              </p>
              <p className="text-lg text-gray-600 mb-4">
                <span className="font-bold text-gray-900">Applications</span> are your &ldquo;rounds&rdquo;
              </p>
              <p className="text-lg text-gray-600 mb-4">
                <span className="font-bold text-gray-900">Follow-ups</span> are your &ldquo;next shot&rdquo;
              </p>
              <p className="text-lg text-gray-600">
                <span className="font-bold text-gray-900">Progress</span> is your &ldquo;scorecard&rdquo;
              </p>
            </div>

            <div className="flex flex-col justify-center">
              <p className="text-lg text-gray-600 leading-relaxed">
                It&rsquo;s a familiar system that makes a complex process feel manageable&mdash;and even motivating.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Organizations Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Built for Organizations</h2>
          <p className="text-xl text-gray-600 mb-12">CareerCaddie isn&rsquo;t just a tool&mdash;it&rsquo;s a placement engine.</p>

          <div className="bg-white rounded-xl p-12 shadow-sm border border-gray-100">
            <h3 className="text-2xl font-bold text-gray-900 mb-8">Designed for:</h3>
            <ul className="space-y-3 mb-12 text-gray-600">
              <li className="flex gap-3">
                <span className="text-primary">→</span>
                <span>University career centers</span>
              </li>
              <li className="flex gap-3">
                <span className="text-primary">→</span>
                <span>Workforce development programs</span>
              </li>
              <li className="flex gap-3">
                <span className="text-primary">→</span>
                <span>Corporate HR and outplacement services</span>
              </li>
            </ul>

            <h3 className="text-2xl font-bold text-gray-900 mb-8">What you get:</h3>
            <div className="grid md:grid-cols-2 gap-6 mb-12">
              <div className="flex gap-3">
                <span className="text-2xl">📈</span>
                <div>
                  <p className="font-bold text-gray-900">Improved placement rates</p>
                </div>
              </div>
              <div className="flex gap-3">
                <span className="text-2xl">👀</span>
                <div>
                  <p className="font-bold text-gray-900">Visibility into candidate activity</p>
                </div>
              </div>
              <div className="flex gap-3">
                <span className="text-2xl">📊</span>
                <div>
                  <p className="font-bold text-gray-900">Reporting on engagement and outcomes</p>
                </div>
              </div>
              <div className="flex gap-3">
                <span className="text-2xl">🧭</span>
                <div>
                  <p className="font-bold text-gray-900">Standardized job search framework</p>
                </div>
              </div>
              <div className="md:col-span-2 flex gap-3">
                <span className="text-2xl">🤝</span>
                <div>
                  <p className="font-bold text-gray-900">Better coaching and accountability</p>
                </div>
              </div>
            </div>

            <button 
              onClick={() => setShowCalendarModal(true)}
              className="w-full py-4 bg-primary hover:bg-primary-dark text-white font-bold rounded-lg transition-all text-lg"
            >
              Book a Demo
            </button>
          </div>
        </div>
      </section>

      {/* Job Seekers Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">For Job Seekers</h2>
          <p className="text-xl text-gray-600 mb-12">Take control of your job search.</p>

          <div className="bg-gradient-to-br from-primary/5 to-transparent p-12 rounded-xl border border-primary/10">
            <h3 className="text-2xl font-bold text-gray-900 mb-8">CareerCaddie helps you:</h3>
            <ul className="space-y-4 mb-12 text-lg text-gray-600">
              <li className="flex gap-3">
                <span className="text-primary font-bold">✓</span>
                <span>Stay organized across every opportunity</span>
              </li>
              <li className="flex gap-3">
                <span className="text-primary font-bold">✓</span>
                <span>Follow through consistently</span>
              </li>
              <li className="flex gap-3">
                <span className="text-primary font-bold">✓</span>
                <span>Keep everything in one place</span>
              </li>
              <li className="flex gap-3">
                <span className="text-primary font-bold">✓</span>
                <span>Build momentum and confidence</span>
              </li>
            </ul>

            <button 
              onClick={() => setShowEarlyAccessModal(true)}
              className="w-full py-4 bg-primary hover:bg-primary-dark text-white font-bold rounded-lg transition-all text-lg"
            >
              Get Early Access
            </button>
          </div>
        </div>
      </section>

      {/* Pilot Section */}
      <section id="pilot" className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl font-bold text-gray-900 mb-4 text-center">Now onboarding pilot partners</h2>
          <p className="text-xl text-gray-600 text-center mb-12">
            We&rsquo;re working with a small group of organizations to shape CareerCaddie into the best job placement
            platform available.
          </p>

          <div className="bg-white rounded-xl p-12 shadow-sm border border-gray-100 mb-8">
            <h3 className="text-2xl font-bold text-gray-900 mb-8">Pilot partners get:</h3>
            <ul className="space-y-4 mb-12 text-gray-600">
              <li className="flex gap-3">
                <span className="text-primary font-bold">★</span>
                <span>Early access to the platform</span>
              </li>
              <li className="flex gap-3">
                <span className="text-primary font-bold">★</span>
                <span>Direct input into feature development</span>
              </li>
              <li className="flex gap-3">
                <span className="text-primary font-bold">★</span>
                <span>Preferred pricing</span>
              </li>
            </ul>

            <button 
              onClick={() => setShowPilotModal(true)}
              className="w-full py-4 bg-primary hover:bg-primary-dark text-white font-bold rounded-lg transition-all text-lg"
            >
              Apply for Pilot Program
            </button>
          </div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-primary to-primary-dark text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Bring structure to the job search&mdash;and results to your organization.
          </h2>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button 
              onClick={() => setShowCalendarModal(true)}
              className="px-8 py-4 bg-white text-primary hover:bg-gray-100 font-bold rounded-lg transition-all text-lg"
            >
              Request a Demo
            </button>
            <button 
              onClick={() => setShowPilotModal(true)}
              className="px-8 py-4 border-2 border-white text-white hover:bg-white hover:text-primary font-bold rounded-lg transition-all text-lg"
            >
              Join the Pilot
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-400 py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center text-white font-bold">
                  C
                </div>
                <span className="font-bold text-white">CareerCaddie</span>
              </div>
              <p className="text-sm">Bringing structure to the job search.</p>
            </div>
            <div>
              <h4 className="font-bold text-white mb-4">Product</h4>
              <ul className="space-y-2 text-sm">
                <li>
                  <a href="#" className="hover:text-primary transition">
                    Features
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-primary transition">
                    Pricing
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-primary transition">
                    Get Early Access
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold text-white mb-4">Company</h4>
              <ul className="space-y-2 text-sm">
                <li>
                  <a href="#" className="hover:text-primary transition">
                    About
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-primary transition">
                    Blog
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-primary transition">
                    Contact
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold text-white mb-4">Legal</h4>
              <ul className="space-y-2 text-sm">
                <li>
                  <a href="#" className="hover:text-primary transition">
                    Privacy
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-primary transition">
                    Terms
                  </a>
                </li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-700 pt-8 text-center">
            <p>&copy; 2026 CareerCaddie. All rights reserved.</p>
          </div>
        </div>
      </footer>

      {/* Modals */}
      <CalendarModal 
        isOpen={showCalendarModal} 
        onClose={() => setShowCalendarModal(false)} 
      />
      <PilotApplicationModal 
        isOpen={showPilotModal} 
        onClose={() => setShowPilotModal(false)} 
      />
      <EarlyAccessModal 
        isOpen={showEarlyAccessModal} 
        onClose={() => setShowEarlyAccessModal(false)} 
      />
    </div>
  );
}

"use client";

import React, { useState } from 'react';
import { ArrowRight, ArrowLeft, CheckCircle2, Building, ShieldAlert, Cpu, Clock, Phone, ListChecks, HelpCircle, CalendarDays } from 'lucide-react';

export default function OnboardingWizard() {
  const [currentStep, setCurrentStep] = useState(1);
  const totalSteps = 9;

  const stepsData = [
    { title: "Business Name", desc: "What should customers call you?", icon: <Building size={18} /> },
    { title: "Business Category", desc: "Classify your workspace vertical.", icon: <ListChecks size={18} /> },
    { title: "Business Address", desc: "Where is your facility located?", icon: <Building size={18} /> },
    { title: "Business Hours", desc: "Define your operational intervals.", icon: <Clock size={18} /> },
    { title: "Services Offered", desc: "What items can customers book?", icon: <CalendarDays size={18} /> },
    { title: "Frequently Asked Questions", desc: "Provide basic core answers.", icon: <HelpCircle size={18} /> },
    { title: "Appointment Settings", desc: "Configure timing configurations.", icon: <CalendarDays size={18} /> },
    { title: "AI Receptionist Personality", desc: "Define agent conversation behavior.", icon: <Cpu size={18} /> },
    { title: "Phone Number Connection", desc: "Activate automated voice streaming.", icon: <Phone size={18} /> },
  ];

  const handleNext = () => {
    if (currentStep < totalSteps) setCurrentStep(currentStep + 1);
  };

  const handleBack = () => {
    if (currentStep > 1) setCurrentStep(currentStep - 1);
  };

  const calculateProgress = () => {
    return (currentStep / totalSteps) * 100;
  };

  return (
    <div className="bg-slate-950 text-slate-100 min-h-screen font-sans flex flex-col justify-between p-6">
      {/* Visual Navigation Progress Indicator */}
      <div className="max-w-3xl mx-auto w-full pt-8">
        <div className="flex items-center justify-between mb-4">
          <span className="text-xs uppercase tracking-wider font-semibold text-indigo-400">Setup Wizard Pipeline</span>
          <span className="text-sm font-mono text-slate-400">Step {currentStep} of {totalSteps}</span>
        </div>
        <div className="w-full h-2 bg-slate-900 rounded-full overflow-hidden border border-slate-800">
          <div 
            className="h-full bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 transition-all duration-300 ease-out"
            style={{ width: `${calculateProgress()}%` }}
          />
        </div>
      </div>

      {/* Dynamic Content Panel Viewport */}
      <main className="max-w-xl mx-auto w-full my-auto bg-slate-900/40 border border-slate-800/80 rounded-2xl p-8 shadow-2xl relative">
        <div className="flex items-center space-x-3 mb-6">
          <div className="p-3 bg-indigo-950/60 border border-indigo-900/40 rounded-xl text-indigo-400">
            {stepsData[currentStep - 1].icon}
          </div>
          <div>
            <h2 className="text-xl font-bold text-white">{stepsData[currentStep - 1].title}</h2>
            <p className="text-sm text-slate-400">{stepsData[currentStep - 1].desc}</p>
          </div>
        </div>

        {/* Modular Layout Conditional Render Fields */}
        <div className="mt-8 min-h-[160px]">
          {currentStep === 1 && (
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-wider text-slate-400">Corporate Title</label>
              <input type="text" placeholder="e.g. Acme Dental Care" className="w-full bg-slate-950 border border-slate-800 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 rounded-xl px-4 py-3 text-sm text-slate-100 outline-none transition" />
            </div>
          )}

          {currentStep === 8 && (
            <div className="space-y-3">
              <label className="text-xs font-bold uppercase tracking-wider text-slate-400">Agent Tone Profiles</label>
              <div className="grid grid-cols-2 gap-3">
                {["Professional", "Friendly", "Casual", "Luxury"].map((tone) => (
                  <button key={tone} className="p-4 bg-slate-950 border border-slate-800 hover:border-indigo-500 rounded-xl text-left text-sm font-medium transition">
                    ✨ {tone}
                  </button>
                ))}
              </div>
            </div>
          )}

          {currentStep !== 1 && currentStep !== 8 && (
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-wider text-slate-400">Configuration Input</label>
              <input type="text" placeholder={`Enter operational details...`} className="w-full bg-slate-950 border border-slate-800 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 rounded-xl px-4 py-3 text-sm text-slate-100 outline-none transition" />
            </div>
          )}
        </div>

        {/* Global Pipeline Execution Switches */}
        <div className="flex items-center justify-between border-t border-slate-800/80 pt-6 mt-8">
          <button 
            onClick={handleBack}
            disabled={currentStep === 1}
            className="flex items-center space-x-2 text-sm font-medium text-slate-400 hover:text-slate-100 disabled:opacity-40 disabled:hover:text-slate-400 transition"
          >
            <ArrowLeft size={16} />
            <span>Back</span>
          </button>

          <button 
            onClick={handleNext}
            className="bg-indigo-600 hover:bg-indigo-500 text-sm font-semibold text-white px-5 py-2.5 rounded-xl transition flex items-center space-x-2 shadow-lg shadow-indigo-600/10"
          >
            <span>{currentStep === totalSteps ? "Finish Setup" : "Continue"}</span>
            <ArrowRight size={16} />
          </button>
        </div>
      </main>

      {/* Decorative Branding Frame */}
      <footer className="text-center py-6">
        <span className="text-xs text-slate-600 font-medium tracking-wide">🤖 AI Receptionist Deployment Suite</span>
      </footer>
    </div>
  );
}

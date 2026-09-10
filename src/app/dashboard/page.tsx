"use client";

import React, { useState } from 'react';
import { Phone, Clock, UserCheck, Activity, Volume2, MessageSquare, Sparkles, Languages, ArrowLeft } from 'lucide-react';

export default function CompleteCRMDashboard() {
  const [selectedVoice, setSelectedVoice] = useState('Rachel');
  const [selectedTone, setSelectedTone] = useState('Professional');

  const stats = [
    { title: "Total Inbound Calls", value: "1,248", icon: <Phone size={16} className="text-indigo-400" /> },
    { title: "Avg Call Duration", value: "2m 14s", icon: <Clock size={16} className="text-indigo-400" /> },
    { title: "Leads Captured", value: "312", icon: <UserCheck size={16} className="text-indigo-400" /> },
    { title: "AI Accuracy Rate", value: "98.4%", icon: <Activity size={16} className="text-indigo-400" /> },
  ];

  const voices = [
    { name: "Rachel", accent: "US Female", desc: "Warm, professional, ideal for medical and clinical spaces." },
    { name: "Drew", accent: "US Male", desc: "Deep, calm, perfect for legal, corporate or real estate offices." },
    { name: "Charlotte", accent: "UK Female", desc: "Crisp, polite, excellent for premium luxury hospitality." }
  ];

  const crmLeads = [
    { name: "Alexander Wright", phone: "+1 (555) 019-2834", interest: "Dental Cleaning", date: "Sep 9, 2026", status: "Scheduled", tagColor: "bg-emerald-950/40 text-emerald-400 border-emerald-900/50" },
    { name: "Sarah Jenkins", phone: "+1 (555) 014-9921", interest: "Teeth Whitening", date: "Sep 8, 2026", status: "Hot Lead", tagColor: "bg-indigo-950/40 text-indigo-400 border-indigo-900/50" },
    { name: "Marcus Brody", phone: "+1 (555) 017-8832", interest: "Pricing Inquiry", date: "Sep 8, 2026", status: "Follow-up", tagColor: "bg-slate-900 text-slate-400 border-slate-800" },
    { name: "Elena Rostova", phone: "+1 (555) 012-4411", interest: "Urgent Root Canal", date: "Sep 7, 2026", status: "Callback", tagColor: "bg-rose-950/40 text-rose-400 border-rose-900/50" }
  ];

  return (
    <div className="bg-slate-950 text-slate-100 min-h-screen font-sans antialiased p-6 pb-12 selection:bg-indigo-500 selection:text-white">
      {/* Header Framework */}
      <header className="border-b border-slate-900 pb-5 flex items-center justify-between mb-8">
        <div className="flex items-center space-x-3">
          <span className="bg-indigo-600 p-2 rounded-lg text-sm shadow-lg shadow-indigo-600/20">🤖</span>
          <div>
            <h1 className="text-lg font-bold text-white tracking-tight">AI Receptionist Control Center</h1>
            <p className="text-xs text-slate-500 font-mono">live-agent-monitoring.active</p>
          </div>
        </div>
        <a href="/" className="flex items-center space-x-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-slate-900 border border-slate-800 text-slate-300 hover:text-white transition">
          <ArrowLeft size={13} />
          <span>Back to Setup Wizard</span>
        </a>
      </header>

      <main className="max-w-7xl mx-auto space-y-8">
        {/* Analytics Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, i) => (
            <div key={i} className="bg-slate-900/40 border border-slate-800/80 p-6 rounded-2xl shadow-xl">
              <div className="flex items-center justify-between mb-4">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-400">{stat.title}</span>
                <div className="p-2 bg-slate-950 border border-slate-800 rounded-xl">{stat.icon}</div>
              </div>
              <span className="text-3xl font-extrabold text-white tracking-tight">{stat.value}</span>
            </div>
          ))}
        </div>

        {/* Voice Selectors Grid */}
        <div className="bg-slate-900/20 border border-slate-800/60 rounded-2xl p-6 shadow-xl grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-6">
            <div>
              <h2 className="text-xl font-bold text-white flex items-center gap-2 mb-4">
                <Volume2 className="text-indigo-400" size={22} />
                AI Voice Agent Configuration
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {voices.map((voice) => (
                  <button
                    key={voice.name}
                    onClick={() => setSelectedVoice(voice.name)}
                    className={`p-4 rounded-xl border text-left transition flex flex-col justify-between ${
                      selectedVoice === voice.name ? 'border-indigo-500 bg-indigo-950/20' : 'bg-slate-950 border-slate-800 text-slate-400 hover:border-slate-700'
                    }`}
                  >
                    <span className="font-bold text-white text-sm">{voice.name}</span>
                    <span className="text-[10px] text-slate-500 font-mono mt-1">{voice.accent}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Personality Tone Matrix */}
          <div className="bg-slate-950 border border-slate-800 rounded-xl p-5 space-y-4">
            <label className="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
              <Sparkles size={14} className="text-indigo-400" />Tone Controls
            </label>
            <div className="grid grid-cols-1 gap-2">
              {["Professional", "Empathetic & Warm"].map((tone) => (
                <button 
                  key={tone} 
                  onClick={() => setSelectedTone(tone)} 
                  className={`w-full p-2.5 rounded-lg text-left text-xs border transition ${
                    selectedTone === tone ? 'border-indigo-500 bg-indigo-950/20 text-indigo-300' : 'border-slate-900 text-slate-400 hover:border-slate-800'
                  }`}
                >
                  {tone}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Lead Capture CRM Hub Table */}
        <div className="bg-slate-900/20 border border-slate-800/60 rounded-2xl p-6 shadow-xl">
          <div className="border-b border-slate-800 pb-4 mb-4">
            <h2 className="text-xl font-bold text-white">Lead Capture CRM Hub</h2>
            <p className="text-sm text-slate-400 mt-1">Real-time caller data logged straight from telephony endpoints.</p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-800 text-[11px] font-bold uppercase tracking-wider text-slate-500">
                  <th className="pb-3 pl-2">Customer Profile</th>
                  <th className="pb-3">Intent Interest</th>
                  <th className="pb-3">Captured Date</th>
                  <th className="pb-3 pr-2 text-right">Lifecycle Tag</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-900">
                {crmLeads.map((lead, index) => (
                  <tr key={index} className="group hover:bg-slate-900/30 transition">
                    <td className="py-4 pl-2">
                      <div className="font-bold text-sm text-slate-200">{lead.name}</div>
                      <div className="text-xs text-slate-500 font-mono mt-0.5">{lead.phone}</div>
                    </td>
                    <td className="py-4 text-sm text-slate-300 font-medium">{lead.interest}</td>
                    <td className="py-4 text-xs text-slate-500 font-mono">{lead.date}</td>
                    <td className="py-4 pr-2 text-right">
                      <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold border ${lead.tagColor}`}>
                        {lead.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </main>
    </div>
  );
}
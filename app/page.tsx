'use client';
import React, { useState } from 'react';
import Head from 'next/head';

export default function EasterParty() {
  const [loading, setLoading] = useState(false);

  const handlePayment = () => {
    // This would trigger your Paystack Popup
    console.log("Redirecting to Paystack...");
  };

  return (
    <div className="bg-slate-950 text-white min-h-screen font-sans selection:bg-lime-400 selection:text-black">
      <Head>
        <title>Sky's Easter Oasis | The House Party</title>
      </Head>

      {/* Hero Section */}
      <nav className="p-6 flex justify-between items-center border-b border-white/10">
        <h1 className="text-2xl font-black tracking-tighter">SKY <span className="text-lime-400">FIT</span></h1>
        <div className="hidden md:block text-sm uppercase tracking-widest text-slate-400">Easter House Party 2026</div>
      </nav>

      <main className="max-w-4xl mx-auto px-6 py-12 text-center">
        <div className="mb-8 inline-block px-4 py-1 border border-lime-400/30 rounded-full bg-lime-400/10 text-lime-400 text-xs font-bold uppercase tracking-widest">
          Limited Slots Available
        </div>
        
        <h2 className="text-5xl md:text-7xl font-extrabold mb-6 leading-tight">
          THE <span className="text-transparent bg-clip-text bg-gradient-to-r from-lime-400 to-emerald-500">AFTERBURN</span> OASIS.
        </h2>
        
        <p className="text-slate-400 text-lg md:text-xl mb-10 max-w-2xl mx-auto">
          Sky is taking the gym to the villa. PS5 tournaments, premium chops, and the best crowd in the city. 
          <span className="block mt-2 font-semibold text-white">Dress Code: Athleisure Chic.</span>
        </p>

        {/* Pricing Cards */}
        <div className="grid md:grid-cols-2 gap-6 mb-16">
          <div className="p-8 rounded-3xl bg-slate-900 border border-white/5 hover:border-lime-400/50 transition-all group">
            <h3 className="text-xl font-bold mb-2">Gents</h3>
            <div className="text-4xl font-black mb-4">₦10,000</div>
            <p className="text-slate-400 text-sm mb-6">Full access + Welcome drink + Games</p>
            <button 
              onClick={handlePayment}
              className="w-full py-4 bg-lime-400 text-black font-bold rounded-xl hover:scale-105 transition-transform"
            >
              SECURE MY SPOT
            </button>
          </div>

          <div className="p-8 rounded-3xl bg-slate-900 border border-white/5 hover:border-pink-500/50 transition-all">
            <h3 className="text-xl font-bold mb-2 text-pink-500">Ladies</h3>
            <div className="text-4xl font-black mb-4">FREE</div>
            <p className="text-slate-400 text-sm mb-6">RSVP required for entry list</p>
            <button className="w-full py-4 border border-pink-500 text-pink-500 font-bold rounded-xl hover:bg-pink-500 hover:text-white transition-all">
              GET INVITE
            </button>
          </div>
        </div>

        {/* Features/Agenda */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-left">
          {[
            ['🎮', 'PS5 Tourney'],
            ['🍹', 'Bottomless Chops'],
            ['🔊', 'Sky\'s Curated Beats'],
            ['🏆', 'Squat-Off Prize'],
          ].map(([emoji, text]) => (
            <div key={text} className="p-4 bg-slate-900/50 rounded-2xl border border-white/5">
              <span className="text-2xl mb-2 block">{emoji}</span>
              <span className="font-semibold text-sm">{text}</span>
            </div>
          ))}
        </div>
      </main>

      <footer className="py-12 border-t border-white/5 text-center text-slate-500 text-sm">
        <p>© 2026 Sky Fit Community. All gains reserved.</p>
      </footer>
    </div>
  );
}
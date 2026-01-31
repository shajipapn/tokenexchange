'use client';

import TokenSwapper from '@/components/TokenSwapper';
import ExchangeRateChart from '@/components/ExchangeRateChart';
import CurrencySwap from '@/components/CurrencySwap';
import WalletConnect from '@/components/WalletConnect';
import { Zap, Activity, Shield, ArrowRight } from 'lucide-react';



export default function Home() {
  return (
    <main className="min-h-screen relative z-10" style={{background: 'linear-gradient(180deg, #0d2d4a 0%, #1a3a52 30%, #1f2d4d 60%, #0f1f35 100%)'}}>
      {/* Navigation */}
      <nav className="sticky top-0 z-50 glass border-b border-slate-700/50 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-pink-500 to-blue-600 flex items-center justify-center">
                <Zap className="w-6 h-6 text-white" />
              </div>
              <h1 className="text-xl font-bold bg-gradient-to-r from-pink-500 to-blue-500 bg-clip-text text-transparent">TokenSwap</h1>
            </div>
            <WalletConnect />
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative py-20 px-4 overflow-hidden">
        {/* Background glow effect */}
        <div className="absolute inset-0 -z-10">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-indigo-500/10 rounded-full blur-3xl opacity-20"></div>
        </div>

        <div className="max-w-6xl mx-auto">
          {/* Main heading and subheading */}
          <div className="text-center mb-16">
            <h2 className="text-5xl sm:text-6xl font-bold mb-6">
              Trade Crypto with <span className="bg-gradient-to-r from-pink-500 to-blue-500 bg-clip-text text-transparent">Lightning Speed</span>
            </h2>
            <p className="text-xl text-slate-400 mb-8 max-w-2xl mx-auto">
              Swap tokens instantly with the best rates and lowest fees on the network. Secure, fast, and decentralized.
            </p>
          </div>

          {/* Feature Cards */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-16">
            <div className="rounded-xl p-6 box-3d gradient-box-pink-blue hover:border-green-500 cursor-pointer">
              <Activity className="w-10 h-10 bg-gradient-to-r from-pink-500 to-blue-500 bg-clip-text text-transparent mb-4 transition-all duration-300 group-hover:from-green-500 group-hover:to-emerald-500" />
              <h3 className="text-xl font-semibold mb-2 transition-colors duration-300 hover:text-green-400">Lightning Fast</h3>
              <p className="text-slate-400 transition-colors duration-300 hover:text-slate-300">Execute swaps in milliseconds with optimized routing</p>
            </div>
            <div className="rounded-xl p-6 box-3d gradient-box-pink-blue hover:border-green-500 cursor-pointer">
              <Shield className="w-10 h-10 bg-gradient-to-r from-pink-500 to-blue-500 bg-clip-text text-transparent mb-4 transition-all duration-300 hover:from-green-500 hover:to-emerald-500" />
              <h3 className="text-xl font-semibold mb-2 transition-colors duration-300 hover:text-green-400">Secure & Audited</h3>
              <p className="text-slate-400 transition-colors duration-300 hover:text-slate-300">Smart contracts verified by leading security firms</p>
            </div>
            <div className="rounded-xl p-6 box-3d gradient-box-pink-blue hover:border-green-500 cursor-pointer">
              <Zap className="w-10 h-10 bg-gradient-to-r from-pink-500 to-blue-500 bg-clip-text text-transparent mb-4 transition-all duration-300 hover:from-green-500 hover:to-emerald-500" />
              <h3 className="text-xl font-semibold mb-2 transition-colors duration-300 hover:text-green-400">Lowest Fees</h3>
              <p className="text-slate-400 transition-colors duration-300 hover:text-slate-300">Just 0.25% swap fee with no hidden charges</p>
            </div>
            <div className="rounded-xl p-6 box-3d gradient-box-pink-blue hover:border-green-500 cursor-pointer">
              <div className="w-10 h-10 rounded-lg bg-gradient-to-r from-pink-500 to-blue-500 flex items-center justify-center mb-4">
                <span className="text-white font-bold text-lg">$</span>
              </div>
              <h3 className="text-xl font-semibold mb-2 transition-colors duration-300 hover:text-green-400">Trade Crypto with USD</h3>
              <p className="text-slate-400 transition-colors duration-300 hover:text-slate-300">Convert and trade directly using fiat currency</p>
            </div>
          </div>

          {/* Swap Component and Chart */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="hover:scale-105 transition-transform duration-300">
              <TokenSwapper />
            </div>
            <div className="hover:scale-105 transition-transform duration-300">
              <ExchangeRateChart />
            </div>
            <div className="hover:scale-105 transition-transform duration-300">
              <CurrencySwap />
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="relative py-16 px-4 border-t border-slate-700/50">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="rounded-xl p-6 box-3d gradient-box-pink-blue text-center">
              <h3 className="text-3xl font-bold bg-gradient-to-r from-pink-500 to-blue-500 bg-clip-text text-transparent mb-2">$2.4B+</h3>
              <p className="text-slate-400">Total Volume</p>
            </div>
            <div className="rounded-xl p-6 box-3d gradient-box-pink-blue text-center">
              <h3 className="text-3xl font-bold bg-gradient-to-r from-pink-500 to-blue-500 bg-clip-text text-transparent mb-2">500K+</h3>
              <p className="text-slate-400">Active Users</p>
            </div>
            <div className="rounded-xl p-6 box-3d gradient-box-pink-blue text-center">
              <h3 className="text-3xl font-bold bg-gradient-to-r from-pink-500 to-blue-500 bg-clip-text text-transparent mb-2">10K+</h3>
              <p className="text-slate-400">Tokens Supported</p>
            </div>
            <div className="rounded-xl p-6 box-3d gradient-box-pink-blue text-center">
              <h3 className="text-3xl font-bold bg-gradient-to-r from-pink-500 to-blue-500 bg-clip-text text-transparent mb-2">99.9%</h3>
              <p className="text-slate-400">Uptime</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative py-16 px-4">
        <div className="rounded-2xl border border-pink-500/50 p-12 text-center box-3d gradient-box-pink-blue hover:border-green-500 cursor-pointer">
          <h3 className="text-3xl font-bold mb-4 transition-colors duration-300 hover:text-green-400">Ready to Swap?</h3>
          <p className="text-slate-400 mb-8 transition-colors duration-300 hover:text-slate-300">Connect your wallet to start trading tokens instantly</p>
          <button className="inline-flex items-center gap-2 px-8 py-3 bg-gradient-to-r from-pink-500 to-blue-600 hover:from-green-500 hover:to-emerald-600 rounded-lg hover:shadow-lg hover:shadow-green-500/20 transition-all duration-300 font-semibold">
            Connect Wallet <ArrowRight className="w-5 h-5" />
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-700/50 py-8 px-4">
        <div className="max-w-7xl mx-auto text-center text-sm text-slate-500">
          <p>&copy; 2024 TokenSwap. All rights reserved. Secure, decentralized token swapping.</p>
        </div>
      </footer>
    </main>
  );
}



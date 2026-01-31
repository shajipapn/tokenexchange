'use client';

import { useState } from 'react';
import { ArrowRightLeft, TrendingUp, Zap } from 'lucide-react';

interface Token {
  symbol: string;
  name: string;
  decimals: number;
  address: string;
}

const mockTokens: Token[] = [
  { symbol: 'ETH', name: 'Ethereum', decimals: 18, address: '0x' },
  { symbol: 'USDC', name: 'USD Coin', decimals: 6, address: '0x' },
  { symbol: 'DAI', name: 'Dai Stablecoin', decimals: 18, address: '0x' },
  { symbol: 'USDT', name: 'Tether', decimals: 6, address: '0x' },
];

export default function TokenSwapper() {
  const [fromToken, setFromToken] = useState<Token>(mockTokens[0]);
  const [toToken, setToToken] = useState<Token>(mockTokens[1]);
  const [fromAmount, setFromAmount] = useState('');
  const [toAmount, setToAmount] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSwapTokens = () => {
    setFromToken(toToken);
    setToToken(fromToken);
  };

  const handleSwap = async () => {
    if (!fromAmount) {
      alert('Please enter an amount');
      return;
    }

    setLoading(true);
    // Simulate swap
    setTimeout(() => {
      setLoading(false);
      alert('Swap executed successfully!');
      setFromAmount('');
      setToAmount('');
    }, 2000);
  };

  const calculateOutput = (input: string) => {
    if (!input) {
      setToAmount('');
      return;
    }
    // Mock calculation (1:1 for demo)
    setToAmount(input);
  };

  return (
    <div className="w-full mx-auto animate-slide-up">
      <div className="flip-card rounded-2xl p-6 border border-pink-500/40 box-3d gradient-box-pink-blue bg-gradient-to-br from-blue-900/20 via-pink-900/10 to-blue-800/20 backdrop-blur-xl hover:border-green-500 cursor-pointer">
        {/* Header */}
        <div className="mb-8">
          <h2 className="text-2xl font-bold bg-gradient-to-r from-pink-500 to-blue-500 bg-clip-text text-transparent mb-2 transition-all duration-300 hover:from-green-500 hover:to-emerald-500">Token Swap</h2>
          <p className="text-slate-400 text-sm transition-colors duration-300 hover:text-green-400">Exchange your tokens instantly</p>
        </div>

        {/* From Token */}
        <div className="mb-4">
          <label className="text-sm font-semibold text-slate-300 mb-2 block">
            From
          </label>
          <div className="flex gap-3">
            <div className="flex-1">
              <input
                type="number"
                value={fromAmount}
                onChange={(e) => {
                  setFromAmount(e.target.value);
                  calculateOutput(e.target.value);
                }}
                placeholder="0.00"
                className="w-full bg-slate-800/50 border border-red-500/30 rounded-lg px-4 py-3 text-white placeholder-slate-500 focus:outline-none focus:border-pink-500 focus:ring-1 focus:ring-red-500/50"
              />
            </div>
            <select
              value={fromToken.symbol}
              onChange={(e) => {
                const token = mockTokens.find((t) => t.symbol === e.target.value);
                if (token) setFromToken(token);
              }}
              className="bg-slate-800/50 border border-red-500/30 rounded-lg px-3 py-3 text-white focus:outline-none focus:border-pink-500"
            >
              {mockTokens.map((token) => (
                <option key={token.symbol} value={token.symbol}>
                  {token.symbol}
                </option>
              ))}
            </select>
          </div>
          <p className="text-xs text-slate-500 mt-2">
            Balance: <span className="bg-gradient-to-r from-pink-500 to-blue-500 bg-clip-text text-transparent">0.00</span>
          </p>
        </div>

        {/* Swap Button */}
        <div className="flex justify-center mb-4">
          <button
            onClick={handleSwapTokens}
            className="p-3 rounded-lg bg-red-500/20 border border-red-500/50 hover:bg-green-500/30 hover:border-green-500 transition-all duration-300"
          >
            <ArrowRightLeft size={20} className="bg-gradient-to-r from-red-500 to-pink-500 bg-clip-text text-transparent transition-all duration-300 hover:from-green-500 hover:to-emerald-500" />
          </button>
        </div>

        {/* To Token */}
        <div className="mb-6">
          <label className="text-sm font-semibold text-slate-300 mb-2 block">
            To
          </label>
          <div className="flex gap-3">
            <div className="flex-1">
              <input
                type="number"
                value={toAmount}
                readOnly
                placeholder="0.00"
                className="w-full bg-slate-800/50 border border-red-500/30 rounded-lg px-4 py-3 text-white placeholder-slate-500 focus:outline-none cursor-not-allowed opacity-75"
              />
            </div>
            <select
              value={toToken.symbol}
              onChange={(e) => {
                const token = mockTokens.find((t) => t.symbol === e.target.value);
                if (token) setToToken(token);
              }}
              className="bg-slate-800/50 border border-red-500/30 rounded-lg px-3 py-3 text-white focus:outline-none focus:border-pink-500"
            >
              {mockTokens.map((token) => (
                <option key={token.symbol} value={token.symbol}>
                  {token.symbol}
                </option>
              ))}
            </select>
          </div>
          <p className="text-xs text-slate-500 mt-2">
            You will receive: <span className="bg-gradient-to-r from-pink-500 to-blue-500 bg-clip-text text-transparent">{toAmount || '0.00'}</span>
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 gap-3 mb-6">
          <div className="rounded-lg p-3 border border-pink-500/40 bg-gradient-to-br from-blue-900/30 to-pink-900/20 backdrop-blur-sm box-3d">
            <p className="text-xs text-slate-500 mb-1 flex items-center gap-1">
              <TrendingUp size={14} /> Price Impact
            </p>
            <p className="text-sm font-semibold text-white">0.05%</p>
          </div>
          <div className="rounded-lg p-3 border border-pink-500/40 bg-gradient-to-br from-blue-900/30 to-pink-900/20 backdrop-blur-sm box-3d">
            <p className="text-xs text-slate-500 mb-1 flex items-center gap-1">
              <Zap size={14} /> Fee
            </p>
            <p className="text-sm font-semibold text-white">0.30%</p>
          </div>
        </div>

        {/* Swap Button */}
        <button
          onClick={handleSwap}
          disabled={!fromAmount || loading}
          className={`w-full py-3 rounded-lg font-semibold transition-all duration-300 flex items-center justify-center gap-2 ${
            fromAmount && !loading
              ? 'bg-gradient-to-r from-pink-500 to-blue-600 hover:from-green-500 hover:to-emerald-600 hover:shadow-lg hover:shadow-green-500/40 text-white glow-pulse'
              : 'bg-slate-700/50 text-slate-400 cursor-not-allowed'
          }`}
        >
          {loading ? (
            <>
              <div className="animate-spin">⚙️</div>
              Processing...
            </>
          ) : (
            'Swap Tokens'
          )}
        </button>
      </div>
    </div>
  );
}

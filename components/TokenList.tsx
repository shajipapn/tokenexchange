'use client';

import { useState } from 'react';
import { TrendingUp, TrendingDown, Copy } from 'lucide-react';

interface TokenData {
  symbol: string;
  name: string;
  balance: string;
  usdValue: string;
  change24h: number;
  icon: string;
}

const mockTokens: TokenData[] = [
  {
    symbol: 'ETH',
    name: 'Ethereum',
    balance: '2.5',
    usdValue: '$7,500',
    change24h: 5.2,
    icon: '⟠',
  },
  {
    symbol: 'USDC',
    name: 'USD Coin',
    balance: '5,234.50',
    usdValue: '$5,234.50',
    change24h: 0.1,
    icon: '$',
  },
  {
    symbol: 'DAI',
    name: 'Dai Stablecoin',
    balance: '3,000',
    usdValue: '$3,000',
    change24h: -0.05,
    icon: '◎',
  },
];

export default function TokenList() {
  const [copied, setCopied] = useState<string | null>(null);

  const handleCopy = (text: string, symbol: string) => {
    navigator.clipboard.writeText(text);
    setCopied(symbol);
    setTimeout(() => setCopied(null), 2000);
  };

  const totalBalance = mockTokens.reduce(
    (sum, token) => sum + parseFloat(token.usdValue.replace(/[$,]/g, '')),
    0
  );

  return (
    <div className="w-full max-w-2xl mx-auto space-y-6 animate-slide-up">
      {/* Portfolio Header */}
      <div className="glass rounded-2xl p-6 border border-slate-700/50">
        <h2 className="text-sm font-semibold text-slate-400 mb-2">Total Balance</h2>
        <h1 className="text-4xl font-bold gradient-text mb-2">
          ${totalBalance.toFixed(2)}
        </h1>
        <p className="text-sm text-green-400 font-semibold">
          ↑ +$234.50 (2.1%) today
        </p>
      </div>

      {/* Token List */}
      <div className="glass rounded-2xl p-6 border border-slate-700/50">
        <h3 className="text-lg font-bold mb-4">Your Tokens</h3>
        <div className="space-y-3">
          {mockTokens.map((token) => (
            <div
              key={token.symbol}
              className="flex items-center justify-between p-4 glass rounded-lg border border-slate-700/50 hover:border-indigo-500/50 transition-all duration-300 group cursor-pointer"
            >
              {/* Token Info */}
              <div className="flex items-center gap-4 flex-1">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-indigo-500/20 to-purple-500/20 flex items-center justify-center text-2xl border border-indigo-500/30">
                  {token.icon}
                </div>
                <div>
                  <h4 className="font-semibold text-white">{token.symbol}</h4>
                  <p className="text-sm text-slate-400">{token.name}</p>
                </div>
              </div>

              {/* Balance */}
              <div className="flex items-center gap-6">
                <div className="text-right">
                  <p className="font-semibold text-white">{token.balance}</p>
                  <p className="text-sm text-slate-400">{token.usdValue}</p>
                </div>

                {/* Change */}
                <div
                  className={`flex items-center gap-1 px-3 py-1 rounded-lg ${
                    token.change24h >= 0
                      ? 'bg-green-500/10 text-green-400'
                      : 'bg-red-500/10 text-red-400'
                  }`}
                >
                  {token.change24h >= 0 ? (
                    <TrendingUp size={16} />
                  ) : (
                    <TrendingDown size={16} />
                  )}
                  <span className="text-sm font-semibold">
                    {token.change24h > 0 ? '+' : ''}
                    {token.change24h}%
                  </span>
                </div>

                {/* Copy Button */}
                <button
                  onClick={() => handleCopy(token.symbol, token.symbol)}
                  className="p-2 rounded-lg glass opacity-0 group-hover:opacity-100 transition-opacity"
                  title="Copy token symbol"
                >
                  <Copy
                    size={16}
                    className={`transition-colors ${
                      copied === token.symbol
                        ? 'text-green-400'
                        : 'text-slate-400 hover:text-white'
                    }`}
                  />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-2 gap-4">
        <button className="glass rounded-lg p-4 border border-slate-700/50 hover:border-indigo-500/50 transition-all duration-300 text-white font-semibold group">
          <div className="text-2xl mb-2">💰</div>
          <span className="text-sm">Send</span>
          <p className="text-xs text-slate-400 group-hover:text-slate-300 mt-1">
            Transfer tokens
          </p>
        </button>
        <button className="glass rounded-lg p-4 border border-slate-700/50 hover:border-indigo-500/50 transition-all duration-300 text-white font-semibold group">
          <div className="text-2xl mb-2">📥</div>
          <span className="text-sm">Receive</span>
          <p className="text-xs text-slate-400 group-hover:text-slate-300 mt-1">
            Get paid
          </p>
        </button>
      </div>
    </div>
  );
}

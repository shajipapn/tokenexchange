'use client';

import { useState, useEffect } from 'react';
import { TrendingUp, ArrowUpRight, ArrowDownRight } from 'lucide-react';

interface CoinData {
  symbol: string;
  name: string;
  rateBTC: number;
  change24h: number;
  color: string;
}

const topCoins: CoinData[] = [
  { symbol: 'ETH', name: 'Ethereum', rateBTC: 0.0256, change24h: 2.45, color: 'from-blue-500 to-cyan-500' },
  { symbol: 'BNB', name: 'Binance', rateBTC: 0.0089, change24h: 1.23, color: 'from-yellow-500 to-orange-500' },
  { symbol: 'SOL', name: 'Solana', rateBTC: 0.0034, change24h: 3.12, color: 'from-purple-500 to-pink-500' },
  { symbol: 'ADA', name: 'Cardano', rateBTC: 0.0012, change24h: -0.56, color: 'from-blue-600 to-indigo-600' },
  { symbol: 'XRP', name: 'Ripple', rateBTC: 0.00023, change24h: 1.89, color: 'from-green-500 to-emerald-500' },
  { symbol: 'DOGE', name: 'Dogecoin', rateBTC: 0.000014, change24h: 2.34, color: 'from-amber-500 to-yellow-500' },
  { symbol: 'LINK', name: 'Chainlink', rateBTC: 0.0018, change24h: 4.56, color: 'from-indigo-500 to-blue-500' },
  { symbol: 'AVAX', name: 'Avalanche', rateBTC: 0.0015, change24h: -1.23, color: 'from-red-500 to-orange-500' },
  { symbol: 'USDT', name: 'Tether', rateBTC: 0.000026, change24h: 0.01, color: 'from-green-600 to-teal-600' },
  { symbol: 'MATIC', name: 'Polygon', rateBTC: 0.000034, change24h: 2.78, color: 'from-purple-600 to-indigo-500' },
];

export default function ExchangeRateChart() {
  const [coins, setCoins] = useState<CoinData[]>(topCoins);
  const [selectedCoin, setSelectedCoin] = useState<CoinData | null>(topCoins[0]);
  const [animate, setAnimate] = useState(false);

  useEffect(() => {
    setAnimate(true);
  }, []);

  

  

  return (
    <div className="rounded-2xl p-6 border border-pink-500/40 bg-gradient-to-br from-blue-900/20 via-pink-900/10 to-blue-800/20 backdrop-blur-xl box-3d gradient-box-pink-blue h-full min-h-[400px] flex flex-col hover:border-green-500 cursor-pointer">
      {/* Header */}
      <div className="mb-6">
        <div className="flex items-center gap-2 mb-2">
          <TrendingUp className="w-5 h-5 text-pink-400 transition-colors duration-300 hover:text-green-400" />
          <h3 className="text-xl font-bold bg-gradient-to-r from-pink-500 to-blue-500 bg-clip-text text-transparent transition-all duration-300 hover:from-green-500 hover:to-emerald-500">
            Exchange Rates vs BTC
          </h3>
        </div>
        <p className="text-slate-400 text-sm transition-colors duration-300 hover:text-green-400">Top 10 Coins</p>
      </div>

      {/* Coins Grid */}
      <div className="grid grid-cols-2 gap-3 flex-1">
        {coins.map((coin, index) => {
          const isSelected = selectedCoin?.symbol === coin.symbol;
          const isPositive = coin.change24h > 0;
          
          return (
            <div
              key={coin.symbol}
              onClick={() => setSelectedCoin(coin)}
              style={{
                opacity: animate ? 1 : 0,
                transition: `all 0.3s ease ${index * 30}ms`,
              }}
              className={`rounded-lg p-4 cursor-pointer transition-all duration-300 box-3d gradient-box-pink-blue ${
                  isSelected
                    ? 'border border-green-500 bg-gradient-to-br from-green-900/30 to-green-800/20'
                    : 'border border-pink-500/30 bg-gradient-to-br from-slate-800/40 to-slate-800/20 hover:border-pink-500/60'
                }`}
            >
              <div className="flex items-center justify-between mb-2">
                <div>
                  <p className="font-semibold text-white">{coin.symbol}</p>
                  <p className="text-xs text-slate-400">{coin.name}</p>
                </div>
                <div className={`flex items-center gap-1 ${isPositive ? 'text-green-400' : 'text-red-400'}`}>
                  {isPositive ? (
                    <ArrowUpRight className="w-4 h-4" />
                  ) : (
                    <ArrowDownRight className="w-4 h-4" />
                  )}
                  <span className="text-xs font-semibold">{Math.abs(coin.change24h)}%</span>
                </div>
              </div>
              
              <div className="flex items-baseline gap-1">
                <p className={`bg-gradient-to-r ${coin.color} bg-clip-text text-transparent font-bold text-sm`}>
                  {coin.rateBTC.toFixed(8)}
                </p>
                <p className="text-xs text-slate-500">BTC</p>
              </div>

              {/* Visual bar */}
              <div className="mt-2 h-1 rounded-full bg-slate-700/50 overflow-hidden">
                <div
                  className={`h-full bg-gradient-to-r ${coin.color}`}
                  style={{
                    width: `${Math.min((coin.rateBTC / 0.03) * 100, 100)}%`,
                  }}
                />
              </div>
            </div>
          );
        })}
      </div>

      {/* Selected Coin Details */}
      {selectedCoin && (
        <div className="mt-6 pt-6 border-t border-pink-500/20">
          <div className="grid grid-cols-3 gap-3">
            <div className="transition-colors duration-300">
              <p className="text-xs text-slate-500 mb-1">Rate (vs BTC)</p>
              <p className={`text-sm font-bold bg-gradient-to-r ${selectedCoin.color} bg-clip-text text-transparent`}>
                {selectedCoin.rateBTC.toFixed(8)}
              </p>
            </div>
            <div className="transition-colors duration-300">
              <p className="text-xs text-slate-500 mb-1">24h Change</p>
              <p className={`text-sm font-bold ${selectedCoin.change24h > 0 ? 'text-green-400' : 'text-red-400'}`}>
                {selectedCoin.change24h > 0 ? '+' : ''}{selectedCoin.change24h}%
              </p>
            </div>
            <div className="transition-colors duration-300">
              <p className="text-xs text-slate-500 mb-1">Coin</p>
              <p className="text-sm font-bold text-white">{selectedCoin.name}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

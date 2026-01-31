'use client';

import { useState, useEffect } from 'react';
import { ArrowRightLeft, DollarSign } from 'lucide-react';
import QRCode from 'react-qr-code';
import QRCodeLib from 'qrcode';

interface Currency {
  code: string;
  name: string;
  symbol: string;
}

const currencies: Currency[] = [
  { code: 'USD', name: 'US Dollar', symbol: '$' },
  { code: 'EUR', name: 'Euro', symbol: '€' },
  { code: 'GBP', name: 'British Pound', symbol: '£' },
  { code: 'JPY', name: 'Japanese Yen', symbol: '¥' },
  { code: 'CAD', name: 'Canadian Dollar', symbol: 'C$' },
  { code: 'AUD', name: 'Australian Dollar', symbol: 'A$' },
];

const cryptos: Currency[] = [
  { code: 'BTC', name: 'Bitcoin', symbol: '₿' },
  { code: 'ETH', name: 'Ethereum', symbol: 'Ξ' },
  { code: 'USDC', name: 'USD Coin', symbol: '$' },
  { code: 'BNB', name: 'Binance Coin', symbol: 'BNB' },
];

export default function CurrencySwap() {
  const [fromCurrency, setFromCurrency] = useState<Currency>(currencies[0]);
  const [toCurrency, setToCurrency] = useState<Currency>(cryptos[0]);
  const [fromAmount, setFromAmount] = useState('');
  const [toAmount, setToAmount] = useState('');
  const [loading, setLoading] = useState(false);
  const [rate, setRate] = useState(40000); // Fixed rate for demo to avoid hydration issues
  const [showQR, setShowQR] = useState(false);
  const [qrData, setQrData] = useState('');
  const [qrImageUrl, setQrImageUrl] = useState('');

  useEffect(() => {
    console.log('Component mounted');
  }, []);

  useEffect(() => {
    console.log('showQR changed:', showQR);
  }, [showQR]);

  useEffect(() => {
    console.log('qrData changed:', qrData);
  }, [qrData]);


  const handleSwapCurrencies = () => {
    const tempCurrency = fromCurrency;
    const tempAmount = fromAmount;
    setFromCurrency(toCurrency);
    setToCurrency(tempCurrency);
    setFromAmount(toAmount);
    setToAmount(tempAmount);
    setShowQR(false); // Hide QR when swapping
  };

  const handleConvert = async () => {
    if (!fromAmount) {
      alert('Please enter an amount');
      return;
    }

    setLoading(true);
    // Simulate conversion
    setTimeout(() => {
      const rate = Math.random() * 50000 + 30000; // Mock BTC rate
      setRate(rate);
      setToAmount((parseFloat(fromAmount) * rate).toFixed(8));
      setLoading(false);
      // Generate QR data for the exchange
      const exchangeData = {
        from: fromCurrency.code,
        to: toCurrency.code,
        amount: fromAmount,
        received: (parseFloat(fromAmount) * rate).toFixed(8),
        rate: rate.toFixed(2),
        timestamp: new Date().toISOString()
      };
      setQrData(JSON.stringify(exchangeData));
      setShowQR(true);
      console.log('QR Data set:', JSON.stringify(exchangeData));
      console.log('showQR set to true');
      
      // Generate QR code image
      QRCodeLib.toDataURL(JSON.stringify(exchangeData), { width: 128 }, (err, url) => {
        if (err) {
          console.error('QR Code generation error:', err);
        } else {
          setQrImageUrl(url);
          console.log('QR Image URL generated');
        }
      });
      
      // Open Razorpay signup link
      window.open('https://accounts.razorpay.com/auth/?auth_intent=signup&x-country-code=IN', '_blank');
    }, 1000);
  };

  const calculateOutput = (input: string) => {
    if (!input) {
      setToAmount('');
      return;
    }
    
    
    
    // Use current rate
    setToAmount((parseFloat(input) * (1 / rate)).toFixed(8));
  };

  return (
    <div className="w-full mx-auto animate-slide-up">
      <div className="flip-card rounded-2xl p-6 border border-pink-500/40 box-3d gradient-box-pink-blue bg-gradient-to-br from-blue-900/20 via-pink-900/10 to-blue-800/20 backdrop-blur-xl hover:border-green-500 cursor-pointer">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center gap-2 mb-2">
            <DollarSign className="w-5 h-5 text-pink-400" />
            <h2 className="text-2xl font-bold bg-gradient-to-r from-pink-500 to-blue-500 bg-clip-text text-transparent mb-0 transition-all duration-300 hover:from-green-500 hover:to-emerald-500">Currency Swap</h2>
          </div>
          <div className="flex items-center gap-3">
            <p className="text-slate-400 text-sm transition-colors duration-300 hover:text-green-400">Trade crypto with USD</p>
            <div className="px-2 py-1 bg-purple-600 border border-purple-400 rounded-md">
              <span className="text-xs font-semibold text-white">Tokenization</span>
            </div>
            {/* Debug: Force visibility */}
            <div className="text-xs text-green-400">✓ Tokenization Box Active</div>
          </div>
        </div>

        {/* From Currency */}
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
                className="w-full bg-slate-800/50 border border-pink-500/30 rounded-lg px-4 py-3 text-white placeholder-slate-500 focus:outline-none focus:border-green-500 focus:ring-1 focus:ring-green-500/50"
              />
            </div>
            <select
              value={fromCurrency.code}
              onChange={(e) => {
                const currency = currencies.find((c) => c.code === e.target.value);
                if (currency) setFromCurrency(currency);
              }}
              className="bg-slate-800/50 border border-pink-500/30 rounded-lg px-3 py-3 text-white focus:outline-none focus:border-green-500"
            >
              {currencies.map((currency) => (
                <option key={currency.code} value={currency.code}>
                  {currency.code}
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
            onClick={handleSwapCurrencies}
            className="p-3 rounded-lg bg-red-500/20 border border-red-500/50 hover:bg-green-500/30 hover:border-green-500 transition-all duration-300"
          >
            <ArrowRightLeft size={20} className="bg-gradient-to-r from-red-500 to-pink-500 bg-clip-text text-transparent transition-all duration-300 hover:from-green-500 hover:to-emerald-500" />
          </button>
        </div>

        {/* To Crypto */}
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
                className="w-full bg-slate-800/50 border border-pink-500/30 rounded-lg px-4 py-3 text-white placeholder-slate-500 focus:outline-none cursor-not-allowed opacity-75"
              />
            </div>
            <select
              value={toCurrency.code}
              onChange={(e) => {
                const currency = cryptos.find((c) => c.code === e.target.value);
                if (currency) setToCurrency(currency);
              }}
              className="bg-slate-800/50 border border-pink-500/30 rounded-lg px-3 py-3 text-white focus:outline-none focus:border-green-500"
            >
              {cryptos.map((currency) => (
                <option key={currency.code} value={currency.code}>
                  {currency.code}
                </option>
              ))}
            </select>
          </div>
          <p className="text-xs text-slate-500 mt-2">
            You will receive: <span className="bg-gradient-to-r from-pink-500 to-blue-500 bg-clip-text text-transparent">{toAmount || '0.00'}</span>
          </p>
        </div>

        {/* Info Box */}
        <div className="rounded-lg p-3 border border-pink-500/40 bg-gradient-to-br from-blue-900/30 to-pink-900/20 backdrop-blur-sm box-3d mb-6">
          <p className="text-xs text-slate-500 mb-1">Exchange Rate</p>
          <p className="text-sm font-semibold bg-gradient-to-r from-pink-500 to-blue-500 bg-clip-text text-transparent">1 {fromCurrency.code} = {rate.toFixed(2)} {toCurrency.code}</p>
        </div>

        {/* Convert Button */}
        <button
          onClick={handleConvert}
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
              Converting...
            </>
          ) : (
            'Convert Now'
          )}
        </button>

        {/* QR Code Display */}
        {showQR && qrData && (
          <div className="mt-6 p-4 rounded-lg border border-green-500/40 bg-gradient-to-br from-green-900/20 to-blue-900/20 backdrop-blur-sm">
            <h3 className="text-lg font-semibold text-green-400 mb-2">Exchange QR Code</h3>
            <p className="text-sm text-slate-400 mb-4">Scan this QR code to share or save the exchange details.</p>
            <div className="flex justify-center">
              {qrImageUrl ? (
                <div className="text-center">
                  <img src={qrImageUrl} alt="Exchange QR Code" className="mx-auto" />
                  <p className="text-xs text-slate-500 mt-2">QR Code for: {qrData.substring(0, 50)}...</p>
                </div>
              ) : qrData ? (
                <div className="text-center">
                  <p className="text-yellow-400">Generating QR Code...</p>
                  <p className="text-xs text-slate-500 mt-2">Data: {qrData.substring(0, 50)}...</p>
                </div>
              ) : (
                <p className="text-red-400">QR Data not available</p>
              )}
            </div>
            <p className="text-xs text-slate-500 mt-2">Debug: showQR={showQR ? 'true' : 'false'}, qrData length: {qrData?.length || 0}, qrImage: {qrImageUrl ? 'generated' : 'pending'}</p>
          </div>
        )}
      </div>
    </div>

    
  );

  
}

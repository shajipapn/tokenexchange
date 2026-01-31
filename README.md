# Web3 Token Exchange App

A modern, full-featured Web3 token exchange platform built with Next.js, React, and blockchain technology.

## 🚀 Features

- **Token Swapping**: Seamless token exchange with real-time price updates
- **Wallet Integration**: Connect with MetaMask, Rainbow Wallet, and other Web3 wallets via RainbowKit
- **Modern UI**: Beautiful glass morphism design with Tailwind CSS
- **Portfolio Tracking**: View your crypto holdings and transaction history
- **Price Charts**: Real-time market data and token statistics
- **Responsive Design**: Works perfectly on desktop, tablet, and mobile
- **Web3 Ready**: Built with wagmi, viem, and ethers.js for robust blockchain interaction

## 🛠️ Tech Stack

- **Frontend**: Next.js 15+ with TypeScript
- **Styling**: Tailwind CSS with custom animations
- **Web3**: wagmi, viem, ethers.js, RainbowKit
- **State Management**: Zustand
- **Icons**: Lucide React
- **Build Tool**: Next.js with turbopack

## 📋 Prerequisites

- Node.js 18+
- npm or yarn
- A Web3 wallet (MetaMask, Trust Wallet, etc.)
- RainbowKit Project ID (get from https://cloud.reown.com/)

## 🚀 Getting Started

### Installation

1. Clone or extract this project:
   ```bash
   cd web3-token-exchange
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Create a `.env.local` file in the root directory:
   ```env
   NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID=YOUR_PROJECT_ID
   ```
   Get your Project ID from https://cloud.reown.com/

4. Start the development server:
   ```bash
   npm run dev
   ```

5. Open [http://localhost:3000](http://localhost:3000) in your browser

## 📁 Project Structure

```
├── app/
│   ├── layout.tsx          # Root layout with providers
│   ├── page.tsx            # Main page
│   ├── globals.css         # Global styles
│   ├── providers.tsx       # Web3 providers setup
│   └── fonts/              # Local fonts
├── components/
│   ├── TokenSwapper.tsx    # Token exchange component
│   ├── WalletConnect.tsx   # Wallet connection component
│   └── TokenList.tsx       # Token list component
├── public/                 # Static assets
├── package.json           # Dependencies
├── tailwind.config.ts     # Tailwind configuration
├── tsconfig.json          # TypeScript configuration
└── next.config.ts         # Next.js configuration
```

## 🎨 UI Components

### TokenSwapper
Main component for token exchange with:
- Token selection dropdowns
- Amount input with real-time calculation
- Slippage tolerance settings
- Price information display
- Swap execution

### WalletConnect
Wallet connection with RainbowKit featuring:
- Multiple wallet support
- Network switching
- Account display
- Responsive design

### TokenList
Popular tokens display with:
- Real-time pricing
- 24h price changes
- Trading volume
- Quick token selection

## 🔄 Swap Flow

1. Select tokens to swap from and to
2. Enter the amount to swap
3. Review the exchange rate and fees
4. Adjust slippage tolerance if needed
5. Connect your wallet
6. Execute the swap transaction
7. Wait for confirmation on the blockchain

## ⚙️ Configuration

### Environment Variables

```env
# WalletConnect Project ID (required for wallet connectivity)
NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID=your_project_id_here
```

### Tailwind Configuration

Customize colors, animations, and design tokens in `tailwind.config.ts`.

### Network Support

Currently configured for:
- Mainnet
- Sepolia Testnet

Add more networks in `app/providers.tsx` by importing additional chains from viem.

## 🚀 Build & Deploy

### Build for production:
```bash
npm run build
```

### Start production server:
```bash
npm run start
```

### Lint code:
```bash
npm run lint
```

## 🔒 Security Considerations

- Always verify contract addresses before interacting
- Use testnet for development and testing
- Implement proper transaction approval flows
- Consider adding slippage limits
- Use hardware wallets for production transactions

## 📚 Resources

- [Next.js Documentation](https://nextjs.org/docs)
- [Wagmi Documentation](https://wagmi.sh)
- [RainbowKit Documentation](https://www.rainbowkit.com)
- [Tailwind CSS](https://tailwindcss.com)
- [Web3.js vs ethers.js](https://ethereum.org/en/developers/docs/apis/javascript/)

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📝 License

This project is open source and available under the MIT License.

## 💡 Future Enhancements

- [ ] Advanced charting with TradingView Lightweight Charts
- [ ] Liquidity pool interaction
- [ ] Staking functionality
- [ ] Transaction history and analytics
- [ ] DeFi protocol integration
- [ ] Gasless transactions support
- [ ] Multi-chain swaps (cross-chain bridges)
- [ ] Token approval management UI
- [ ] Advanced order types (limit, stop-loss)
- [ ] Dark/light theme toggle

## 🐛 Known Issues

- None currently. Please report bugs via issues.

## 📞 Support

For questions or issues, please open a GitHub issue or contact the development team.

---

**Happy swapping! 🎉**

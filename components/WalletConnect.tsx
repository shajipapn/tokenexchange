'use client';

import { ConnectButton } from '@rainbow-me/rainbowkit';

export default function WalletConnect() {
  return (
    <div className="flex items-center gap-4">
      <ConnectButton showBalance={false} accountStatus="address" chainStatus="icon" />
    </div>
  );
}

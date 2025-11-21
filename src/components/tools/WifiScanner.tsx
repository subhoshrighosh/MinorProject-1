import React, { useState } from 'react';
import { Wifi, WifiOff, Shield, AlertTriangle } from 'lucide-react';

const WifiScanner = () => {
  const [scanning, setScanning] = useState(false);
  const [networks, setNetworks] = useState<Array<{
    ssid: string;
    security: string;
    strength: number;
    risk: 'high' | 'medium' | 'low';
  }> | null>(null);

  const scanNetworks = async () => {
    setScanning(true);
    try {
      // Simulate API call delay
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // Mock data (replace with actual WiFi scanning API)
      setNetworks([
        { ssid: 'Home_Network', security: 'WPA3', strength: 90, risk: 'low' },
        { ssid: 'Public_WiFi', security: 'None', strength: 75, risk: 'high' },
        { ssid: 'Cafe_Network', security: 'WPA2', strength: 60, risk: 'medium' },
        { ssid: 'Guest_Network', security: 'WEP', strength: 85, risk: 'high' }
      ]);
    } finally {
      setScanning(false);
    }
  };

  return (
    <div className="space-y-4">
      <button
        onClick={scanNetworks}
        disabled={scanning}
        className="w-full px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
      >
        <Wifi className="h-4 w-4" />
        {scanning ? 'Scanning...' : 'Scan Networks'}
      </button>

      {networks && (
        <div className="space-y-3">
          {networks.map((network, index) => (
            <div key={index} className="bg-gray-800 p-3 rounded-lg">
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                  {network.security === 'None' ? (
                    <WifiOff className="h-4 w-4 text-red-400" />
                  ) : (
                    <Wifi className="h-4 w-4 text-green-400" />
                  )}
                  <span className="font-medium text-white">{network.ssid}</span>
                </div>
                <span className={`px-2 py-1 rounded text-xs ${
                  network.risk === 'high' ? 'bg-red-900/50 text-red-400' :
                  network.risk === 'medium' ? 'bg-yellow-900/50 text-yellow-400' :
                  'bg-green-900/50 text-green-400'
                }`}>
                  {network.risk.toUpperCase()} RISK
                </span>
              </div>
              <div className="flex justify-between text-sm text-gray-400">
                <span>Security: {network.security}</span>
                <span>Signal: {network.strength}%</span>
              </div>
            </div>
          ))}
        </div>
      )}

      <div className="bg-gray-800 p-4 rounded-lg">
        <h4 className="flex items-center gap-2 text-white font-semibold mb-3">
          <Shield className="h-5 w-5 text-blue-500" />
          WiFi Security Tips
        </h4>
        <ul className="list-disc list-inside text-sm text-gray-300 space-y-2">
          <li>Avoid connecting to unsecured networks</li>
          <li>Use a VPN when on public WiFi</li>
          <li>Disable auto-connect to networks</li>
          <li>Look for HTTPS when browsing</li>
          <li>Keep your device's WiFi firmware updated</li>
        </ul>
      </div>
    </div>
  );
};

export default WifiScanner;
import React, { useState } from 'react';
import { Globe, Search, Shield, AlertTriangle } from 'lucide-react';

const IoTSecurity = () => {
  const [ip, setIp] = useState('');
  const [result, setResult] = useState<{
    vulnerabilities: string[];
    risk: 'high' | 'medium' | 'low';
    recommendations: string[];
  } | null>(null);
  const [loading, setLoading] = useState(false);

  const scanIp = async () => {
    setLoading(true);
    try {
      // Simulate API call delay
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // Mock data (replace with actual Shodan API integration)
      setResult({
        vulnerabilities: [
          'Open ports: 80, 443, 8080',
          'Default credentials detected',
          'Outdated firmware version'
        ],
        risk: 'high',
        recommendations: [
          'Update device firmware',
          'Change default passwords',
          'Close unnecessary ports',
          'Enable device firewall'
        ]
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex gap-2">
        <input
          type="text"
          value={ip}
          onChange={(e) => setIp(e.target.value)}
          placeholder="Enter IP address"
          className="flex-1 px-4 py-2 bg-gray-700 text-white rounded-lg"
        />
        <button
          onClick={scanIp}
          disabled={loading || !ip}
          className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
        >
          <Search className="h-4 w-4" />
          Scan
        </button>
      </div>

      {loading && (
        <div className="text-center text-gray-300">
          Scanning IP address...
        </div>
      )}

      {result && !loading && (
        <div className="space-y-4">
          <div className={`p-4 rounded-lg ${
            result.risk === 'high' ? 'bg-red-900/50' :
            result.risk === 'medium' ? 'bg-yellow-900/50' :
            'bg-green-900/50'
          }`}>
            <h4 className="flex items-center gap-2 font-semibold mb-3">
              <AlertTriangle className="h-5 w-5" />
              Vulnerabilities Detected
            </h4>
            <ul className="list-disc list-inside text-sm space-y-1">
              {result.vulnerabilities.map((vuln, index) => (
                <li key={index} className="text-gray-300">{vuln}</li>
              ))}
            </ul>
          </div>

          <div className="bg-blue-900/20 border border-blue-800 p-4 rounded-lg">
            <h4 className="flex items-center gap-2 text-blue-400 font-semibold mb-3">
              <Shield className="h-5 w-5" />
              Security Recommendations
            </h4>
            <ul className="list-disc list-inside text-sm text-gray-300 space-y-1">
              {result.recommendations.map((rec, index) => (
                <li key={index}>{rec}</li>
              ))}
            </ul>
          </div>
        </div>
      )}

      <div className="text-sm text-gray-400">
        <p className="flex items-center gap-1 mb-2">
          <Globe className="h-4 w-4" />
          IoT Device Security Best Practices:
        </p>
        <ul className="list-disc list-inside space-y-1">
          <li>Change default passwords immediately</li>
          <li>Keep firmware up to date</li>
          <li>Use a separate network for IoT devices</li>
          <li>Disable unnecessary features</li>
          <li>Monitor device behavior regularly</li>
        </ul>
      </div>
    </div>
  );
};

export default IoTSecurity;
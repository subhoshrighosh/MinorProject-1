import React from 'react';
import { Shield, AlertTriangle, Lock, RefreshCw } from 'lucide-react';

const VirusInfo = () => {
  const threats = [
    {
      type: 'Ransomware',
      description: 'Encrypts files and demands payment for decryption',
      prevention: [
        'Regular backups',
        'Keep software updated',
        'Avoid suspicious downloads',
        'Use anti-ransomware tools'
      ]
    },
    {
      type: 'Trojans',
      description: 'Disguised as legitimate software to gain system access',
      prevention: [
        'Only download from trusted sources',
        'Scan files before opening',
        'Keep antivirus updated',
        'Be cautious of email attachments'
      ]
    },
    {
      type: 'Spyware',
      description: 'Collects personal information without consent',
      prevention: [
        'Use anti-spyware software',
        'Clear browser data regularly',
        'Avoid clicking ads',
        'Check app permissions'
      ]
    }
  ];

  return (
    <div className="space-y-4">
      <div className="bg-blue-900/20 border border-blue-800 p-4 rounded-lg">
        <h3 className="flex items-center gap-2 text-blue-400 font-semibold mb-2">
          <Shield className="h-5 w-5" />
          Active Protection Tips
        </h3>
        <ul className="list-disc list-inside text-sm text-gray-300 space-y-1">
          <li>Keep your operating system and software up to date</li>
          <li>Use a reputable antivirus program</li>
          <li>Enable firewall protection</li>
          <li>Create regular system backups</li>
        </ul>
      </div>

      <div className="space-y-4">
        {threats.map((threat, index) => (
          <div key={index} className="bg-gray-800 p-4 rounded-lg">
            <h4 className="text-lg font-semibold text-white flex items-center gap-2 mb-2">
              <AlertTriangle className="h-5 w-5 text-yellow-500" />
              {threat.type}
            </h4>
            <p className="text-gray-300 text-sm mb-3">{threat.description}</p>
            <div className="space-y-2">
              <h5 className="text-sm font-medium text-gray-400">Prevention:</h5>
              <ul className="list-disc list-inside text-sm text-gray-300 space-y-1">
                {threat.prevention.map((tip, tipIndex) => (
                  <li key={tipIndex}>{tip}</li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>

      <div className="bg-green-900/20 border border-green-800 p-4 rounded-lg">
        <h4 className="flex items-center gap-2 text-green-400 font-semibold mb-2">
          <RefreshCw className="h-5 w-5" />
          Recovery Steps
        </h4>
        <ul className="list-disc list-inside text-sm text-gray-300 space-y-1">
          <li>Disconnect from the internet immediately</li>
          <li>Boot in safe mode if necessary</li>
          <li>Run a full system scan</li>
          <li>Restore from clean backups if infected</li>
          <li>Change all passwords after cleaning</li>
        </ul>
      </div>
    </div>
  );
};

export default VirusInfo;
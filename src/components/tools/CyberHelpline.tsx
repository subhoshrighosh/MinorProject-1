import React from 'react';
import { Phone, Shield, AlertTriangle, HelpCircle } from 'lucide-react';

const CyberHelpline = () => {
  const emergencyNumber = '1930';
  
  const helplineInfo = [
    {
      title: 'Financial Fraud',
      description: 'For unauthorized transactions, UPI fraud, or banking scams',
      action: 'Call immediately within 24 hours of incident'
    },
    {
      title: 'Online Harassment',
      description: 'For cyberbullying, stalking, or threatening behavior',
      action: 'File a complaint and seek immediate assistance'
    },
    {
      title: 'Data Theft',
      description: 'For identity theft, data breaches, or account compromise',
      action: 'Report incident and get guidance on next steps'
    }
  ];

  const handleCall = () => {
    window.location.href = `tel:${emergencyNumber}`;
  };

  return (
    <div className="space-y-4">
      <div className="bg-red-900/20 border border-red-800 p-4 rounded-lg">
        <div className="flex items-center gap-3 mb-4">
          <Phone className="h-6 w-6 text-red-400" />
          <div>
            <h3 className="text-xl font-bold text-white">
              Emergency Cyber Helpline
            </h3>
            <p className="text-gray-400">
              24/7 National Cybercrime Reporting
            </p>
          </div>
        </div>
        
        <button
          onClick={handleCall}
          className="w-full bg-red-600 text-white py-3 rounded-lg hover:bg-red-700 transition-colors flex items-center justify-center gap-2 text-lg font-semibold"
        >
          <Phone className="h-5 w-5" />
          Call {emergencyNumber}
        </button>
      </div>

      <div className="bg-gray-800 p-4 rounded-lg">
        <h4 className="flex items-center gap-2 text-white font-semibold mb-3">
          <Shield className="h-5 w-5 text-blue-500" />
          When to Call
        </h4>
        <div className="space-y-3">
          {helplineInfo.map((info, index) => (
            <div key={index} className="border border-gray-700 rounded-lg p-3">
              <h5 className="text-white font-medium mb-2">{info.title}</h5>
              <p className="text-gray-400 text-sm mb-2">{info.description}</p>
              <p className="text-sm text-blue-400 flex items-center gap-1">
                <AlertTriangle className="h-4 w-4" />
                {info.action}
              </p>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-gray-800 p-4 rounded-lg">
        <h4 className="flex items-center gap-2 text-white font-semibold mb-3">
          <HelpCircle className="h-5 w-5 text-blue-500" />
          Before Calling
        </h4>
        <ul className="list-disc list-inside text-sm text-gray-300 space-y-2">
          <li>Document all relevant details of the incident</li>
          <li>Gather any available evidence (screenshots, messages)</li>
          <li>Note down approximate time and date of the incident</li>
          <li>Have your identification details ready</li>
          <li>Stay calm and provide clear information</li>
        </ul>
      </div>
    </div>
  );
};

export default CyberHelpline;
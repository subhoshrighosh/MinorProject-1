import React from 'react';
import { Shield, Smartphone, AlertTriangle } from 'lucide-react';

const AppPermissions = () => {
  const commonPermissions = [
    {
      app: 'Social Media Apps',
      permissions: ['Camera', 'Microphone', 'Location', 'Contacts', 'Storage'],
      risk: 'high'
    },
    {
      app: 'Messaging Apps',
      permissions: ['Contacts', 'Storage', 'Camera', 'Microphone'],
      risk: 'medium'
    },
    {
      app: 'Fitness Apps',
      permissions: ['Location', 'Health Data', 'Storage'],
      risk: 'medium'
    },
    {
      app: 'Weather Apps',
      permissions: ['Location', 'Storage'],
      risk: 'low'
    }
  ];

  return (
    <div className="space-y-4">
      <div className="bg-gray-800 p-4 rounded-lg">
        <h3 className="text-lg font-semibold text-white flex items-center gap-2 mb-4">
          <Smartphone className="h-5 w-5 text-blue-500" />
          Common App Permissions
        </h3>
        
        <div className="space-y-4">
          {commonPermissions.map((app, index) => (
            <div key={index} className="border border-gray-700 rounded-lg p-3">
              <div className="flex items-center justify-between mb-2">
                <span className="font-medium text-white">{app.app}</span>
                <span className={`px-2 py-1 rounded text-xs ${
                  app.risk === 'high' ? 'bg-red-900/50 text-red-400' :
                  app.risk === 'medium' ? 'bg-yellow-900/50 text-yellow-400' :
                  'bg-green-900/50 text-green-400'
                }`}>
                  {app.risk.toUpperCase()} RISK
                </span>
              </div>
              <div className="flex flex-wrap gap-2">
                {app.permissions.map((permission, pIndex) => (
                  <span
                    key={pIndex}
                    className="bg-gray-700 text-gray-300 px-2 py-1 rounded-full text-sm"
                  >
                    {permission}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-red-900/20 border border-red-800 p-4 rounded-lg">
        <h4 className="flex items-center gap-2 text-red-400 font-semibold mb-2">
          <AlertTriangle className="h-5 w-5" />
          Security Tips
        </h4>
        <ul className="list-disc list-inside text-sm text-gray-300 space-y-1">
          <li>Only grant permissions that are essential for app functionality</li>
          <li>Regularly review and revoke unnecessary permissions</li>
          <li>Be cautious of apps requesting excessive permissions</li>
          <li>Uninstall unused apps to minimize security risks</li>
        </ul>
      </div>
    </div>
  );
};

export default AppPermissions;
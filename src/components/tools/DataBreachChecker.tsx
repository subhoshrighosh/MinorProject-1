import React, { useState } from 'react';
import { Mail, AlertTriangle, Shield, CheckCircle } from 'lucide-react';

const DataBreachChecker = () => {
  const [email, setEmail] = useState('');
  const [result, setResult] = useState<{
    breached: boolean;
    breaches?: Array<{
      name: string;
      date: string;
      description: string;
    }>;
  } | null>(null);
  const [loading, setLoading] = useState(false);

  const checkEmail = async () => {
    setLoading(true);
    try {
      // Simulate API call delay
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      // Mock data (replace with actual HaveIBeenPwned API)
      const mockBreaches = [
        {
          name: 'ExampleSite',
          date: '2023-06-15',
          description: 'Email and hashed passwords were exposed'
        },
        {
          name: 'TestService',
          date: '2023-09-20',
          description: 'User data including emails were compromised'
        }
      ];
      
      setResult({
        breached: Math.random() > 0.5,
        breaches: mockBreaches
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex gap-2">
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Enter email address"
          className="flex-1 px-4 py-2 bg-gray-700 text-white rounded-lg"
        />
        <button
          onClick={checkEmail}
          disabled={loading || !email}
          className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
        >
          <Mail className="h-4 w-4" />
          Check
        </button>
      </div>

      {loading && (
        <div className="text-center text-gray-300">
          Checking for data breaches...
        </div>
      )}

      {result && !loading && (
        <div className={`p-4 rounded-lg ${
          result.breached ? 'bg-red-900/50' : 'bg-green-900/50'
        }`}>
          <div className="flex items-center gap-2 mb-3">
            {result.breached ? (
              <>
                <AlertTriangle className="h-5 w-5 text-red-400" />
                <span className="font-semibold text-red-400">
                  Your email was found in data breaches
                </span>
              </>
            ) : (
              <>
                <CheckCircle className="h-5 w-5 text-green-400" />
                <span className="font-semibold text-green-400">
                  No breaches found
                </span>
              </>
            )}
          </div>

          {result.breached && result.breaches && (
            <div className="space-y-2">
              {result.breaches.map((breach, index) => (
                <div key={index} className="bg-gray-800 p-3 rounded">
                  <div className="flex justify-between text-sm mb-1">
                    <span className="font-medium text-white">{breach.name}</span>
                    <span className="text-gray-400">{breach.date}</span>
                  </div>
                  <p className="text-sm text-gray-300">{breach.description}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      <div className="bg-gray-800 p-4 rounded-lg">
        <h4 className="flex items-center gap-2 text-white font-semibold mb-3">
          <Shield className="h-5 w-5 text-blue-500" />
          Protection Steps
        </h4>
        <ul className="list-disc list-inside text-sm text-gray-300 space-y-2">
          <li>Use strong, unique passwords for each account</li>
          <li>Enable two-factor authentication when available</li>
          <li>Regularly monitor your accounts for suspicious activity</li>
          <li>Consider using a password manager</li>
          <li>Update compromised passwords immediately</li>
        </ul>
      </div>
    </div>
  );
};

export default DataBreachChecker;
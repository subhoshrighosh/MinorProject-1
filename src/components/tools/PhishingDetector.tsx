import React, { useState } from 'react';
import { AlertTriangle, CheckCircle, Link } from 'lucide-react';

const PhishingDetector = () => {
  const [url, setUrl] = useState('');
  const [result, setResult] = useState<'safe' | 'suspicious' | null>(null);
  const [loading, setLoading] = useState(false);

  const checkUrl = async (url: string) => {
    setLoading(true);
    try {
      // Basic URL validation
      const urlPattern = new RegExp(
        '^(https?:\\/\\/)?' + // protocol
        '((([a-z\\d]([a-z\\d-]*[a-z\\d])*)\\.)+[a-z]{2,}|' + // domain name
        '((\\d{1,3}\\.){3}\\d{1,3}))' + // OR ip (v4) address
        '(\\:\\d+)?(\\/[-a-z\\d%_.~+]*)*' + // port and path
        '(\\?[;&a-z\\d%_.~+=-]*)?' + // query string
        '(\\#[-a-z\\d_]*)?$', // fragment locator
        'i'
      );

      // Simple checks for demonstration (replace with actual API integration)
      const suspicious = [
        'phishing',
        'login',
        'signin',
        'account',
        'verify',
        'secure',
        'banking'
      ].some(term => url.toLowerCase().includes(term));

      // Simulate API call delay
      await new Promise(resolve => setTimeout(resolve, 1000));

      if (!urlPattern.test(url)) {
        throw new Error('Invalid URL format');
      }

      setResult(suspicious ? 'suspicious' : 'safe');
    } catch (error) {
      setResult('suspicious');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex gap-2">
        <input
          type="text"
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          placeholder="Enter URL to check"
          className="flex-1 px-4 py-2 bg-gray-700 text-white rounded-lg"
        />
        <button
          onClick={() => checkUrl(url)}
          disabled={loading || !url}
          className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
        >
          Check URL
        </button>
      </div>

      {loading && (
        <div className="text-center text-gray-300">
          Analyzing URL...
        </div>
      )}

      {result && !loading && (
        <div className={`flex items-center gap-2 p-4 rounded-lg ${
          result === 'safe' ? 'bg-green-900/50 text-green-400' : 'bg-red-900/50 text-red-400'
        }`}>
          {result === 'safe' ? (
            <>
              <CheckCircle className="h-5 w-5" />
              <span>This URL appears to be safe</span>
            </>
          ) : (
            <>
              <AlertTriangle className="h-5 w-5" />
              <span>This URL might be suspicious. Proceed with caution!</span>
            </>
          )}
        </div>
      )}

      <div className="text-sm text-gray-400">
        <p className="flex items-center gap-1">
          <Link className="h-4 w-4" />
          Tips to identify phishing URLs:
        </p>
        <ul className="list-disc list-inside mt-2 space-y-1">
          <li>Check for misspellings in the domain name</li>
          <li>Look for suspicious subdomains</li>
          <li>Verify the use of HTTPS</li>
          <li>Be cautious of URLs asking for sensitive information</li>
        </ul>
      </div>
    </div>
  );
};

export default PhishingDetector;
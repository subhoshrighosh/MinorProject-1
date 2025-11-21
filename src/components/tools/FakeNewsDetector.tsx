import React, { useState } from 'react';
import { AlertTriangle, CheckCircle, Search } from 'lucide-react';

const FakeNewsDetector = () => {
  const [text, setText] = useState('');
  const [result, setResult] = useState<'reliable' | 'unreliable' | null>(null);
  const [loading, setLoading] = useState(false);

  const analyzeText = async () => {
    setLoading(true);
    try {
      // Simulate API call delay
      await new Promise(resolve => setTimeout(resolve, 1500));

      // Simple demonstration logic (replace with actual API)
      const keywords = ['conspiracy', 'shocking', 'you won\'t believe', 'secret', 'miracle'];
      const containsSensational = keywords.some(word => 
        text.toLowerCase().includes(word.toLowerCase())
      );
      
      setResult(containsSensational ? 'unreliable' : 'reliable');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-4">
      <textarea
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Paste news article or content to analyze..."
        className="w-full h-32 px-4 py-2 bg-gray-700 text-white rounded-lg resize-none"
      />
      
      <button
        onClick={analyzeText}
        disabled={loading || !text}
        className="w-full px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
      >
        <Search className="h-4 w-4" />
        Analyze Content
      </button>

      {loading && (
        <div className="text-center text-gray-300">
          Analyzing content...
        </div>
      )}

      {result && !loading && (
        <div className={`flex items-center gap-2 p-4 rounded-lg ${
          result === 'reliable' ? 'bg-green-900/50 text-green-400' : 'bg-red-900/50 text-red-400'
        }`}>
          {result === 'reliable' ? (
            <>
              <CheckCircle className="h-5 w-5" />
              <span>This content appears to be reliable</span>
            </>
          ) : (
            <>
              <AlertTriangle className="h-5 w-5" />
              <span>This content shows signs of potential misinformation</span>
            </>
          )}
        </div>
      )}

      <div className="text-sm text-gray-400">
        <h4 className="font-semibold mb-2">How to Spot Fake News:</h4>
        <ul className="list-disc list-inside space-y-1">
          <li>Check the source's credibility</li>
          <li>Look for unusual formatting or excessive ads</li>
          <li>Verify the author and publication date</li>
          <li>Cross-reference with other reliable sources</li>
          <li>Be wary of sensational headlines</li>
        </ul>
      </div>
    </div>
  );
};

export default FakeNewsDetector;
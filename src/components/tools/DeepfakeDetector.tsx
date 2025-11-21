import React, { useState } from 'react';
import { Upload, AlertTriangle, CheckCircle, Image as ImageIcon } from 'lucide-react';

const DeepfakeDetector = () => {
  const [image, setImage] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [result, setResult] = useState<'authentic' | 'suspicious' | null>(null);
  const [loading, setLoading] = useState(false);

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setImage(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreview(reader.result as string);
      };
      reader.readAsDataURL(file);
      setResult(null);
    }
  };

  const analyzeImage = async () => {
    if (!image) return;
    setLoading(true);
    try {
      // Simulate API call delay
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // Simple demonstration logic (replace with actual API)
      const randomResult = Math.random() > 0.5 ? 'authentic' : 'suspicious';
      setResult(randomResult);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-4">
      <div className="border-2 border-dashed border-gray-600 rounded-lg p-4 text-center">
        <input
          type="file"
          accept="image/*"
          onChange={handleImageChange}
          className="hidden"
          id="image-upload"
        />
        <label
          htmlFor="image-upload"
          className="cursor-pointer flex flex-col items-center gap-2"
        >
          {preview ? (
            <img
              src={preview}
              alt="Preview"
              className="max-h-48 rounded-lg object-contain"
            />
          ) : (
            <>
              <ImageIcon className="h-12 w-12 text-gray-500" />
              <span className="text-gray-400">Click to upload an image</span>
            </>
          )}
        </label>
      </div>

      <button
        onClick={analyzeImage}
        disabled={!image || loading}
        className="w-full px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
      >
        <Upload className="h-4 w-4" />
        Analyze Image
      </button>

      {loading && (
        <div className="text-center text-gray-300">
          Analyzing image...
        </div>
      )}

      {result && !loading && (
        <div className={`flex items-center gap-2 p-4 rounded-lg ${
          result === 'authentic' ? 'bg-green-900/50 text-green-400' : 'bg-red-900/50 text-red-400'
        }`}>
          {result === 'authentic' ? (
            <>
              <CheckCircle className="h-5 w-5" />
              <span>This image appears to be authentic</span>
            </>
          ) : (
            <>
              <AlertTriangle className="h-5 w-5" />
              <span>This image shows signs of potential manipulation</span>
            </>
          )}
        </div>
      )}

      <div className="text-sm text-gray-400">
        <h4 className="font-semibold mb-2">How to Spot Deepfakes:</h4>
        <ul className="list-disc list-inside space-y-1">
          <li>Look for unnatural facial expressions</li>
          <li>Check for inconsistent lighting and shadows</li>
          <li>Watch for glitchy or blurry areas</li>
          <li>Observe background consistency</li>
          <li>Pay attention to audio-visual sync in videos</li>
        </ul>
      </div>
    </div>
  );
};

export default DeepfakeDetector;
import React, { useState } from 'react';
import { Eye, EyeOff } from 'lucide-react';

const PasswordChecker = () => {
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const checkPasswordStrength = (password: string) => {
    let score = 0;
    
    if (password.length >= 8) score++;
    if (password.match(/[A-Z]/)) score++;
    if (password.match(/[a-z]/)) score++;
    if (password.match(/[0-9]/)) score++;
    if (password.match(/[^A-Za-z0-9]/)) score++;

    return {
      score,
      strength: ['Very Weak', 'Weak', 'Medium', 'Strong', 'Very Strong'][score]
    };
  };

  const generatePassword = () => {
    const chars = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*()';
    let password = '';
    for (let i = 0; i < 16; i++) {
      password += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    setPassword(password);
  };

  const strength = checkPasswordStrength(password);
  const strengthColor = ['red', 'orange', 'yellow', 'lime', 'green'][strength.score];

  return (
    <div className="space-y-4">
      <div className="relative">
        <input
          type={showPassword ? 'text' : 'password'}
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Enter password to check"
          className="w-full px-4 py-2 bg-gray-700 text-white rounded-lg pr-10"
        />
        <button
          onClick={() => setShowPassword(!showPassword)}
          className="absolute right-2 top-1/2 transform -translate-y-1/2 text-gray-400"
        >
          {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
        </button>
      </div>

      {password && (
        <div className="space-y-2">
          <div className="h-2 bg-gray-700 rounded-full">
            <div
              className={`h-full rounded-full bg-${strengthColor}-500`}
              style={{ width: `${(strength.score + 1) * 20}%` }}
            />
          </div>
          <p className="text-gray-300">
            Strength: <span className={`text-${strengthColor}-500`}>{strength.strength}</span>
          </p>
        </div>
      )}

      <button
        onClick={generatePassword}
        className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition-colors"
      >
        Generate Strong Password
      </button>
    </div>
  );
};

export default PasswordChecker;
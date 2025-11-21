import React, { useState } from 'react';
import { DivideIcon as LucideIcon } from 'lucide-react';

interface FeatureCardProps {
  title: string;
  Icon: LucideIcon;
  Component: React.ComponentType;
}

const FeatureCard: React.FC<FeatureCardProps> = ({ title, Icon, Component }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="bg-gray-800 rounded-lg p-6 transform transition-all hover:scale-105">
      <div 
        className="cursor-pointer"
        onClick={() => setIsOpen(!isOpen)}
      >
        <div className="flex items-center justify-center mb-4">
          <Icon className="h-10 w-10 text-blue-500" />
        </div>
        <h3 className="text-xl font-semibold text-white text-center mb-2">{title}</h3>
      </div>
      
      {isOpen && (
        <div className="mt-4 border-t border-gray-700 pt-4">
          <Component />
        </div>
      )}
    </div>
  );
}

export default FeatureCard;
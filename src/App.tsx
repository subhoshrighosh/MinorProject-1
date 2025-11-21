import React from 'react';
import { Shield, Lock, Link2, Newspaper, Camera, Smartphone, Brush as Virus, Wifi, Globe, Mail, FileKey, BookOpen, Phone } from 'lucide-react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import FeatureCard from './components/FeatureCard';
import PasswordChecker from './components/tools/PasswordChecker';
import PhishingDetector from './components/tools/PhishingDetector';
import FakeNewsDetector from './components/tools/FakeNewsDetector';
import DeepfakeDetector from './components/tools/DeepfakeDetector';
import AppPermissions from './components/tools/AppPermissions';
import VirusInfo from './components/tools/VirusInfo';
import WifiScanner from './components/tools/WifiScanner';
import IoTSecurity from './components/tools/IoTSecurity';
import DataBreachChecker from './components/tools/DataBreachChecker';
import SecureNotes from './components/tools/SecureNotes';
import SecurityQuiz from './components/tools/SecurityQuiz';
import CyberHelpline from './components/tools/CyberHelpline';

function App() {
  const features = [
    { id: 1, title: 'Password Security', icon: Lock, component: PasswordChecker },
    { id: 2, title: 'Phishing Detector', icon: Link2, component: PhishingDetector },
    { id: 3, title: 'Fake News Detector', icon: Newspaper, component: FakeNewsDetector },
    { id: 4, title: 'Deepfake Detector', icon: Camera, component: DeepfakeDetector },
    { id: 5, title: 'App Permissions', icon: Smartphone, component: AppPermissions },
    { id: 6, title: 'Virus Protection', icon: Virus, component: VirusInfo },
    { id: 7, title: 'WiFi Security', icon: Wifi, component: WifiScanner },
    { id: 8, title: 'IoT Security', icon: Globe, component: IoTSecurity },
    { id: 9, title: 'Data Breach Check', icon: Mail, component: DataBreachChecker },
    { id: 10, title: 'Secure Notes', icon: FileKey, component: SecureNotes },
    { id: 11, title: 'Security Quiz', icon: BookOpen, component: SecurityQuiz },
    { id: 12, title: 'Cyber Helpline', icon: Phone, component: CyberHelpline }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 to-gray-800">
      <Navbar />
      <main className="container mx-auto px-4 py-8">
        <div className="text-center mb-16">
          <div className="flex justify-center mb-4">
            <Shield className="w-16 h-16 text-blue-500" />
          </div>
          <h1 className="text-4xl font-bold text-white mb-4">Privacy Pulse</h1>
          <p className="text-gray-300 text-lg max-w-2xl mx-auto">
            Your comprehensive cybersecurity companion. Protect your digital life with our suite of security tools and awareness features.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature) => (
            <FeatureCard
              key={feature.id}
              title={feature.title}
              Icon={feature.icon}
              Component={feature.component}
            />
          ))}
        </div>
      </main>
      <Footer />
    </div>
  );
}

export default App;
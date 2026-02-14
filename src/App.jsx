import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

// Component imports (assumes they will be created)
import Landing from './components/Landing';
import LoveLetter from './components/LoveLetter';
import PhotoGallery from './components/PhotoGallery';
import Reasons from './components/Reasons';
import Countdown from './components/Countdown';
import FinalSurprise from './components/FinalSurprise';
import MusicPlayer from './components/MusicPlayer';
import FloatingHearts from './components/FloatingHearts';

function App() {
  const [currentSection, setCurrentSection] = useState('landing');

  // Navigation handlers
  const goToSection = (section) => setCurrentSection(section);

  // Render current section
  const renderSection = () => {
    switch (currentSection) {
      case 'landing':
        return <Landing onNext={() => goToSection('letter')} />;
      case 'letter':
        return <LoveLetter onNext={() => goToSection('photos')} />;
      case 'photos':
        return <PhotoGallery onNext={() => goToSection('reasons')} />;
      case 'reasons':
        return <Reasons onNext={() => goToSection('countdown')} />;
      case 'countdown':
        return <Countdown onNext={() => goToSection('surprise')} />;
      case 'surprise':
        return <FinalSurprise />;
      default:
        return <Landing onNext={() => goToSection('letter')} />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center relative overflow-hidden">
      <FloatingHearts />
      <MusicPlayer />
      
      <AnimatePresence mode="wait">
        <motion.div
          key={currentSection}
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 1.1 }}
          transition={{ duration: 0.5 }}
          className="w-full max-w-4xl flex flex-col items-center justify-center p-4 z-10"
        >
          {renderSection()}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

export default App;

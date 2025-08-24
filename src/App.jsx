import React, { useState } from 'react';
import Header from './components/Header';
import Navigation from './components/Navigation';
import Introduction from './components/Introduction';
import AtomicComponents from './components/AtomicComponents';
import InteractiveBuilder from './components/InteractiveBuilder';
import Quiz from './components/Quiz';
import NavigationButtons from './components/NavigationButtons';
import Footer from './components/Footer';
import { sections } from './data/constants';
import './App.css';

const App = () => {
  const [currentSection, setCurrentSection] = useState(0);

  const renderCurrentSection = () => {
    switch (currentSection) {
      case 0: return <Introduction />;
      case 1: return <AtomicComponents />;
      case 2: return <InteractiveBuilder />;
      case 3: return <Quiz />;
      default: return <Introduction />;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50">
      <div className="container mx-auto px-4 py-8">
        <Header />
        <Navigation 
          sections={sections}
          currentSection={currentSection}
          setCurrentSection={setCurrentSection}
        />
        <div className="mb-8">
          {renderCurrentSection()}
        </div>
        <NavigationButtons 
          currentSection={currentSection}
          setCurrentSection={setCurrentSection}
          totalSections={sections.length}
        />
        <Footer />
      </div>
    </div>
  );
};

export default App;
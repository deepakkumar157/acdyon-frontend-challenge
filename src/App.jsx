import { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import DashboardPreview from './components/DashboardPreview';
import Features from './components/Features';
import Workflow from './components/Workflow';
import FinalCTA from './components/FinalCTA';
import Footer from './components/Footer';
import CommandPalette from './components/CommandPalette';

export default function App() {
  const [commandPaletteOpen, setCommandPaletteOpen] = useState(false);
  const [activeTabOverride, setActiveTabOverride] = useState('overview');

  const scrollToWorkspace = () => {
    const productSec = document.getElementById('product');
    if (productSec) {
      productSec.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleSelectTab = (tabId) => {
    setActiveTabOverride(tabId);
    scrollToWorkspace();
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col font-sans antialiased selection:bg-slate-900 selection:text-white">
      {/* Command Palette Modal (Easter Egg & Quick Search) */}
      <CommandPalette
        isOpen={commandPaletteOpen}
        onClose={() => setCommandPaletteOpen(false)}
        onOpen={() => setCommandPaletteOpen(true)}
        onSelectTab={handleSelectTab}
      />

      {/* 1. Navbar */}
      <Navbar onOpenCommandPalette={() => setCommandPaletteOpen(true)} />

      <main className="flex-1">
        {/* 2. Hero Section */}
        <Hero onExploreWorkspace={scrollToWorkspace} />

        {/* 3. Product Showcase (Dashboard Mockup) */}
        <DashboardPreview
          activeTabOverride={activeTabOverride}
          onSelectTab={setActiveTabOverride}
        />

        {/* 4. Features Section */}
        <Features />

        {/* 5. Workflow / How It Works */}
        <Workflow />

        {/* 6. Final CTA */}
        <FinalCTA onOpenCommandPalette={() => setCommandPaletteOpen(true)} />
      </main>

      {/* 7. Footer */}
      <Footer />
    </div>
  );
}

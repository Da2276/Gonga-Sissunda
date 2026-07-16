import { useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Services from './components/Services';
import DataSimulator from './components/DataSimulator';
import BudgetCalculator from './components/BudgetCalculator';
import ContactForm from './components/ContactForm';
import Footer from './components/Footer';
import LoginModal from './components/LoginModal';

export default function App() {
  const [exportedBrief, setExportedBrief] = useState('');
  const [exportedBudgetRange, setExportedBudgetRange] = useState('');
  const [isLoginOpen, setIsLoginOpen] = useState(false);

  const handleExportToContact = (brief: string, budgetRange: string) => {
    setExportedBrief(brief);
    setExportedBudgetRange(budgetRange);
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 font-sans selection:bg-blue-600 selection:text-white antialiased">
      {/* Structural sticky glassmorphism header */}
      <Header onOpenLogin={() => setIsLoginOpen(true)} />
      
      {/* Main presentation blocks */}
      <main id="main-content">
        <Hero />
        <Services />
        <DataSimulator />
        <BudgetCalculator onExportToContact={handleExportToContact} />
        <ContactForm 
          initialBrief={exportedBrief} 
          initialBudgetRange={exportedBudgetRange} 
        />
      </main>

      {/* Structured legal sitemap footer */}
      <Footer />

      {/* Login portal modal */}
      <LoginModal isOpen={isLoginOpen} onClose={() => setIsLoginOpen(false)} />
    </div>
  );
}

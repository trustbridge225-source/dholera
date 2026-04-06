import React, { useState, useEffect } from 'react';
import { Menu, X, MapPin, CheckCircle2, ArrowRight } from 'lucide-react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Highlights from './components/Highlights';
import Gallery from './components/Gallery';
import News from './components/News';
import Plots from './components/Plots';
import Utilities from './components/Utilities';
import Form from './components/Form';
import Development from './components/DevlopmentPlan';
import Footer from './components/Footer';
import PrivacyPolicy from './components/PrivacyPolicy';

function App() {
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [isPrivacyOpen, setIsPrivacyOpen] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsFormOpen(true);
    }, 2000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="font-sans antialiased text-gray-900 min-h-screen bg-gray-50 scroll-smooth">
      <Navbar openForm={() => setIsFormOpen(true)} />
      <main>
        <Hero openForm={() => setIsFormOpen(true)} />
        <Highlights />
        <Plots />
        <Utilities />
        <Development />
        {/* <Gallery /> */}
        <News />
      </main>
      <Form open={isFormOpen} setOpen={setIsFormOpen} />
      <PrivacyPolicy open={isPrivacyOpen} setOpen={setIsPrivacyOpen} />
      <Footer openPrivacyPolicy={() => setIsPrivacyOpen(true)} />
    </div>
  );
}

export default App;

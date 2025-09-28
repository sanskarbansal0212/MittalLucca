import React from 'react';
import Header from './components/Header';
import HeroSection from './components/HeroSection';
import TeamSection from './components/TeamSection';
import EpisodeSection from './components/EpisodeSection';
import AuthorSection from './components/AuthorSection';
import BookSection from './components/BookSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-gray-100">
      <Header />
      <HeroSection />
      <TeamSection />
      <EpisodeSection />
      <AuthorSection />
      <BookSection />
      <ContactSection />
      <Footer />
    </div>
  );
}

export default App;

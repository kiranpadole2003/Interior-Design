import React from 'react';
import { ThemeProvider } from './context/ThemeContext';
import TopNavbar from './components/TopNavbar';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import Portfolio from './components/Portfolio';
import Testimonials from './components/Testimonials';
import Contact from './components/Contact';
import Footer from './components/Footer';


function AppContent() {
return (
<>
<TopNavbar />
<main>
<Hero />
<About />
<Services />
<Portfolio />
<Testimonials />
<Contact />
</main>
<Footer />
</>
);
}


export default function App() {
return (
<ThemeProvider>
<AppContent />
</ThemeProvider>
);
}
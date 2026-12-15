import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Services } from './components/Services';
import { CtaWhatsapp } from './components/CtaWhatsapp';
import { Footer } from './components/Footer';

export function App() {
  return (
    <div className="min-h-screen bg-white text-slate-900 font-sans antialiased">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Services />
        <CtaWhatsapp />
      </main>
      <Footer />
    </div>
  );
}

export default App;
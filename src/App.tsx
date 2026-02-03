import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Stats } from './components/Stats';
import { HowItWorks } from './components/HowItWorks';
import { Solutions } from './components/Solutions';
import { Integrations } from './components/Integrations';
import { Management } from './components/Management';
import { Testimonials } from './components/Testimonials';
import { Guarantee } from './components/Guarantee';
import { FAQ } from './components/FAQ';
import { Footer } from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-black text-white font-sans selection:bg-white selection:text-black">
      <Navbar />
      <main>
        <Hero />
        <Stats />
        <HowItWorks />
        <Solutions />
        <Integrations />
        <Management />
        <Testimonials />
        <Guarantee />
        <FAQ />
      </main>
      <Footer />
    </div>
  );
}

export default App;

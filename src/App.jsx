import { useCallback, useState } from 'react';
import Loader from './components/effects/Loader';
import AnimatedBackground from './components/effects/AnimatedBackground';
import Header from './components/layout/Header';
import Footer from './components/layout/Footer';
import Hero from './components/sections/Hero';
import MenuSection from './components/sections/MenuSection';
import Story from './components/sections/Story';
import Gallery from './components/sections/Gallery';
import Features from './components/sections/Features';
import Testimonials from './components/sections/Testimonials';
import Contact from './components/sections/Contact';
import CartDrawer from './components/cart/CartDrawer';
import Toast from './components/ui/Toast';
import DemoBanner from './components/demo/DemoBanner';
import { ToastProvider } from './context/ToastContext';
import { CartProvider } from './context/CartContext';

export default function App() {
  const [loading, setLoading] = useState(true);
  const handleLoaded = useCallback(() => setLoading(false), []);

  return (
    <ToastProvider>
      <CartProvider>
        {loading && <Loader onFinish={handleLoaded} />}
        <a href="#conteudo" className="skip-link">
          Pular para o conteúdo
        </a>
        <AnimatedBackground />
        <DemoBanner ready={!loading} />
        <Header />
        <main id="conteudo">
          <Hero ready={!loading} />
          <MenuSection />
          <Story />
          <div className="section-divider" aria-hidden="true" />
          <Gallery />
          <Features />
          <div className="section-divider" aria-hidden="true" />
          <Testimonials />
          <Contact />
        </main>
        <Footer />
        <CartDrawer />
        <Toast />
      </CartProvider>
    </ToastProvider>
  );
}

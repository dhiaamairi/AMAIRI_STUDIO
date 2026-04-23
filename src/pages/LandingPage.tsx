import { useEffect, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import SmokeBackground from '../components/SmokeBackground';
import Navbar from '../components/Navbar';
import HeroSection from '../components/HeroSection';
import AboutSection from '../components/AboutSection';
import FeaturedShowcase from '../components/FeaturedShowcase';
import PopularDishes from '../components/PopularDishes';
import MenuSection from '../components/MenuSection';
import OrderSection from '../components/OrderSection';
import ReviewsSection from '../components/ReviewsSection';
import PaymentSection from '../components/PaymentSection';
import LocationSection from '../components/LocationSection';
import Footer from '../components/Footer';
import CartSidebar from '../components/CartSidebar';
import FloatingActions from '../components/FloatingActions';
import { PageLoader } from '../components/LoadingComponents';

gsap.registerPlugin(ScrollTrigger);

function LandingPage() {
  const [loading, setLoading] = useState(true);

  // Auto-dismiss loader after 1.5s (covers fonts + first paint)
  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 1500);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    // Smooth scroll for anchor links
    const handleAnchorClick = (e: Event) => {
      const anchor = e.currentTarget as HTMLAnchorElement;
      e.preventDefault();
      const href = anchor.getAttribute('href');
      if (href && href !== '#') {
        const target = document.querySelector(href);
        if (target) {
          target.scrollIntoView({ behavior: 'smooth' });
        }
      }
    };

    const anchors = document.querySelectorAll('a[href^="#"]');
    anchors.forEach(anchor => {
      anchor.addEventListener('click', handleAnchorClick);
    });

    // GSAP ScrollTrigger animations for parallax
    gsap.utils.toArray('.parallax-section').forEach((section: unknown) => {
      const element = section as HTMLElement;
      gsap.fromTo(element, 
        { opacity: 0, y: 100 },
        {
          opacity: 1,
          y: 0,
          duration: 1.2,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: element,
            start: 'top 85%',
            end: 'bottom 15%',
            toggleActions: 'play none none reverse'
          }
        }
      );
    });

    return () => {
      ScrollTrigger.getAll().forEach(trigger => trigger.kill());
      anchors.forEach(anchor => {
        anchor.removeEventListener('click', handleAnchorClick);
      });
    };
  }, []);

  return (
    <div className="relative min-h-screen bg-background text-foreground overflow-x-hidden">
      <PageLoader isVisible={loading} />
      <SmokeBackground />
      <Navbar />
      <main className="pb-32">
        <HeroSection />
        <AboutSection />
        <FeaturedShowcase />
        <PopularDishes />
        <MenuSection />
        <OrderSection />
        <ReviewsSection />
        <PaymentSection />
        <LocationSection />
      </main>
      <Footer />
      <CartSidebar />
      <FloatingActions />
    </div>
  );
}

export default LandingPage;

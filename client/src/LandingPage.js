import { CallToAction } from "./components/CallToAction";
import { CTA } from "./components/CTA";
import { FAQ } from "./components/FAQ";
import { Features } from "./components/Features";
import { Footer } from "./components/Footer";
import { Hero } from "./components/Hero/Hero";
import { NavBar } from "./components/NavBar";
import { Services1 } from "./components/Services1";
import { Services2 } from "./components/Services2";
import { Sponsors } from "./components/Sponsors";
import { Testimonials } from "./components/Testimonials";
import './landingPage.css';
import { useEffect } from 'react';
import './animations.css';
import { useInView } from 'react-intersection-observer';

const LandingPage = () => {
  useEffect(() => {
    document.body.classList.add('fade-in');
  }, []);

  const { ref: heroRef, inView: heroInView } = useInView({ triggerOnce: true });
  const { ref: sponsorsRef, inView: sponsorsInView } = useInView({ triggerOnce: true });
  const { ref: featuresRef, inView: featuresInView } = useInView({ triggerOnce: true });
  const { ref: services1Ref, inView: services1InView } = useInView({ triggerOnce: true });
  const { ref: services2Ref, inView: services2InView } = useInView({ triggerOnce: true });
  const { ref: faqsRef, inView: faqInView } = useInView({ triggerOnce: true });
  const { ref: callToActionRef, inView: callToActionInView } = useInView({ triggerOnce: true });
  const { ref: ctaRef, inView: ctaInView } = useInView({ triggerOnce: true });
  const { ref: testimonialsRef, inView: testimonialsInView } = useInView({ triggerOnce: true });

  return (
    <>
      <NavBar />
      <div ref={heroRef} className={heroInView ? 'slide-in' : ''}>
        <Hero />
      </div>
      <div ref={sponsorsRef} className={sponsorsInView ? 'scroll-left' : ''}>
        <Sponsors />
      </div>
      <div ref={featuresRef} className={featuresInView ? 'fade-up' : ''}>
        <Features />
      </div>
      <div ref={services1Ref} className={services1InView ? 'fade-up' : ''}>
        <Services1 />
      </div>
      <div ref={services2Ref} className={services2InView ? 'fade-up' : ''}>
        <Services2 />
      </div>
      <div ref={testimonialsRef} className={testimonialsInView ? 'slide-in-horizontal' : ''}>
        <Testimonials />
      </div>
      <FAQ ref={faqsRef} className={faqInView ? 'slide-in-horizontal' : ''}/>
      <div ref={callToActionRef} className={callToActionInView ? 'pulse' : ''}>
        <CallToAction />
      </div>
      <div ref={ctaRef} className={ctaInView ? 'bounce' : ''}>
        <CTA />
      </div>
      <Footer />
    </>
  );
}

export default LandingPage;

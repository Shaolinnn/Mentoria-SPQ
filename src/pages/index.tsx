// pages/index.tsx
import Hero from '@/src/components/Hero';
import ProblemSolution from '@/src/components/ProblemSolution';
import HowItWorks from '@/src/components/HowItWorks';
import Benefits from '@/src/components/Benefits';
import Testimonials from '@/src/components/Testimonials';
import Founder from '@/src/components/Founder';
import Faq from '@/src/components/Faq';
import Footer from '@/src/components/Footer';

export default function HomePage() {
  return (
    <>
      <Hero />
      <ProblemSolution />
      <HowItWorks />
      <Benefits />
      <Testimonials />
      <Founder />
      <Faq />
      <Footer />
    </>
  );
}
/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { ServicesSection } from './components/ServicesSection';
import { ProcessSection } from './components/ProcessSection';
import { AboutSection } from './components/AboutSection';
import { FaqAndContact } from './components/FaqAndContact';
import { FinalCtaAndFooter } from './components/FinalCtaAndFooter';

export default function App() {
  return (
    <div className="min-h-screen bg-white text-[#16181d]">
      <Header />
      <main>
        <Hero />
        <ServicesSection />
        <ProcessSection />
        <AboutSection />
        <FaqAndContact />
      </main>
      <FinalCtaAndFooter />
    </div>
  );
}

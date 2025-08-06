import React from 'react';
import { Hero } from '../components/Hero';
import { ModulesSection } from '../components/ModulesSection';
import { JournalSection } from '../components/JournalSection';
import { TechSection } from '../components/TechSection';
export const HomePage: React.FC = () => {
  return <>
      <Hero />
      <ModulesSection />
      <JournalSection />
      <TechSection />
    </>;
};
import React from 'react';
import * as T1 from './tier-1';
import content from './tier-3.json';

/**
 * Tier-2: Unified Layout System
 * Assembles the components from Tier-1 using data from Tier-3.
 */
export default function Tier2Layout() {
  T1.useScrollReveal();

  return (
    <div className="tax-services-root">
      <style>{T1.CSS_STYLES}</style>
      <T1.Nav content={content.nav} brand={content.brand} />
      <main>
        <T1.Hero content={content.hero} />
        <T1.WaveDivider className="wave-divider--bottom" fill="var(--navy-mid)" />
        
        <T1.StatsBand content={content.statsBand} />
        <T1.Services content={content.services} />
        <T1.WhyUs content={content.whyUs} />
        <T1.Process content={content.process} />
        <T1.FAQ content={content.faq} />
        <T1.Contact content={content.contact} />
      </main>
      <T1.Footer content={content.footer} brand={content.brand} />
      <T1.StickyCTA navContent={content.nav} />
    </div>
  );
}
